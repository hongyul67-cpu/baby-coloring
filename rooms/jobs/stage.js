// 장면마다 그림을 누르거나 아래의 큰 선택 버튼으로 같은 동작을 할 수 있다.
const workshop=(()=>{
 const el=id=>document.getElementById(id),board=el('board'),actions=el('choices');
 const data=Object.fromEntries(D.map(d=>[d.id,d]));
 const pick=list=>list[Math.floor(Math.random()*list.length)];
 const other=(list,last)=>pick(list.filter(x=>x!==last))??list[0];
 const at=(x,y,art,scale=1,anim='')=>'<g transform="translate('+x+' '+y+') scale('+scale+')"><g class="'+anim+'">'+art+'</g></g>';
 const image=(id,x,y,size,anim='')=>at(x-size/2,y-size/2,'<g data-pic="'+id+'">'+data[id].svg+'</g>',size/400,anim);
 const word=(x,y,t,size=45,anim='')=>at(x,y,'<text font-family="Apple Color Emoji,Segoe UI Emoji,sans-serif" fill="#46374d" text-anchor="middle" y="'+size*.34+'" font-size="'+size+'">'+t+'</text>',1,anim);
 const path=(d,c,w=4)=>'<path d="'+d+'" fill="'+c+'" stroke="#493954" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>';
 const oval=(x,y,w,h,c,edge='none',line=4)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+line+'"/>';
 const box=(x,y,w,h,r,c,s='none',line=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+line+'"/>';
 const stars=()=>[[163,90],[608,316],[669,102],[219,332],[567,60]].map(([x,y],i)=>word(x,y,['✨','🌟','💗'][i%3],46,i%2?'float':'pulse')).join('');
 const field=(sky='#b9eaff',land='#a7df8d')=>box(0,0,820,440,0,sky)+oval(715,72,45,45,'#ffe574')+path('M0 246Q190 70 426 241Q646 95 820 208V440H0Z','#85ccb0',0)+path('M0 273Q190 303 376 258T820 291V440H0Z',land,0)+[95,199,656,756].map((x,i)=>word(x,391-i%2*35,i%2?'🌼':'🌷',30)).join('');
 let muted=false,context,playing,last='',start,action,done=false,soundEnd=0,opened=0;
 try{muted=localStorage.getItem('little-muted')==='1'}catch{}
 function soundOff(){talk.stop();soundEnd=0;try{playing?.stop()}catch{}}
 function say(text){
  last=text;
  // 효과음이 먼저 나고, 말은 그다음에 나온다.
  if(!muted)talk.say(text,Math.min(900,Math.max(0,soundEnd-performance.now())))
 }
 function sound(id){
  if(muted||!soundCards[id])return;
  try{
   playing?.stop();context??=new (window.AudioContext||window.webkitAudioContext)();
   context.resume();playing=playImitation(context,id);
   soundEnd=performance.now()+playing.buffer.duration*1000
  }catch{}
 }
 function sync(){el('voice').textContent=muted?'🔇 소리':'🔊 소리';el('voice').setAttribute('aria-pressed',!muted)}
 el('voice').onclick=()=>{muted=!muted;sync();try{localStorage.setItem('little-muted',muted?'1':'0')}catch{}if(muted)soundOff();else say(last)};
 el('again').onclick=()=>{if(muted)el('voice').click();else say(last)};sync();
 function scene(art,msg,voice=msg){
  board.innerHTML=art;
  // 같은 놀이판을 계속 쓰므로 새 그림의 시간도 터치한 순간부터 다시 센다.
  board.querySelectorAll('animateTransform').forEach(anim=>anim.beginElement?.());
  board.querySelectorAll('[data-hue]').forEach(s=>s.style.fill=s.dataset.hue);
  el('say').textContent=msg;board.setAttribute('aria-label',msg);say(voice)
 }
 function show(step,n,art,msg,choices,touch,voice=msg){
  action=touch;actions.replaceChildren();
  el('progress').innerHTML=Array.from({length:n},(_,i)=>'<i class="'+(i<step?'full':i===step?'now':'')+'"></i>').join('');
  scene(art,msg,voice);
  for(const [icon,label,fn] of choices){
   const b=document.createElement('button');b.setAttribute('aria-label',label);
   b.innerHTML=(icon.startsWith('#')?'<em style="background:'+icon+'"></em>':'<span>'+icon+'</span>')+label;
   b.onclick=()=>{if(!talk.busy()&&!done&&b.isConnected)fn()};actions.append(b)
  }
  talk.rest(1000)
 }
 function effect(art,text,fx,next,ms=720){
  if(talk.busy()||done)return;
  for(const b of actions.children)b.disabled=true;
  sound(fx);scene(art,text);talk.rest(Math.max(ms,1500),next)
 }
 function finish(art,line,voice=line){
  action=null;sound('unicorn');scene(art+stars(),line,voice);
  el('progress').textContent='⭐ ⭐ ⭐';
  actions.innerHTML='<button class="done" disabled>👆 화면 어디든 톡!</button>';
  talk.rest(2000,()=>{done=true;actions.firstChild.disabled=false;document.body.classList.add('ready')})
 }
 function begin(){
  opened=performance.now();talk.clear();soundOff();done=false;document.body.classList.remove('ready');start()
 }
 el('fresh').onclick=()=>{if(performance.now()-opened>2500)begin()};
 document.addEventListener('click',e=>{
  if(!done||e.target.closest('nav,footer,a'))return;
  e.stopPropagation();e.preventDefault();begin()
 },true);
 board.addEventListener('click',e=>{
  if(talk.busy()||done||!action)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse());
  action(p.x,p.y)
 });
 window.addEventListener('pagehide',soundOff);
 return {play(fn){start=fn;begin()},data,pick,other,at,image,word,path,oval,box,stars,field,say,sound,show,effect,finish}
})();
