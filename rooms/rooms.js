// 기존 놀이 주소를 유지하면서, 같은 목록으로 홈과 각 폴더를 그린다.
(()=>{
 const root=document.getElementById('rooms'),page=root.dataset.room;
 const catalog={
  jobs:['직업놀이','직업 12가지','pupu','#ffe3c9','#efa974',[
   ['salon', '괴물 미용실', 'stylist', '✂️'],
   ['rescue', '동물 구조대', 'rescuer', '🛟'],
   ['nursery', '공룡 돌보기', 'keeper', '🌿'],
   ['garage', '꼬마 정비소', 'mechanic', '🔧'],
   ['bakery', '토끼 빵집', 'baker', '🥐'],
   ['police', '꼬마 경찰관', 'officer', '🚓'],
   ['mail', '우편배달부', 'postie', '✉️'],
   ['flowers', '판다 꽃집', 'florist', '💐'],
   ['firecrew', '곰돌이 소방관', 'firebear', '🚒'],
   ['space', '토끼 우주비행사', 'spacebun', '🚀'],
   ['pilot', '야옹이 조종사', 'pilotcat', '✈️'],
   ['build', '원숭이 건축가', 'builder', '🏗️']]],
  find:['찾고 맞추기','짝 · 그림자 · 숨바꼭질','bunnycarrot','#d9f0ff','#8cbfe6',[
   ['match','짝 맞추기','trio'],['shadow','그림자 맞추기','pony'],
   ['hide','숨바꼭질','pupu'],['find','숨은그림찾기','walnut']]],
  learn:['배우기','숫자 · 한글 · 소리 · 색깔','spacebun','#e3ddff','#b4a5e7',[
   ['num','숫자 놀이','koko','123'],['ko','한글 놀이','bongi','가나다'],
   ['sound','소리 찾기','rex','🔊'],['color','색깔 찾기','paintpuppy','🎨']]],
  clinic:['병원놀이','진료 · 치과 · 구급차','nursecat','#ffdfdf','#eda5aa',[
   ['clinic','꼬마 괴물 병원','mong','🩺'],['dentist','괴물 치과','pupu','🦷'],['ambulance','출동! 구급차','medvan']]],
  life:['생활놀이','목욕 · 식당 · 알 깨기 · 농장','farmerfox','#d9f4d8','#90cba0',[
   ['bath','괴물 목욕','hippo','🫧'],['kitchen','괴물 식당','pancook'],
   ['egg','알 깨기','hatch'],['farm','꼬마 농장','tractor']]]
 };
 const games=Object.values(catalog).flatMap(room=>room[5]);
 const href=id=>catalog.jobs[5].some(x=>x[0]===id)?'rooms/jobs/'+id+'.html?v=17':['sound','color','num','ko','hide','find','clinic'].includes(id)?'play.html?game='+id+'&v=55':id+'.html?v=177';
 const key='baby-last-game-v1';
 function art(id,shadow=false){
  const d=D.find(x=>x.id===id)||D.find(x=>x.id==='pupu'),t=document.createElement('div');
  t.innerHTML='<svg class="roomArt" aria-hidden="true" viewBox="0 0 400 400">'+d.svg+'</svg>';
  t.querySelectorAll('.r').forEach((el,i)=>el.style.fill=el.dataset.hue||swatch[paints[id]?.[i]]||'#fedb85');
  if(shadow)t.firstChild.classList.add('silhouette');
  return t.innerHTML
 }
 function card(title,url,body,bg,edge){
  const a=document.createElement('a');a.href=url;a.className='roomCard';
  a.style.setProperty('--paper',bg);a.style.setProperty('--edge',edge);
  a.innerHTML=body;a.setAttribute('aria-label',title);
  return a
 }
 const grid=document.createElement('div');grid.className='roomGrid';
 if(page){
  const [title,,,bg,edge,list]=catalog[page];
  root.innerHTML='<header><a href="index.html?v=143" aria-label="놀이 홈">🏠 홈</a><h1>'+title+'</h1></header>';
  grid.classList.add('inside');
  list.forEach(([id,name,pic,tag],i)=>{
   const icon=id==='match'?art(pic)+art(pic):id==='shadow'?art(pic,true)+art(pic):art(pic);
   const a=card(name,href(id),'<span class="roomIcon">'+icon+(tag?'<i>'+tag+'</i>':'')+'</span><strong>'+name+'</strong>',bg,edge);
   a.dataset.game=id;
   a.addEventListener('click',()=>{try{localStorage.setItem(key,id)}catch{}});
   grid.append(a)
  });
  root.append(grid)
 }else{
  for(const [id,[title,desc,icon,bg,edge]] of Object.entries(catalog)){
   const a=card(title,'rooms/'+id+'/index.html?v=16','<span class="roomIcon">'+art(icon)+'</span><span class="roomWords"><strong>'+title+'</strong><small>'+desc+'</small></span>',bg,edge);
   a.dataset.folder=id;grid.append(a)
  }
  const artLink=document.getElementById('artStart');
  artLink.className='roomCard';
  artLink.innerHTML='<span class="roomIcon"></span><span class="roomWords"><strong>색칠놀이</strong><small>'+D.length+'장</small></span>';
  grid.prepend(artLink);
  root.append(grid);
  const last=document.createElement('div');last.id='recentGame';root.append(last);
  function recent(){
   let id;
   try{id=localStorage.getItem(key)}catch{}
   const item=games.find(g=>g[0]===id);
   if(item)last.innerHTML='<a href="'+href(id)+'">'+art(item[2])+'<span>다시 놀기</span> '+item[1]+' ›</a>'
  }
  function screen(){
   const artPage=location.hash==='#bookShelf'||(!location.hash&&/^(?:.*&)?(?:paint|folder|print)=/.test(location.search.slice(1)));
   root.hidden=artPage;document.getElementById('gallery').hidden=!artPage;
   if(!artPage){recent();window.scrollTo(0,0)}
   else if(location.hash==='#bookShelf')window.scrollTo(0,0)
  }
  window.addEventListener('hashchange',screen);
  window.addEventListener('pageshow',recent);
  screen()
 }
})();
