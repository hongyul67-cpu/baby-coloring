(()=>{
 const {play,data,other,at,image,word,path,box,oval,field,stars,say,sound,show,effect,finish}=workshop;
 const eggs=[
  ['풀잎 알','#9ae4c2','#46b487',['bronto','trio','stego','anky'],'🥬','풀잎'],
  ['노을 알','#ffbd9e','#f4837d',['rex','spino'],'🍖','고기'],
  ['하늘 알','#aeddff','#669edf',['para','pachy'],'🍎','사과']
 ];
 const ink='#493954';
 function nest(x,y,i,s,cracked,anim='bob'){
  const [,base,dots]=eggs[i];
  return at(x,y,oval(0,116,145,30,'#bc895c',ink)+at(0,0,
   path('M-100 34C-100 -49 -42 -137 0 -137S100 -50 100 34C100 165 -100 165 -100 34Z',base,6)
   +oval(-45,-48,15,25,'#fff9')+oval(16,-81,18,16,dots)+oval(56,-42,15,24,dots)+oval(-60,47,21,21,dots)+oval(31,66,28,22,dots)
   +(cracked?path('M-95 -9L-53 10L-16 -24L13 8L52 -16L98 16M13 8L4 33L27 49','none',7):''),1,anim)
   +path('M-143 90Q-83 121 -38 91Q0 124 49 95Q93 112 143 86Q147 153 3 153Q-130 155 -143 90Z','#f5bb67')
   +path('M-104 123Q-71 144 -30 126M43 134L94 116','none',3),s)
 }
 let last='';
 play(()=>{
  let n=0,i=0,id;
  const park=field('#b6efff','#b7e98c')+word(88,190,'🌴',160)+word(750,244,'🌿',117);
  const dino=(x=410,y=208,size=355,a='bob')=>image(id,x,y,size,a);
  const move=()=>{n++;draw()};
  function start(k){
   i=k;last=id=other(eggs[k][3],last);move()
  }
  function feed(j){
   if(j!==i){sound('chick');say('오늘은 '+eggs[i][5]+' 먹고 싶어!');return}
   effect(park+dino(410,210,385,'shake')+word(427,209,eggs[i][4],79,'pop')+word(593,121,'💓',70,'float'),'냠냠, 배가 빵빵해!','apple',move,1020)
  }
  function draw(){
   const one=(art,msg,icon,label,fn)=>show(n,7,art,msg,[[icon,label,fn]],fn);
   const shell=cracked=>park+nest(410,211,i,1.13,cracked);
   const name=id&&data[id].name;
   if(n===0)return show(0,7,park+eggs.map((e,k)=>nest(153+257*k,223,k,.8,false)).join(''),'어떤 알을 돌볼까?',eggs.map(([label,c],k)=>[c,label,()=>start(k)]),x=>start(x<282?0:x<539?1:2));
   if(n===1)return one(shell(false)+word(580,108,'💤',61,'float'),'따뜻한 손으로 살살 쓰다듬어 줘','👐','쓰담쓰담',()=>effect(shell(false)+stars()+word(410,189,'👐',92,'sway'),'꼼지락, 알이 움직여!','chick',move,960));
   if(n===2)return one(shell(true)+word(597,120,'🎵',59,'sway'),'안에서 톡톡! 같이 두드릴까?','🥚','톡톡톡',()=>effect(park+nest(410,211,i,1.13,true,'shake'),'빠지직, 쏙!','hatch',move));
   if(n===3)return show(n,7,park+dino(410,197,330,'pop')+path('M267 286L319 310L360 271L413 305L455 276L505 308L555 281Q550 405 411 405Q280 407 267 286Z',eggs[i][1])+oval(351,346,22,19,eggs[i][2])+oval(466,357,25,15,eggs[i][2])+oval(628,107,69,58,'white',ink)+word(628,108,eggs[i][4],72,'pulse'),name+' 안녕! '+eggs[i][5]+' 줄까?',eggs.map((e,k)=>[e[4],e[5],()=>feed(k)]),()=>feed(i));
   if(n===4){
    const bath=park+dino()+box(203,286,414,127,58,'#74c3f8',ink)+box(180,265,460,46,23,'#c2f7ff',ink)+word(411,350,'🐥',57);
    const bubbles=Array.from({length:15},(_,j)=>at(250+j*23,246-35*(j%3),oval(0,0,26,26,'#ffffffe0','#78c6f6',2)+oval(-9,-9,6,6,'white'),1,j%2?'bob':'float')).join('');
    return one(bath+word(573,94,'🚿',94,'sway'),'첨벙첨벙! 거품 목욕 하자','🫧','보글보글',()=>effect(bath+bubbles+stars(),'뽀득뽀득, 개운해!','fish',move,1200))
   }
   if(n===5){
    const plaything=(x,y)=>at(x,y,oval(0,0,54,54,'#ffd96d',ink)+path('M-36 -39Q-5 9 -39 37Q-14 60 16 51Q49 5 18 -51Q-11 -60 -36 -39Z','#fa8d99')+oval(-25,-27,11,9,'white'),1,'bob');
    return one(park+dino(326,220)+plaything(596,307),'공을 톡! 공룡에게 보내 줄까?','⚽','공 굴리기',()=>effect(park+dino(326,190,350,'sway')+'<g>'+plaything(596,307)+'<animateTransform attributeName="transform" type="translate" values="0 0;-130 -40;-190 -26;-115 -190;0 0" dur="1.2s"/></g>','통통! 잘 받았어!','builder',move,1250))
   }
   const night=box(0,0,820,440,0,'#514f92')+word(681,78,'🌙',90,'sway')+[69,187,330,552,747].map((x,j)=>word(x,45+j%2*88,'⭐',30,'pulse')).join('')+box(110,298,600,120,59,'#c393e9',ink)+box(195,167,430,215,86,'#fff3d4',ink);
   const sleep=night+dino(410,223,340,'')+path('M136 314Q281 242 428 272T688 297L672 410Q450 430 143 408Z','#93e2da')+word(405,344,'🌙',77)+word(567,111,'💤',55,'float');
   one(night+dino(410,223,340),'하암, 이불을 덮어 줄래?','🌛','코 자자',()=>effect(sleep,'토닥토닥…','airship',()=>finish(sleep,'새근새근, 아기 공룡이 잠들었어!'),1100))
  }
  draw()
 })
})();
