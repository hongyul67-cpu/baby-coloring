// 꼬마 마을 공통 무대. 그림과 도구는 모두 한 손가락으로 동작한다.
const el=id=>document.getElementById(id),stage=el('picture'),actions=el('actions'),storyName=document.title;
const random=a=>a[Math.floor(Math.random()*a.length)],other=(a,last)=>random(a.filter(x=>x!==last))??a[0];
let quiet=false,ac,lastLine='',locked=false,ready=false,job,runId=0,friend,counter=0,playScene;
try{quiet=localStorage.getItem('little-muted')==='1'}catch{}
function say(msg){
 lastLine=msg;
 if(quiet||!window.speechSynthesis)return;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(msg);u.lang='ko-KR';u.rate=.87;u.pitch=1.14;speechSynthesis.speak(u)}catch{}
}
function sound(hz=720,to=395,t=.13,wave='sine'){
 if(quiet)return;
 try{
  ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  const o=ac.createOscillator(),v=ac.createGain(),a=ac.currentTime;
  o.type=wave;o.frequency.setValueAtTime(hz,a);o.frequency.exponentialRampToValueAtTime(to,a+t);
  v.gain.setValueAtTime(.001,a);v.gain.linearRampToValueAtTime(.11,a+.016);v.gain.exponentialRampToValueAtTime(.001,a+t);
  o.connect(v).connect(ac.destination);o.start();o.stop(a+t+.04)
 }catch{}
}
function sync(){el('sound').textContent=quiet?'🔇 소리':'🔊 소리';el('sound').setAttribute('aria-pressed',!quiet)}
el('sound').onclick=()=>{quiet=!quiet;try{localStorage.setItem('little-muted',quiet?'1':'0')}catch{}sync();if(quiet)window.speechSynthesis?.cancel();else say(lastLine)};
el('again').onclick=()=>quiet?el('sound').click():say(lastLine);
el('restart').onclick=()=>begin();
el('title').textContent=storyName;sync();
const names={mong:'몽이',pupu:'푸푸',dog:'두리',panda:'포포',...Object.fromEntries(D.filter(d=>d.edition===2).map(d=>[d.id,d.name]))};
function imageOf(id,x,y,w,cls=''){
 const d=D.find(item=>item.id===id);
 const tmp=document.createElement('div');
 tmp.innerHTML='<svg><g>'+d.svg+'</g></svg>';
 tmp.querySelectorAll('.r').forEach((r,i)=>r.setAttribute('fill',r.dataset.hue||swatch[paints[id]?.[i]]||'#ffcd70'));
 if(['mong','pupu'].includes(id)&&/worried|smile|hungry/.test(cls)){
  const mood=cls.includes('worried')?'sad':cls.includes('smile')?'glad':'hungry';
  const mouth=tmp.querySelector('svg>g>g').lastElementChild;
  if(mouth.tagName.toLowerCase()==='path')mouth.remove();
  let change='';
  if(mood==='sad'){
   change='<path d="M173 234Q200 204 226 234" fill="none" stroke="#412945" stroke-width="7" stroke-linecap="round"/><path class="float" d="M281 107Q247 161 283 161Q313 157 281 107" fill="#92deff" stroke="#fff" stroke-width="4"/>'
  }else if(mood==='glad'){
   change='<path d="M152 211Q200 218 248 211Q205 267 152 211Z" fill="white" stroke="#3e314e" stroke-width="6" stroke-linejoin="round"/><path d="M180 214v13m20-13v18m20-18v13" stroke="#b4cee4" stroke-width="3"/>'+twinkleAt(253,213,.53);
  }else change='<ellipse class="eager" cx="200" cy="223" rx="21" ry="16" fill="#792348" stroke="#362d41" stroke-width="5"/>';
  tmp.querySelector('svg').insertAdjacentHTML('beforeend',change)
 }
 return '<g transform="translate('+x+' '+y+') scale('+w/400+')"><g data-picture="'+id+'" class="actor '+cls+'">'+tmp.querySelector('svg').innerHTML+'</g></g>'
}
const group=(x,y,art,css='')=>'<g transform="translate('+x+' '+y+')"><g class="'+css+'">'+art+'</g></g>';
const soapPuffs=(x,y,n)=>group(x,y,Array.from({length:n},(_,i)=>{
 const r=[19,30,23,13][i%4];
 return group(i*37,Math.sin(i*3.5)*24,'<circle r="'+r+'" fill="#e9ffff" stroke="#7fc7de" stroke-width="3"/><ellipse cx="-6" cy="-8" rx="6" ry="4" fill="white"/>','wobble')
}).join(''));
function twinkleAt(x,y,r=1){return '<g transform="translate('+x+' '+y+') scale('+r+')"><path class="glint" fill="#ffdf52" stroke="#fffbdd" stroke-width="4" d="M0-29Q4-4 24 0Q4 4 0 29Q-4 4-24 0Q-4-4 0-29Z"/></g>'}
function field(sky='#c0edff',land='#a8df8a'){
 return '<rect width="760" height="472" fill="'+sky+'"/><circle cx="632" cy="85" r="53" fill="#ffdd68"/><path d="M-20 325Q160 172 354 280T802 232V486H-20Z" fill="#84cba5"/><path fill="'+land+'" d="M-20 347Q380 244 780 340V490H-20Z"/>'+[0,1].map(i=>group(67+i*375,76+40*i,'<path d="M0 17Q-22-8 18-17C32-70 84-50 88-23Q126-35 127 0Q128 20 96 20H24Z" fill="#fffef6"/>','float')).join('')
}
function render(art,line,voice=line){
 el('prompt').textContent=line;stage.innerHTML=art;stage.parentNode.setAttribute('aria-label',line);
 actions.replaceChildren();say(voice)
}
function choice(icon,label,fn,selected=false){
 const b=document.createElement('button');b.innerHTML='<span>'+icon+'</span>'+label;b.setAttribute('aria-label',label);
 if(selected)b.classList.add('selected');
 b.onclick=()=>{if(!locked&&b.isConnected)fn(b)};
 actions.append(b);return b
}
function act(fn){el('touch').onclick=e=>{if(!locked&&fn)fn(e)}}
function later(fn,ms){
 const seq=runId;
 return setTimeout(()=>{if(seq===runId)fn()},ms)
}
function step(n,max){
 el('dots').innerHTML=Array.from({length:max},(_,i)=>'<i class="'+(i<n?'full':i===n?'now':'')+'"></i>').join('')
}
function finish(art,line,speech=line){
 locked=true;act(null);render(art+twinkleAt(133,118)+twinkleAt(612,205,.82)+twinkleAt(541,72,.63),line,speech);
 el('dots').textContent='⭐';sound(530,1150,.28);
 const b=choice('👆','화면 어디든 톡!',begin);b.className='next';b.disabled=true;
 later(()=>{ready=true;b.disabled=false;document.body.classList.add('ready')},520)
}
document.addEventListener('click',e=>{
 if(!ready||e.target.closest('nav,#again,#restart,a'))return;
 e.preventDefault();e.stopPropagation();begin()
},true);
function begin(){
 ++counter;++runId;clearTimeout(job);locked=ready=false;document.body.classList.remove('ready');act(null);
 friend=other(guests,friend);playScene()
}
let guests;
function play(fn,cast=['mong','pupu']){playScene=fn;guests=cast;begin()}
