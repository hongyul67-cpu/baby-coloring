(()=>{
 const {play,pick,other,at,word,path,box,oval,field,stars,say,sound,show,effect,finish}=workshop;
 const ink='#493954',colors=[['#ff828a','딸기'],['#79caf8','하늘'],['#98e0b7','민트'],['#bb9bff','포도']];
 const models=[['🚕','택시','TAXI','🔧','나사 조이기','앞에서 달그락, 나사를 조여 줘!','builder'],['🚓','경찰차','🚨','💡','전구 바꾸기','앞이 깜깜해. 전구를 바꿔 줘!','patrol'],['🚙','전기차','⚡','🔋','배터리 연결','힘이 없어. 배터리를 이어 줘!','bus']];
 const shop=box(0,0,820,440,0,'#bde6e8')+box(0,320,820,120,0,'#9ca7c4')+box(85,26,650,301,12,'#f2fbfc',ink)+[69,109,149,189,229].map(y=>box(88,y,644,5,2,'#d5e9ec')).join('')+word(43,90,'🛠️',56)+word(776,93,'⚙️',57);
 function wheel(x,flat,spin){
  return at(x,flat?355:331,oval(0,0,60,flat?33:60,'#544e68',ink,6)+oval(0,0,38,flat?24:38,'#fbfaf2',ink)+oval(0,0,13,13,'#a2c9ec',ink)+(!flat?[-24,24].map(a=>oval(a,0,5,5,ink)+oval(0,a,5,5,ink)).join(''):''),1,spin?'spin':'')
 }
 function car(k,c,s,running=false){
  const fixed=s>=3,clean=s>=7;
  return oval(410,380,280,22,'#37305c33')
   +(!fixed&&k===1?'':path('M630 259L797 196V299Z','#fff7a6aa',0))
   +path('M134 290Q121 185 197 173L254 109Q276 78 343 78H419Q489 78 518 119L565 182Q684 187 687 261Q708 334 637 339H187Q121 339 134 290Z',c,7)
   +box(302,37,136,48,18,k===1?'#ffaca4':'#fff1a4',ink)+word(370,61,models[k][2],32,k===1&&fixed?'pulse':'')
   +path('M215 191L278 121Q297 100 343 100H422Q466 100 495 130L537 191Z','#d5fafc',5)
   +path('M246 189L306 122Q319 113 342 114L286 190M437 116L372 188H404L464 123','#fff',0)
   +path('M370 101V191','none',10)
   +box(124,242,37,55,14,'#ff7373',ink)
   +oval(651,244,29,22,k===1&&!fixed?'#9595ac':'#ffe675',ink)
   +[352,467].map(x=>oval(x,241,15,20,ink)+oval(x-4,234,5,6,'white')).join('')
   +oval(320,265,21,12,'#ff9ca7')+oval(501,265,21,12,'#ff9ca7')
   +path(fixed?'M385 259Q410 299 435 259Z':'M390 271Q410 246 430 271',fixed?'#ff889a':'none',5)
   +wheel(242,false,running)+wheel(577,s===3,running)
   +(!clean?[[179,216],[313,302],[451,320],[610,201]].map(([x,y])=>at(x,y,oval(0,0,23,14,'#aa694e')+oval(-12,-11,15,13,'#aa694e')+oval(21,-23,7,7,'#aa694e'))).join(''):'')
 }
 play(()=>{
  let n=0,k,c;
  const advance=()=>{n++;draw()};
  function select(i){k=i;c=['#ffdb69','#8ab9ff','#bde998'][i];sound('car');advance()}
  const scene=(s=n)=>shop+car(k,c,s);
  function repair(i){
   if(i!==k){say(['나사를 조일 렌치를 찾아볼까?','반짝이는 전구가 필요해.','배터리는 어디 있을까?'][k]);sound('builder');return}
   effect(scene(3)+word(598,195,models[k][3],108,'sway')+stars(),['빙글빙글, 꽉!','반짝, 불이 켜졌어!','띠링, 힘이 나!'][k],models[k][6],advance,1050)
  }
  function paint(i){
   c=colors[i][0];
   effect(scene()+word(422,165,'🖌️',102,'sway'),colors[i][1]+'빛으로 변신!','paintpuppy',advance,920)
  }
  function wash(){
   const soap=Array.from({length:34},(_,j)=>at(165+(j*107)%532,139+(j*73)%204,oval(0,0,32,32,'#fffe','#69cfff',3)+oval(-11,-12,9,8,'#d5feff'),1,j%2?'float':'bob')).join('');
   const road=field()+box(0,301,820,139,0,'#808198')+[0,210,420,630].map(x=>box(x,399,144,9,2,'#fff5bb')).join('');
   effect(scene()+soap,'쏴아아, 반짝반짝!','firebear',()=>{
    effect(road+'<g>'+car(k,c,7,true)+'<animateTransform attributeName="transform" type="translate" from="-770 0" to="0 0" dur="1.05s"/></g>','부릉부릉!','racer',()=>finish(road+car(k,c,7),'고마워! '+models[k][1]+' 출발!'),1080)
   },1250)
  }
  function draw(){
   if(!n)return show(0,7,shop+models.map((m,i)=>at(2+i*269,114,car(i,['#ffdb69','#8ab9ff','#bde998'][i],1),.34,'bob')+word(141+i*269,338,m[0],59)).join(''),'어떤 차를 고쳐 줄까?',models.map(([icon,label],i)=>[icon,label,()=>select(i)]),x=>select(Math.min(2,Math.max(0,Math.floor(x/273)))));
   const one=(art,msg,icon,label,fn)=>show(n,7,art,msg,[[icon,label,fn]],fn);
   if(n===1)return one(scene()+word(587,112,'❓',86,'bob'),'어디가 고장 났을까?','🔍','살펴보기',()=>effect(scene()+word(555,201,'🔍',165,'sway'),'여기 있네!','starfish',advance));
   if(n===2)return show(n,7,scene()+word(613,148,models[k][3],92,'pulse'),models[k][5],models.map(m=>[m[3],m[4],()=>repair(models.indexOf(m))]),()=>repair(k));
   if(n===3)return one(scene()+word(573,246,'⬇️',53,'bob'),'바람이 빠졌네. 새 바퀴를 끼워 줘!','🛞','바퀴 교체',()=>effect(scene(4)+wheel(577,false,true),'빙그르르, 딱 맞아!','builder',advance,1010));
   if(n===4){
    const fuel=k===2?'⚡':'⛽';
    const bar=box(488,30,208,53,19,'white',ink)+word(741,55,fuel,49,'pulse');
    return one(scene()+bar+box(496,38,29,37,11,'#ff8d84'),k===2?'전기를 채워 줄까?':'기름이 조금 남았네!',fuel,k===2?'충전하기':'기름 넣기',()=>effect(scene()+bar+box(496,38,192,37,11,'#41c692')+word(186,168,fuel,106,'sway'),'가득 찼어!','bus',advance,970))
   }
   if(n===5)return show(n,7,scene()+word(621,108,'🎨',75,'sway'),'어떤 색 옷을 입혀 줄까?',colors.map(([hex,t],i)=>[hex,t,()=>paint(i)]),()=>paint(pick([0,1,2,3])));
   one(scene()+word(587,138,'🧽',95,'sway'),'흙탕물이 묻었네. 씻어 줄래?','🫧','세차하기',wash)
  }
  draw()
 })
})();
