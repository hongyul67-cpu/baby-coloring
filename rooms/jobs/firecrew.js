(()=>{
 const {missions,at,ink,box,path,oval,image,word,field,one,speech,row,group,pick,move,slide,scale,grow,spark,pos,find,ask,cloud,face,pathWater,turn,spin,stars}=adventures;
 const bear=(x=159,y=264,s=236)=>image('firebear',x,y,s,'bob');
 const truck=(x=197,y=271,s=300)=>image('fire',x,y,s);
 const flame=(s=1)=>at(0,0,path('M0 69C-88 72 -76 -8 -58 -40Q-49 -10 -30 -13Q-6 -53 -12 -93Q35 -72 43 -14L61 -34C79 29 61 72 0 69Z','#ff6648',5)+path('M-9 66Q-58 47 -29 4L-16 19L11 -31Q70 60 -9 66Z','#ffe259',0),s,'sway');
 const station=box(0,0,820,440,0,'#ffe9bd')+box(0,334,820,106,0,'#97a7be')+box(52,60,716,300,35,'#f08272',ink)+box(93,113,634,245,15,'#fff8e1',ink)+word(410,65,'🚨',89,'pulse');
 const tree=(x,y,s=1)=>at(x,y,box(-26,0,52,150,12,'#bd8057',ink)+path('M-89 20C-190 -64 -69 -121 -70 -105Q-33 -172 29 -124Q110 -141 107 -65C187 20 56 90 1 30Q-51 69 -89 20Z','#6ac69a',5),s);
 const city=field()+box(0,335,820,105,0,'#aab2c8')+row(x=>box(x-71,395,142,11,5,'white'));
 const start=(line,art,vehicle=truck(495,277,336))=>()=>one(station+bear(176,238,244)+vehicle,line,'🚨','출동',()=>[art,'출동! 길을 비켜 주세요!','fire',1470]);
 const pipe=(tx,ty)=>path('M33 396Q274 307 237 383T339 327','none',28).replace(ink,'#ef6755')+at(336,326,turn(-38,box(-24,-21,97,42,9,'#a6aeca',ink)+box(42,-30,31,60,9,'#62baff',ink)))+pathWater(388,280,tx,ty);
 function engine(){
  const house=city+box(477,149,288,196,13,'#ffd180',ink)+path('M442 151L597 41Q620 25 641 41L797 151Z','#ff9397',6)+box(503,176,235,104,15,'#7d6470',ink);
  const scene=house+bear()+box(259,291,80,78,15,'#fa7669',ink)+oval(299,331,29,29,'#eff6ff',ink)+path('M299 331l12 -12','none',6);
  const heat=(a,b)=>at(556,201,flame(a))+at(682,214,flame(b));
  const truckIn=slide(truck(244,276,331),-435,0,1270);
  const tools=[['🚒','소방차'],['🚜','트랙터'],['🚌','버스']];
  return [
   ()=>ask(station+row((x,j)=>image(['fire','tractor','bus'][j],x,249,235)),'모두 밖으로 나왔대. 소방차를 찾아 줘!',tools,0,()=>[house+heat(1,.84)+truckIn,'소방관 곰돌이가 도착했어!','fire',1500]),
   ()=>one(scene+heat(1,.84),'곰돌이의 긴 호스를 연결해 줘!','🔧','호스 연결',()=>[scene+heat(1,.84)+slide(word(365,318,'🔧',116,'sway'),-180,36),'찰칵, 단단히 연결했어!','mechanic']),
   ()=>one(scene+heat(1,.84),'물 펌프의 손잡이를 돌려 줘!','⚙️','물 펌프',()=>[scene+heat(1,.84)+at(323,243,spin(word(0,0,'⚙️',112),660)),'빙글빙글, 물이 차올라!','fish']),
   ...[0,1].map(j=>()=>one(scene+heat(j?.28:1,j?.89:.84),j?'남은 불꽃도 꺼 줄래?':'큰 불꽃에 물을 뿌려 줘!','💦',j?'한 번 더':'물 뿌리기',()=>[house+bear()+at(556,213,scale(flame(j?.28:1),'1;.68;.08',1280))+at(682,213,scale(flame(.87),j?'1;.7;.05':'1;1.06;1',1280))+pipe(j?682:556,203),j?'치이익, 불이 꺼졌어!':'쏴아! 불꽃이 작아졌어!','firebear',1520])),
   ()=>one(scene+cloud(619,174,.9,'#dcd9e8'),'곰돌이와 마지막으로 확인해 보자!','🔍','살펴보기',()=>[house+bear()+move(word(0,0,'🔍',113),'530 215;709 215;593 173'),'구석구석 다 살폈어!','starfish',1460]),
   ()=>[house+bear(276,249,292)+image('pupu',630,228,109,'sway')+spark(619,159),'불이 꺼졌어! 소방관님 고마워요!']
  ]
 }
 function ladder(){
  const k=pick([0,1,2]),x=pos(k);
  const kitty=(cx,cy,s=142)=>image('catface',cx,cy,s,'bob');
  const park=field()+row(x=>tree(x,238,1.07));
  const caught=park+kitty(x,115);
  const lift=h=>at(x,379,group(2,j=>box(-55+j*86,-h,24,h,8,'#ffcf58',ink))+group(Math.floor(h/41),j=>box(-39,-31-j*41,78,11,5,'#fff5ad',ink,3)));
  const carrier=box(-96,-19,192,65,15,'#fc8078',ink)+box(-106,-22,212,19,7,'#fff0a6',ink);
  const ride=at(0,0,kitty(0,-56,112)+carrier);
  return [
   start('야옹! 나무 위에서 소리가 나!',park+slide(truck(408,310,265),-553,0,1190)),
   ()=>find(caught,'야옹이가 어느 나무에 있지?',k,()=>[caught+spark(x,136)+slide(truck(x,330,218),x>410?-280:280,0),'여기 있구나!','cat']),
   ()=>one(caught+lift(72),'사다리를 쭉 올려 줘!','🪜','올리기',()=>[caught+at(x,379,scale(at(-x,-379,lift(203)), '1 .25;1 1',1050)),'하늘까지 쭉쭉!','mechanic',1290]),
   ()=>one(caught+lift(203)+at(x,190,carrier),'야옹이를 구조 바구니에 태워 줘.','🧺','태우기',()=>[park+lift(203)+slide(at(x,188,ride),0,-45),'폭신한 바구니에 쏙!','cat']),
   ()=>one(park+lift(203)+at(x,188,ride),'바구니를 천천히 내리자!','⬇️','내리기',()=>[park+lift(203)+slide(at(x,331,ride),0,-143,1550),'천천히, 땅에 닿았어!','airship',1720]),
   ()=>one(field()+kitty(410,235,310),'따뜻한 담요를 덮어 줄까?','🧣','담요 덮기',()=>[field()+kitty(410,190,280)+slide(box(271,268,278,117,39,'#ffc1d2',ink)+word(410,321,'💗',63),0,164),'보송보송, 따뜻해!','cat']),
   ()=>[park+bear(246,270,281)+kitty(536,286,235),'야옹! 안전하게 내려왔어!']
  ]
 }
  const tub=(water=false)=>path('M-51 -52L0 -112L51 -52L39 16H-39Z','#f88c5f')+oval(0,-50,50,15,water?'#78e1ff':'#fee9a7',ink);
 function forest(){
  const sky=field()+row(x=>tree(x,325,.74));
  const lake=field()+oval(419,367,354,79,'#65c8fa',ink);
  const heli=(x=407,y=119)=>image('chopper',x,y,236,'bob');
  const loaded=heli()+at(410,270,tub(true));
  const blaze=sky+at(407,302,flame(.92));
  return [
   start('숲에 불이 났대. 헬기 출동!',lake+slide(heli(),-550,0,1230),heli(554,214)),
   ()=>one(lake+heli()+at(410,267,tub()),'물통을 호수에 담가 줘!','🪣','물 담기',()=>[lake+heli()+slide(at(410,389,tub(true)),0,-124)+dotsAt(410,347),'첨벙, 물을 가득 담았어!','fish']),
   ()=>one(lake+loaded,'숲까지 날아가자!','🚁','날아가기',()=>[blaze+move(loaded,'-502 12;-231 -54;0 0',1340),'두두두두! 연기가 보여!','chopper',1510]),
   ()=>one(blaze+loaded,'물통을 열어 비를 내려 줘!','🌧️','물 뿌리기',()=>[sky+heli()+at(410,222,turn(155,tub()))+at(410,301,scale(flame(.9),'1;.65;.03',1310))+rain(330,229,149),'쏴아, 숲에 비가 내려요!','firebear',1560]),
   ()=>one(sky+heli()+word(415,323,'🌱',81),'숲에 새 나무도 심어 볼까?','🌱','나무 심기',()=>[sky+grow(410,235,tree(0,0,1.2))+spark(415,153),'초록 잎이 쑥쑥!','florist']),
   ()=>[sky+tree(410,222,1.16)+bear(231,284,227)+image('fox',557,302,180,'bob'),'숲에 여우가 돌아왔어!']
  ]
 }
 function rain(x,y,n){return group(24,j=>move(at(x+j%8*22,y,oval(0,0,6,15,'#78d8ff','#478bc4',2)),'0 -15;0 '+n,370+j*11,true))}
 function dotsAt(x,y){return group(7,j=>move(oval(x,y,11,13,'#d0f6ff'),'0 0;'+(j-3)*34+' -76;'+(j-3)*48+' 32',710))}
 function flood(){
  const yard=field('#afd0e5')+path('M552 299V96H627Q656 265 757 290L754 317Q637 316 601 141H581V299Z','#ffbc68',7)+cloud(160,66,1,'#e0e5f8')+cloud(621,86,1.3,'#e0e5f8');
  const water=h=>box(0,440-h,820,h,0,'#63bceaeb')+move(path('M-200 '+(468-h)+'q50 20 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0','none',5).replace(ink,'white'),'0 0;80 0;0 0',2050,true);
  const motor=box(75,204,195,120,28,'#f78071',ink)+path('M267 257Q393 200 431 357','none',28)+word(171,262,'⚙️',86);
  return [
   start('비가 많이 와서 놀이터가 잠겼어!',yard+water(208)+rain(311,69,168)+slide(truck(209,179,242),-344,0)),
   ()=>one(yard+water(210)+bear(193,154,206),'곰돌이가 울타리를 놓을 거야!','🚧','울타리 놓기',()=>[yard+water(210)+row(x=>slide(word(x,350,'🚧',119),0,147)),'물이 빠질 때까지 기다려요.','builder']),
   ()=>one(yard+water(210)+word(166,181,'⚙️',85),'커다란 펌프를 옮겨 줘!','⚙️','펌프 놓기',()=>[yard+water(210)+slide(motor,-450,0,1030),'턱! 펌프 준비 끝!','truck']),
   ()=>one(yard+water(210)+motor,'펌프를 눌러 물을 빼자!','💧','물 빼기',()=>[yard+move(water(210),'0 0;0 210',1800)+motor+at(171,262,spin(word(0,0,'⚙️',86),510)),'쿠르르, 물이 쏙 빠졌어!','firebear',2010]),
   ()=>one(yard+row(x=>word(x,373,'🍂',77)),'남은 낙엽을 함께 쓸어 보자!','🧹','쓱쓱 청소',()=>[yard+move(word(18,346,'🧹',106)+word(129,374,'🍂',78),'0 0;800 0',1270),'쓱쓱, 깨끗해졌어!','paintpuppy',1450]),
   ()=>one(yard+bear(),'곰돌이가 놀이터를 확인해요.','🔎','살펴보기',()=>[yard+bear()+move(word(0,0,'🔎',96),'536 91;705 292;348 338'),'이제 놀아도 돼요!','starfish',1510]),
   ()=>[yard+word(389,122,'🌈',185)+image('bunnycarrot',450,294,203,'bob')+bear(),'무지개가 떴어! 같이 놀자!']
  ]
 }
 missions('곰돌이 소방관, 어디로 갈까?',[
  ['🚒','불 끄기',truck(0,-8,227)+word(5,-90,'🚨',51,'pulse')],
  ['🪜','나무 구조',tree(0,8,.66)+image('catface',0,-29,156)],
  ['🚁','숲 지키기',image('chopper',0,-25,215)+at(0,86,tub(true),.66)],
  ['💦','빗물 빼기',cloud(0,-57,.83)+rain(-75,-43,91)+word(0,49,'🌈',93)]
 ],[engine,ladder,forest,flood])
})();
