/* VoxCtrl Keys demo (keys.html): renders the phone from the audio clock, so play, pause,
   seeking and the chapter buttons all stay in sync. Timings are in seconds.
   What it shows follows VoxCtrl Keys 0.49.0: tap the mic to dictate, hold it (0.4 s) to talk
   to the agent, lift to send. See docs/ui.md and docs/agent.md in JRufer/voxctrl-keys. */
(function(){
if(!document.getElementById('vkAudio'))return;

const $=id=>document.getElementById(id);
const A=$('vkAudio'), DUR=62.7, DTXT='1:02', AGENT='Hermes';

/* ---- The script ---------------------------------------------------------- */
// The recordings: [start, end, loudness in % every 0.05 s], as heard in the soundtrack.
const LEVELS=[[1.0,[0,0,0,0,0,0,2,34,81,88,43,31,44,73,67,68,62,64,49,67,32,30,62,99,84,31,74,85,80,46,26,57,61,27,19,57,44,36,44,48,43,33,26,21,17,12,7,27,57,38,43,69,76,49,22,3,6,47,10,25,16,4,51,46,6,18,17,24,46,51,33,28,44,36,19,29,18,11,22,19,4,13,38,44,26,16,2,12,13,3,2,18,34,14,34,50,52,40,33,21,16,10,9,12,5,2,2,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0]],[9.4,[0,0,0,0,0,0,1,52,77,73,91,81,75,65,31,23,8,72,15,31,26,3,77,44,24,73,67,63,37,31,53,39,36,28,20,5,33,58,41,14,58,91,100,47,3,21,12,7,46,20,12,34,54,54,47,23,34,45,39,21,14,11,4,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0]],[22.2,[0,0,0,0,0,0,11,74,96,57,48,100,77,86,46,51,74,80,68,67,64,62,40,35,28,34,16,5,10,8,2,1,1,0,0,0,0,0,0,0,0,0,0,0]],[29.6,[0,0,0,0,0,0,16,76,44,91,100,91,100,100,100,78,67,32,22,67,62,56,39,43,66,69,44,16,6,25,10,2,2,1,0,0,0,0,0,0,0,0,0,0]],[34.0,[0,0,0,0,0,0,12,71,32,4,96,95,85,57,100,100,80,89,74,42,42,52,23,20,15,54,55,40,8,7,33,57,45,36,27,22,19,9,1,1,1,1,0,0,0,0,0,0,0,0,0,0]],[53.2,[0,0,0,0,0,0,7,78,100,100,81,56,10,8,5,2,1,0,0,0,0,0,0,0]]];
// A tap starts and ends a dictation. A hold records for the agent from 0.4 s after the finger
// lands until it lifts. "yes" answers the rewrite with a tap, as the button says.
const HOLD=0.4, SETTLE=0.3;
const REC=[{s:1.0,e:7.2},{s:9.4,e:13.3,to:'agent',held:true},{s:22.2,e:24.4,to:'agent',held:true},
  {s:29.6,e:31.8},{s:34.0,e:36.6,to:'agent',held:true},{s:53.2,e:54.4,to:'agent'}]
  .map((r,i)=>({...r,levels:LEVELS[i][1]}));
// Where the finger goes: [down, up, target].
const FINGER=[...REC.flatMap(r=>r.held?[[r.s-HOLD,r.e,'pill',true]]:[[r.s,r.s+.16,'pill'],[r.e,r.e+.16,'pill']]),
  [56.3,56.46,'close'],[57.0,57.16,'kb'],[60.3,60.46,'dot']].sort((a,b)=>a[0]-b[0]);

const N1=[[1.3,'Hi'],[1.48,'Sam,'],[1.98,'the'],[2.04,'server'],[2.28,'is'],[2.54,'up'],[2.7,'and'],[2.88,'running.'],[3.38,'You'],[3.46,'asked'],[3.74,'which'],[3.96,'speech'],[4.2,'engines'],[4.62,'it'],[4.86,'supports.'],[5.58,'It'],[5.66,'runs']];
const N4=[[29.9,'Let'],[30.04,'me'],[30.14,'know'],[30.3,'which'],[30.48,'one'],[30.62,'you'],[30.74,'want.']];
const T1=N1.map(w=>w[1]).join(' '), T4=N4.map(w=>w[1]).join(' ');
const TYPED='whisper.cpp, Moonshine and Parakeet TDT.';
const FORMAL='Hello Sam, the server is up and running. You asked which speech engines it supports: it runs whisper.cpp, Moonshine and Parakeet TDT. Please let me know which one you would prefer.';
const ANSWER='VoxCtrl runs three speech engines: whisper.cpp, Moonshine and Parakeet TDT.';
const TOOL='terminal: grep -ri "engine" voxctrl/README.md';
const SWIPES=[{s:57.8,e:58.6,c:58.65,k:'thank',w:' Thank',sug:['thanks','Thank','thank']},{s:59.1,e:59.8,c:59.85,k:'you',w:' you',sug:['your','you','yo']}];
const SAY=[[9.7,13.0,'Hermes, which speech engines can VoxCtrl run?'],[22.5,24.1,'Write that into my message.'],
  [34.3,36.3,'Make my whole message more formal.'],[53.5,54.2,'Yes.']];
// Only while no panel is up: the panel says what to do itself.
const CALL=[[0.2,2.4,'Tap the mic to dictate'],[7.7,9.4,'Hold the mic to ask Hermes'],[9.4,12.7,'Keep holding while you talk'],[12.7,13.6,'Let go to send'],[56.5,57.7,'Or open the keyboard and swipe']];
const CHAPTERS=[0,7.6,21.3,32.2,56.3];
const TEXT_IN=26.6, REWRITE_IN=54.7, KB_OPEN=57.0, KB_DOT=60.3;

/** The agent's panel at [t], or null. Same titles, buttons and hints as the app's AgentPanel. */
function panelAt(t){
  if(t<13.6||t>=56.4) return null;
  const sent={title:'Sent to '+AGENT,stops:true}, working={title:AGENT+' is working',stops:true};
  if(t<13.9) return sent;
  if(t<15.4) return {...working,detail:t>=14.2?TOOL:''};
  if(t<21.3) return {title:AGENT,stops:true,text:stream(ANSWER,t,15.4,20.6)};
  if(t<24.7) return {title:AGENT,style:'good',text:ANSWER,hint:'Hold the mic to reply to '+AGENT,drain:[21.3,22.2]};
  if(t<24.95) return sent;
  if(t<TEXT_IN) return {title:AGENT+' is writing',stops:true,text:stream(TYPED,t,24.95,26.3)};
  if(t<36.9) return {title:'Typed from '+AGENT,style:'good',text:TYPED,hint:'Hold the mic to ask '+AGENT+' to change it',drain:[TEXT_IN,34.0]};
  if(t<37.1) return sent;
  if(t<38.4) return working;
  if(t<49.6) return {title:AGENT,stops:true,text:stream(FORMAL,t,38.4,48.9)};
  if(t<REWRITE_IN) return {title:'Rewrite from '+AGENT,style:'warn',text:FORMAL,hint:'Say yes to put it in your text, or no to keep yours.'};
  return {title:'Typed from '+AGENT,style:'good',text:FORMAL,hint:'Hold the mic to ask '+AGENT+' to change it',drain:[REWRITE_IN,99]};
}

/** What the microphone pill shows at [t]: one of the app's BarStates. */
function pillAt(t,panel){
  const rec=REC.find(r=>t>=r.s&&t<r.e);
  if(rec) return {state:'listening',rec,green:!!rec.to};
  if(REC.some(r=>t>=r.e&&t<r.e+SETTLE)) return {state:'finishing',label:'Finishing up'};
  if(panel&&panel.stops) return {state:'busy',label:AGENT+' is replying',green:true};
  if(panel&&panel.style==='warn') return {state:'confirm',label:'Tap, then say yes or no',green:true};
  return {state:'idle',label:'Tap to speak'};
}

/** The message in the text field at [t], as HTML. What is said to the agent never shows here. */
function fieldAt(t){
  const words=list=>list.filter(w=>t>=w[0]).map(w=>w[1]).join(' ');
  const live=w=>w?'<span class="live">'+esc(w)+'</span>':'';
  const typed=(txt,at)=>'<span'+(t<at+1.8?' class="ins"':'')+'>'+esc(txt)+'</span>';
  if(t<7.2+SETTLE) return live(words(N1));
  if(t<REWRITE_IN){
    let html=esc(T1);
    if(t>=TEXT_IN) html+=' '+typed(TYPED,TEXT_IN);
    if(t>=31.8+SETTLE) html+=' '+esc(T4);
    else if(t>=N4[0][0]) html+=' '+live(words(N4));
    return html;
  }
  let html=typed(FORMAL,REWRITE_IN);
  SWIPES.forEach(sw=>{if(t>=sw.c)html+=esc(sw.w)});
  return t>=KB_DOT?html+'.':html;
}

/* ---- Drawing -------------------------------------------------------------- */
const svg=(d,w)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const ICONS={
  idle:'<img src="assets/app_icon-96.webp" alt="">',
  listening:'<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor"/></svg>',
  confirm:svg('M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',2),
  finishing:'<i class="vk-spin"></i>'};
ICONS.busy=ICONS.listening;
const BACK=$('vkBack').innerHTML, DISCARD=svg('M6 6l12 12M18 6 6 18',1.7);
const SLOTS=18, wave=$('vkWave');
wave.innerHTML='<i></i>'.repeat(SLOTS);
const bars=[...wave.children], keys=[...document.querySelectorAll('#vkKb [data-k]')], keyOf=k=>keys.find(el=>el.dataset.k===k);
const clamp=x=>Math.max(0,Math.min(1,x));
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const stream=(txt,t,a,b)=>txt.slice(0,Math.ceil(txt.length*clamp((t-a)/(b-a))));
/** Sets markup only when it changed, so a running spinner or fade is not restarted every frame. */
const put=(el,html)=>{if(el.dataset.was!==html){el.innerHTML=html;el.dataset.was=html}};

/** Centre of [el] inside [box]; [fx] is how far across it, from 0 to 1. */
function centre(el,box,fx=.5){const b=box.getBoundingClientRect(),r=el.getBoundingClientRect();return [r.left-b.left+r.width*fx,r.top-b.top+r.height/2]}

/** Where a swipe has got to: its points so far, the last one being the finger. */
function swipeAt(sw,t){
  const pts=[...sw.k].map(k=>centre(keyOf(k),$('vkKb'))), upto=clamp((t-sw.s)/(sw.e-sw.s))*(pts.length-1), i=Math.floor(upto), u=upto-i;
  const path=pts.slice(0,i+1);
  if(u>0) path.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]);
  return {path,near:sw.k[Math.round(upto)]};
}

