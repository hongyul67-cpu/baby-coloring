(()=>{
 const {missions,at,ink,box,path,oval,image,word,field,one,speech,row,group,pick,move,slide,scale,grow,spark,pos,find,ask,cloud,face,dots,turn,spin,tint,swatches}=adventures;
 const sky=box(0,0,820,440,0,'#252857')+group(63,i=>oval((43+i*119)%814,(22+i*161)%435,i%3+1,i%3+1,['#ffe793','#c9e3ff','#fff'][i%3]));
 const world=(s=1)=>at(0,0,oval(0,0,85,85,'#65bfff','#bfdfff',6)+path('M-80 -21Q-38 -79 -7 -40Q19 -8 -40 34Q-70 16 -80 -21M42 -70Q108 -19 53 57Q0 16 42 -70Z','#86e2ac',0)+face(0,9,.84),s,'bob');
 const moon=sky+at(688,96,world(.69))+oval(410,544,660,290,'#b6addf')+group(5,i=>oval(64+i*166,344+32*(i%3),56,16,'#9187bf','#d1c8fa',5));
 const bun=(x=202,y=232,s=242)=>image('spacebun',x,y,s,'bob');
 const rock=(c,s=1)=>at(0,0,path('M-44 25L-39 -17L-8 -46L39 -31L57 21L27 42L-22 41Z',c)+path('M-29 -17L-9 -29L13 -23','none',5),s);
 const ship=(x=415,y=212,s=276)=>image('rocket',x,y,s);
 const ring=(s=1,c='#d18fe6')=>at(0,0,oval(0,0,75,75,c,'#ecceff',5)+face(0,-14,.85)+turn(-13,path('M-74 -5C-229 18 181 65 77 -6C130 1 153 42 13 45Q-197 40 -74 -5Z','#ffce70',4)),s,'bob');
 const pad=field()+box(0,344,820,96,0,'#9eacc7')+box(286,307,268,63,22,'#73779c',ink);
 const fuel=box(175,310,470,80,30,'#ffffff',ink)+group(4,j=>box(189+j*111,325,99,49,16,'#d5dfec'));
 const launch=()=>one(pad+ship(410,172,286)+bun(142,234,193),'셋, 둘, 하나! 로켓을 발사해 줘!','🚀','발사',()=>[pad+group(3,i=>cloud(267+i*141,325,1.4))+move(ship(0,0,298),'398 174;417 164;404 146;410 44;459 -198',1690),'우주로 슈우웅!','rocket',1820]);
 function landing(){
  const flag=box(0,-134,10,169,4,'#f3f2ff',ink)+path('M7 -127Q48 -145 108 -116V-46Q54 -70 7 -48Z','#ffc754')+word(54,-95,'⭐',54);
  return [
   ()=>one(pad+bun(406,195,283),'우주복과 헬멧을 확인해 줘.','🧑‍🚀','준비하기',()=>[pad+bun(406,195,283)+move(word(0,0,'🔍',115),'359 102;493 164;406 292'),'우주복 준비 끝!','bus',1420]),
   ()=>one(pad+ship(413,163,270)+fuel,'로켓에 연료를 채워 줘!','⚡','채우기',()=>[pad+ship(413,163,270)+fuel+at(191,326,scale(box(0,0,435,47,16,'#65d9ab'),'.01 1;1 1',1140)),'가득 찼어!','fish',1350]),
   launch,
   ()=>one(moon+ship(416,104,176),'달 표면에 살살 내려앉자!','🌙','착륙',()=>[moon+slide(ship(419,241,255),0,-310,1560)+cloud(330,349,.74)+cloud(515,348,.72),'사뿐히 착륙!','airship',1700]),
   ()=>one(moon+bun(195,269,223),'달에서는 몸이 가벼워. 폴짝 뛰어 볼까?','🐇','달 점프',()=>[moon+move(bun(0,0,224),'195 269;293 149;413 114;521 146;620 263',1570),'둥실둥실, 멀리도 뛰었어!','rabbit',1700]),
   ()=>one(moon+bun(620,263,224),'토끼의 별 깃발을 꽂아 줘.','🚩','깃발 꽂기',()=>[moon+bun(620,263,224)+slide(at(337,284,flag),0,-263),'펄럭펄럭!','starfish']),
   ()=>[moon+bun(583,230,294)+at(337,284,flag,1,'sway'),'달에서 지구로 인사하자!']
  ]
 }
 const wing=(s=1)=>at(0,0,box(-91,-54,182,108,12,'#548de1','#cbd8f5',5)+group(4,i=>box(-65+i*42,-51,5,100,2,'#aecaff'))+box(-89,-2,178,5,2,'#aecaff'),s);
 function sat(n){
  return box(164,197,492,33,12,'#aaaace',ink)+box(325,138,170,145,33,'#f6d191',ink)+face(411,204)+
   (n>0?at(217,210,wing()):word(213,211,'❓',76,'pulse'))+(n>1?at(603,210,wing()):word(603,211,'❓',76,'pulse'))+
   (n>2?path('M409 139L416 85','none',11)+path('M353 65L474 94Q378 170 353 65Z','#e8f5ff')+oval(424,53,16,16,'#ff93ac',ink):'')
 }
 function fix(){
  return [
   ()=>one(sky+bun()+speech(394,109,word(0,0,'📡',74))+at(445,156,sat(0),.42),'인공위성에서 구조 신호가 와요!','📻','신호 찾기',()=>[sky+slide(sat(0),387,-176),'날개 두 쪽이 떨어졌어!','postie']),
   ...[0,1].map(i=>()=>{
    const side=i?1:-1;
    const pieces=[['🟡','동그라미'],['🟦','네모'],['🔺','세모']];
    const shape=j=>[oval(0,0,39,39,'#ffcd58',ink),wing(.54),path('M0 -46L52 38H-52Z','#ff958d')][j];
    const order=i?[1,2,0]:[0,1,2];
    return ask(sky+sat(i)+row((x,j)=>at(x,364,shape(order[j]))),(i?'오른쪽':'왼쪽')+'에 네모 날개를 달아 줘!',order.map(j=>pieces[j]),order.indexOf(1),()=>[sky+sat(i+1)+slide(at(410+side*193,210,wing()),-side*179,164)+spark(410+side*193,218),'찰칵, 햇빛을 받을 수 있어!','mechanic'])
   }),
   ()=>one(sky+sat(2)+word(410,86,'📡',82,'bob'),'접시 안테나를 올려 줘!','📡','안테나 달기',()=>[sky+sat(3)+dots(403,109),'안테나가 쏙!','starfish']),
   ()=>one(sky+sat(3),'전원을 켜고 지구를 불러 볼까?','🔋','전원 켜기',()=>[sky+sat(3)+at(407,52,scale(oval(0,0,54,38,'none','#98ebff',6),'.2;.7;1.1',850))+grow(719,338,world(.78)),'삐삐! 지구와 연결됐어!','bus']),
   ()=>[sky+at(21,41,sat(3),.77)+at(667,280,world(1.38))+bun(174,342,166),'지구야 안녕! 신호가 잘 들려!']
  ]
 }
 const ufo=(s=1,c='#ac84ed')=>at(0,0,oval(0,-17,76,71,'#c7f9ff',ink)+oval(0,-17,56,47,'#a6e585',ink)+face(0,-28,.73)+oval(0,28,122,36,c,ink,6)+[-68,0,68].map(j=>oval(j,30,12,11,'#ffe97e',ink)).join(''),s,'bob');
 const planets=[['🌎','지구'],['🪐','고리별'],['🌙','달']];
 const planet=(i,s=1)=>[world(s),ring(s),at(0,0,oval(0,0,80,80,'#fff3b4')+oval(-34,-27,67,67,'#252857')+word(37,12,'⭐',40),s)][i];
 function friend(){
  const home=pick([0,1,2]);let c;
  const signal=sky+at(294,224,ufo(1.41))+speech(587,120,planet(home,.56));
  return [
   ()=>one(signal,'길 잃은 우주 친구가 신호를 보내요.','👋','인사하기',()=>[signal+slide(bun(646,308,209),265,0),'안녕! 같이 집을 찾자.','spacebun']),
   ()=>[sky+at(410,190,ufo(1.65))+swatches(),'우주선을 어떤 색으로 꾸며 줄까?',tint,j=>{
    c=tint[j][0];return [sky+at(410,205,ufo(1.77,c))+move(word(0,0,'🖌️',93),'188 283;408 226;638 249'),'반짝반짝 새 옷을 입었어!','paintpuppy',1450]
   }],
   ()=>one(sky+at(410,162,ufo(1.38,c))+row(x=>word(x,350,'⭐',91,'pulse')),'반짝이는 별 세 개를 모아 줘!','⭐','별 모으기',()=>[sky+at(410,162,ufo(1.38,c))+row(x=>slide(word(410,208,'⭐',72),x-410,146,1050)),'하나, 둘, 셋! 힘이 났어!','unicorn',1420]),
   ()=>ask(sky+speech(405,86,planet(home,.62))+row((x,j)=>at(x,292,planet(j,.98))),planets[home][1]+' 그림을 찾아 줘!',planets,home,()=>[sky+at(pos(home),292,planet(home))+slide(at(pos(home),125,ufo(.72,c)),403-pos(home),-189),'찾았다! 집으로 가자!','starfish']),
   ()=>one(sky+at(584,173,planet(home,1.49))+at(172,307,ufo(.91,c)),'우주 친구를 데려다주자!','🛸','집으로',()=>[sky+at(584,173,planet(home,1.49))+move(at(0,0,ufo(.76,c)),'172 307;227 115;427 81;637 135;623 330',1780),'빙그르르, 도착했어!','rocket',1900]),
   ()=>[sky+at(565,178,planet(home,1.31))+at(433,319,ufo(.91,c))+bun(182,241,260),'다음에 또 만나! 고마워!']
  ]
 }
 const rover=(x,y)=>at(x,y,box(-92,-64,184,83,28,'#a6defe',ink)+face(0,-34,.76)+[-65,65].map(j=>at(j,25,spin(oval(0,0,36,36,'#76678a',ink)+box(-19,-9,38,18,9,'#fff'),1400))).join(''));
 function samples(){
  const k=pick([0,1,2]),types=[['🔴','빨강','#ff8796'],['🟡','노랑','#ffdf68'],['🔵','파랑','#66cdf4']];
  const all=moon+row((x,j)=>at(x,318,rock(types[j][2],1.28)));
  const lab=sky+box(184,47,452,349,50,'#cdcaf2',ink)+box(207,78,406,204,25,'#3e436e',ink)+oval(411,336,36,36,'#87f3c9',ink);
  return [
   ()=>one(moon+rover(184,302)+bun(585,207),'달 탐사차를 움직여 볼까?','🛞','탐사 시작',()=>[moon+move(rover(0,0),'85 301;279 272;459 296;683 307',1450),'덜컹덜컹, 돌을 찾았어!','truck',1640]),
   ()=>ask(all+speech(410,106,rock(types[k][2])),types[k][1]+' 돌을 찾아 줘!',types,k,()=>[all+slide(word(pos(k),254,'🔍',127),0,-210),'반짝이는 돌이야!','starfish']),
   ()=>one(moon+rover(187,293)+at(558,303,rock(types[k][2],1.47)),'탐사차의 로봇 팔로 돌을 집자!','🦾','집어 올리기',()=>[moon+rover(187,293)+move(at(0,0,rock(types[k][2])+word(0,-67,'🦾',95)),'558 303;558 201;347 175;196 176',1530),'위로 쏙! 잘 잡았어!','mechanic',1680]),
   ()=>one(lab+at(410,170,rock(types[k][2],1.6)),'분석기의 초록 버튼을 눌러 줘!','🟢','분석하기',()=>[lab+at(410,170,spin(rock(types[k][2],1.55),1730))+move(box(218,89,384,9,5,'#9affa7'),'0 0;0 174;0 0',1370),'삐빅! 속에 뭐가 있지?','postie',1460]),
   ()=>one(lab+word(410,166,'💎',133,'pulse'),'보석을 발견했어. 사진을 찍자!','📷','사진 찍기',()=>[lab+grow(410,175,box(-96,-88,192,183,10,'white')+word(0,0,'💎',129))+spark(443,151),'찰칵! 멋진 사진이야!','baker']),
   ()=>[moon+bun(238,221,285)+speech(526,176,word(0,0,'💎',98))+rover(594,332),'오늘은 달 보석을 발견했어!']
  ]
 }
 missions('토끼 우주비행사, 어디로 떠날까?',[
  ['🚀','달 착륙',ship(0,-12,222)],['📡','위성 수리',at(-141,-78,sat(3),.344)],
  ['🛸','우주 친구',ufo(.9)],['💎','달 탐사',rover(0,15)+at(0,-79,rock('#ea91ce',.76))]
 ],[landing,fix,friend,samples])
})();
