
(function(){
'use strict';
var DATA=window.ONSCREEN_MODULES||[];
var BOOK=window.ONSCREEN_BOOK||{};
var REFERENCES=window.ONSCREEN_REFERENCES||{};
var STORAGE='mc-onscreen-writing-lab-v1';
var db={solved:{},drafts:{}};
try{var parsed=JSON.parse(localStorage.getItem(STORAGE)||'{}');if(parsed&&typeof parsed==='object'){db.solved=parsed.solved||{};db.drafts=parsed.drafts||{}}}catch(e){}
var app=document.getElementById('app');
var state={id:null,stage:0,quiz:0,selected:null,typed:'',checked:null,order:[2,0,3,1],source:false,checklist:false,toast:'',guide:false};
var STAGES=[['Explore','Comprende'],['Analyse','Analiza'],['Language','Practica'],['Structure','Organiza'],['Write','Escribe']];
var STARTS=[0,2,5];
var COUNTS=[2,3,3];
function esc(s){return String(s===null||s===undefined?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function normalize(s){return String(s||'').toLowerCase().replace(/[‘’]/g,"'").normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function store(){try{localStorage.setItem(STORAGE,JSON.stringify(db))}catch(e){}}
function byId(id){for(var i=0;i<DATA.length;i++){if(DATA[i].id===id)return DATA[i]}return null}
function current(){return byId(state.id)}
function mark(k){db.solved[state.id+':'+k]=true;store()}
function completed(g){var n=0;for(var i=0;i<8;i++){if(db.solved[g.id+':q'+i])n++}if(db.solved[g.id+':order'])n++;return n}
function setRoute(id,stage,quiz){var hash=id?'#/'+id+'/'+(stage==='guide'?'guide':(stage||0)+'/'+(quiz||0)):'#home';if(location.hash===hash){loadRoute()}else location.hash=hash;window.scrollTo({top:0,behavior:'smooth'})}
function loadRoute(){var h=location.hash;var m=h.match(/^#\/([a-z]+)\/([0-4])\/([0-9]+)$/);var guide=h.match(/^#\/([a-z]+)\/guide$/);var id=m?m[1]:(guide?guide[1]:null);state.id=id&&byId(id)?id:null;state.guide=!!(guide&&state.id);state.stage=m?Number(m[2]):0;state.quiz=m?Number(m[3]):0;state.quiz=Math.max(0,Math.min(state.quiz,COUNTS[state.stage]!==undefined?COUNTS[state.stage]-1:0));state.selected=null;state.typed='';state.checked=null;state.order=[2,0,3,1];state.source=false;state.checklist=false;state.toast='';render()}
function home(){
var cards=DATA.map(function(g){return '<button class="genre-card" data-action="open" data-id="'+g.id+'" style="--card-accent:'+g.accent+';--card-pale:'+g.pale+'"><div class="card-top"><span>MODULE '+g.code+' · PAGES '+g.pages+'</span><span class="card-symbol">'+esc(g.symbol)+'</span></div><h3 class="card-title">'+esc(g.name)+'</h3><p class="card-sub">'+esc(g.subtitle)+'</p><div class="card-foot"><span>'+completed(g)+'/9 practice tasks completed</span><span class="pill-arrow">›</span></div></button>'}).join('');
return '<main class="container"><section class="hero"><div><div class="eyebrow">On Screen C1 · Writing workshop</div><h1>The book.<br><i>Reimagined.</i></h1><p class="desc">Las actividades de writing de <strong>On Screen C1</strong>, adaptadas paso a paso: analiza la consigna, estudia el modelo, practica el lenguaje y escribe tu propia versión.</p><div class="hero-row"><button class="primary" data-action="scroll">Elegir unidad →</button><button class="secondary" data-action="showbook">Consultar el libro original</button></div></div><div class="hero-art" aria-hidden="true"><div class="sheet"><b>Write<br>with purpose.</b><div class="line"></div><div class="line"></div><div class="line"></div><div class="line"></div></div><div class="hero-number">8</div><span class="seal">8 modules · 1F–8F<br>One writing studio</span></div></section><section id="module-grid"><div class="section-head"><div><div class="eyebrow">The writing collection</div><h2>Start with your book.</h2></div><p>Elige la unidad que estás trabajando. Todos los retos están contextualizados en la sección original del libro.</p></div><div class="cards">'+cards+'</div></section><section class="flow"><div class="section-head"><div><div class="eyebrow">A guided path</div><h2>From the rubric to your text.</h2></div></div><div class="flow-list">'+[['01','Understand','Identifica destinatario, propósito y contenido obligatorio.'],['02','Analyse','Reconoce qué hace eficaz un modelo de texto.'],['03','Practise','Elige y completa el lenguaje útil de esa unidad.'],['04','Write','Ordena las ideas y redacta con una guía.']].map(function(a){return '<div class="flow-item"><span class="num">'+a[0]+'</span><div><h3>'+a[1]+'</h3><p>'+a[2]+'</p></div></div>'}).join('')+'</div></section></main>'
}
function flag(g){return 'style="--accent:'+g.accent+';--pale:'+g.pale+'"'}
function bar(g){var n=completed(g);return '<div class="progress-wrap"><small>Learning progress</small><strong>'+n+' / 9</strong><div class="track" role="progressbar" aria-valuenow="'+n+'" aria-valuemax="9"><span style="width:'+(100*n/9)+'%"></span></div></div>'}
function stepTabs(){return '<nav class="stages" aria-label="Writing practice stages"><button class="stage '+(state.guide?'current':'')+'" data-action="guide" '+(state.guide?'aria-current="step"':'')+'><span>✦</span>Visual guide</button>'+STAGES.map(function(a,i){return '<button class="stage '+(!state.guide&&i===state.stage?'current':'')+'" data-action="stage" data-stage="'+i+'" '+(!state.guide&&i===state.stage?'aria-current="step"':'')+'><span>'+(i+1)+'</span>'+a[1]+'</button>'}).join('')+'</nav>'}
function rail(g){return '<aside class="rail"><div class="eyebrow">Your writing coach</div><h3>Keep it focused.</h3><p>'+esc(g.coach)+'</p><button class="mini guide-rail-link" data-action="guide">✦ Ver reference cards</button><details><summary>Useful language bank</summary><ul>'+g.bank.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></details><details><summary>Writing structure</summary><ol>'+g.outline.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol></details><div style="border-top:1px solid #D7D1E6;margin-top:19px;padding-top:16px"><strong style="font-size:13px">📖 On Screen · '+g.code+'</strong><p>Student’s Book, pp. '+g.pages+'</p><button class="mini" data-action="showbook">Abrir PDF original ↗</button><p><small>El PDF se abre desde tu Drive. Los alumnos necesitarán tener permiso para acceder.</small></p></div></aside>'}
function facts(g){return '<div class="fact-row">'+[['READER',g.reader],['PURPOSE',g.purpose],['REGISTER',g.register]].map(function(a){return '<div class="fact"><small>'+a[0]+'</small><strong>'+esc(a[1])+'</strong></div>'}).join('')+'</div>'}
function info(g){return '<div class="instruction">'+esc(g.intro)+'</div>'}
function qCounter(count,q){return '<div class="qcounter">'+Array.from({length:count},function(_,i){return '<span class="'+(i===q?'current':i<q?'done':'')+'"></span>'}).join('')+'<strong>Question '+(q+1)+' of '+count+'</strong></div>'}
function fb(){if(!state.checked)return '';var o=state.checked;return '<div class="feedback '+(o.ok?'':'wrong')+'" role="status"><strong>'+(o.ok?'✓ Correct — well done.':'↻ Check the reasoning.')+'</strong><p>'+esc(o.text)+'</p></div>'}
function actionRow(check,last){return '<div class="actrow"><button class="primary" data-action="'+check+'">Check answer</button>'+(state.checked?'<button class="secondary" data-action="nextquiz">'+(last?'Next stage →':'Next question →')+'</button>':'')+'</div>'}
function question(g){
var index=STARTS[state.stage]+state.quiz,t=g.tasks[index],count=COUNTS[state.stage],step=STAGES[state.stage];
var title=state.stage===0?'Read the rubric closely.':state.stage===1?'Study the model decisions.':'Make your language work.';
var description=state.stage===0?'Understand exactly what the task asks you to do.':state.stage===1?'Analyse organisation, development and communicative impact.':'Choose language for its meaning, tone and accuracy.';
var html='<div class="kicker">'+g.code+' · '+step[0]+'</div><h2>'+title+'</h2><p class="lead">'+description+'</p>';
if(state.stage===0)html+=facts(g)+info(g);else if(state.quiz===0)html+=info(g);
html+=qCounter(count,state.quiz)+'<div class="question"><small class="sub">'+esc(t.tag)+'</small><h3>'+esc(t.prompt)+'</h3>';
if(t.context)html+='<p class="context">'+esc(t.context)+'</p>';
if(t.type==='choice'){
html+='<div class="options" role="group" aria-label="Choose an answer">'+t.options.map(function(opt,i){return '<button class="option '+(state.selected===i?'selected':'')+'" aria-pressed="'+(state.selected===i?'true':'false')+'" data-action="select" data-i="'+i+'"><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(opt)+'</span></button>'}).join('')+'</div>';
}else{
html+='<div class="inline-sentence">'+esc(t.prefix)+' <mark>________</mark> '+esc(t.suffix)+'</div><label class="sr-only" for="gapAnswer">Your answer</label><input id="gapAnswer" class="answer" type="text" autocomplete="off" spellcheck="false" placeholder="Type the missing expression…" value="'+esc(state.typed)+'"><p class="hint">Hint: '+esc(t.hint)+'</p>';
}
html+=fb()+actionRow('check',state.quiz===count-1)+'</div>';
return html
}
function structure(g){
if(!state.order||state.order.length!==4)state.order=[2,0,3,1];
return '<div class="kicker">'+g.code+' · Structure</div><h2>Put the ideas in order.</h2><p class="lead">Utiliza las flechas para colocar los fragmentos en el orden más coherente.</p><div class="instruction"><strong>Book connection:</strong> '+esc(g.orderWhy)+'</div><div class="stepsbox">'+state.order.map(function(idx,i){return '<div class="segment"><span class="order-num">'+(i+1)+'</span><p>'+esc(g.order[idx])+'</p><div class="move"><button data-action="move" data-pos="'+i+'" data-dir="-1" aria-label="Move item '+(i+1)+' up" '+(i===0?'disabled':'')+'>↑</button><button data-action="move" data-pos="'+i+'" data-dir="1" aria-label="Move item '+(i+1)+' down" '+(i===3?'disabled':'')+'>↓</button></div></div>'}).join('')+'</div>'+fb()+'<div class="actrow"><button class="primary" data-action="checkorder">Check sequence</button>'+(state.checked?'<button class="secondary" data-action="gowrite">Go to writing →</button>':'')+'</div>'
}
function drafting(g){
var draft=db.drafts[g.id]||'',n=wordCount(draft);
return '<div class="kicker">'+g.code+' · Your writing task</div><h2>Now write your own.</h2><p class="lead">Aplica lo aprendido a la tarea del libro. Redacta y revisa antes de comparar tu trabajo con el modelo original.</p><section class="writing-prompt"><span class="kicker">Adapted from On Screen '+g.code+'</span><h3>'+esc(g.taskTitle)+'</h3><p>'+esc(g.task)+'</p><ul>'+g.requirements.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><span class="word">'+g.words+' words</span></section><h3 style="font-size:16px;margin:17px 0 11px">A useful four-part plan</h3><div class="roadmap">'+g.outline.map(function(x,i){return '<div class="road"><span>STEP 0'+(i+1)+'</span>'+esc(x)+'</div>'}).join('')+'</div><label for="draftArea" style="font-weight:850;font-size:14px">Your draft</label><textarea id="draftArea" class="editor" placeholder="Begin writing here. Your work is saved on this browser automatically.">'+esc(draft)+'</textarea><div class="editor-meta"><span>Autosaved on this device</span><strong id="wordcount">'+n+' words</strong></div><div class="actrow"><button class="primary" data-action="checklist">'+(state.checklist?'Hide self-assessment':'Check my writing')+'</button><button class="secondary" data-action="copy">Copy text</button><button class="secondary" data-action="download">Download .txt</button></div>'+(state.toast?'<p class="toast" role="status">'+esc(state.toast)+'</p>':'')+(state.checklist?'<div class="review-list"><h3>Self-assessment · C1.2</h3>'+g.checks.map(function(x){return '<label><input type="checkbox">'+esc(x)+'</label>'}).join('')+'</div>':'')+'<div class="source-banner"><div><strong>Compare with the textbook model</strong><small>On Screen C1 · '+g.code+' · pp. '+g.pages+'</small></div><button class="mini" data-action="showbook">Open original PDF ↗</button></div><p class="notice">Closed exercises are self-correcting. Open writing is assessed using the task checklist and teacher feedback; no automatic grade is invented.</p>'
}
function bookDialog(g){
var pages=g?g.pages:'See sections 1F–8F';
return '<div class="book-panel" data-action="closearea"><section class="book-dialog" role="dialog" aria-modal="true" aria-label="On Screen original textbook PDF"><div class="dialog-head"><div><h2>Original textbook · On Screen C1</h2><p>'+esc(g?g.code+' · Student’s Book, pp. '+pages:'Student’s Book · Writing sections 1F–8F')+'</p></div><button data-action="closebook" aria-label="Close book viewer">✕ Close</button></div><iframe loading="lazy" src="'+esc(BOOK.embed)+'" title="Original On Screen C1 Student Book PDF"></iframe><div class="book-bottom"><a href="'+esc(BOOK.url)+'" target="_blank" rel="noopener noreferrer">↗ Open original PDF in Google Drive</a><span>Desplázate hasta las páginas '+esc(pages)+'. Solo podrán verlo las cuentas con permiso sobre el archivo.</span></div></section></div>'
}

function marked(text,phrase){
var safe=esc(text),key=esc(phrase||'');
if(!key||safe.indexOf(key)<0)return safe;
return safe.replace(key,'<mark class="model-highlight">'+key+'</mark>');
}
function referenceGuide(g){
var r=REFERENCES[g.id];
if(!r)return '<section class="worksheet"><h2>Reference cards</h2><p>Reference cards are unavailable.</p><button class="primary" data-action="stage" data-stage="0">Start practice →</button></section>';
var sample=r.text.map(function(p,i){
return '<section class="sample-paragraph"><div class="sample-note">'+esc(p.label)+'</div><p>'+marked(p.text,p.highlight)+'</p></section>';
}).join('');
var diagram=g.outline.map(function(item,i){return '<div class="diagram-row"><span class="diagram-number">'+String(i+1).padStart(2,'0')+'</span><span class="diagram-line"></span><strong>'+esc(item)+'</strong></div>'}).join('');
var bank=g.bank.map(function(item,i){return '<div class="phrase-line"><span>'+(i+1<10?'0'+(i+1):i+1)+'</span><strong>'+esc(item)+'</strong></div>'}).join('');
var checks=g.checks.map(function(item){return '<li><span class="check-ring">✓</span><span>'+esc(item)+'</span></li>'}).join('');
return '<div class="ref-screen"><header class="reference-intro"><div><div class="eyebrow">01 / Visual reference guide</div><h2>See the writing.<br><em>Then write yours.</em></h2><p>Una referencia visual antes de empezar. Cinco tarjetas, un ejemplo creado para esta práctica y un camino claro hacia el writing final.</p></div><div class="reference-meta"><div class="ref-stamp">C1.2</div><span>ON SCREEN · '+esc(g.code)+'</span><small>Student’s Book pp. '+esc(g.pages)+'</small></div></header>'
+'<div class="reference-fact">'+facts(g)+'</div>'
+'<div class="ref-main-grid"><article class="reference-paper-card"><div class="ref-card-topline"><span>01 — MODEL ANATOMY</span><span>✦ ORIGINAL EXAMPLE</span></div><div class="reference-sheet"><div class="paper-top"><span class="paper-dots"><i></i><i></i><i></i></span><strong>'+esc(r.type)+'</strong><span>01 / 04</span></div><div class="paper-inside"><small>ILLUSTRATIVE EXTRACT · NOT A FULL EXAM ANSWER</small><h3>'+esc(r.title)+'</h3>'+sample+'<div class="paper-footer"><span>MISS C · WRITING STUDIO</span><span>'+esc(g.code)+' · '+esc(g.pages)+'</span></div></div></div><div class="paper-caption">Original teaching mock-up · expressions are highlighted to show their function.</div></article>'
+'<article class="ref-side-structure"><div class="ref-number">02 — STRUCTURE CARD</div><span class="ref-glyph">↳</span><h3>The paragraph map.</h3><p>Follow this route to keep your writing clear and organised.</p><div class="diagram">'+diagram+'</div><div class="mini-rule"><strong>Reader</strong><span>'+esc(g.reader)+'</span></div><div class="mini-rule"><strong>Register</strong><span>'+esc(g.register)+'</span></div></article></div>'
+'<div class="ref-cards-grid"><article class="ref-card ref-vocab"><div class="ref-number">03 — USEFUL LANGUAGE</div><span class="ref-glyph">“</span><h3>Say it like C1.</h3><p>Useful expressions for this text type.</p><div class="phrases">'+bank+'</div></article>'
+'<article class="ref-card ref-checklist"><div class="ref-number">04 — FINAL CHECKLIST</div><span class="ref-glyph">✓</span><h3>Before you submit.</h3><p>Five things that make your writing more effective.</p><ul class="reference-checks">'+checks+'</ul></article>'
+'<article class="ref-card ref-tip"><div class="ref-number">05 — EXAM TIP</div><span class="ref-glyph">↗</span><h3>Upgrade your answer.</h3><p><strong>Watch out for:</strong> '+esc(r.mistake)+'</p><div class="bad-example"><small>TOO BASIC / NOT QUITE RIGHT</small><span>'+esc(r.weak)+'</span></div><div class="good-example"><small>BETTER C1 CHOICE</small><span>'+esc(r.strong)+'</span></div><p class="tip-rule">'+esc(r.remedy)+'</p></article></div>'
+'<div class="ref-end"><div><strong>Ready to put this into practice?</strong><span>'+esc(g.intro)+'</span></div><div class="ref-actions"><button class="secondary" data-action="showbook">Open book PDF ↗</button><button class="primary" data-action="stage" data-stage="0">Start guided practice →</button></div></div></div>';
}

function lab(g){
var stageHtml=state.guide?referenceGuide(g):state.stage===4?drafting(g):state.stage===3?structure(g):question(g);
return '<main class="container lab" '+flag(g)+'><button class="back" data-action="home">← &nbsp; Back to all writing units</button><div class="lab-head"><div><span class="chapter">On Screen C1 · '+g.code+' · Student’s Book pp. '+g.pages+'</span><h1>'+esc(g.name)+'<em>.</em></h1><p>'+esc(g.subtitle)+'</p></div>'+bar(g)+'</div>'+stepTabs()+(state.guide?'<div class="reference-full">'+stageHtml+'</div>':'<div class="lab-cols"><section class="worksheet" aria-live="polite">'+stageHtml+'</section>'+rail(g)+'</div>')+'</main>'
}
function render(){
var g=current();
app.innerHTML=(g?lab(g):home())+(state.source?bookDialog(g):'');
}
function wordCount(txt){return txt.trim()?txt.trim().split(/\s+/).length:0}
function checkQuestion(){
var g=current(),ix=STARTS[state.stage]+state.quiz,t=g.tasks[ix];
if(t.type==='choice'){
if(state.selected===null){state.checked={ok:false,text:'Choose one of the answers before checking.'}}else{
var ok=state.selected===t.answer;state.checked={ok:ok,text:(ok?'':('The best answer is '+String.fromCharCode(65+t.answer)+'. '))+t.why};if(ok)mark('q'+ix)}
}else{
var valid=[t.expected].concat(t.accept||[]).some(function(a){return normalize(a)===normalize(state.typed)});
if(!state.typed.trim()){state.checked={ok:false,text:'Complete the missing expression first.'}}
else{state.checked={ok:valid,text:(valid?'':('Suggested expression: '+t.expected+'. '))+t.why};if(valid)mark('q'+ix)}
}
render()
}
function checkOrder(){var g=current(),ok=state.order.every(function(x,i){return x===i});state.checked={ok:ok,text:(ok?'Correct sequence. ':'The recommended order is introduction → development → contrast or result → conclusion. ')+g.orderWhy};if(ok)mark('order');render()}
function navigateNext(){
var count=COUNTS[state.stage];if(state.quiz+1<count){setRoute(state.id,state.stage,state.quiz+1)}else{setRoute(state.id,state.stage+1,0)}
}
function download(){var g=current(),content=db.drafts[g.id]||'';if(!content.trim()){state.toast='Write something first.';render();return}
var u=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));var a=document.createElement('a');a.href=u;a.download='C1-OnScreen-'+g.code+'-writing.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},1000);state.toast='Your draft was downloaded.';render()}
app.addEventListener('click',function(ev){
var b=ev.target.closest('[data-action]');if(!b)return;
var a=b.dataset.action;
if(a==='scroll'){var el=document.getElementById('module-grid');if(el)el.scrollIntoView({behavior:'smooth'});return}
if(a==='open'){setRoute(b.dataset.id,'guide');return}
if(a==='guide'){setRoute(state.id,'guide');return}
if(a==='home'){setRoute(null);return}
if(a==='stage'){setRoute(state.id,+b.dataset.stage,0);return}
if(a==='select'){state.selected=+b.dataset.i;state.checked=null;render();return}
if(a==='check'){checkQuestion();return}
if(a==='nextquiz'){navigateNext();return}
if(a==='move'){var pos=+b.dataset.pos,to=pos+(+b.dataset.dir);if(to>=0&&to<4){var temp=state.order[pos];state.order[pos]=state.order[to];state.order[to]=temp;state.checked=null;render()}return}
if(a==='checkorder'){checkOrder();return}
if(a==='gowrite'){setRoute(state.id,4,0);return}
if(a==='showbook'){state.source=true;render();document.body.style.overflow='hidden';return}
if(a==='closebook'||a==='closearea'&&ev.target===b){state.source=false;document.body.style.overflow='';render();return}
if(a==='checklist'){state.checklist=!state.checklist;render();return}
if(a==='download'){download();return}
if(a==='copy'){var s=db.drafts[state.id]||'';if(!s.trim()){state.toast='Write something first.';render();return}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){state.toast='Text copied.';render()}).catch(function(){state.toast='Copy unavailable; please select your text manually.';render()})}else{state.toast='Copy unavailable; please select your text manually.';render()}return}
});
app.addEventListener('input',function(ev){
if(ev.target.id==='gapAnswer'){state.typed=ev.target.value;return}
if(ev.target.id==='draftArea'){db.drafts[state.id]=ev.target.value;store();var c=document.getElementById('wordcount');if(c)c.textContent=wordCount(ev.target.value)+' words';return}
});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&state.source){state.source=false;document.body.style.overflow='';render()}});
window.addEventListener('hashchange',loadRoute);
loadRoute();
})();
