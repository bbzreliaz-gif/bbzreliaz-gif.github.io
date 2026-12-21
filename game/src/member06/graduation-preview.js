// Standalone test harness. Replace this file with the 01/07 host during integration.
import {createGraduation,renderStage,order,summarise} from './graduation.js';
import {renderReport,bindResultActions} from './graduation-report.js';
const $=s=>document.querySelector(s),art=f=>'./assets/images/'+f;
const scenarios=[
 [35,85,40,1,5,'hoodie','academic','textbook'],
 [75,50,75,0,4,'suit','delulu','laptop'],
 [62,60,55,3,3,'shirt','social','coffee'],
 [99,54,47,1,4,'hoodie','social','backpack'],
 [100,82,80,3,5,'suit','delulu','coffee'],
 // Real 04 partial result (0 cards, one sleep, 96 → 100) with a simulated lecture.
 [100,20,55,0,0,'hoodie','social',null]
];
function previewState(index){
 const [suspicion,academic,delulu,coffeeUsed,cardsCollected,clothing,cat,essential]=scenarios[index];
 return {playerName:'Nai Long',stats:{suspicion,academic,social:55,energy:index===5?0:67,delulu},
  outfit:{clothing,accessory:null,essential},
  progress:{currentChapter:4,unlockedChapters:[0,1,2,3,4],completedChapters:[0,1,2,3],campusStamps:['campus_entrance',cardsCollected===5?'library_survivor':'library_participant','business_lecture_survived']},
  library:{cardsCollected,coffeeUsed,sleepEpisodes:cardsCollected<5?1:0,completed:cardsCollected===5},
  businessSchool:{completed:true,answers:cat==='delulu'?['A','C','B']:cat==='academic'?['A','A','A']:['A','B','C'],categories:['academic',cat,cat],grades:(cat==='delulu'?'ACB':cat==='academic'?'AAA':'ABC').split('').map(choice=>({choice,source:'fixed'})),feedback:[]},inventory:essential?[essential]:[]};
}
const tour=window.member06Tour;
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let sound=false,audio,session,scene,version=0,releaseActions,locked=true;
const book=$('.g6-book'),main=$('.g6-main'),final=$('.g6-final');
let current,settled,initialMap=true;
const map=CampusMap.create({
 cue:play,
 asset:f=>art('member06/'+f),
 mapOpened(){tour?.pause(true);session?.setPaused(true);updateBar()},
 mapClosed(){tour?.pause(false);session?.setPaused(document.hidden);if(!settled&&initialMap){initialMap=false;scene?.destroy();begin().catch(previewError)}},
 describe(chapter,status){
  if(tour)return tour.describe(chapter,status);
  if(chapter===4)return;
  const info=summarise(current);
  const label=['', 'Disguise confirmed. You entered campus as '+info.player+'.',
   'Library record · '+info.cards+'/5 knowledge cards, '+info.coffee+' coffee break'+(info.coffee===1?'':'s')+' and '+info.sleep+' nap'+(info.sleep===1?'':'s')+'.',
   'Lecture record · '+info.answered+'/3 questions answered.'][chapter];
  const canReplay=chapter===2&&!info.libraryWin&&!settled;
  return {text:label+(canReplay?' Replay uses a five-card sample in this preview.':''),readOnly:!canReplay};
 },
 mapChapterSelected(chapter){
  if(tour)return tour.select(chapter);
  if(chapter===2&&!settled&&!summarise(current).libraryWin){
   const delta=(5-current.library.cardsCollected)*5;
   current={...current,library:{cardsCollected:5,completed:true,coffeeUsed:0,sleepEpisodes:0},
    stats:{...current.stats,academic:Math.min(100,current.stats.academic+delta),suspicion:Math.max(0,current.stats.suspicion-10)},
    progress:{...current.progress,campusStamps:current.progress.campusStamps.map(x=>x==='library_participant'?'library_survivor':x)}};
   map.update(current.progress);
   for(const list of [picker,$('#case')]){list.options[list.selectedIndex].textContent='Replay · '+current.stats.suspicion}
   if(!initialMap){
    initialMap=true;session?.destroy();session=null;block(true);setText(0);
    scene=renderStage($('.g6-scenery'),{state:current,art,notify:enter,baseImage:art('prologue-atlas.png'),still:true});
   }
   return false;
  }
  return chapter===4&&current.progress.unlockedChapters.includes(4);
 }
});
const modal=document.querySelector('.m6-map');
const bar=document.createElement('div');bar.className='g6-demobar';
bar.innerHTML='<label for="map-scenario">Preview</label><select id="map-scenario" aria-label="Preview scenario on map"></select>';
modal.append(bar);
const picker=bar.querySelector('select');
picker.innerHTML=$('#case').innerHTML;
const originalLabels=[...picker.options].map(o=>o.textContent);
function updateBar(){allowName();picker.selectedIndex=$('#case').selectedIndex;bar.hidden=!!tour||!!settled}
function showMap(){if(!locked||settled||initialMap)map.open(current.progress,settled)}
picker.onchange=()=>{
 $('#case').selectedIndex=picker.selectedIndex;
 resetAll(true).catch(previewError);updateBar();
};
$('#open-map').onclick=showMap;
const student=document.createElement('input');
student.setAttribute('aria-label','Name on student record');student.placeholder='Your name';student.maxLength=24;
student.autocomplete='off';student.spellcheck=false;student.className='g6-name';
student.oninput=()=>{if(initialMap&&!tour)current.playerName=student.value.trim()||'Nai Long'};
function allowName(){student.hidden=!initialMap||!!tour}
bar.prepend(student);

