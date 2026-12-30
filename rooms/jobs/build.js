(()=>{
 const {missions,at,ink,box,path,oval,image,word,field,one,speech,row,group,pick,move,slide,scale,grow,spark,pos,find,ask,cloud,face,dots,turn,spin,tint,swatches}=adventures;
 const monkey=(x=147,y=268,s=245)=>image('builder',x,y,s,'bob');
 const sky=field()+cloud(147,104,.97);
 const ground=sky+oval(409,362,325,41,'#8cc77c');
 const shapes=[['🟡','동그라미'],['🔺','세모'],['🟦','네모']];
 const piece=j=>[oval(0,0,52,52,'#ffe174',ink,5),path('M-69 47L0 -56L69 47Z','#ff899a',5),box(-61,-51,122,102,12,'#88cafe',ink,5)][j];
 const crane=box(113,56,38,305,8,'#ffbc55',ink)+box(70,44,548,37,12,'#ffda5e',ink)+group(8,j=>path('M'+(92+j*61)+' 75l25 -24l25 24','none',4))+box(84,108,126,87,16,'#ffa856',ink)+box(107,117,84,59,9,'#c7eeff',ink);
 const hoist=(art,x,y)=>move(at(x,y,path('M0 -278V-36M-70 -4L0 -47L70 -4','none',6)+art),'0 -296;0 -160;0 0',1310);
 const plans=(title,draw)=>()=>one(box(0,0,820,440,0,'#ffe3b4')+monkey(161,237,271)+box(292,46,479,351,25,'#607ac7',ink)+group(8,j=>box(301+j*61,59,2,321,1,'#fff3'))+group(6,j=>box(306,65+j*61,452,2,1,'#fff3'))+at(531,216,draw,.76),title,'📐','설계하기',()=>[ground+move(word(0,0,'📏',145),'175 312;419 303;656 320',1220)+box(159,354,533,9,4,'#fff9dd'),'여기에 지어 보자!','builder',1400]);
 const chooseShape=(base,k,art)=>()=>ask(base+row((x,j)=>at(x,346,piece(j),.95)),shapes[k][1]+' 모양을 골라 줘!',shapes,k,()=>[art()+spark(414,236),'딱 맞는 모양이야!','mechanic',1460]);
 const wall=box(-161,-96,322,192,12,'#ffe0a0',ink,6);
 const roof=c=>path('M-196 1L-37 -119Q0 -149 37 -119L196 1Z',c,6)+face(0,-54,.8);
 const door=box(-44,-25,88,116,27,'#aa754f',ink)+oval(25,30,8,8,'#fff2a2');
 const windows=[-108,108].map(x=>box(x-36,-46,72,79,14,'#99e1ff',ink)+path('M'+x+' -44V31M'+(x-35)+' -6h70','none')).join('');
 const home=c=>wall+at(0,-94,roof(c))+door+windows;
 function house(){
  let c;
  const lot=ground+box(206,337,409,38,14,'#b19186',ink);
  return [
   plans('토끼의 새집을 설계해 볼까?',at(0,52,home('#ff93a6'))),
   ()=>one(sky+image('scoop',249,267,301,'bob'),'울퉁불퉁한 땅을 고르게 다져 줘!','🚜','땅 다지기',()=>[lot+slide(image('scoop',640,264,255),-572,3,1340),'드르륵, 튼튼한 바닥 완성!','truck',1510]),
   ()=>one(lot+crane,'크레인으로 벽을 세워 줘!','🏗️','벽 세우기',()=>[lot+crane+hoist(wall,410,247),'벽이 천천히 내려와요.','builder',1470]),
   chooseShape(lot+at(410,247,wall),1,()=>lot+at(410,247,wall)+hoist(roof('#fffae5'),410,153)),
   ()=>[lot+at(410,247,wall)+at(410,153,roof('#fff8ea'))+swatches(),'지붕을 어떤 색으로 칠할까?',tint,j=>{
    c=tint[j][0];return [lot+at(410,247,wall)+at(410,153,roof(c))+move(word(0,0,'🖌️',103),'291 126;401 65;532 127',1100),tint[j][1]+'빛 지붕이야!','paintpuppy',1250]
   }],
   ()=>one(lot+at(410,247,wall)+at(410,153,roof(c)),'마지막으로 문과 창문을 달자!','🪟','문과 창문',()=>[lot+at(410,247,wall)+at(410,153,roof(c))+grow(410,247,windows+door),'뚝딱뚝딱! 집이 완성됐어!','builder']),
   ()=>[lot+at(410,247,home(c))+monkey(155,280,216)+image('bunnycarrot',674,286,209,'bob'),'토끼야, 새집에 온 걸 환영해!']
  ]
 }
 const river=sky+box(0,259,820,181,0,'#5dc7ed')+group(16,i=>box(i*117%803,301+i*33%129,42,8,4,'#c1f0ff'))+[0,701].map(x=>box(x,210,119,230,19,'#99da77',ink)).join('');
 const piers=group(2,j=>box(226+j*300,213,67,165,9,'#d69e7d',ink)+box(201+j*300,337,119,50,15,'#b99b98',ink));
 const span=i=>box(90+i*214,191,212,53,9,['#ff9f92','#ffdc72','#8ce1c8'][i],ink);
 const rails=group(9,i=>box(94+i*77,143,17,53,6,'#6f83b1',ink))+box(79,130,660,24,9,'#d7e8ff',ink);
 const bridgeArt=piers+span(0)+span(1)+span(2)+rails;
 function bridge(){
  const under=river+piers;
  const built=n=>under+group(n,span);
  return [
   plans('강을 건너는 긴 다리를 그려 보자!',at(-231,-149,bridgeArt,.56)),
   ()=>one(river,'두 기둥을 튼튼하게 세워 줘!','🧱','기둥 세우기',()=>[river+slide(piers,0,206)+dots(249,337)+dots(554,340),'하나, 둘! 튼튼해!','builder']),
   ...[0,1,2].map(i=>()=>{
    const labels=['왼쪽','가운데','오른쪽'];
    const markers=group(3-i,j=>at(196+(i+j)*214,205,word(0,0,i+j===i?'⬇️':'⚪',58,i+j===i?'bob':'')));
    return find(built(i)+markers,labels[i]+' 칸에 다리 조각을 놓아 줘!',i,()=>[built(i)+hoist(at(-196-i*214,-191,span(i)),196+i*214,191),['첫 번째 조각이 쏙!','두 번째도 딱 맞아!','다리가 이어졌어!'][i],'mechanic',1480])
   }),
   ()=>one(built(3),'양쪽에 난간도 달아 주자!','🔩','난간 달기',()=>[built(3)+slide(rails,0,-191),'딱 맞게 고정했어!','builder']),
   ()=>one(river+bridgeArt+image('bus',100,119,184),'버스를 타고 건너 볼까?','🚌','다리 건너기',()=>[river+bridgeArt+slide(image('bus',714,119,184),-658,0,1770)+slide(image('duck',341,322,108),112,0,1550),'부릉부릉, 강을 건넜어!','bus',1890]),
   ()=>[river+bridgeArt+image('bus',589,117,201,'bob')+image('duck',386,307,147,'sway'),'버스는 다리 위로, 오리는 아래로!']
  ]
 }
 const tower=box(297,137,133,214,13,'#ffd568',ink,6)+group(4,i=>box(313,167+44*i,102,19,9,'#de9455',ink));
 const chute=c=>path('M414 139C547 132 509 317 701 306L735 350C477 375 528 209 414 191Z',c,7);
 const swingFrame=path('M98 347L143 118H267L285 347','none',18)+box(78,104,209,29,10,'#ffa454',ink);
 const swing=(kid=false)=>at(196,122,town.motion(path('M-52 0L-50 147M52 0L50 147','none',7)+box(-68,139,136,24,11,'#9cd3ff',ink)+(kid?image('hammy',0,85,123):''),'-19;19;-19',1750,'rotate',true));
 const wheel=(s=1)=>at(0,0,spin(group(4,j=>turn(90*j,path('M0 0L-19 -94Q42 -87 38 -31Z',['#ff8692','#9f93ff','#96e2c2','#ffcb65'][j])))+oval(0,0,17,17,'white',ink),2100),s);
 function playpark(){
  let c;
  const area=ground+tower;
  const finished=()=>area+chute(c)+swingFrame+swing(true)+at(712,125,wheel(.72));
  return [
   plans('꼬마 햄스터의 놀이터를 지어 줘!',at(-257,-142,tower+chute('#f18199')+swingFrame+swing(),.63)),
   ()=>one(ground,'미끄럼틀 계단부터 세우자!','🪜','계단 만들기',()=>[ground+slide(tower,0,-345,1090),'한 칸씩 올라가요!','builder']),
   ()=>[area+chute('#fff8df')+swatches(),'어떤 색 미끄럼틀이 좋을까?',tint,j=>{
    c=tint[j][0];return [area+slide(chute(c),404,0,1020),'구불구불 미끄럼틀 완성!','mechanic']
   }],
   ()=>one(area+chute(c),'빈자리에 그네를 달아 줘!','🔧','그네 달기',()=>[area+chute(c)+slide(swingFrame+swing(),0,-282,850),'앞으로 뒤로 흔들흔들!','airship',1750]),
   ()=>one(area+chute(c)+swingFrame+swing(),'바람개비도 돌려 볼까?','🌬️','바람개비',()=>[finished()+dots(716,119),'빙글빙글! 친구가 놀러 왔어!','chick']),
   ()=>one(finished()+image('chick',415,87,127),'병아리야, 미끄럼틀 타자!','🐥','미끄럼틀',()=>[finished()+move(image('chick',0,0,127),'418 87;473 96;506 141;541 196;603 236;687 255',1530),'슈우웅, 한 번 더!','chick',1680]),
   ()=>[finished()+image('chick',688,262,130,'bob'),'햄스터도 병아리도 신이 났어!']
  ]
 }
 const coast=box(0,0,820,440,0,'#343b71')+word(657,65,'🌙',89)+group(29,i=>oval(i*71%815,9+i*43%258,2,2,'white'))+box(0,305,820,135,0,'#527ac7')+oval(218,375,205,51,'#7380a7',ink);
 const base=path('M109 360L138 235H294L324 360Z','#fff5d9',6)+box(193,275,54,88,19,'#7c91ba',ink);
 const middle=path('M137 238L155 145H277L295 238Z','#ff7673',6)+oval(216,192,29,29,'#b2f1ff',ink,7);
 const lantern=box(149,78,134,72,9,'#acceed',ink)+path('M126 80L216 29L306 80Z','#fa7978',5)+oval(216,114,21,21,'#fffbde',ink);
 const beam=at(216,114,town.motion(path('M0 0L603 -77V97Z','#fff5a499',0),'-3;16;-3',2400,'rotate',true))+oval(216,114,29,29,'#fffbbb');
 const boat=x=>image('sailboat',x,305,178,'sway');
 function lighthouse(){
  const tower=coast+base+middle;
  return [
   plans('깜깜한 바닷가에 등대를 세워 줘!',at(-213,-184,base+middle+lantern)),
   ()=>one(coast,'아래에 넓은 받침을 놓자!','🧱','받침 놓기',()=>[coast+slide(base,0,-390,970),'넓고 든든한 받침이야!','truck']),
   ()=>one(coast+base,'빨간 층을 위에 쌓아 줘!','🏗️','층 쌓기',()=>[coast+base+hoist(at(-216,-145,middle),216,145),'빨간 층이 위에 쏙!','builder',1470]),
   chooseShape(tower,0,()=>tower+slide(lantern,0,-158,1010)),
   ()=>one(tower+lantern,'등대의 불을 켜 볼까?','💡','불 켜기',()=>[tower+lantern+beam,'반짝! 빛이 멀리멀리 가요.','starfish',1810]),
   ()=>one(tower+lantern+beam+boat(772),'돛단배가 불빛을 따라오게 해 줘!','⛵','배 안내하기',()=>[tower+lantern+beam+move(boat(0),'788 0;703 -15;642 13;559 -8;475 0',1890),'찰랑찰랑, 배가 왔어!','sailboat',2020]),
   ()=>[tower+lantern+beam+boat(485)+monkey(692,304,213),'고마워! 등대 덕분에 길을 찾았어!']
  ]
 }
 missions('원숭이 건축가, 무엇을 지을까?',[
  ['🏠','토끼 집',at(0,22,home('#f7938b'),.52)],
  ['🌉','다리',at(-136,-95,bridgeArt,.33)+image('bus',0,-77,117)],
  ['🛝','놀이터',at(-160,-106,tower+chute('#fe85aa'),.34)+at(-54,-49,wheel(.52))],
  ['💡','등대',at(-119,-106,base+middle+lantern,.55)]
 ],[house,bridge,playpark,lighthouse])
})();
