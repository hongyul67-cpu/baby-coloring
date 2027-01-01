// 흉내 소리와 보이는 특징을 짝짓는다. 공룡은 상상 속 소리로 논다.
// 효과 종류, 시작·끝 주파수(Hz), 길이(초), 반복 수
const soundCards={
 tiger:['어흥','주황색 털에 까만 줄무늬가 있어','roar',308,112,.83,1],
 wolf:['아우우','뾰족한 귀에 빨간 목도리를 둘렀어','call',510,286,1.05,1],
 stylist:['싹둑싹둑','가위로 머리를 다듬어요','crack',2730,1110,.13,2],
 rescuer:['첨벙','물에 뜨는 구명 튜브를 던져요','wave',1492,295,.58,1],
 keeper:['냠냠','아기 공룡에게 밥을 줘요','bubble',489,231,.27,2],
 mechanic:['철컥철컥','렌치로 자동차를 고쳐요','clop',813,135,.22,2],
 baker:['통통통','빵 반죽을 두드려요','step',338,112,.19,3],
 officer:['삐익','경찰관의 호루라기 소리야','chirp',1675,2026,.57,1],
 postie:['딩동','편지를 들고 찾아왔어요','bell',1380,944,.31,2],
 florist:['사각사각','꽃다발을 종이로 감싸요','brush',1891,1555,.23,2],
 unicorn:['또로롱','무지개 갈기에 반짝이는 뿔 하나!','bell',1540,1190,.15,3],
 pachy:['콩콩콩','머리가 동그란 파키야','clop',310,149,.15,3],
 dino:['쿵쿵','목을 쭉 뻗은 초록 공룡이야','step',152,65,.27,2],
 rex:['크아앙','짧은 팔을 흔드는 티라노야','roar',195,71,.87,1],
 trio:['뿌우 뿌','뿔이 하나, 둘, 셋!','horn',279,211,.37,2],
 bronto:['우우웅','긴 목을 높이 들어 나뭇잎을 먹어','call',132,294,.85,1],
 stego:['사각사각','등에 뾰족한 산이 줄지어 있어','brush',2010,730,.32,2],
 anky:['쿵 딱','꼬리 끝에 동그란 공이 있어','clop',208,79,.26,2],
 spino:['철퍼덕','등에 큰 돛이 있는 공룡이야','wave',1170,233,.68,1],
 hatch:['톡 톡 쩍','알에서 아기 공룡이 나와','crack',1410,325,.16,3],
 para:['빠아앙','머리에 긴 볏이 솟아 있어','horn',389,252,.74,1],

 car:['빵빵','작은 자동차가 길을 가요','horn',385,375,.21,2],
 train:['칙칙폭폭','긴 기찻길을 달려요','puff',1260,518,.14,4],
 bus:['띵동','정류장에서 문이 열려요','bell',877,612,.31,2],
 fire:['애앵 애앵','긴 사다리로 불을 꺼요','siren',520,1090,.4,2],
 patrol:['삐용삐용','경찰이 타는 차예요','siren',1340,532,.24,3],
 medvan:['삐뽀삐뽀','아픈 친구를 병원에 데려다줘요','alarm',681,933,.17,4],
 truck:['덜컹덜컹','짐칸을 들어 흙을 내려요','clop',139,65,.19,3],
 cabby:['빵 빵 삑','손을 들면 멈춰 주는 택시야','horn',542,484,.14,3],
 racer:['부아앙','누가 가장 빨리 달릴까?','motor',83,430,.78,1],
 scoop:['푹 번쩍','커다란 삽으로 땅을 파요','crack',262,102,.28,2],
 mixer:['드르르륵','커다란 통을 빙글빙글 돌려요','motor',169,95,.115,5],
 tractor:['덜덜덜','큰 바퀴로 밭을 갈아요','motor',108,71,.143,4],
 icevan:['딩동댕','시원한 아이스크림을 팔아요','bell',1430,1030,.19,3],
 chopper:['두두두두','머리 위 날개가 돌아요','puff',255,117,.082,7],
 airship:['후우우','커다란 풍선 아래 바구니가 있어','puff',419,920,.76,1],
 airplane:['슈우웅','양쪽 날개로 구름 위를 날아요','jet',207,487,.86,1],
 rocket:['슈아악','셋, 둘, 하나! 우주로 발사!','jet',118,861,.68,1],
 sub:['뽀글뽀글','동그란 창문으로 바닷속을 봐요','bubble',398,980,.15,3],
 sailboat:['철썩철썩','바람이 돛을 밀어 줘요','wave',940,314,.34,2],

 cat:['야옹','수염이 난 고양이야','call',791,358,.65,1],
 catface:['냐옹','고양이 얼굴이 크게 보여','call',583,923,.48,1],
 catyarn:['가르릉','실뭉치를 데굴데굴 굴려','roar',165,186,.34,2],
 dog:['멍멍','귀가 축 처진 강아지야','bark',460,176,.19,2],
 dogface:['왈왈','강아지 얼굴을 크게 볼까?','bark',537,260,.15,2],
 dogrun:['타다닥','강아지가 달려와','step',246,99,.112,4],
 dogsleep:['드르렁','강아지가 코 자고 있어','roar',124,201,.68,1],
 rabbit:['깡충깡충','긴 귀가 쫑긋한 토끼야','boing',177,568,.22,2],
 rabbitface:['쫑긋','토끼 얼굴이 커다랗게 보여','boing',266,812,.33,1],
 bunnycarrot:['아삭아삭','긴 귀 친구가 당근을 안고 있어','crack',2182,828,.21,2],
 bear:['어으응','동그란 귀가 있는 곰이야','roar',191,127,.65,1],
 bearface:['우웅','곰 얼굴이 크게 보여','call',208,123,.55,1],
 polarbear:['뽀드득','하얀 곰이 눈을 밟아요','brush',1384,2272,.29,2],
 panda:['냠냠','눈 주위가 까만 판다야','bark',294,169,.23,2],
 bamboo:['바스락','폭신한 줄무늬 꼬리를 안은 레서판다야','brush',1120,2310,.18,3],
 duck:['꽥꽥','납작한 부리로 꽥꽥!','bark',491,346,.19,2],
 butterfly:['팔랑팔랑','알록달록 큰 날개를 펼쳤어','brush',1260,590,.16,3],
 turtle:['엉금엉금','단단한 등을 지고 천천히 걸어','step',199,109,.25,2],
 elephant:['뿌우','긴 코로 물을 뿌려','horn',272,562,.63,1],
 chick:['삐약삐약','노란 아기 새가 엄마를 불러','chirp',1590,2420,.112,3],
 pig:['꿀꿀','코에 동그라미가 두 개야','bark',169,275,.19,2],
 lion:['어흥','얼굴 둘레에 멋진 갈기가 있어','roar',182,91,.8,1],
 frog:['개굴개굴','연못에서 폴짝 뛰어','bark',164,300,.25,2],
 penguin:['뒤뚱뒤뚱','까만 옷을 입고 걸어','step',234,129,.19,2],
 penguinbaby:['삐이 삐이','작은 아기 펭귄이야','chirp',1235,814,.23,2],
 penguinfish:['꿀꺽','물고기를 든 펭귄이야','bubble',476,159,.35,1],
 owl:['부엉부엉','밤에 눈을 동그랗게 떠','call',533,373,.34,2],
 giraffe:['우적우적','목이 아주 길고 얼룩무늬가 있어','crack',732,271,.24,2],
 fox:['깽깽','뾰족한 귀와 주황 꼬리가 있어','bark',702,323,.175,2],
 snail:['스르륵','등에 빙글빙글 집을 지고 가','brush',544,1530,.59,1],
 bee:['윙윙','꿀을 모으는 줄무늬 친구야','buzz',195,257,.38,2],
 hedgehog:['부스럭','등에 가시가 뾰족뾰족해','brush',1980,629,.55,1],
 ladybug:['파르르','동그란 등에 까만 점이 있어','buzz',287,401,.31,1],
 koala:['쿨쿨','동그란 귀와 까만 코가 있는 코알라야','puff',436,186,.29,2],
 koko:['코오','코코가 졸려 해','call',321,164,.61,1],
 bongi:['위이잉','꽃을 머리에 쓴 꿀벌이야','buzz',318,206,.72,1],
 milky:['음메','얼룩무늬에 목에는 방울이 있어','call',219,109,.79,1],
 wool:['메에','하얀 털이 구름처럼 복슬복슬해','call',498,339,.35,2],
 pony:['히이잉','갈기를 날리며 달리는 조랑말이야','call',790,239,.73,1],
 hippo:['풍덩','입이 커다란 하마가 물에 뛰어들어','wave',1207,218,.58,1],
 rhino:['쿵 쿵','코 위에 뿔이 있어','step',116,59,.3,2],
 walnut:['오독오독','다람쥐가 도토리를 꼭 안았어','crack',1217,645,.13,3],
 hammy:['오물오물','볼이 빵빵한 햄스터야','bark',690,580,.105,3],
 roo:['폴짝','배에 아기 주머니가 있어','boing',137,523,.45,1],


 doc:['콩닥콩닥','토끼 의사가 가슴 소리를 들어요','step',126,79,.15,4],
 firebear:['쏴아','소방관이 물로 불을 꺼요','wave',1820,759,.79,1],
 nursecat:['야옹 톡','간호사가 보살펴 줘요','call',699,377,.25,2],
 pancook:['보글보글','요리사가 수프를 만들어요','bubble',254,599,.113,4],
 spacebun:['슈웅','우주복을 입고 달에 가요','jet',149,630,.76,1],
 paintpuppy:['슥슥','붓으로 그림을 그려요','brush',1655,683,.3,2],
 farmerfox:['쑥 뽁','밭에서 당근을 뽑아요','boing',139,425,.24,2],
 pilotcat:['부우웅','비행기를 조종해요','motor',160,321,.72,1],
 builder:['뚝딱뚝딱','집을 짓는 원숭이야','clop',480,173,.13,4],
 mong:['몽몽','눈이 하나인 괴물이야','bark',329,245,.18,2],
 pupu:['뿌뿌','보라색 뿔이 보이지?','horn',389,489,.27,2],
 scope:['두근두근','심장 소리를 듣는 도구야','step',132,64,.16,4],
 band:['찍 착','다친 곳에 붙여 줘','crack',1663,421,.24,2],
 bag:['달그락','진료 도구를 여기에 넣어요','clop',643,250,.13,3],

 fish:['뻐끔뻐끔','지느러미로 헤엄쳐요','bubble',530,943,.2,2],
 whale:['푸우','머리 위로 물을 뿜어요','puff',331,1440,.63,1],
 octopus:['쭈우욱','다리가 여덟 개야','boing',278,100,.65,1],
 crab:['딸깍딸깍','집게발로 옆으로 걸어','clop',927,371,.135,3],
 starfish:['반짝','바다에 사는 별 모양 친구야','bell',1443,1653,.5,1],
 jellyfish:['둥실둥실','길쭉한 촉수가 흔들려','bubble',321,733,.35,2],
 seahorse:['또르르','말처럼 생기고 꼬리가 말렸어','bubble',478,721,.12,4],
 dolphin:['끼익 끼익','물 위로 점프하는 돌고래야','chirp',1630,891,.19,2],
 shark:['촤아악','등지느러미가 뾰족한 상어야','wave',587,1724,.73,1],
 shell:['찰칵','껍데기가 닫혀요','crack',1232,372,.25,1],
 puffer:['뿌웅','몸을 동그랗게 부풀려요','boing',106,374,.61,1],
 ray:['스윽','납작한 몸으로 바닷속을 날아','brush',1045,443,.71,1],
 orca:['휘이익','검정과 하양 무늬 범고래야','chirp',775,1750,.48,1],
 apple:['아삭','빨간 사과를 한 입!','crack',1732,714,.28,1],
 banana:['주욱','노란 껍질을 벗겨요','brush',1491,584,.52,1],
 strawberry:['쏙쏙','작은 씨가 콕콕 박힌 딸기야','bubble',736,327,.14,2],
 watermelon:['쫙','커다란 초록 줄무늬 과일이야','crack',1952,341,.42,1],
 cake:['후우','생일 초를 불어요','puff',1189,512,.73,1],
 icecream:['할짝할짝','차가워요! 녹기 전에 먹자','brush',1752,876,.165,2],
 pop:['쏘옥','막대가 달린 사탕이야','bubble',827,295,.24,1]
};

