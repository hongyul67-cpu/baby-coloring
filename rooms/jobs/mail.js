(()=>{
 const {story,one,ink,at,oval,box,word,path,image,grow,motion,slide,spark,field,row,pick,slot,speech,stars,hint,stripe}=town;
 const marks=[['❤️','하트','#ff989f'],['⭐','별','#fdda65'],['🌷','꽃','#c697f9']];
 const rides=[['⛵','돛단배','sailboat'],['🚂','기차','train'],['🎈','열기구','airship']];
 const post=stripe('#ffe9bc','#84cfc4')+box(0,313,820,127,0,'#d69973')+box(0,314,820,21,0,'#fcc58d');
 const letter=(k,size=1,seal=false)=>at(0,0,box(-135,-91,270,182,20,'#fffce7',ink,6)+path('M-130 78L-26 -7M130 78L26 -7','none')+path('M-127 -78L-20 4Q0 18 20 4L127 -78','none',5)+word(0,15,marks[k][0],77)+(seal?box(63,-77,57,60,8,marks[k][2],ink)+word(91,-46,marks[k][0],36):''),size);
 const cloud=(x,y,s)=>at(x,y,path('M-101 18Q-123 -38 -63 -33Q-25 -111 20 -47Q75 -67 79 -13Q121 -13 101 32H-88Z','#fffe',0),s,'bob');
 const house=k=>at(0,0,box(-93,-45,186,144,18,'#fff4d6',ink,6)+path('M-120 -39L-17 -128Q0 -143 17 -128L120 -39Z',marks[k][2],6)+box(-39,13,78,86,19,marks[k][2],ink)+oval(21,57,7,7,ink)+word(0,-44,marks[k][0],75),.94);
 const sea='<defs><clipPath id="seaFrame"><rect width="820" height="440"/></clipPath></defs><g clip-path="url(#seaFrame)">'+box(0,0,820,440,0,'#a9e5ff')+oval(663,76,49,49,'#fff09e')+cloud(178,89,.82)+box(0,289,820,151,0,'#51addf')+motion(path('M-200 336q55 21 105 0t105 0t105 0t105 0t105 0t105 0t105 0t105 0t105 0t105 0','none',6).replace(ink,'#e6ffff'),'-10 0;48 -9;-10 0',2000,'translate',true)+'</g>';
 const mountain=box(0,0,820,440,0,'#b3def7')+row(x=>at(x,282,path('M-190 0L0 -241L182 0Z','#9dabc6',0)+path('M-85 -134L0 -241L82 -133L45 -148L18 -112L-22 -145L-43 -121Z','#fff',0)))+box(0,269,820,171,0,'#fff')+box(0,322,820,17,0,'#816379')+Array.from({length:12},(_,i)=>box(i*73,335,42,18,4,'#c88e6b')).join('');
 const sky=box(0,0,820,440,0,'#c8caff')+cloud(94,87,.88)+cloud(704,123,1.07)+row((x,j)=>cloud(x,397-j%2*19,1.82));
 const lamp=at(683,265,path('M-51 36L-31 -111H31L52 36Z','#fff',5)+path('M-43 -33H43L48 4H-48Z','#ef6e6e')+box(-35,-158,70,57,10,'#ffe878',ink)+path('M-50 -158L0 -197L50 -158Z','#ef6e6e')+oval(0,44,117,27,'#7d7881',ink));
 const snow=Array.from({length:11},(_,i)=>motion(word(33+i*77,227-i%4*82,'❄️',33),'0 -223;22 378',1200+(i%3)*440,'translate',true)).join('');
 const arch=path('M551 300V163C551 14 820 14 820 163V300Z','#9e97ae',6)+path('M596 300V177C596 59 787 59 787 177V300Z','#4d4b6a',6);
 story('삐약이와 어디로 배달할까?',[
  ['⛵','등대섬',image('sailboat',0,-7,232)],
  ['🚂','눈꽃 마을',image('train',0,-7,234)],
  ['🎈','구름 나라',image('airship',0,-8,235)]
 ],k=>{
  const target=pick([0,1,2]),[icon,label,color]=marks[target];
  const friend=pick([['penguinfish','turtle','orca'],['polarbear','penguinbaby','fox'],['unicorn','chick','pupu']][k]);
  const bg=[sea,mountain,sky][k],fx=rides[k][2];
  const transport=(x,y,s=230)=>image(fx,x,y,s,'bob');
  const travel=(x=242)=>transport(x,[218,241,217][k],k===2?281:243);
  const shore=row(x=>oval(x,372,127,37,'#ffdfa4',ink)+oval(x,363,111,25,'#a9df88'));
  const lots=pick([[1,2,0],[2,0,1],[0,1,2],[2,1,0]]);
  const neighborhood=[sea+shore,mountain+box(0,319,820,121,0,'#fff'),sky][k]+row((x,j)=>at(x,289,house(lots[j])));
  const obstacle=[lamp,arch,cloud(624,195,1.61)+word(618,189,'💨',92,'bob')][k];
  const depot=post+image('postie',179,224,273,'bob')+at(553,214,letter(target,1.37));
  const recipient=field()+at(600,250,house(target),1.42)+image(friend,238,249,274,'bob');
  const reveal=()=>recipient+at(467,294,letter(target,.64,true));
  let surprise;
  return [
   ()=>[depot+row((x,j)=>word(x,376,marks[j][0],64,'bob')),label+' 그림과 같은 우표를 찾아 줘!',marks,j=>j!==target?hint(label+' 우표를 찾아볼까?'):[post+image('postie',179,224,273)+at(553,214,letter(target,1.37,true))+spark(665,148),'우표를 찰싹!','baker']],
   ()=>one(post+at(410,243,letter(target,1.65,true)),'우체국 도장을 꾹 찍어 줘!','💮','도장 찍기',()=>[post+at(410,243,letter(target,1.65,true))+slide(word(511,189,'💮',109),0,-224,550),'쿵! 배달 준비 끝!','builder']),
   ()=>one(bg+travel(567)+at(142,224,letter(target,.72,true)),rides[k][1]+'에 편지를 실어 줘!',rides[k][0],'편지 싣기',()=>[bg+travel(567)+slide(at(566,253,letter(target,.38,true)),-425,-63,1000),'소중한 편지를 싣고 출발!','postie']),
   ()=>one(bg+travel()+obstacle+(k===1?snow:''),[ '돛단배를 위해 등대를 켜 줘!','눈이 내려. 터널 불을 켜 줘!','큰 구름이 길을 막았어. 후 불어 줘!'][k],['💡','🔦','🌬️'][k],['등대 켜기','불 켜기','후 불기'][k],()=>{
    const glow=[at(681,131,motion(path('M0 0L-620 -89L-562 140Z','#fff99fbb',0),'-6;5;-6',1020,'rotate')),grow(688,176,word(0,0,'💡',109,'pulse')),slide(cloud(795,56,1.2),-174,129,1150)][k];
    return [bg+(k===2?'':obstacle)+glow+travel(),['반짝! 바닷길이 보여!','환해졌어!','구름이 둥실 떠나네!'][k],['starfish','bus','airship'][k],1340]
   }),
   ()=>one(bg+travel()+(k===0?lamp+spark(685,132):k===1?arch+word(688,176,'💡',85)+snow:word(619,177,'🌈',172)),['파도를 타고 섬으로 가자!','칙칙폭폭, 터널을 지나자!','무지개를 넘어 높이 날아가자!'][k],rides[k][0],['파도 타기','터널 지나기','날아가기'][k],()=>{
    const trip=[motion(travel(615),'-521 0;-418 -28;-297 14;-178 -14;0 0',1620),slide(travel(693),-686,0,1700),motion(travel(668),'-533 87;-298 -99;0 0',1600)][k];
    return [bg+(k===1?arch+snow:k===2?word(439,257,'🌈',209):'')+trip,['찰랑찰랑, 도착!','칙칙폭폭, 도착!','둥실둥실, 도착!'][k],fx,1830]
   }),
   ()=>[neighborhood+at(410,71,letter(target,.62,true)),label+' 편지는 어느 집으로 갈까?',lots.map(v=>marks[v]),j=>lots[j]===target?[neighborhood+slide(at(j*273+137,304,letter(target,.49,true)),273-j*273,-223),'같은 그림을 찾았어!','starfish']:hint(label+' 그림이 있는 지붕을 봐!')],
   ()=>one(field()+at(603,249,house(target),1.42)+image('postie',209,247,287,'bob'),'딩동! 초인종을 눌러 줘!','🔔','딩동',()=>[reveal()+spark(415,198),'반가운 편지가 왔어요!','postie',1400]),
   ()=>one(reveal(),'봉투 안에 무슨 소식이 있을까?','💌','편지 열기',()=>{
    surprise=pick([['🎂','생일잔치에 초대할게!'],['🧸','같이 인형 놀이 하자!'],['🦖','공룡을 만나러 가자!'],['🎡','놀이공원에 같이 가자!']]);
    return [recipient+grow(479,127,speech(0,0,word(0,0,surprise[0],78)))+at(416,293,letter(target,.65,true)),surprise[1],'starfish',1990]
   }),
   ()=>[recipient+speech(467,132,word(0,0,surprise[0],79,'bob')),'정말 신나! 편지 고마워!']
  ]
 })
})();
