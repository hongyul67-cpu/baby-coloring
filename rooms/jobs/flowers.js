(()=>{
 const {story,one,ink,at,oval,box,word,path,image,grow,motion,slide,spark,field,row,pick,slot,speech,stars,hint,stripe}=town;
 const kinds=[['🌷','튤립','#ff8799'],['🌻','해바라기','#ffcb48'],['🌼','데이지','#fffdf4']];
 const colors=[['#ff8baf','분홍'],['#7cd6ce','민트'],['#b89cf8','보라']];
 const faces=['rabbitface','catface','bearface'];
 function bloom(i,s=1){
  let a='';
  if(!i)a=path('M-65 -55Q-54 -68 -31 -35L-4 -70Q3 -78 32 -35Q57 -70 64 -55Q77 66 0 65Q-78 63 -65 -55Z','#ff8296',5)+path('M-61 -32Q-1 4 21 60Q-53 77 -61 -32Z','#ffabb5',3)+path('M60 -35Q11 -3 -13 61Q63 72 60 -35Z','#ff5a89',3);
  else{
   const count=i===1?10:7;
   for(let j=0;j<count;j++)a+='<g transform="rotate('+j*360/count+')">'+oval(0,-49,i===1?19:28,34,kinds[i][2],ink,4)+'</g>';
   a+=oval(0,0,43,43,i===1?'#a45d44':'#ffce59',ink,4)
  }
  const eye=i===1?'#fff':ink;
  return at(0,0,a+oval(-17,-4,5,7,eye)+oval(17,-4,5,7,eye)+path('M-8 6Q0 17 8 6','none',4).replace(ink,eye),s)
 }
 const leaf=path('M0 0Q-84 6 -82 -55Q-19 -59 0 0Z','#7ad596',4);
 const stem=box(-7,0,14,155,7,'#60ab78',ink,3)+at(0,124,leaf,.75)+'<g transform="scale(-1 1)">'+at(0,89,leaf,.63)+'</g>';
 const plant=(kind,open,s=1)=>at(0,0,stem+(open?bloom(kind):oval(0,0,26,39,kinds[kind][2],ink)+path('M-28 0Q0 29 28 0Q26 50 0 42Q-31 40 -28 0Z','#83d77b')),s);
 const shop=stripe('#d6f1df','#e7ade3')+box(0,309,820,131,0,'#ffdbac')+word(75,226,'🪴',113)+word(733,236,'🌿',120);
 const garden=field('#bdeaff','#b0e399');
 const ribbon=c=>path('M0 0C-102 -91 -102 82 -5 16L-25 73L0 53L25 73L7 16C108 80 100 -79 0 0Z',c,5)+oval(0,5,20,18,'#fff3cc',ink);
 const bouquet=(kind,c,tied)=>path('M-143 -12L-26 172H26L143 -12Z',c,6)+at(0,48,leaf,1.45)+at(-89,-24,bloom((kind+2)%3),.95)+at(88,-24,bloom((kind+1)%3),.95)+at(0,-100,bloom(kind),1.01)+at(0,-6,bloom(kind),.83)+(tied?at(0,84,ribbon('#fa6f92')):'');
 const pot=(c,paint='')=>path('M-111 -5L-84 98Q-80 118 0 118Q80 118 85 98L111 -5Z',c,6)+box(-128,-31,256,51,23,c,ink,5)+oval(0,-19,110,14,'#9f654d',ink)+word(0,66,paint,59);
 const crown=(kind,c,n=5)=>path('M-146 -16Q0 72 146 -16L142 14Q0 103 -142 14Z',c)+Array.from({length:n},(_,i)=>at(-136+68*i,22-10*(i-2)**2,bloom((i+kind+1)%3),.61)).join('');
 const mist=Array.from({length:12},(_,i)=>motion(at(332+i%4*47,215-41*Math.floor(i/4),oval(0,0,6,15,'#5ecafc','#428dc5',2)),'30 -35;-8 110',495+i*23,'translate',true)).join('');
 const water=word(566,103,'🚿',102,'sway')+mist;
 const butterfly=(x,y)=>image('butterfly',x,y,112,'sway');
 const party=(k,c)=>shop+image(faces[k],410,253,375)+at(410,115,crown(k,c),.91);
 const pickColor=(art,msg,set)=>[art+row((x,j)=>oval(x,386,37,33,colors[j][0],ink)),msg,colors,j=>set(colors[j][0])];
 function wrap(){
  const k=pick([0,1,2]),client=pick(['trio','elephant','hippo','dog','milky']);
  let c;
  const stems=row((x,j)=>at(x,222,plant(j,true),1.09,'sway'));
  return [
   ()=>one(shop+image('florist',175,248,283)+image(client,642,253,259,'bob')+speech(417,132,bloom(k,.66)),kinds[k][1]+' 꽃다발을 부탁해!','🧺','꽃 고르러 가기',()=>[garden+slide(stems,0,209),'바람에 살랑살랑!','airship']),
   ()=>[garden+speech(408,69,bloom(k,.52))+stems,kinds[k][1]+' 꽃을 찾아 줄래?',kinds,j=>j!==k?hint('위에 있는 꽃과 똑같은 꽃은 어디 있지?'):[garden+grow(410,175,plant(k,true,1.46))+spark(401,130),'싱싱한 꽃을 찾았어!','starfish']],
   ()=>one(shop+at(410,176,plant(k,true,1.45)),'친구 꽃 두 송이도 모아 줘!','🌸','모으기',()=>[shop+at(410,181,plant(k,true))+slide(at(299,201,plant((k+2)%3,true)),-252,20)+slide(at(521,201,plant((k+1)%3,true)),253,20),'한 송이, 두 송이, 세 송이!','chick',1510]),
   ()=>pickColor(shop+at(410,200,bouquet(k,'#fff9de',false),.83),'어떤 색 종이로 감쌀까?',chosen=>{
    c=chosen;return [shop+grow(410,228,bouquet(k,c,false)),'사각사각, 꽃을 감싸요.','florist']
   }),
   ()=>one(shop+at(410,235,bouquet(k,c,false)),'풀어지지 않게 리본을 묶어 줘!','🎀','리본 묶기',()=>[shop+at(410,235,bouquet(k,c,false))+grow(410,319,ribbon('#fa6f92')),'예쁜 나비 매듭이 됐어!','starfish']),
   ()=>one(shop+image(client,212,257,263)+at(558,237,bouquet(k,c,true),.89),'기다리는 친구에게 건네줄까?','💐','선물하기',()=>[shop+image(client,222,241,290,'bob')+slide(at(430,234,bouquet(k,c,true),.96),161,20),'향기가 솔솔!','airship']),
   ()=>[garden+image(client,256,221,289,'bob')+at(511,219,bouquet(k,c,true),1,'sway')+word(449,77,'💕',74,'float'),'꽃향기가 정말 좋아. 고마워!']
  ]
 }
 function crownParty(){
  let k,c;
  const heads=row((x,j)=>image(faces[j],x,227,248,'bob'));
  const stand=()=>shop+image(faces[k],410,230,313);
  return [
   ()=>[garden+heads,'누구에게 꽃 왕관을 씌워 줄까?',[['🐰','토끼'],['🐱','고양이'],['🐻','곰돌이']],j=>{
    k=j;return [stand()+spark(409,126),'나도 꽃 왕관 쓸래!','rabbit']
   }],
   ()=>pickColor(shop+at(410,203,crown(k,'#fff7cf',0),1.49),'머리띠 색을 골라 줘!',chosen=>{
    c=chosen;return [shop+grow(410,215,crown(k,c,0)),'머리띠 준비 끝!','paintpuppy']
   }),
   ...[0,1,2].map((n)=>()=>{
    const expected=(n+k+1)%3;
    const choices=[0,1,2].map(j=>(j+k+2*n)%3);
    const strip=at(410,136,crown(k,c,n),1.33);
    return [shop+strip+at(228+n*90,167-13*(n-2)**2,bloom(expected,.56),1,'pulse')+row((x,i)=>at(x,312,bloom(choices[i],.88))),kinds[expected][1]+' 꽃을 꽂아 줘!',choices.map(i=>kinds[i]),j=>{
     if(choices[j]!==expected)return hint(kinds[expected][1]+' 꽃이 어디 있을까?');
     return [shop+at(410,237,crown(k,c,n+1),1.61,'pop')+spark(194+108*n,216),['첫 번째 꽃이 쏙!','두 번째 꽃도 쏙!','나머지는 꿀벌이 도와줄게!'][n],'bee',1210]
    }]
   }),
   ()=>one(shop+at(410,236,crown(k,c,3),1.5)+image('bee',608,98,132,'bob'),'꿀벌과 꽃 두 송이를 더 꽂자!','🐝','꿀벌 부르기',()=>[shop+at(410,232,crown(k,c),1.51)+motion(image('bee',619,119,121,'sway'),'-370 0;-125 -32;0 4',1210),'윙윙, 꽃 왕관 완성!','bee',1410]),
   ()=>one(stand()+at(410,93,crown(k,c),.7),'친구 머리 위에 살짝 얹어 줘!','👑','씌워 주기',()=>[shop+image(faces[k],410,253,375)+slide(at(410,115,crown(k,c),.91),0,-138,936),'꽃나라 주인공이야!','starfish']),
   ()=>[party(k,c)+butterfly(172,231),'찰칵! 꽃 왕관이 잘 어울려!']
  ]
 }
 function sprout(){
  let c,k,paint;
  const bed=()=>garden+at(410,281,pot(c,paint));
  const bloomPot=()=>garden+at(410,118,plant(k,true),1,'sway')+at(410,281,pot(c,paint));
  return [
   ()=>pickColor(garden+row((x,j)=>at(x,219,pot(colors[j][0]),.86)),'내 화분을 골라 볼까?',chosen=>{
    c=chosen;return [bed()+slide(oval(410,258,104,16,'#88583e'),0,-215,820),'폭신폭신 흙을 넣어요.','florist']
   }),
   ()=>[bed()+row((x,j)=>at(x,108,bloom(j,.89),1,'bob')),'어떤 씨앗을 심을까?',kinds,j=>{
    k=j;return [bed()+slide(oval(410,251,17,24,'#f3cc8c',ink),0,-196,1080),'흙 속에 씨앗이 쏙!','baker']
   }],
   ()=>one(bed()+oval(410,253,18,20,'#f3cc8c',ink)+word(553,103,'🚿',106,'sway'),'씨앗이 목마르대. 물을 줄까?','💦','물 주기',()=>[bed()+water,'톡톡톡, 물을 마셔요.','firebear',1510]),
   ()=>one(bed()+at(410,259,leaf,.76)+word(138,157,'☁️',154,'float'),'새싹이 나왔어! 햇빛을 비춰 줘.','☀️','햇빛 주기',()=>[garden+word(715,76,'☀️',138,'pulse')+at(410,266,motion(at(0,-148,plant(k,false)),'.15;.39;.75;1',1450,'scale'))+at(410,281,pot(c)),'쑥쑥, 꽃봉오리가 생겼어!','airship',1710]),
   ()=>one(garden+at(410,118,plant(k,false))+at(410,281,pot(c)),'나비가 날아오면 꽃이 활짝 피어요!','🦋','나비 부르기',()=>[garden+at(410,118,stem)+grow(410,118,bloom(k),1220)+at(410,281,pot(c))+motion(butterfly(508,95),'234 104;124 -43;0 0',1450),'활짝! 안녕, 나비야!','butterfly',1700]),
   ()=>[bloomPot()+row((x,i)=>word(x,350,['⭐','💗','🌈'][i],52)),'화분에 스티커를 붙여 줄래?',[['⭐','별'],['💗','하트'],['🌈','무지개']],j=>{
    paint=['⭐','💗','🌈'][j];return [bloomPot()+spark(407,343),'짜잔! 내 꽃이야!','starfish']
   }],
   ()=>[bloomPot()+butterfly(543,125)+image('florist',185,264,240,'bob'),'씨앗이 예쁜 꽃이 됐어!']
  ]
 }
 story('판다 꽃집에서 뭘 해 볼까?',[
  ['💐','꽃다발',at(0,1,bouquet(0,'#c5aeff',true),.62)],
  ['👑','꽃 왕관',image('bearface',0,23,205)+at(0,-46,crown(1,'#ffc684'),.57)],
  ['🪴','꽃 키우기',at(0,-63,plant(1,true),.64)+at(0,29,pot('#7cd6ce','💗'),.62)]
 ],k=>[wrap,crownParty,sprout][k]())
})();