function setMotion(v){
 motion=v;document.body.classList.toggle('g6-no-motion',!motion);
 $('#motion').setAttribute('aria-pressed',String(motion));$('#motion').textContent='Motion '+(motion?'on':'off');
 scene?.setMotion(motion);map.setMotion(motion);
}
$('#motion').onclick=()=>setMotion(!motion);
setMotion(motion);
function play(event){
 if(!sound||!audio)return;
 const notes={unfold:[392,523],select:[659],stamp:[392,784],dress:[523,659,784],walk:[392,440,494,523,587,659,784],win:[523,659,784,1047,1318],exposed:[392,330,247],on:[660,880]}[event];
 notes?.forEach((n,i)=>{
  const v=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+i*(event==='walk'?.23:.13);
  v.type='sine';v.frequency.value=n;gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.058,start+.014);gain.gain.exponentialRampToValueAtTime(.0001,start+.51);v.connect(gain);gain.connect(audio.destination);v.start(start);v.stop(start+.54);
 });
}
$('#sound').onclick=()=>{
 if(!window.AudioContext)return;
 audio??=new AudioContext();audio.resume();sound=!sound;
 $('#sound').textContent=sound?'♫ Sound on':'♪ Sound off';
 $('#sound').setAttribute('aria-pressed',String(sound));play('on')
};
const captions=[
 ['THE GRADUATION','One day. Two academic challenges. Questionable qualifications. And somehow, a graduation.','Put on the cap →'],
 ['GRADUATION HALL','The gown fits. The cap stays on. Now for the hardest part — walking across the stage.','Walk on stage →'],
 ['GRADUATION HALL','The host unrolls the graduation list. Just one last check.','Collect your graduation certificate.']
];
function setText(i) {
 const [k,p,b]=captions[i];$('#kicker').textContent=k;$('#story').textContent=p;$('#next').textContent=b;
 $('#progress').querySelectorAll('i').forEach((dot,j)=>dot.classList.toggle('on',j<=i));
}
function block(flag) {
 locked=flag;$('#open-map').disabled=flag;$('#case').disabled=flag;$('#next').disabled=flag;$('.g6-scenery').inert=flag;
}
async function enter(id) {
 if(map.isOpen||locked||document.hidden||!session||session.completed||id!==order[session.step])return;
 const ref=version;
 const keyboard=$('#next').matches(':focus-visible')||$('.g6-piece:focus-visible');
 block(true);
 try{
  if(await session.objectClicked(id)&&ref===version&&!session.completed){
   setText(session.step);block(false);
   if(keyboard)$('#next').focus({preventScroll:true})
  }
 }catch(error){console.error(error);$('#story').textContent='The preview could not continue. Choose a preview to restart.';$('#case').disabled=false}
}
let retryReport=null;
$('#next').onclick=()=>retryReport?retryReport():enter(order[session.step]);
const zoom=document.createElement('dialog');
zoom.className='g6-zoom';
zoom.innerHTML='<button type="button">Close ×</button><img alt="">';
document.body.append(zoom);
const record=$('#record');
record.tabIndex=0;
record.title='View full size';
record.onclick=()=>{
 if(!settled||zoom.open)return;
 const img=zoom.querySelector('img');
 img.alt=record.getAttribute('aria-label');
 img.src=record.toDataURL();
 zoom.showModal();zoom.scrollTop=0;
};
record.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();record.click()}};
zoom.onclick=()=>zoom.close();
zoom.onclose=()=>zoom.querySelector('img').removeAttribute('src');
let yaw=0,pitch=0;
function resetCamera(){yaw=0;pitch=0;book.style.transform='none'}
$('#reset').onclick=()=>{resetCamera();if(motion)book.animate([{scale:'.985'},{scale:'1'}],{duration:220})};
book.onpointerdown=e=>{
 if(locked||e.target.closest('button')||!e.isPrimary)return;
 const x=e.clientX,y=e.clientY,base=yaw,angle=pitch;
 book.setPointerCapture(e.pointerId);
 book.onpointermove=m=>{
  yaw=Math.max(-10,Math.min(10,base+(m.clientX-x)*.07));pitch=Math.max(-5,Math.min(5,angle+(y-m.clientY)*.05));
  book.style.transform='perspective(1500px) rotateX('+pitch+'deg) rotateY('+yaw+'deg)';
 };
 book.onlostpointercapture=()=>book.onpointermove=null;
};
function pageTab(left) {
  final.classList.toggle('g6-left',left);
  $('#read-archive').setAttribute('aria-pressed',String(left));
  $('#read-report').setAttribute('aria-pressed',String(!left));
}
$('#read-archive').onclick=()=>pageTab(true);
$('#read-report').onclick=()=>{if(final.classList.contains('g6-left'))pageTab(false);else record.click()};
async function finish(state,result,ref) {
 if(ref!==version)return;
 const ending=result.moduleData.ending,ok=ending.graduated;
 retryReport=null;
 const next=$('#next');
 next.disabled=true;next.textContent='Opening your result…';
 let file;
 try{
  file=await renderReport({state,ending,art,archive:$('#archive'),documentPage:record,avatar:scene.dom.actor});
 }catch(error){
  if(ref!==version)return;
  console.warn('Report rendering interrupted',error);
  $('#story').textContent='Your result is ready. Try opening the page again.';
  next.disabled=false;next.textContent='Open result again →';
  retryReport=()=>finish(state,result,ref);
  return;
 }
 if(ref!==version)return;
 releaseActions=bindResultActions({file,save:$('#save'),share:$('#share'),again:$('#again'),status:$('#status'),
   resetAll:()=>{if(tour)return tour.restart();student.value=''; $('#case').selectedIndex=0;resetAll(true) }
 });
 $('#result-title').textContent=ok?'Graduated Somehow':'Identity Exposed';
 $('#read-archive').textContent=ok?'My Student Archive':'Incident File';
 $('#read-report').textContent=ok?'Certificate':'Incident Report';
 pageTab(false);
 resetCamera();
 await scene.fold(true);
 if(ref!==version)return;
 settled=ending;
 current={...state,ending,progress:{...state.progress,completedChapters:[...state.progress.completedChapters,4],campusStamps:[...state.progress.campusStamps,...result.stampsAdd]}};
 tour?.settle(result);
 $('#open-map').disabled=false;
 main.hidden=true;final.hidden=false;$('#reset').hidden=true;$('#case').disabled=false;$('#status').textContent='';
 $('#result-title').focus({preventScroll:true});window.scrollTo(0,0);
}
async function resetAll(defer=false) {
 for(const list of [picker,$('#case')])originalLabels.forEach((t,i)=>list.options[i].textContent=t);
 retryReport=null;settled=null;initialMap=defer===true;
 const ref=++version;session?.destroy();session=null;releaseActions?.();releaseActions=null;resetCamera();block(true);
 main.hidden=false;final.hidden=true;$('#reset').hidden=false;
 current=previewState($('#case').selectedIndex);current.playerName=student.value.trim()||current.playerName;setText(0);
 if(initialMap){
  scene?.destroy();
  scene=renderStage($('.g6-scenery'),{state:current,art,notify:enter,baseImage:art('prologue-atlas.png'),still:true});
  $('.g6-scenery').style.visibility='visible';showMap();return
 }
 return begin()
}
async function begin(){
 const state=current, ref=version;
 $('.g6-scenery').style.visibility='hidden';
 scene=renderStage($('.g6-scenery'),{state,art,notify:enter,play,baseImage:art('prologue-atlas.png')});
 scene.setMotion(motion);
 const originalVerdict=scene.verdict;
 scene.verdict=ok=>{
  $('#next').textContent='Checking the graduation list…';
  $('#kicker').textContent=ok?'GRADUATED SOMEHOW':'IDENTITY EXPOSED';
  $('#story').textContent=ok?'A one-day student, a lifelong story.':'The host spotted a yellow tail. The ceremony stopped at the ID check.';
  return originalVerdict(ok);
 };
 session=createGraduation({state,view:scene,complete:r=>finish(state,r,ref),graduationStampId:'demo_graduation'});
 window.scrollTo(0,0);
 await Promise.all([...book.querySelectorAll('img[src]')].map(i=>i.decode()));
 if(version!==ref)return;
 $('.g6-scenery').style.visibility='visible';
 await scene.fold();if(version===ref)block(false);
}
$('#case').onchange=()=>resetAll(false).catch(previewError);
document.addEventListener('visibilitychange',()=>{session?.setPaused(document.hidden||map.isOpen)});
function previewError(err){
 console.error(err);$('#case').disabled=false;
 $('#story').textContent='Some scene files are missing. Please reopen the complete preview.';
}
if(tour){
 $('.g6-select').hidden=true;
 tour.attach({
  open(snapshot){current=snapshot;initialMap=false;map.open(current.progress,settled)},
  leave(){++version;session?.destroy();session=null;scene=null;resetCamera()},
  async start(snapshot){current=snapshot;initialMap=false;block(true);setText(0);await begin().catch(previewError)},
  refresh(snapshot){current=snapshot;map.update(current.progress,settled)}
 });
}else resetAll(!location.hash.includes('stage')).catch(previewError);
