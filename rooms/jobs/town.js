// 직업 그림 중 한 곳을 고르면, 각 이야기가 서로 다른 순서로 진행된다.
const town=(()=>{
 const {play,show,finish,effect,at,word,box,oval,path,image,say,sound}=workshop;
 const ink='#493954';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function motion(art,values,ms=960,type='translate',loop=false){
  if(reduced.matches)return art;
  return '<g>'+art+'<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" dur="'+ms+'ms" repeatCount="'+(loop?'indefinite':'1')+'" fill="freeze"/></g>'
 }
 const slide=(art,dx,dy,ms)=>motion(art,dx+' '+dy+';0 0',ms);
 const grow=(x,y,art,ms=800)=>at(x,y,motion(art,'.08;1.08;1',ms,'scale'));
 const stripe=(a,b)=>box(0,0,820,440,0,a)+Array.from({length:11},(_,j)=>at(j*80,0,box(0,0,80,42,0,j%2?b:'#fff9e6')+oval(40,43,40,24,j%2?b:'#fff9e6'))).join('');
 const slot=(x,len=3)=>Math.min(len-1,Math.max(0,Math.floor(x*len/820)));
 const row=(fn,len=3)=>Array.from({length:len},(_,i)=>fn((i+.5)*820/len,i)).join('');
 const speech=(x,y,art)=>at(x,y,path('M-83 0Q-83 -68 0 -68T83 0Q83 62 0 62L-44 83L-35 57Q-83 54 -83 0Z','#fff')+art);
 const spark=(x,y)=>at(x,y,word(-56,-53,'✨',48,'float')+word(57,-28,'✨',36,'pulse'));
 function hint(msg){
  document.getElementById('say').textContent=msg;say(msg);
  document.querySelector('#board').setAttribute('aria-label',msg);
  return null
 }
 // 각 동작은 변화한 그림과 말, 소리를 반환한다. 힌트일 때는 그 자리에 머문다.
 function story(title,items,build){
  play(()=>{
   let index=0,steps;
   function next(){
    const [art,msg,choices,choose,hit]=steps[index]();
    if(!choices)return finish(art,msg);
    const select=i=>{
     const result=choose(i);
     if(!result)return;
     const [pic,line,fx,ms=1180]=result;
     effect(pic,line,fx,()=>{index++;next()},ms)
    };
    show(index,steps.length-1,art,msg,choices.map(([icon,name],j)=>[icon,name,()=>select(j)]),(x,y)=>select(hit?hit(x,y):slot(x,choices.length)))
   }
   function start(k){sound('starfish');steps=build(k);next()}
   const art=stripe('#ffefcf','#ffac91')+row((x,i)=>at(x,229,box(-121,-136,242,295,42,['#ffe2e8','#def7ef','#e4e7ff','#cef0ff'][i],'#fff',9)+items[i][2]+word(0,122,items[i][0],49,'bob'),items.length===4 ? .78:1),items.length);
   show(0,1,art,title,items.map(([icon,name],k)=>[icon,name,()=>start(k)]),x=>start(slot(x,items.length)))
  })
 }
 const one=(art,msg,icon,label,fn)=>[art,msg,[[icon,label]],fn];
 return {...workshop,ink,motion,slide,grow,stripe,slot,row,speech,spark,hint,story,one}
})();
