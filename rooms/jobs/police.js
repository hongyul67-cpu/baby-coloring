(()=>{
 const {story,one,ink,at,oval,box,word,path,image,grow,motion,slide,spark,field,row,pick,slot,speech,stars,hint}=town;
 const cop=(x,y,size=211)=>image('officer',x,y,size,'bob');
 const park=field()+word(699,165,'🌳',157)+word(84,211,'🌲',133);
 const bag=(i,s=1)=>at(0,0,box(-31,-97,62,54,22,'#fff4cc',ink,6)+box(-87,-72,174,170,38,['#ff898e','#89cdfc','#ba98f7'][i],ink,6)+box(-74,13,148,72,21,'#fff3c9',ink)+word(0,13,['🌙','🌈','🍀'][i],76),s);
 const signal=green=>box(592,83,16,158,8,ink)+box(555,14,91,170,35,ink)+oval(601,62,31,31,green?'#806776':'#ff5249')+oval(601,137,31,31,green?'#56ee94':'#626881')+word(601,green?137:62,green?'🚶':'✋',39,'pulse');
 function crossing(){
  const street=field()+box(248,0,307,440,0,'#74758c')+box(255,0,7,440,0,'#ffd575')+box(541,0,7,440,0,'#ffd575')+Array.from({length:7},(_,i)=>box(270+i*39,259,24,110,4,'#fffcf4')).join('')+cop(705,146,192);
  const family=at(0,0,image('duck',-29,-10,142,'bob')+image('chick',53,17,87,'bob'));
  const car=image(pick(['car','cabby','bus']),403,126,191);
  const scene=(green,x=124)=>street+signal(green)+car+at(x,309,family);
  return [
   ()=>one(street+signal(false)+at(124,309,family)+motion(car,'0 -194;0 0',1450),'빨간불이야! 오리 가족을 멈춰 줘.','✋','멈춰요',()=>[scene(false)+grow(118,149,word(0,0,'✋',100)),'빨간불에는 기다려요.','officer']),
   ()=>one(scene(false),'오리 가족이 건너고 싶대. 신호 버튼을 눌러 줘!','🚦','신호 버튼',()=>[scene(true)+spark(604,123),'초록불이 켜졌어요!','bus']),
   ()=>one(scene(true),'차가 멈췄는지 양쪽을 살펴보자.','👀','살펴보기',()=>[scene(true)+motion(word(404,223,'👀',79),'0 -85;0 125;0 -85',1330),'두리번두리번, 멈췄네!','car',1480]),
   ()=>one(scene(true),'아기야, 엄마 손을 꼭 잡자!','🤝','손잡기',()=>[scene(true)+grow(131,214,word(0,0,'🤝',84)),'꼬옥 잡았어!','chick']),
   ()=>one(scene(true),'손 들고 천천히 건너자!','🐥','함께 건너기',()=>[street+signal(true)+car+slide(at(694,309,family),-570,0,1920),'뒤뚱뒤뚱, 다 건넜다!','duck',2070]),
   ()=>[scene(false,694)+spark(688,282),'오리 가족이 무사히 건넜어!']
  ]
 }
 function lost(){
  const k=pick([0,1,2]),names=['달','무지개','클로버'],icons=['🌙','🌈','🍀'];
  const owner=pick(['koala','pupu','pony','hammy']);
  const queue=park+image(owner,161,160,190,'bob')+speech(381,94,bag(k,.54))+row((x,j)=>at(x,321,bag(j,.91)));
  const desk=box(0,0,820,440,0,'#cce8ff')+box(0,320,820,120,0,'#ffd79c')+cop(141,228,223)+at(453,221,bag(k,1.56));
  return [
   ()=>one(park+image(owner,243,265,302,'bob')+speech(430,121,bag(k,.51))+cop(660,263,248),'놀이터에서 가방을 잃어버렸대!','📻','신고 받기',()=>[park+slide(image('patrol',433,258,341),-521,0,1030)+word(447,77,'🚨',70,'pulse'),'순찰차가 출동해요!','patrol']),
   ()=>[queue,names[k]+' 그림이 있는 가방을 찾아 줘!',icons.map((v,j)=>[v,names[j]]),j=>j===k?[desk+spark(445,141),'똑같은 가방이야!','starfish']:hint(names[k]+' 그림을 다시 찾아볼까?')],
   ()=>one(desk,'돋보기로 가방의 이름표를 확인하자.','🔍','이름표 보기',()=>[desk+slide(speech(643,100,image(owner,0,0,123)),-139,120),'주인 사진이 있네!','postie']),
   ()=>one(desk+speech(643,100,image(owner,0,0,123)),'띵동! 주인을 불러 볼까?','📢','안내 방송',()=>[desk+word(374,99,'📣',86,'sway')+motion(word(622,73,'🎵',59),'-124 46;96 0'),'가방 찾으러 오세요!','bus']),
   ()=>one(park+cop(147,248,255)+at(326,278,bag(k,.88))+image(owner,672,256,263,'bob'),'가방을 친구에게 돌려줘!','🎒','건네주기',()=>[park+cop(147,248,255)+image(owner,609,229,285)+slide(at(548,336,bag(k,.87)),-220,-56),'내 가방이야!','baker']),
   ()=>[park+image(owner,420,191,311,'bob')+at(417,332,bag(k,.92))+word(565,109,'💗',61,'float'),'소중한 가방을 찾아 줘서 고마워!']
  ]
 }
 function search(){
  const k=pick([0,1,2]);
  const woods=field('#7773a8','#76ad9f')+oval(715,72,52,52,'#7773a8')+word(715,72,'🌙',82)+row((x,j)=>word(x,160,['🌲','🌳','🌴'][j],199));
  const bushes=row((x,i)=>at(x,345,path('M-121 42Q-152 -37 -89 -36Q-70 -99 -9 -62Q54 -122 88 -35Q151 -37 122 40Z','#54957b')+word(0,4,['🌼','🌷','🌻'][i],55)));
  const puppy='<g data-puppy="'+k+'">'+image('dog',137+k*273,244,192,'bob')+'</g>';
  const beam=at(137+k*273,204,path('M-107 -185L-96 65Q0 178 96 65L107 -185Z','#fffcbbab',0));
  const reveal=woods+beam+puppy+bushes;
  const family=field()+image('dog',256,259,223,'bob')+image('dogrun',544,222,320,'bob');
  return [
   ()=>one(woods+bushes+cop(187,185)+speech(409,109,image('dog',0,0,126)),'멍멍! 강아지가 길을 잃었대.','👂','소리 듣기',()=>[woods+bushes+word(137+k*273,161,'🎵',90,'float'),'어디에서 들리지?','dog',1510]),
   ()=>one(woods+bushes+word(404,150,'🔦',113,'sway'),'손전등을 켜 볼까?','🔦','불 켜기',()=>[woods+slide(beam,260-k*273,-202,760)+puppy+bushes,'귀가 쫑긋!','starfish']),
   ()=>[reveal,'어느 꽃 뒤에 강아지가 있지?',[['🌼','왼쪽'],['🌷','가운데'],['🌻','오른쪽']],j=>j===k?[woods+bushes+slide(image('dog',406,255,313),k*273-269,45,875),'멍멍! 찾았다!','dog']:hint('불빛 아래를 잘 봐!')],
   ()=>one(woods+image('dog',410,246,336,'bob'),'목걸이의 연락처를 살펴보자.','🏷️','목걸이 보기',()=>[woods+image('dog',410,217,300)+grow(410,318,oval(0,0,80,59,'#ffe881',ink)+word(0,0,'☎️',67)),'전화 그림이 있네!','starfish']),
   ()=>one(woods+cop(220,255,292)+image('dog',613,262,234,'bob'),'경찰관이 가족에게 전화해요.','☎️','전화 걸기',()=>[woods+cop(220,255,292)+word(401,174,'📞',99,'shake')+speech(595,121,image('dogrun',0,0,120)),'따르릉, 데리러 갈게!','postie',1530]),
   ()=>one(woods+image('dog',210,274,200)+image('dogrun',713,220,198),'가족이 왔어! 함께 만나러 가자.','🐶','가족 만나기',()=>[family+word(421,133,'💗',80,'pop'),'꼬리를 살랑살랑!','dog']),
   ()=>[family,'이제 안심이야. 같이 집에 가자!']
  ]
 }
 story('어떤 곳으로 출동할까?',[
  ['🚦','횡단보도',image('duck',-26,0,171)+image('chick',58,40,116)],
  ['🎒','분실물 찾기',bag(1,.96)],
  ['🔦','밤길 순찰',image('dog',0,2,215)+word(71,-83,'🌙',56)]
 ],k=>[crossing,lost,search][k]())
})();