function drawPill(p,t){
  $('vkPill').className='vk-pill '+p.state+(p.green?' g':'');
  put($('vkIc'),ICONS[p.state]);
  const idle=p.state==='idle', rec=p.rec;
  $('vkTxt').hidden=!!rec; $('vkHold').hidden=!idle;
  if(!rec) $('vkLbl').textContent=p.label;
  wave.hidden=$('vkTime').hidden=!rec;
  $('vkStopTxt').hidden=p.state!=='busy';
  $('vkDot').hidden=!(idle||p.state==='confirm');
  put($('vkBack'),rec?DISCARD:BACK);
  if(!rec) return;
  $('vkTime').textContent=fmt(t-rec.s);
  // Fills from the left, then scrolls, a bar every 0.1 s.
  const n=Math.floor((t-rec.s)*10), first=Math.max(0,n-SLOTS);
  bars.forEach((b,i)=>{const k=first+i, v=k<n?Math.max(rec.levels[k*2]||0,rec.levels[k*2+1]||0)/100:0;
    b.style.height=(3+v*20)+'px'; b.classList.toggle('on',v>.04)});
}

function drawPanel(p,t){
  const el=$('vkPanel');
  el.hidden=!p;
  if(!p) return;
  el.className='vk-panel '+(p.style||'');
  $('vkPLabel').textContent=p.title; $('vkPBtn').textContent=p.stops?'Stop':'Close'; $('vkPX').hidden=!p.stops;
  $('vkTool').textContent=p.detail||''; $('vkPText').textContent=p.text||''; $('vkHint').textContent=p.hint||'';
  // The line drains for the 15 s reply window, and waits while a hold is recorded.
  $('vkDrain').style.transform='scaleX('+(p.drain?clamp(1-(Math.min(t,p.drain[1])-p.drain[0])/15):0)+')';
  $('vkDrain').parentNode.style.visibility=p.drain?'':'hidden';
}

