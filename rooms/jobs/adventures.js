// 장면 안의 그림을 누르거나 아래쪽의 큰 버튼으로 같은 동작을 한다.
const adventures=(()=>{
 const {ink,story,at,oval,path,box,word,image,motion,row,hint,pick}=town;
 const group=(count,fn)=>Array.from({length:count},(_,j)=>fn(j)).join('');
 const turn=(a,art)=>'<g transform="rotate('+a+')">'+art+'</g>';
 const move=(art,points,ms=1300,loop=false)=>motion(art,points,ms,'translate',loop);
 const spin=(art,ms=1000)=>motion(art,'0;360',ms,'rotate',true);
 const scale=(art,points,ms=1100)=>motion(art,points,ms,'scale');
 const cloud=(x,y,s=1,c='#fff')=>at(x,y,path('M-87 25C-125 -19 -67 -53 -49 -32C-38 -97 52 -83 53 -27C102 -53 132 33 80 33H-73Z',c,0),s,'bob');
 const face=(x,y,s=1)=>at(x,y,[-1,1].map(i=>oval(i*30,0,8,11,ink)+oval(i*30+2,-4,3.4,3.4,'#fff')+oval(i*49,16,12,7,'#ff97ab')).join('')+path('M-9 9Q0 25 9 9','none',4),s);
 const dots=(x,y,n=7,c='#ffce58')=>at(x,y,group(n,j=>turn(360*j/n,move(oval(0,0,7,12,j%2?'#fff':c),'0 -12;0 -95;0 -134',910))));
 const target=(x,y)=>at(x,y,oval(0,0,62,62,'#ffffff44','#fff',8)+oval(0,0,51,51,'none','#ffaf37',6),1,'pulse');
 const places=[['⬅️','왼쪽'],['⬇️','가운데'],['➡️','오른쪽']];
 const pos=j=>(j+.5)*820/3;
 const ask=(art,title,options,k,yes,tip)=>[art,title,options,j=>j===k?yes():hint(tip||options[k][1]+' 그림을 찾아볼까?')];
 const find=(art,title,k,yes)=>ask(art,title,places,k,yes,places[k][1]+' 그림을 톡 눌러 줘!');
 const tint=[['#fc797d','딸기'],['#66cdf4','하늘'],['#a997fd','포도']];
 const swatches=()=>row((x,j)=>oval(x,382,37,34,tint[j][0],ink));
 const clip=art=>'<defs><clipPath id="frame"><rect width="820" height="440"/></clipPath></defs><g clip-path="url(#frame)">'+art+'</g>';
 function missions(title,cards,branches){
  story(title,cards,k=>branches[k]().map(step=>()=>{
   const [art,msg,options,action,hit]=step();
   if(!options)return [clip(art),msg];
   return [clip(art),msg,options,j=>{
    const result=action(j);
    if(result)result[0]=clip(result[0]);
    return result
   },hit]
  }))
 }
 const pathWater=(x,y,tx,ty,c='#6bd5ff')=>{
  const dx=tx-x,dy=ty-y;
  return at(x,y,group(14,i=>{
   const t=i/14,u=Math.min(1,t+.18);
   const dot=f=>Math.round(dx*f)+' '+Math.round(dy*f-394*f*(1-f));
   return move(oval(0,0,13,12,i%3?c:'white'),dot(t)+';'+dot(u),235,true)
  }))
 };
 return {...town,missions,pathWater,group,turn,move,spin,scale,cloud,face,dots,target,places,pos,ask,find,tint,swatches,clip}
})();
