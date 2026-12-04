/* C1.2 Writing Practice — clear textbook-style interactive lessons. */
(function(){
'use strict';
const chapters=window.ONSCREEN_MODULES||[];
const references=window.ONSCREEN_REFERENCES||{};
const worked=window.ONSCREEN_EXAMPLES||{};
const key='mc-onscreen-writing-lab-v1';
const saved={solved:{},drafts:{}};
try{const d=JSON.parse(localStorage.getItem(key)||'{}');if(d&&typeof d==='object'){saved.solved=d.solved||{};saved.drafts=d.drafts||{}}}catch(_){}
const app=document.getElementById('app');
const STEPS=['Read the task','Study a model','Practise language','Put it in order','Write your text'];
const startAt=[0,2,5];
const stepLengths=[2,3,3];
const state={id:null,step:0,q:0,guide:false,selected:-1,typed:'',feedback:null,tries:0,order:[2,0,3,1],showChecklist:false,message:''};
let returnTo={id:null,step:0,q:0};
const E=s=>String(s===undefined||s===null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s||'').toLowerCase().replace(/[‘’]/g,"'").normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const get=id=>chapters.find(g=>g.id===id);
const chapter=()=>get(state.id);
function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(_){}}
function pass(g,index){saved.solved[g.id+':'+index]=true;save()}
function score(g){let n=0;for(let i=0;i<8;i++){if(saved.solved[g.id+':q'+i])n++}if(saved.solved[g.id+':order'])n++;return n}
function wordcount(s){const txt=s.trim();return txt?txt.split(/\s+/).length:0}
function link(id,step,q){const part=id?'#/'+id+'/'+(step==='guide'?'guide':String(step||0)+'/'+String(q||0)):'#home';if(location.hash===part)parse();else location.hash=part;if(typeof window.scrollTo==='function')window.scrollTo({top:0,behavior:'smooth'})}
function parse(){
  const m=location.hash.match(/^#\/([a-z]+)\/([0-4])\/([0-9]+)$/);
  const g=location.hash.match(/^#\/([a-z]+)\/guide$/);
  const id=m?m[1]:g?g[1]:null;
  state.id=get(id)?id:null;
  state.guide=!!(state.id&&g);
  state.step=m?+m[2]:0;
  state.q=m?Math.min(+m[3],(stepLengths[state.step]||1)-1):0;
  state.selected=-1;state.typed='';state.feedback=null;state.tries=0;state.order=[2,0,3,1];state.message='';state.showChecklist=false;
  render();
}
function home(){
 const cards=chapters.map(g=>'<button class="unit-card" data-action="open" data-id="'+g.id+'" style="--unit:'+g.accent+';--soft:'+g.pale+'" aria-label="Start '+E(g.name)+'"><div class="unit-header"><span class="unit-num">'+g.code+'</span><span class="unit-symbol">'+E(g.symbol)+'</span></div><h3>'+E(g.name)+'</h3><p>'+E(g.subtitle)+'</p><div class="unit-foot"><span>'+score(g)+' of 9 self-check tasks solved</span><strong>Start lesson <span aria-hidden="true">→</span></strong></div></button>').join('');
 return '<main class="site container"><section class="intro"><div class="kicker">ON SCREEN C1 · WRITING PRACTICE</div><h1>Learn to write.<br><em>One step at a time.</em></h1><p>Choose your writing type. Every lesson works like a textbook exercise: read an example, try one activity, check your answer and continue.</p><div class="intro-steps"><span><b>1</b> Read the example</span><span><b>2</b> Answer the question</span><span><b>3</b> Check and continue</span></div></section><section class="unit-section" id="units"><div class="section-top"><div><div class="kicker">CHOOSE YOUR UNIT</div><h2>Which text are you practising?</h2></div><p>Eight types of C1 writing, from informal emails to reviews. Select one to begin.</p></div><div class="unit-grid">'+cards+'</div></section></main>'
}
function stepper(){return '<nav class="stepper" aria-label="Writing lesson steps">'+STEPS.map((s,i)=>'<button data-action="step" data-step="'+i+'" class="step-button '+(!state.guide&&state.step===i?'active':'')+'" '+(!state.guide&&state.step===i?'aria-current="step"':'')+'><span class="step-number">'+(i+1)+'</span><span>'+E(s)+'</span></button>').join('')+'</nav>'}
function progress(g){
 const s=score(g);
 return '<div class="progress-label"><span>Practice completed</span><strong>'+s+' of 9</strong></div><div class="progress-track"><span style="width:'+(100*s/9)+'%"></span></div>'
}
function taskBox(g,small){
 return '<section class="rubric '+(small?'rubric-small':'')+'"><div class="rubric-top"><span>THE WRITING TASK</span><span>'+E(g.code)+' · '+E(g.words)+' words</span></div><h3>'+E(g.taskTitle)+'</h3><p>'+E(g.task)+'</p><p class="rubric-command"><strong>Your answer must:</strong></p><ul>'+g.requirements.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul></section>';
}
function exampleBox(g,step){
 const item=(worked[g.id]||[])[step];
 if(!item)return '';
 return '<div class="example-card"><div class="example-label"><span class="example-index">A</span><strong>EXAMPLE — READ THIS FIRST</strong></div><p>'+E(item.prompt)+'</p><div class="example-answer"><span class="tick">✓</span>'+E(item.sample)+'</div><p class="explanation"><strong>Why?</strong> '+E(item.why)+'</p><small>This is a worked example, not the answer to your exercise.</small></div>';
}
function sampleModel(g){
 const r=references[g.id];if(!r)return '';
 return '<section class="sample-model"><div class="model-top"><div><div class="kicker">MODEL TEXT · ANNOTATED EXTRACT</div><h3>'+E(r.title)+'</h3></div><span class="small-tag">4 parts</span></div><p class="model-help">Read the short example. The labels show what each paragraph does.</p>'+r.text.map((p,i)=>{
 const text=E(p.text),mark=E(p.highlight||'');
 return '<div class="model-section"><span class="model-label">'+E(p.label)+'</span><p>'+((mark&&text.includes(mark))?text.replace(mark,'<mark>'+mark+'</mark>'):text)+'</p></div>';
 }).join('')+'<small>Original teaching example created for this practice, not a reproduction of the book.</small></section>';
}
function question(g){
 const idx=startAt[state.step]+state.q,t=g.tasks[idx],num=state.q+1,n=stepLengths[state.step];
 let h='<section class="lesson-panel"><div class="lesson-kicker">STEP '+(state.step+1)+' OF 5 <span>·</span> '+E(STEPS[state.step])+'</div><h2>'+E(STEPS[state.step])+'.</h2>';
 if(state.step===0){h+='<p class="lesson-description">Read the writing task carefully. Then answer the questions about the reader, purpose and style.</p>'+taskBox(g,false)}
 if(state.step===1){h+='<p class="lesson-description">Study the annotated example before answering the questions about good writing.</p>'+(g.id==='essay'?'<p class="topic-note"><strong>Why a different topic?</strong> The model illustrates online banking. Your final task is about online shopping. The same for-and-against structure applies to both.</p>':'')+sampleModel(g)}
 if(state.step===2){h+='<p class="lesson-description">Choose expressions that fit the text type and the meaning.</p><div class="language-strip"><strong>Useful language:</strong> '+g.bank.slice(0,4).map(x=>'<span>'+E(x)+'</span>').join('')+'</div>'}
 h+=exampleBox(g,state.step);
 h+='<div class="exercise-card"><div class="exercise-title"><span class="exercise-count">EXERCISE '+num+' OF '+n+'</span><strong>YOUR TURN</strong></div><p class="exercise-instruction">'+(t.type==='choice'?'Choose ONE answer.':'Complete the missing expression.')+'</p><h3>'+E(t.prompt)+'</h3>';
 if(t.context)h+='<div class="context-box">'+E(t.context)+'</div>';
 if(t.type==='choice'){
   h+='<div class="choices" role="group" aria-label="Choose one answer">'+t.options.map((o,i)=>'<button class="choice '+(state.selected===i?'selected':'')+'" aria-pressed="'+(state.selected===i?'true':'false')+'" data-action="select" data-value="'+i+'"><span>'+String.fromCharCode(65+i)+'</span><strong>'+E(o)+'</strong></button>').join('')+'</div>'
 }else{
   h+='<div class="fill-line">'+E(t.prefix)+' <span class="gap">________</span> '+E(t.suffix)+'</div><label class="sr-only" for="answer">Missing word or phrase</label><input id="answer" class="answer-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type your answer…" value="'+E(state.typed)+'"><p class="input-hint"><strong>Hint:</strong> '+E(t.hint)+'</p>'
 }
 h+=feedback();
 h+='<div class="bottom-actions"><button class="btn-primary" data-action="check">Check answer</button>'+(state.feedback&&state.feedback.ok?'<button class="btn-next" data-action="next">'+(num===n?'Next step →':'Next exercise →')+'</button>':'')+'</div></div></section>';
 return h
}
function feedback(){if(!state.feedback)return '';return '<div class="result '+(state.feedback.ok?'correct':'incorrect')+'" role="status"><strong>'+(state.feedback.ok?'✓ Correct!':'Not quite — try again.')+'</strong><p>'+E(state.feedback.message)+'</p></div>'}
function sequence(g){
 return '<section class="lesson-panel"><div class="lesson-kicker">STEP 4 OF 5 · Organise</div><h2>Put the paragraphs in order.</h2><p class="lesson-description">Use the <strong>↑</strong> and <strong>↓</strong> arrows to arrange the four extracts. You should end up with a clear introduction, development and conclusion.</p>'+exampleBox(g,3)+'<div class="exercise-card"><div class="exercise-title"><span class="exercise-count">EXERCISE 1 OF 1</span><strong>YOUR TURN</strong></div><p class="exercise-instruction">Move the extracts into the correct order. Then press <strong>Check order</strong>.</p><div class="sortable-list">'+state.order.map((v,i)=>'<div class="sortable-item"><span class="position">'+(i+1)+'</span><p>'+E(g.order[v])+'</p><div class="order-controls"><button data-action="move" data-pos="'+i+'" data-dir="-1" '+(i===0?'disabled':'')+' aria-label="Move extract '+(i+1)+' up">↑</button><button data-action="move" data-pos="'+i+'" data-dir="1" '+(i===3?'disabled':'')+' aria-label="Move extract '+(i+1)+' down">↓</button></div></div>').join('')+'</div>'+feedback()+'<div class="bottom-actions"><button class="btn-primary" data-action="checkorder">Check order</button>'+(state.feedback&&state.feedback.ok?'<button class="btn-next" data-action="write">Next step: write →</button>':'')+'</div></div></section>'
}
function writer(g){
 const text=saved.drafts[g.id]||'',n=wordcount(text),min=220,max=260;
 return '<section class="lesson-panel"><div class="lesson-kicker">STEP 5 OF 5 · Writing</div><h2>Now write your text.</h2><p class="lesson-description">You have practised the language and structure. Now complete the writing task below.</p>'+taskBox(g,true)+exampleBox(g,4)+'<div class="write-card"><div class="exercise-title"><span class="exercise-count">FINAL TASK</span><strong>YOUR TURN</strong></div><p class="exercise-instruction">Write '+E(g.words)+' words. Use the four-part plan to organise your ideas. When you finish, check your work.</p><div class="writing-plan"><strong>PARAGRAPH PLAN</strong><ol>'+g.outline.map(x=>'<li>'+E(x)+'</li>').join('')+'</ol></div><label class="draft-label" for="draft">Write your answer here</label><textarea id="draft" class="draft" spellcheck="true" placeholder="Write your introduction here. Your work saves automatically in this browser.">'+E(text)+'</textarea><div class="draft-footer"><span>Your work is saved on this browser.</span><strong id="word-total">'+n+' words</strong></div><div class="bottom-actions"><button class="btn-primary" data-action="review">'+(state.showChecklist?'Hide checklist':'Review my writing')+'</button><button class="btn-secondary" data-action="copy">Copy text</button><button class="btn-secondary" data-action="download">Download text</button></div>'+(state.message?'<div class="notice" role="status">'+E(state.message)+'</div>':'')+(state.showChecklist?'<section class="selfcheck"><h3>Check before you submit</h3><p>Tick each point once you have checked it in your own text.</p>'+g.checks.map(x=>'<label><input type="checkbox"> '+E(x)+'</label>').join('')+'<p class="check-note">Your teacher will evaluate the finished text. A word counter cannot assess your writing quality.</p></section>':'')+'</div></section>'
}
function reference(g){
 const r=references[g.id];
 return '<section class="help-page"><button class="back-link" data-action="back-to-lesson">← Back to the exercises</button><div class="lesson-kicker">'+E(g.code)+' · OPTIONAL SUPPORT</div><h2>Writing help: '+E(g.name)+'</h2><p>Use this reference if you get stuck. You do not need to read it before starting the exercises.</p><div class="help-grid"><section class="help-sheet"><h3>Example text</h3>'+sampleModel(g)+'</section><div class="help-side"><section class="help-box"><h3>Paragraph plan</h3><ol>'+g.outline.map(x=>'<li>'+E(x)+'</li>').join('')+'</ol></section><section class="help-box"><h3>Useful expressions</h3><ul>'+g.bank.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul></section><section class="help-box"><h3>Before you write</h3><ul>'+g.checks.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul></section></div></div><div class="help-bottom"><button class="btn-primary" data-action="back-to-lesson">Back to the exercises →</button></div></section>'
}
function lesson(g){
 return '<main class="site container study" style="--accent:'+g.accent+';--pale:'+g.pale+'"><div class="study-top"><button class="back-link" data-action="home">← All writing types</button><span class="unit-reference">ON SCREEN C1 · '+E(g.code)+'</span></div><div class="study-header"><div><h1>'+E(g.name)+'</h1><p>'+E(g.subtitle)+'</p></div><div class="progress-mini">'+progress(g)+'</div></div>'+(state.guide?'':'<div class="stepbar">'+stepper()+'</div>')+(state.guide?reference(g):'<div class="study-layout"><div class="study-main">'+(state.step===3?sequence(g):state.step===4?writer(g):question(g))+'</div><aside class="study-aside"><div class="support-head"><span class="support-icon">?</span><h3>Need help?</h3></div><p>Read the example first. Then complete one exercise and check your answer.</p><button class="help-button" data-action="guide">See example &amp; useful phrases →</button><div class="aside-line"></div><strong>In this lesson</strong><ol><li>Read the task</li><li>Analyse a model</li><li>Practise language</li><li>Put the text in order</li><li>Write your own</li></ol><small>Based on On Screen C1 · '+g.code+'.</small></aside></div>')+'</main>'
}
function render(){const g=chapter();app.innerHTML=g?lesson(g):home()}
function check(){
 const g=chapter(),idx=startAt[state.step]+state.q,t=g.tasks[idx];
 if(t.type==='choice'){
  if(state.selected<0){state.feedback={ok:false,message:'Choose an answer before checking.'};render();return}
  if(state.selected===t.answer){state.feedback={ok:true,message:t.why};pass(g,'q'+idx)}else{
    state.tries++;state.feedback={ok:false,message:state.tries>=2?'The best answer is '+String.fromCharCode(65+t.answer)+'. '+t.why:'Look again at the example and the task. '+t.why}
  }
 }else{
  if(!state.typed.trim()){state.feedback={ok:false,message:'Type the missing word or phrase before checking.'};render();return}
  const answers=[t.expected].concat(t.accept||[]);
  const ok=answers.some(a=>clean(a)===clean(state.typed));
  if(ok){state.feedback={ok:true,message:t.why};pass(g,'q'+idx)}else{
   state.tries++;state.feedback={ok:false,message:state.tries>=2?'Suggested answer: '+t.expected+'. '+t.why:'Try again. Hint: '+t.hint}
  }
 }
 render();
}
function checkorder(){
 const g=chapter(),ok=state.order.every((v,i)=>v===i);
 if(ok){state.feedback={ok:true,message:g.orderWhy};pass(g,'order')}else{state.tries++;state.feedback={ok:false,message:state.tries>=2?'The suggested order is: opening → main idea → development → conclusion. '+g.orderWhy:'Start with the sentence that introduces the topic. Then build towards the conclusion.'}}
 render();
}
function next(){
 if(state.q+1<stepLengths[state.step])link(state.id,state.step,state.q+1);
 else link(state.id,state.step+1,0)
}
function download(){
 const g=chapter(),content=saved.drafts[g.id]||'';
 if(!content.trim()){state.message='Write your text first.';render();return}
 const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='C1-OnScreen-'+g.code+'-writing.txt';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
 state.message='Your draft was downloaded.';render()
}
app.addEventListener('click',ev=>{
 const btn=ev.target.closest('[data-action]');if(!btn)return;
 const action=btn.dataset.action;
 if(action==='home'){link(null);return}
 if(action==='open'){link(btn.dataset.id,0,0);return}
 if(action==='step'){link(state.id,+btn.dataset.step,0);return}
 if(action==='guide'){returnTo={id:state.id,step:state.step,q:state.q};link(state.id,'guide');return}
 if(action==='back-to-lesson'){link(state.id,returnTo.id===state.id?returnTo.step:0,returnTo.id===state.id?returnTo.q:0);return}
 if(action==='select'){state.selected=+btn.dataset.value;state.feedback=null;render();return}
 if(action==='check'){check();return}
 if(action==='next'){next();return}
 if(action==='move'){
  const pos=+btn.dataset.pos,to=pos+(+btn.dataset.dir);
  if(to<0||to>=4)return;
  const temp=state.order[pos];state.order[pos]=state.order[to];state.order[to]=temp;state.feedback=null;render();return;
 }
 if(action==='checkorder'){checkorder();return}
 if(action==='write'){link(state.id,4,0);return}
 if(action==='review'){state.showChecklist=!state.showChecklist;render();return}
 if(action==='download'){download();return}
 if(action==='copy'){
  const s=saved.drafts[state.id]||'';
  if(!s.trim()){state.message='Write your text first.';render();return}
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(s).then(()=>{state.message='Text copied.';render()}).catch(()=>{state.message='Use Ctrl+C or Cmd+C to copy your draft.';render()})
  }else{state.message='Use Ctrl+C or Cmd+C to copy your draft.';render()}
 }
});
app.addEventListener('input',ev=>{
 if(ev.target.id==='answer'){state.typed=ev.target.value}
 if(ev.target.id==='draft'){
  saved.drafts[state.id]=ev.target.value;save();
  const total=document.getElementById('word-total');
  if(total)total.textContent=wordcount(ev.target.value)+' words';
 }
});
window.addEventListener('hashchange',parse);
parse();
})();