function drawKeyboard(t){
  const on=t>=KB_OPEN, sw=SWIPES.filter(x=>t>=x.s).pop();
  $('vkKb').classList.toggle('on',on); $('vkKbBtn').classList.toggle('on',on);
  const done=SWIPES.filter(x=>t>=x.c).pop();
  [...$('vkSug').children].forEach((el,i)=>{el.textContent=done&&t<KB_DOT?done.sug[i]:''});
  const path=$('vkPath'), swiping=on&&sw&&t<sw.c+.35, at=swiping&&swipeAt(sw,t);
  keys.forEach(k=>k.classList.toggle('hit',(swiping&&t<sw.e&&k.dataset.k===at.near)||(k.dataset.k==='.'&&t>=KB_DOT&&t<KB_DOT+.16)));
  path.setAttribute('d',at?'M'+at.path.map(p=>p.join(' ')).join('L'):'');
  path.style.opacity=swiping&&t>=sw.e?clamp(1-(t-sw.e)/.4):1;
}

/** The finger: it lands, a hold fills the ring around it, and it stays down until it lifts. */
function drawFinger(t){
  const el=$('vkFinger'), sw=SWIPES.find(x=>t>=x.s-.2&&t<x.e+.2);
  let press=FINGER.find(f=>t>=f[0]-.3&&t<f[1]+.25), at=null;
  if(sw){press=[sw.s,sw.e,'swipe'];const p=swipeAt(sw,t).path,k=centre($('vkKb'),$('vkScreen'),0),top=k[1]-$('vkKb').offsetHeight/2,q=p[p.length-1];at=[k[0]+q[0],top+q[1]]}
  el.style.opacity=press?Math.min(clamp((t-press[0]+.3)/.2),clamp(1-(t-press[1])/.25)):0;
  if(!press) return;
  const [down,up,target,held]=press, isDown=t>=down&&t<up;
  if(!at) at=target==='pill'?centre($('vkPill'),$('vkScreen'),.68):centre(target==='close'?$('vkPBtn'):target==='kb'?$('vkKbBtn'):keyOf('.'),$('vkScreen'));
  // Closing the panel takes its button away; the finger lifts from where the button was.
  if(target==='close'&&$('vkPanel').hidden) at=drawFinger.last||at; else drawFinger.last=at;
  el.style.transform='translate('+at[0]+'px,'+(at[1]+4)+'px) scale('+(isDown?1:1.25)+')';
  el.classList.toggle('down',isDown);
  el.classList.toggle('held',!!held&&t>=down+HOLD&&t<up);
  $('vkRing').style.visibility=held&&isDown?'':'hidden';
  $('vkRing').style.strokeDashoffset=1-clamp((t-down)/HOLD);
}

