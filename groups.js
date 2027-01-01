// 그림자와 짝 맞추기의 그림 선택, 세부 묶음, 가능한 난이도를 한 곳에서 관리한다.
function pictureGroups({pictures,picSvg,pairs=false,opt,saveOpt,beep,favs,choiceLimit,levels:LEVELS,newGame}){
const mainGroups=Object.keys(bookTopics.featured);
const shelf=['new','friends','forest','sea','food','sky','family','fav','all'];
if(pictures.some(d=>d.collection==='outing'))shelf.unshift('outing');
const categories=[{k:'forest',name:'숲속 친구들',emo:'🦊'},...FOLDERS];
const findGroup=key=>categories.find(f=>f.k===key);
const query=new URLSearchParams(location.search);
if(findGroup(query.get('folder'))){
 opt.folder=query.get('folder');opt.kind=query.get('kind')||'';
}
if(!findGroup(opt.folder))opt.folder='new';
function pool(key,kind=''){
 const sub=bookTopics.subtopics[key]?.find(([id])=>id===kind);
 return pictures.filter(d=>{
  if(key==='forest')return ['fox','snail','dino','bee','hedgehog'].includes(d.id);
  if(key==='new')return d.edition===2&&(!kind||kind===d.cat);
  if(key==='fav')return favs.includes(d.id);
  return (key==='all'||d.topics.includes(key))&&(!sub||sub[0]===d.group||sub[3].split(' ').includes(d.id));
 })
}
function kindsFor(key){
 return key==='new'?mainGroups.map(k=>[k,findGroup(k).emo,findGroup(k).name]):bookTopics.subtopics[key]||[];
}
function currentLabel(){
 const sub=kindsFor(opt.folder).find(([key])=>key===opt.kind);
 return findGroup(opt.folder).name+(sub?' · '+sub[2]:'')
}
const chosen=()=>pool(opt.folder,opt.kind);
const quick=document.getElementById('quick');
function startAt(level){
 opt.level=level;saveOpt();beep(level*2,.08);newGame();
}
function groupButton(parent,f,kind=false){
 const b=document.createElement('button');
 const active=(kind?opt.kind:opt.folder)===f.k;
 b.className='fd'+(active?' sel':'');
 b.dataset.key=f.k;
 b.setAttribute('aria-pressed',active);b.setAttribute('aria-label',f.name);
 const main=!kind&&bookTopics.featured[f.k];
 if(main){
   const [id,wash,rim]=main;
   b.style.setProperty('--wash',wash);b.style.setProperty('--rim',rim);
   b.innerHTML=picSvg(pictures.find(d=>d.id===id))+'<span>'+f.name+'<small>'+pool(f.k).length+'개</small></span>';
 }else{
   b.innerHTML='<span class="e">'+f.emo+'</span>'+f.name;
 }
 b.onclick=()=>{
   if(kind)opt.kind=f.k;
   else{opt.folder=f.k;opt.kind=''}
   renderStart();saveOpt();beep(Math.max(0,categories.indexOf(f)),.06);
   if(quick.getBoundingClientRect().bottom>innerHeight-10)quick.scrollIntoView({block:'nearest'});
 };
 parent.appendChild(b);
}
function renderStart(){
 document.getElementById('medal').textContent='🏅 '+opt.wins+'번';
 if(opt.folder==='fav'&&pool('fav').length<2)opt.folder='new';
 const sub=kindsFor(opt.folder);
 if(!sub.some(([id])=>id===opt.kind))opt.kind='';
 const main=document.getElementById('topics'),other=document.getElementById('folders'),kinds=document.getElementById('kinds');
 main.replaceChildren();other.replaceChildren();kinds.replaceChildren();
 mainGroups.forEach(k=>groupButton(main,findGroup(k)));
 shelf.filter(k=>k!=='fav'||pool(k).length>=2).forEach(k=>groupButton(other,findGroup(k)));
 if(sub.length){
   for(const [k,emo,name] of [['','🌈','모두'],...sub])groupButton(kinds,{k,name,emo},true);
 }
 const deck=chosen(),limit=choiceLimit(deck)*(pairs?2:1);
 const lv=document.getElementById('levels');lv.replaceChildren();
 LEVELS.forEach((L,i)=>{
   if(L.n>limit)return;
   const b=document.createElement('button');b.className='lv';
    if(pairs){
     b.innerHTML='<span class="mini" style="grid-template-columns:repeat('+L.cols+',auto)">'+'<i></i>'.repeat(L.n)+'</span><b>'+L.n+'장</b><small>'+L.name+'</small>';
    }else{
    b.innerHTML='<span class="mini"><i class="s"></i>'+'<i></i>'.repeat(L.n)+'</span><b>'+L.n+'개 중에</b><small>'+L.name+'</small>';
    }
   b.onclick=()=>startAt(i);lv.appendChild(b);
 });
 const easy=LEVELS[opt.level]?.n<=limit?opt.level:0;
 quick.innerHTML='<span>▶ '+currentLabel()+' 시작</span><small>그림 '+deck.length+'개 · '+LEVELS[easy].n+(pairs?'장으로 짝 찾기':'개 중에 찾기')+'</small>';
 quick.disabled=false;quick.onclick=()=>startAt(easy);
 document.getElementById('groupName').textContent=currentLabel();
}
return {renderStart,chosen};
}
