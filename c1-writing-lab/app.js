
(function(){
'use strict';
const data=window.C1_WORKBOOK||[];
const byId=id=>data.find(x=>x.id===id);
const app=document.getElementById('app');
const STORE_KEY='c1-onscreen-workbook-v1';
const OLD_KEY='mc-onscreen-writing-lab-v1';
let saved={units:{}};
try{saved=Object.assign(saved,JSON.parse(localStorage.getItem(STORE_KEY)||'{}'))}catch(e){}
try{const old=JSON.parse(localStorage.getItem(OLD_KEY)||'{}');if(old&&old.drafts){for(const [id,draft] of Object.entries(old.drafts)){if(!saved.units[id])saved.units[id]={};if(!saved.units[id].draft&&draft)saved.units[id].draft=draft;}}}catch(e){}
const state={id:null,checked:{},notice:''};
const escapeHTML=s=>String(s===null||s===undefined?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function store(){try{localStorage.setItem(STORE_KEY,JSON.stringify(saved))}catch(e){}}
function cur(){return byId(state.id)}
function answerState(g){
 if(!saved.units[g.id])saved.units[g.id]={};
 const u=saved.units[g.id];
 if(!Array.isArray(u.purposes))u.purposes=[null,null,null,null];
 if(!Array.isArray(u.links))u.links=[null,null,null];
 if(!Array.isArray(u.sort))u.sort=[null,null,null,null];
 if(!Array.isArray(u.plans))u.plans=['','','',''];
 if(typeof u.draft!=='string')u.draft='';
 if(!u.checked||typeof u.checked!=='object')u.checked={};
 return u;
}
function countWords(s){s=s.trim();return s?s.split(/\s+/).length:0}
function route(){
 const m=location.hash.match(/^#\/([a-z]+)(?:\/.*)?$/);
 state.id=m&&byId(m[1])?m[1]:null;
 state.notice='';
 render();
}
function navigate(id){
 const hash=id?'#/'+id:'#home';
 if(location.hash===hash)route();else location.hash=hash;
 if(typeof window.scrollTo==='function')window.scrollTo({top:0,behavior:'smooth'});
}
function home(){
 return '<main class="workbook-site wrap"><section class="landing"><span class="overline">ON SCREEN C1 · WRITING PRACTICE</span><h1>Writing made clear.</h1><p>Choose your writing type. In each worksheet, you will <strong>read a model</strong>, <strong>complete three exercises</strong>, <strong>make a plan</strong> and <strong>write your text</strong>.</p><div class="steps-overview"><span><b>1</b> Read</span><span><b>2</b> Practise</span><span><b>3</b> Plan</span><span><b>4</b> Write</span></div></section><div class="unit-intro"><h2>Choose your worksheet</h2><p>Each unit has a model and a full writing task.</p></div><div class="units-grid">'+data.map(g=>'<button class="unit" data-action="open" data-id="'+g.id+'" style="--accent:'+g.accent+'"><div class="unit-top"><span class="unit-code">'+g.code+'</span><span class="unit-arrow">↗</span></div><h3>'+escapeHTML(g.type)+'</h3><p>'+escapeHTML(g.subject)+'</p><span class="start-unit">Open worksheet →</span></button>').join('')+'</div></main>';
}
function top(g){
 return '<section class="worksheet-head"><button class="back" data-action="home">← All writing worksheets</button><div class="header-flex"><div><span class="overline">'+g.code+' · '+escapeHTML(g.genre).toUpperCase()+'</span><h1>'+escapeHTML(g.type)+'</h1><p class="worksheet-summary">Your goal: write <strong>220–260 words</strong> about <strong>'+escapeHTML(g.subject)+'</strong>.</p></div><div class="writing-meta"><span><strong>Reader</strong>'+escapeHTML(g.audience)+'</span><span><strong>Style</strong>'+escapeHTML(g.register)+'</span></div></div><div class="simple-roadmap"><strong>WHAT TO DO</strong><span>1. Read the model.</span><span>2. Complete Exercises 1–3.</span><span>3. Plan and write your answer.</span></div></section>';
}
function rubric(g){
 return '<section class="task-brief" aria-labelledby="brief-title"><div class="block-eyebrow">YOUR WRITING TASK</div><h2 id="brief-title">'+escapeHTML(g.taskTitle)+'</h2><p>'+escapeHTML(g.task)+'</p><div class="task-detail"><strong>Write 220–260 words.</strong><span>Your final answer should follow the four-part plan below.</span></div></section>';
}
function sectionHead(num,title,desc){return '<header class="work-head"><span class="work-number">'+num+'</span><div><h2>'+title+'</h2><p>'+desc+'</p></div></header>'}
function model(g){
 const paragraphs=g.paragraphs.map((p,i)=>'<div class="model-paragraph"><span class="para-number">P'+(i+1)+'</span><p>'+escapeHTML(p)+'</p></div>').join('');
 return '<section class="work-section model-block" id="model">'+sectionHead('01','Read the model','Read all four paragraphs. You will answer questions about this exact text.')+'<div class="model-sheet"><div class="model-sheet-head"><span>MODEL TEXT · ORIGINAL TEACHING EXAMPLE</span><strong>'+escapeHTML(g.genre)+'</strong></div><h3>'+escapeHTML(g.modelTitle)+'</h3><p class="model-intro">'+escapeHTML(g.modelIntro)+'</p>'+paragraphs+'<div class="model-note">This is a short teaching model, not a complete 220–260-word exam answer.</div></div></section>';
}
function resultBar(u,k,total){
 if(!u.checked[k])return '';
 let n=0;if(k==='purposes')n=u.purposes.slice(1).filter((x,i)=>x===i+1).length;
 if(k==='links')n=u.links.slice(1).filter((x,i)=>x===get().links[i+1].answer).length;
 if(k==='sort')n=u.sort.slice(1).filter((x,i)=>x===get().sort[i+1][1]).length;
 const ok=n===total;
 return '<div class="result-bar '+(ok?'good':'partial')+'" role="status"><strong>'+(ok?'✓ All correct!':n+' of '+total+' correct')+'</strong><span>'+(ok?'Great work. Move on to the next exercise.':'Check the explanations below and correct any mistakes. You can try again.')+'</span></div>';
}
function get(){return cur()}
function dropdown(g,u,i){
 const list=[2,0,3,1];
 return '<label class="purpose-row"><span class="purpose-id">P'+(i+1)+'</span><span class="purpose-question">What is this paragraph doing?</span><select data-kind="purpose" data-index="'+i+'" aria-label="Function of paragraph '+(i+1)+'"><option value="">Choose a purpose…</option>'+list.map(j=>'<option value="'+j+'" '+(u.purposes[i]===j?'selected':'')+'>'+escapeHTML(g.purposes[j])+'</option>').join('')+'</select>'+(u.checked.purposes?'<small class="row-hint '+(u.purposes[i]===i?'correct-answer':'wrong-answer')+'">'+(u.purposes[i]===i?'✓ Correct':'Correct purpose: '+escapeHTML(g.purposes[i]))+'</small>':'')+'</label>';
}
function exerciseOne(g,u){
 return '<section class="work-section" id="exercise1">'+sectionHead('02','Exercise 1 · Understand the structure','Read P1–P4 in the model. The first answer is done for you. Match P2, P3 and P4 to their functions.')+'<div class="exercise-content"><div class="instruction-example"><strong>WORKED EXAMPLE · P1</strong> '+escapeHTML(g.purposes[0])+'</div><div class="exercise-fields">'+g.paragraphs.slice(1).map((p,i)=>dropdown(g,u,i+1)).join('')+'</div>'+resultBar(u,'purposes',3)+'<button class="check-button" data-action="check" data-exercise="purposes">Check Exercise 1 →</button></div></section>';
}
function phraseRow(g,u,item,i){
 const selected=u.links[i];
 return '<div class="phrase-task"><div class="phrase-id">'+(i+1)+'</div><div class="phrase-content"><p>'+escapeHTML(item.sentence)+'</p><div class="option-choices">'+item.options.map((x,j)=>'<button data-action="choose" data-exercise="links" data-index="'+i+'" data-value="'+j+'" aria-pressed="'+(selected===j)+'" class="option '+(selected===j?'selected':'')+'">'+escapeHTML(x)+'</button>').join('')+'</div>'+(u.checked.links?'<div class="answer-reason '+(selected===item.answer?'valid':'invalid')+'">'+(selected===item.answer?'✓ Correct. ':'Suggested answer: '+escapeHTML(item.options[item.answer])+'. ')+escapeHTML(item.why)+'</div>':'')+'</div></div>';
}
function exerciseTwo(g,u){
 const first=g.links[0];
 const solved=first.sentence.replace('___',first.options[first.answer]);
 return '<section class="work-section" id="exercise2">'+sectionHead('03','Exercise 2 · Practise useful language','Choose the correct word or phrase for the two remaining sentences.')+'<div class="exercise-content"><div class="instruction-example"><strong>WORKED EXAMPLE · 1</strong> '+escapeHTML(solved)+'<p class="worked-explain">'+escapeHTML(first.why)+'</p></div>'+g.links.slice(1).map((item,i)=>phraseRow(g,u,item,i+1)).join('')+resultBar(u,'links',2)+'<button class="check-button" data-action="check" data-exercise="links">Check Exercise 2 →</button></div></section>';
}
function classifyRow(g,u,item,i){
 const selected=u.sort[i],correct=item[1];
 return '<div class="classify-row"><div class="classify-content"><span class="classify-no">'+(i+1)+'</span><p>'+escapeHTML(item[0])+'</p></div><div class="classify-buttons">'+g.categories.map((cat,j)=>'<button data-action="choose" data-exercise="sort" data-index="'+i+'" data-value="'+j+'" aria-pressed="'+(selected===j)+'" class="option '+(selected===j?'selected':'')+'">'+escapeHTML(cat)+'</button>').join('')+'</div>'+(u.checked.sort?'<small class="row-hint '+(selected===correct?'correct-answer':'wrong-answer')+'">'+(selected===correct?'✓ Correct':'Correct category: '+escapeHTML(g.categories[correct]))+'</small>':'')+'</div>';
}
function exerciseThree(g,u){
 const first=g.sort[0];
 return '<section class="work-section" id="exercise3">'+sectionHead('04','Exercise 3 · Sort the ideas','Read each sentence and decide which of the two categories it belongs to. The first answer is done for you.')+'<div class="exercise-content"><div class="instruction-example"><strong>WORKED EXAMPLE · 1</strong> '+escapeHTML(first[0])+' <span class="example-category">→ '+escapeHTML(g.categories[first[1]])+'</span></div>'+g.sort.slice(1).map((x,i)=>classifyRow(g,u,x,i+1)).join('')+resultBar(u,'sort',3)+'<button class="check-button" data-action="check" data-exercise="sort">Check Exercise 3 →</button></div></section>';
}
function planning(g,u){
 return '<section class="work-section" id="plan">'+sectionHead('05','Plan your writing','Now switch to your OWN writing task. Write brief notes for each paragraph before writing complete sentences.')+'<div class="plan-content"><div class="plan-help"><strong>Example plan</strong><span>Short notes are enough. You do not need to write full paragraphs here.</span></div>'+g.planPrompts.map((prompt,i)=>'<div class="plan-row"><span class="plan-number">P'+(i+1)+'</span><div class="plan-text"><label for="plan-'+i+'">'+escapeHTML(prompt)+'</label><p class="plan-example"><strong>Example note:</strong> '+escapeHTML(g.planExamples[i])+'</p><textarea id="plan-'+i+'" data-kind="plan" data-index="'+i+'" rows="2" placeholder="Type your own notes…">'+escapeHTML(u.plans[i])+'</textarea></div></div>').join('')+'<p class="save-hint">Your notes are saved automatically in this browser.</p></div></section>';
}
function writing(g,u){
 const n=countWords(u.draft);
 const color=n===0?'neutral':n<220?'low':n>260?'high':'within';
 return '<section class="work-section final-writing" id="write">'+sectionHead('06','Write your answer','Use your plan to write 220–260 words. When you finish, check the list before handing it in.')+'<div class="writing-content"><div class="writing-target"><strong>'+escapeHTML(g.taskTitle)+'</strong><p>'+escapeHTML(g.task)+'</p></div><label class="draft-label" for="final-draft">Your writing</label><textarea id="final-draft" class="final-draft" placeholder="Write your full answer here. Your text will be saved automatically.">'+escapeHTML(u.draft)+'</textarea><div class="draft-foot"><span>Saved automatically on this device</span><span id="word-count" class="word-counter '+color+'">'+n+' / 220–260 words</span></div><div class="final-actions"><button data-action="toggle-checklist" class="check-button">Review my writing</button><button data-action="copy" class="plain-button">Copy text</button><button data-action="download" class="plain-button">Download .txt</button></div><div class="review-list"><h3>Before you submit, check:</h3>'+g.checklist.map((x,i)=>'<label><input type="checkbox" data-kind="checklist" data-index="'+i+'" '+(u.checklist&&u.checklist[i]?'checked':'')+'><span>'+escapeHTML(x)+'</span></label>').join('')+'</div><div class="grade-note">The exercises give automatic feedback. Your complete writing needs teacher assessment; the word counter does not grade its quality.</div>'+(state.notice?'<div class="notice" role="status">'+escapeHTML(state.notice)+'</div>':'')+'</div></section>';
}
function worksheet(g){
 const u=answerState(g);
 return '<main class="wrap workbook" style="--accent:'+g.accent+'"><div class="page-top">'+top(g)+rubric(g)+'</div>'+model(g)+exerciseOne(g,u)+exerciseTwo(g,u)+exerciseThree(g,u)+planning(g,u)+writing(g,u)+'<div class="end"><strong>You have reached the end of the worksheet.</strong><p>Review your writing and submit it according to your teacher’s instructions.</p><button class="plain-button" data-action="top">↑ Back to the top</button></div></main>';
}
function render(){const g=cur();app.innerHTML=g?worksheet(g):home()}
function check(ex){
 const g=cur(),u=answerState(g);
 u.checked[ex]=true;
 store();
 render();
}
function choose(ex,i,v){
 const g=cur(),u=answerState(g);
 if(ex==='links')u.links[i]=v;
 if(ex==='sort')u.sort[i]=v;
 u.checked[ex]=false;
 store();
 render();
}
function updateWordcount(txt){
 const el=document.getElementById('word-count');if(!el)return;
 const n=countWords(txt);el.textContent=n+' / 220–260 words';
 el.className='word-counter '+(n===0?'neutral':n<220?'low':n>260?'high':'within');
}
function download(){
 const g=cur(),u=answerState(g);if(!u.draft.trim()){state.notice='Write your answer first.';render();return}
 const url=URL.createObjectURL(new Blob([u.draft],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='C1-'+g.code+'-writing.txt';document.body.appendChild(a);a.click();a.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),1200);
 state.notice='Your text has been downloaded.';render();
}
app.addEventListener('click',ev=>{
 const btn=ev.target.closest('[data-action]');if(!btn)return;
 const action=btn.dataset.action;
 if(action==='home'){navigate(null);return}
 if(action==='open'){navigate(btn.dataset.id);return}
 if(action==='top'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(action==='check'){check(btn.dataset.exercise);return}
 if(action==='choose'){choose(btn.dataset.exercise,+btn.dataset.index,+btn.dataset.value);return}
 if(action==='download'){download();return}
 if(action==='copy'){
   const u=answerState(cur());if(!u.draft.trim()){state.notice='Write your answer first.';render();return}
   if(navigator.clipboard&&navigator.clipboard.writeText){
     navigator.clipboard.writeText(u.draft).then(()=>{state.notice='Text copied.';render()}).catch(()=>{state.notice='Copy the text using Ctrl+C or Cmd+C.';render()});
   }else{state.notice='Copy the text using Ctrl+C or Cmd+C.';render()}
   return
 }
 if(action==='toggle-checklist'){
  const node=document.querySelector('.review-list');if(node)node.scrollIntoView({behavior:'smooth',block:'center'});
 }
});
app.addEventListener('change',ev=>{
 const el=ev.target;if(!el.dataset)return;
 const g=cur();if(!g)return;const u=answerState(g),kind=el.dataset.kind;
 if(kind==='purpose'){u.purposes[+el.dataset.index]=el.value===''?null:+el.value;u.checked.purposes=false;store();render()}
 if(kind==='checklist'){if(!u.checklist)u.checklist=[false,false,false,false,false];u.checklist[+el.dataset.index]=el.checked;store()}
});
app.addEventListener('input',ev=>{
 const g=cur();if(!g)return;const u=answerState(g),el=ev.target;
 if(el.dataset&&el.dataset.kind==='plan'){u.plans[+el.dataset.index]=el.value;store()}
 if(el.id==='final-draft'){u.draft=el.value;store();updateWordcount(el.value)}
});
window.addEventListener('hashchange',route);
route();
})();
