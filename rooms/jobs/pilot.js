(()=>{
 const {missions,at,ink,box,path,oval,image,word,field,one,speech,row,group,pick,move,slide,scale,grow,spark,pos,find,ask,cloud,face,dots,turn,spin,tint,swatches}=adventures;
 const pilot=(x=168,y=232,s=287)=>image('pilotcat',x,y,s,'bob');
 const places=[['🌴','야자수'],['🌸','분홍꽃'],['⛄','눈사람']];
 const blue=box(0,0,820,440,0,'#b7eaff')+oval(667,73,53,53,'#ffe375');
 const day=blue+cloud(150,97,.93)+cloud(511,296,.77)+cloud(728,215,.51);
 const road=box(0,317,820,123,0,'#797898')+group(6,j=>box(153*j,376,96,12,6,'white'));
 const port=field()+cloud(150,97,.93)+road;
 const ocean=blue+box(0,275,820,165,0,'#58bfea')+group(11,j=>box(14+j*79,307+j%4*27,52,8,4,'#d2faff'));
 function plane(c='#ef7481',wheels=false,s=1){
  return at(0,0,path('M-24 -23L-99 -107Q-38 -139 58 -34Z',c,5)+
   (wheels?[-71,86].map(x=>box(x-5,31,10,49,4,ink)+oval(x,77,19,19,'#787696',ink,5)+oval(x,77,8,8,'#fff')).join(''):'')+
   path('M-134 33L-190 -83Q-173 -104 -139 -93L-83 -32Q55 -28 80 -49Q144 -63 162 -19Q232 16 162 45Q111 60 -54 52Q-123 54 -134 33Z','#fffcf6',6)+
   path('M-171 -40L-190 -83Q-173 -104 -139 -93L-92 -40Z',c)+path('M76 -43Q133 -71 159 -21L90 -10Z','#9ce9ff',5)+
   [-81,-28,25].map(x=>oval(x,0,16,16,'#97d1ff',ink)).join('')+path('M-28 17L-108 99Q-43 126 55 24Z',c,5)+face(118,17,.62),s)
 }
 const flying=(x,y,c,s=.8)=>at(x,y,plane(c,false,s),1,'bob');
 const takeoff=c=>()=>one(port+at(232,254,plane(c,true,.74)),'활주로를 달려 하늘로 올라가자!','✈️','이륙',()=>[port+move(turn(-9,plane(c,true,.71)),'-14 251;233 251;426 203;645 83;934 -64',1940),'부우웅! 구름 위로 올라가요.','airplane',2030]);
 const colors=fn=>()=>[day+at(410,210,plane('#a4c0e8',false,1.33))+swatches(),'날개 색을 골라 줘!',tint,j=>{
  const c=tint[j][0];fn(c);return [day+grow(410,209,plane(c,false,1.38))+spark(420,146),tint[j][1]+'빛 날개 완성!','paintpuppy']
 }];
 function vacation(){
  const guest=pick(['bunnycarrot','milky','pony','pupu']),k=pick([0,1,2]);
  const cabin=box(0,0,820,440,0,'#ffefcf')+box(0,357,820,83,0,'#cca59c')+row(x=>box(x-76,29,152,127,35,'#a4dcff',ink)+cloud(x,101,.53));
  const seat=box(271,92,278,304,59,'#bc9ae8',ink)+image(guest,409,229,348,'bob');
  const belt=box(252,283,317,40,14,'#746598',ink)+box(369,269,81,67,12,'#ffc761',ink);
  const shore=ocean+oval(410,375,327,85,'#ffe6ae')+word(631,225,places[k][0],165,'sway');
  return [
   ()=>ask(cabin+image(guest,395,125,202)+row((x,j)=>box(x-94,248,188,131,21,'white',ink)+word(x,313,places[j][0],84)),places[k][1]+' 그림이 있는 비행기 표를 찾아 줘!',places,k,()=>[cabin+pilot()+grow(552,237,box(-164,-91,328,182,26,'white',ink)+word(-47,0,places[k][0],88)+word(80,0,'✅',65)),'탑승권 확인! 어서 오세요!','postie']),
   ()=>one(cabin+seat,'안전띠를 찰칵 채워 줘!','🔒','안전띠',()=>[cabin+seat+slide(belt,-481,0,810),'찰칵! 출발 준비 끝!','mechanic']),
   takeoff('#f78ca8'),
   ()=>one(day+flying(397,212,'#f78ca8',1.28),'창밖에 뭐가 있을까? 가리개를 열어 줘!','🪟','창문 보기',()=>[shore+box(0,0,820,440,95,'none','#fff6eb',53)+move(box(0,0,820,452,75,'#fff3df',ink),'0 0;0 -422',1260),places[k][1]+' 마을이 보여!','airship',1470]),
   ()=>one(shore+flying(211,105,'#f78ca8',.65)+road,'바퀴를 내리고 천천히 착륙하자.','🛬','착륙',()=>[shore+road+move(plane('#f78ca8',true,.72),'-98 28;120 115;332 257;586 266',1810),'사뿐히 도착했어!','pilotcat',1960]),
   ()=>[shore+pilot(231,254,268)+image(guest,443,267,243,'bob'),'즐거운 여행 보내!']
  ]
 }
 const crate=sign=>at(0,0,box(-64,-54,128,108,13,'#f8ba77',ink)+box(-13,-53,26,105,5,'#ffea97')+word(0,0,sign,63));
 const chute=sign=>path('M-115 -107L-45 3H45L115 -107Z','none')+path('M-115 -107C-118 -233 118 -233 115 -107Q60 -140 0 -107Q-55 -140 -115 -107Z','#ee7586',5)+path('M-38 -122Q-25 -258 35 -122L0 -107Z','#fff1ae',3)+crate(sign);
 function delivery(){
  const names=[['🥕','당근'],['🍌','바나나'],['🍎','사과']],k=pick([0,1,2]),sign=names[k][0];
  const island=ocean+row((x,j)=>oval(x,362,126,48,'#ffe39e',ink)+word(x,292,names[j][0],101));
  return [
   ()=>ask(port+pilot(418,161,220)+row((x,j)=>at(x,322,crate(names[j][0]))),sign+' '+names[k][1]+' 상자를 실어 줘!',names,k,()=>[port+at(406,218,plane('#ffca67',true,1.09))+slide(at(373,219,crate(sign),.53),-322,95),'화물칸에 쏙!','builder']),
   takeoff('#ffca67'),
   ()=>one(day+flying(384,189,'#ffca67',1.16)+at(401,343,crate(sign)),'상자에 낙하산을 달아 줘!','🪂','낙하산',()=>[day+grow(415,292,chute(sign)),'활짝! 바람을 타요!','airship']),
   ()=>ask(island+flying(390,95,'#ffca67',.73),names[k][1]+' 섬을 찾아 줘!',names,k,()=>[island+slide(flying(pos(k),102,'#ffca67',.59),405-pos(k),0,900),'여기야! 기다리는 친구가 있어.','bus']),
   ()=>one(island+flying(pos(k),102,'#ffca67',.59),'낙하산으로 선물을 보내자!','🎁','선물 보내기',()=>[island+move(at(0,0,chute(sign),.84),pos(k)+' 45;'+(pos(k)-33)+' 141;'+(pos(k)+31)+' 217;'+pos(k)+' 335',1730),'살랑살랑, 섬에 닿았어!','airship',1900]),
   ()=>[island+image(['rabbit','hammy','pony'][k],410,229,286,'bob')+at(410,338,crate(sign)),'맛있는 선물이 도착했어!']
  ]
 }
 const dusk=box(0,0,820,440,0,'#34396d')+group(43,i=>oval(i*221%818,i*71%184,2,2,'#fff6a1'))+word(680,91,'🌙',90);
 const runway=(lit=true)=>path('M351 158H469L765 440H55Z','#676889',6)+group(6,j=>box(401,179+43*j,17,23,3,'white'))+group(12,i=>{
  const j=i%6;
  return oval(410+(i<6?-1:1)*(76+51*j),177+47*j,6+j,6+j,lit?'#ffed7e':'#848498')
 });
 const control=box(-94,-31,188,64,32,'#6985bf',ink,7)+[-1,1].map(d=>box(d*86-23,-79,46,120,22,'#9fcef2',ink,6)).join('')+oval(0,0,35,35,'#ffdb6c',ink)+word(0,0,'⭐',38);
 const panel=path('M0 278Q410 243 820 278V440H0Z','#544c6c')+at(406,357,control)+[127,696].map(x=>oval(x,350,51,51,'#f9fbff','#adc7ff',6)+at(x,350,turn(-36,path('M0 0V-31','none',7)))).join('');
 function night(){
  const windowView=dusk+runway(true);
  const blur=cloud(146,207,1.5)+cloud(401,174,2.1)+cloud(668,222,1.7);
  const hints=[['🔴','빨강'],['🟢','초록'],['🟡','노랑']];
  return [
   ()=>one(dusk+flying(393,209,'#bd96ff',1.38),'달이 떴어! 조종석으로 들어가자.','🎧','교신하기',()=>[dusk+grow(410,217,at(-410,-217,panel))+word(410,126,'📡',98,'pulse'),'관제탑에서 신호가 왔어!','postie']),
   ()=>ask(dusk+row((x,i)=>word(x,176,hints[i][0],118,'pulse'))+panel,'초록 불빛을 찾아 줘!',hints,1,()=>[windowView+panel+grow(410,94,word(0,0,'✅',94)),'불빛이 반짝반짝!','bus']),
   ()=>one(windowView+blur+panel,'구름 사이로 활주로를 찾아보자.','☁️','구름 통과',()=>[windowView+move(blur,'0 0;0 -334',1310)+panel,'앞이 환해졌어!','airplane',1440]),
   ()=>one(dusk+at(-117,0,runway())+panel,'조종간을 잡고 가운데로 맞춰 줘.','🛞','가운데로',()=>[dusk+slide(runway(),-117,0,1180)+panel+at(406,357,town.motion(control,'0;22;0',1200,'rotate')),'가운데 선에 딱 맞았어!','pilotcat',1390]),
   ()=>one(windowView+panel,'반짝이는 길을 따라 내려가자!','🛬','착륙',()=>[dusk+at(410,178,scale(at(-410,-178,runway()),'1;1.55;3.6',1580))+panel,'사뿐, 바퀴가 닿았어요!','airplane',1780]),
   ()=>[dusk+road+at(456,244,plane('#bd96ff',true,1.17))+pilot(122,285,202),'잘 도착했어! 멋진 밤이야!']
  ]
 }
 const rainbow=group(5,j=>path('M113 '+(354+j*18)+'Q410 '+(-168+j*29)+' 707 '+(354+j*18),'none',17).replace(ink,['#f06e87','#ffaa5b','#ffe67e','#63d6af','#b693fc'][j]));
 function showtime(){
  let c,shape;
  const trace=()=>at(410,216,shape?path('M0 153C-311 -36 -106 -203 0 -84C106 -203 311 -36 0 153','none',27).replace(ink,c):oval(0,0,173,157,'none',c,26));
  return [
   colors(v=>c=v),
   ()=>takeoff(c)(),
   ()=>one(day+flying(217,196,c,.81),'시원하게 한 바퀴 돌아 볼까?','🌀','빙글빙글',()=>[day+at(410,223,town.motion(at(0,-128,plane(c,false,.55)),'0;360',1720,'rotate')),'빙그르르, 멋지다!','airplane',1890]),
   ()=>[day+oval(213,228,123,123,'none',c,21)+at(617,204,path('M0 144C-242 -19 -89 -166 0 -64C89 -166 242 -19 0 144','none',23).replace(ink,c)),'하늘에 어떤 그림을 그릴까?',[['⭕','동그라미'],['💗','하트']],j=>{
    shape=j;return [day+at(410,221,scale(at(-410,-221,trace()),'.2;.55;1',1310))+move(plane(c,false,.42),j?'410 129;518 92;579 195;410 367;265 228;291 97;410 132':'410 61;577 218;410 370;240 214;410 61',1730),j?'사랑해, 커다란 하트!':'동글동글, 커다란 원!','pilotcat',1900]
   }],
   ()=>one(day+trace()+flying(282,222,c,.65),'친구 비행기와 무지개를 만들자!','🌈','무지개',()=>[day+grow(410,299,at(-410,-299,rainbow),1410)+move(plane(c,false,.61),'20 310;212 153;412 77;610 148;810 328',1600),'하늘에 무지개가 떴어!','unicorn',1810]),
   ()=>[day+rainbow+flying(402,177,c,.95)+flying(194,300,'#ffb841',.51)+flying(614,300,'#af8cfa',.51),'우리 함께 날아가자!']
  ]
 }
 missions('야옹이 조종사, 어떤 비행을 할까?',[
  ['🛫','첫 비행',at(0,-8,plane('#fa90ae',true,.55))],
  ['🪂','섬 배달',at(0,36,chute('🍎'),.71)],
  ['🌙','밤 착륙',word(0,-77,'🌙',75)+at(0,28,control,.88)],
  ['🌈','하늘 쇼',word(0,-15,'🌈',164)+at(0,21,turn(-19,plane('#86abea',false,.48)))]
 ],[vacation,delivery,night,showtime])
})();
