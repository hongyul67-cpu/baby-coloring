(()=>{
 const {story,one,ink,at,oval,box,word,path,image,grow,motion,slide,spark,stripe,row,pick,other,slot,speech,stars}=town;
 const flavours=[['🍓','딸기','#ff98ac'],['🍫','초코','#ae7057'],['🍋','레몬','#ffdb60']];
 const toppings=[['🍒','체리'],['🫐','블루베리'],['🍓','딸기']];
 const labels=['곰돌이빵','생일 케이크','별 쿠키'];
 const kitchen=stripe('#bde7e7','#ef8c9e')+box(0,284,820,156,0,'#f7c79a')+box(0,296,820,13,4,'#fff2d8')+box(0,394,820,9,4,'#da9867');
 const dough='#ffe5aa',gold='#f5b766';
 const plate=oval(410,337,265,60,'#93cadd',ink)+oval(410,326,265,58,'#fffaf2',ink);
 const cookie='M0 -113Q12 -114 40 -48L105 -39Q125 -34 69 24L75 88Q70 107 0 71Q-77 113 -76 84L-68 23Q-125 -36 -105 -39L-42 -49Q-13 -114 0 -113Z';
 function bake(k,hot,icing,top){
  const c=hot?gold:dough;
  const face=oval(-41,-7,10,14,ink)+oval(41,-7,10,14,ink)+oval(-38,-12,4,4,'white')+oval(44,-12,4,4,'white')+oval(-63,15,13,9,'#ff928e')+oval(63,15,13,9,'#ff928e')+path('M-12 9Q0 33 12 9','none',5);
  let base;
  if(!k){
   base=[-1,1].map(j=>oval(j*82,-77,45,44,c,ink,6)+oval(j*82,-77,27,25,icing||'#ffc797')).join('')+oval(0,0,126,101,c,ink,6)+oval(0,23,57,46,icing||'#fff4ca')+face;
  }else if(k===1){
   base=box(-130,-61,260,139,33,c,ink,6)+box(-130,19,260,23,9,icing||'#ffefc6',ink)+oval(0,-56,130,43,c,ink,6);
   if(icing)base+=path('M-131 -49Q-132 -103 0 -103Q131 -103 131 -49V-12Q110 25 86 -19Q57 21 28 -12Q-1 26 -30 -14Q-61 21 -85 -15Q-121 23 -131 -10Z',icing,5)+oval(0,-65,99,23,'#fff4df');
  }else base=path(cookie,c,6)+(icing?at(0,0,path(cookie,icing),.82):'')+at(0,0,face,.65);
  if(top)base+=word(k===2?51:0,k===1?-98:k===2?-45:-76,top,k===2?54:70,'pop');
  return base
 }
 const bowl=(mix,anim)=>oval(411,369,155,24,'#d79c78')+path('M209 214H611Q608 374 411 374Q219 374 209 214Z','#8ebeff',6)+oval(410,215,201,63,'#e3f7ff',ink,6)+oval(411,220,182,45,mix)+
 (anim?motion(word(411,157,'🥄',140,'sway'),'-95 0;0 -32;95 0;0 19;-95 0;0 -32;95 0;0 19;0 0',1240):word(369,188,'🥚',84)+word(481,179,'🥛',93))+word(410,320,'💗',50);
 const oven=box(150,75,520,341,44,'#f07579',ink,6)+box(178,137,465,246,32,'#88425b',ink)+box(198,158,425,205,28,'#ffad61',ink)+box(250,96,311,21,10,'#ffeacb',ink)+oval(608,106,17,17,'#a6f678',ink)+box(215,318,392,16,7,'#ded5f6',ink);
 const candles=lit=>[332,488].map(x=>box(x-10,86,20,78,7,'#82c8ff',ink)+path('M'+x+' 86v-13','none')+(lit?at(x,71,path('M0 0Q-26 -7 0 -39Q27 -9 0 0Z','#ffbe38'),1,'sway'):'')).join('');
 let last;
 story('토끼 빵집에서 뭘 만들까?',labels.map((name,i)=>[['🐻','🎂','⭐'][i],name,at(0,-6,bake(i,true,flavours[i][2],'🍒'),.78)]),k=>{
  let taste,top;
  const guest=last=other(['pupu','pony','bunnycarrot','hammy','trio','penguinbaby'],last);
  const counter=kitchen+plate,ready=()=>counter+at(410,244,bake(k,true,taste,top),1.12);
  const cut=['동그란 귀 두 개를 붙여 줘!','휘리릭, 케이크 틀에 부어 줘!','별 모양 틀로 꾹 눌러 줘!'];
  const order=()=>kitchen+image(guest,244,244,293,'bob')+speech(496,162,at(0,0,bake(k,true,flavours[k][2]),.45))+image('baker',679,315,220);
  return [
   ()=>one(order(),labels[k]+' 하나 주세요!','🧺','재료 담기',()=>[kitchen+bowl('#fff4d8')+slide(word(306,179,'🌾',89),0,-170,780),'달걀과 우유가 퐁당!','fish']),
   ()=>one(kitchen+bowl('#fff4d8'),'빙글빙글, 반죽을 섞자!','🥄','섞기',()=>[kitchen+bowl(dough,true)+spark(410,155),'휘휘, 반죽이 말랑말랑!','pancook',1420]),
   ()=>one(counter+oval(410,269,163,83,dough,ink)+word(415,142,['🐻','🥣','⭐'][k],90,'bob'),cut[k],['🐻','🥣','⭐'][k],['귀 붙이기','틀에 붓기','별 찍기'][k],()=>{
    const made=k===0?oval(410,251,126,101,dough,ink)+[-1,1].map(j=>slide(oval(410+82*j,171,45,44,dough,ink),j*90,-103,770)).join(''):k===1?grow(410,257,bake(k,false))+motion(word(410,98,'🥣',88),'80 -20;0 0;-60 -90'):at(410,250,bake(k,false))+slide(at(410,250,path(cookie,'none',12)),0,-165,730);
    return [counter+made,['쫑긋, 귀가 두 개!','주르륵, 쏙 들어갔어!','콕! 별이 나왔어!'][k],'baker']
   }),
   ()=>one(kitchen+oven+at(410,275,bake(k,false),.43),'토끼 제빵사가 구워 줄게!','⏲️','종 누르기',()=>[kitchen+oven+at(410,249,motion(bake(k,true),'.42;.54;.65;.76;.7',1370,'scale'))+word(726,155,'⏰',81,'shake'),'오븐에서 부풀어 올라요!','bus',1560]),
   ()=>[counter+at(410,220,bake(k,true),1.09)+row((x,j)=>word(x,377,flavours[j][0],62,'bob')),'어떤 맛 크림을 짤까?',flavours,j=>{
    taste=flavours[j][2];
    return [ready()+motion(word(410,156,'🍦',90),'-131 0;0 -34;126 0;0 -40;-121 0',1080),flavours[j][1]+' 크림을 사르르!','paintpuppy']
   }],
   ()=>[counter+at(410,222,bake(k,true,taste))+row((x,j)=>word(x,377,toppings[j][0],61,'bob')),'위에 과일을 올려 줘!',toppings,j=>{
    top=toppings[j][0];return [ready()+spark(433,151),toppings[j][1]+'까지 올렸어!','starfish']
   }],
   ()=>one(ready()+(k===1?candles(true):word(661,156,'🎁',85,'sway')),['빵 봉투에 쏙 담아 볼까?','생일 축하해! 촛불을 후 불어 봐!','쿠키 상자에 리본을 묶어 줘!'][k],['🛍️','🌬️','🎀'][k],['포장하기','후 불기','묶어 주기'][k],()=>{
    const parcel=box(270,147,280,236,26,k?'#bfa6fb':'#f7c386',ink)+at(410,261,bake(k,true,taste,top),.82)+grow(410,135,word(0,0,'🎀',104));
    return [k===1?ready()+candles(false)+slide(word(623,73,'💨',85),-407,0,1050)+stars():kitchen+parcel,k===1?'후우! 생일 축하해!':'짜잔! 선물 완성!','airship']
   }),
   ()=>[kitchen+image(guest,248,250,308,'bob')+at(562,263,bake(k,true,taste,top),1.13,'pop')+word(394,118,'💗',61,'float'),pick(['와, 내가 좋아하는 '+labels[k]+'!','달콤한 냄새가 솔솔 나!','맛있는 선물 고마워!'])]
  ]
 })
})();
