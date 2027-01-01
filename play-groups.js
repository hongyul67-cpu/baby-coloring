// 숫자·한글·찾기 놀이에서 같은 그림과 세부 묶음을 쓴다.
function createPlayShelf(game,draw,say){
 if(!['num','ko','find','hide','sound','color'].includes(game))return null;
 const {featured,subtopics}=bookTopics;
 const main=[
  ['dinos','공룡',featured.dinos],['cars','자동차',featured.ride],
  ['animal','동물',featured.animal],['job','직업',featured.job]
 ];
 const more=[['all','골고루','🌈'],['ride','탈것 전체','🚂'],['sea','바다','🐳'],
  ['food','먹을거리','🍓'],['friends','병원놀이','🩺'],['new','새 친구들','⭐']];
 if(D.some(d=>d.collection==='outing'))more.unshift(['outing','나들이','🧺']);
 const topics=[...main,...more];
 const storage='baby-play-topic-v1-'+game;
 const query=new URLSearchParams(location.search);
 let saved='';
 try{saved=localStorage.getItem(storage)||''}catch{}
 let [key,kind='']=saved.split('/');
 if(query.has('folder')){key=query.get('folder');kind=query.get('kind')||''}
 if(!topics.some(t=>t[0]===key))key='all';
 function kinds(){
  if(key==='new')return main.map(([id,name])=>[id==='cars'?'ride':id,id==='cars'?'탈것':name]);
  if(key==='cars')return [['city','씽씽'],['help','출동'],['work','일하는 차']];
  return (subtopics[key]||[]).filter(([id])=>id!=='buddy').map(([id,,name])=>[id,name])
 }
 if(!kinds().some(t=>t[0]===kind))kind='';
 function label(){
  const title=topics.find(t=>t[0]===key)[1],sub=kinds().find(t=>t[0]===kind);
  return title+(sub?' · '+sub[1]:'')
 }
 function pool(){
  if(key==='all')return null; // 기존 놀이별 추천 목록
  const parent=key==='cars'?'ride':key;
  const sub=subtopics[parent]?.find(t=>t[0]===kind);
  return D.filter(d=>{
   if(key==='new')return d.edition===2&&(!kind||d.cat===kind);
   if(!d.topics.includes(parent))return false;
   if(key==='animal'&&['doc','mong','pupu','dino'].includes(d.id))return false;
   if(key==='cars'&&(d.group==='fly'||['train','rocket','airplane','sailboat','sub','bike'].includes(d.id)))return false;
   return !sub||d.group===kind||sub[3].split(' ').includes(d.id)
  }).map(d=>d.id)
 }
 function render(view,levels,linkCover){
  const panel=document.createElement('div');panel.id='playShelf';
  function row(id,items,isSub=false){
   const bar=document.createElement('div');bar.id=id;
   for(const [value,title,art] of items){
    const b=document.createElement('button');
    b.type='button';b.dataset.key=value;b.setAttribute('aria-label',title);
    b.setAttribute('aria-pressed',value===(isSub?kind:key));
    if(Array.isArray(art)){
     const [cover,wash,rim]=art;
     b.style.setProperty('--wash',wash);b.style.setProperty('--rim',rim);
     b.innerHTML=draw(cover)+'<span>'+title+'</span>'
    }else{
     b.textContent=(art?art+' ':'')+title
    }
    b.onclick=()=>{
     if(isSub)kind=value;
     else{key=value;kind=''}
     try{localStorage.setItem(storage,key+'/'+kind)}catch{}
     render(view,levels,linkCover);
     say(label()+'! 어떤 놀이를 할까?');
     if(levels.getBoundingClientRect().bottom>innerHeight-10)levels.scrollIntoView({block:'nearest'})
    };
    bar.append(b)
   }
   panel.append(bar)
  }
  row('topics',main);row('folders',more);
  const sub=kinds();
  if(sub.length)row('kinds',[['','모두'],...sub],true);
  const ids=pool(),poolSize=ids?.length;
  const cover=main.find(t=>t[0]===key)?.[2][0];
  linkCover(ids?.includes(cover)?cover:ids?.[0]);
  const info=document.createElement('div');info.id='pickedTopic';info.setAttribute('aria-live','polite');
  info.textContent=label()+(poolSize?' '+poolSize+'개':'')+' · 아래에서 놀이를 골라요';
  panel.append(info);
  view.replaceChildren(panel);
  if(game==='hide'||game==='sound')levels.children[1].hidden=poolSize<3;
  if(game==='color')levels.children[2].lastChild.textContent=ids?'색깔 짝':'몽이 양말';
 }
 return {render,pool,label}
}