// 짧은 놀이 효과. 울음은 음높이와 울림을, 발걸음·물·바람은 마찰음과 세기를 바꾼다.
function playImitation(ac,id){
 const [,,type,start,end,len,n]=soundCards[id];
 const sr=ac.sampleRate,gap=Math.min(.095,len*.44);
 const buffer=ac.createBuffer(1,Math.ceil((len+gap)*n*sr),sr),out=buffer.getChannelData(0);
 const tau=Math.PI*2,sin=Math.sin;
 for(let j=0;j<n;j++){
  const pos=Math.floor((len+gap)*j*sr);
  let phase=0,low=0,slow=0;
  for(let i=0;i<len*sr;i++){
   const t=i/sr,u=t/len;
   const wobble=sin(tau*t*9),bend=sin(Math.PI*u);
   let freq=start*Math.pow(end/start,u)*(1-.053*(j%3));
   if(type==='siren')freq=start+(end-start)*bend;
   if(type==='alarm'||type==='bell')freq=j%2?end:start;
   if(type==='call'||type==='chirp')freq*=1+.33*bend+.053*wobble;
   if(type==='roar'||type==='motor')freq*=1+.08*sin(tau*t*27);
   if(type==='boing')freq*=1+.26*wobble*(1-u);
   phase+=tau*freq/sr;
   const rnd=Math.random()*2-1;
   low+=(rnd-low)*Math.min(.95,tau*freq/sr);
   slow+=(low-slow)*.018;
   const hiss=(low-slow)*2.3;
   let x=sin(phase),env=bend**.55;
   switch(type){
    case 'alarm':case 'siren': x+=.19*sin(phase*2);break;
    case 'clop':case 'step': x+=.55*sin(phase*1.65)+hiss;env=Math.exp(-5*u);break;
    case 'crack': x=hiss*1.4+.33*sin(phase*1.89);env=(1-u)**2*(.6+.4*sin(125*t));break;
    case 'motor':case 'roar':x=(x+.58*sin(phase*2.07)+.29*sin(phase*3)+hiss)*(.81+.19*wobble);break;
    case 'horn':x+=.45*sin(phase*1.26)+.24*sin(phase*3);break;
    case 'buzz':x=sin(phase+.6*sin(phase*2))+.22*sin(phase*4);break;
    case 'wave':case 'brush':case 'puff': x=hiss*1.6+.14*rnd;break;
    case 'jet':x=.45*x+hiss*1.4+.09*rnd;break;
    case 'bell':x+=.33*sin(phase*2.72);env=Math.exp(-3*u);break;
    case 'bark': x+=.54*sin(phase*2)+.21*sin(phase*3)+.6*hiss;env=(1-u)**1.3;break;
    case 'bubble':env=(1-u)**1.6;break;
    case 'call':x+=.38*sin(phase*2)+.17*sin(phase*3.01);break
   }
   out[pos+i]=.21*Math.tanh(x)*env*Math.min(1,t/.009,(len-t)/.016)
  }
 }
 const source=ac.createBufferSource();source.buffer=buffer;
 source.connect(ac.destination);source.start();return source
}