function render(t){
  const panel=panelAt(t);
  put($('vkText'),fieldAt(t));
  drawPanel(panel,t);
  drawPill(pillAt(t,panel),t);
  drawKeyboard(t);
  // Android keeps the cursor in view when the keyboard grows.
  const doc=$('vkDoc'); doc.scrollTop=doc.scrollHeight;
  drawFinger(t);
  $('vkPill').classList.toggle('pressed',FINGER.some(f=>f[2]==='pill'&&t>=f[0]&&t<f[1]));
  const c=CALL.find(x=>t>=x[0]&&t<x[1]), co=$('vkCall');
  co.hidden=!c; if(c){co.textContent=c[2];co.classList.toggle('left',c[0]>50)}
  const s=SAY.find(x=>t>=x[0]&&t<x[1]);
  $('vkSub').hidden=!s; if(s) put($('vkSub'),'<em>You → '+AGENT+'</em>'+esc(s[2]));
  $('vkClock').textContent=t<40?'8:05':'8:06';
  const ch=CHAPTERS.filter(x=>t>=x).length-1;
  chapters.forEach((b,i)=>{b.classList.toggle('act',i===ch);if(i===ch)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  $('vkBarFill').style.width=(t/DUR*100)+'%';
  $('vkClockTxt').textContent=fmt(t)+' / '+DTXT;
  const sec=String(Math.round(t)), pr=$('vkProg');
  if(pr.getAttribute('aria-valuenow')!==sec){pr.setAttribute('aria-valuenow',sec);pr.setAttribute('aria-valuetext',fmt(t)+' of '+DTXT)}
}

/* ---- Playing --------------------------------------------------------------- */
const chapters=[...document.querySelectorAll('#vkCh button')];
let frame=0;
function loop(){render(A.currentTime);frame=A.paused?0:requestAnimationFrame(loop)}
function play(){A.play().then(()=>{$('vkPlay').hidden=true;if(!frame)loop()}).catch(()=>{})}
$('vkPlay').addEventListener('click',play);
$('vkPP').addEventListener('click',()=>A.paused?play():A.pause());
A.addEventListener('play',()=>{$('vkPPi').innerHTML='<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'});
A.addEventListener('pause',()=>{$('vkPPi').innerHTML='<path d="M8 5v14l11-7z"/>';render(A.currentTime)});
A.addEventListener('ended',()=>{$('vkPlay').hidden=false});
A.addEventListener('seeked',()=>render(A.currentTime));
// Seeking while paused draws one frame; draw again once the typing keyboard has slid open.
$('vkKb').addEventListener('transitionend',()=>render(A.currentTime));
const seek=t=>{A.currentTime=Math.max(0,Math.min(DUR-.1,t));render(A.currentTime)};
$('vkProg').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();seek((e.clientX-r.left)/r.width*DUR)});
$('vkProg').addEventListener('keydown',e=>{if(e.key==='ArrowRight')seek(A.currentTime+5);if(e.key==='ArrowLeft')seek(A.currentTime-5)});
chapters.forEach((b,i)=>b.addEventListener('click',()=>{seek(CHAPTERS[i]);if(A.paused)play()}));
render(4.6);

})();
