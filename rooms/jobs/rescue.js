(()=>{
 const {play,other,pick,at,image,word,path,oval,box,field,say,sound,show,effect,finish}=workshop;
 const places=[['개울','💦','다리가 끊어졌어!','🪵','다리 놓기','나무다리가 튼튼해!','builder'],
  ['나무','🌳','너무 높이 올라갔어!','🪜','사다리 놓기','한 칸씩 살금살금!','pony'],
  ['바위','⛰️','큰 돌이 길을 막았어!','🚜','돌 옮기기','커다란 돌이 데굴데굴!','tractor']];
 const animals=[['bunnycarrot','토끼','🥕','당근'],['walnut','다람쥐','🌰','도토리'],['pony','조랑말','🍎','사과'],['wool','아기 양','🌿','풀잎'],['panda','판다','🎋','대나무'],['elephant','코끼리','🍌','바나나']];
 const xs=[144,408,674];
 const bush=(x,y)=>at(x,y,path('M-103 67Q-128 4-70-5Q-58-57-16-26Q34-77 69-13Q131-20 108 64Z','#66bc74')+word(-43,12,'🌸',32)+word(42,31,'🌼',31));
 const hut=box(495,128,224,208,20,'#ffe2a6','#554664',5)+path('M465 151L605 36L748 151Z','#f98975')+box(574,199,80,137,37,'#b07d65','#514059')+word(607,129,'❤️',44);
 let last,prev;
 play(()=>{
  const [id,name,snack,food]=last=other(animals,last);
  let place=prev=other([0,1,2],prev),spot=pick([0,1,2]),step=0;
  function search(reveal=false){
   return field()+xs.map((x,i)=>at(x,0,(spot===i?'<g data-spot="'+i+'">'+image(id,0,reveal?190:228,231,'bob')+'</g>':'')+
    bush(0,reveal&&spot===i?350:273)+word(0,91,reveal&&spot===i?'💗':'❓',48,spot===i?'float':'')
    )).join('')
  }
  function trouble(open=false){
   const river=path('M0 238Q193 192 438 244T820 219V385Q582 336 389 372T0 361Z','#60cafa',0)+path('M60 272q50 21 100 0t100 0m297 38q54 26 105 0t100 0','none',5).replace('#493954','#d4ffff');
   const bridge=Array.from({length:6},(_,i)=>box(311,195+i*37,195,36,10,i%2?'#ffcf82':'#eaaa6a','#684b54')).join('');
   const tree=box(345,72,116,308,30,'#ba8350','#67464b')+oval(400,84,244,83,'#6db878','#41745e')+box(228,185,355,31,13,'#ba8350','#67464b');
   const ladder=at(465,143,box(0,0,17,260,5,'#ffc655','#684b50')+box(106,0,17,260,5,'#ffc655','#684b50')+Array.from({length:6},(_,i)=>box(3,19+39*i,116,16,5,'#ffe097','#684b50')).join(''));
   const rock=path('M262 374Q230 329 278 238L340 135Q437 108 482 191L559 315Q574 369 493 374Z','#a7a8be',6)+path('M340 135L398 224L475 202M398 224L342 304L385 373','none',4);
   return field()+[river+(open?bridge:''),tree+(open?ladder:''),at(open?-232:0,0,rock,1,open?'shake':'')][place]+
    image(id,open?431:[420,338,652][place],open?282:[130,101,238][place],open?226:205,open?'pop':'bob')+
    (open?'':word([551,224,747][place],[110,66,105][place],'💧',39,'float'))+
    (place===2&&open?image('tractor',157,330,168):'')
  }
  function draw(){
   const [where,icon,msg,tool,toolName,line,fx]=places[place];
   if(step===0){
    const go=i=>{place=prev=i;effect(field()+image('patrol',404,245,363,'shake')+word(410,66,places[i][1],74),'구조대 출동!','patrol',next)};
    return show(0,5,field()+image(id,413,228,356,'bob')+word(155,117,'📞',108,'sway')+word(618,111,'🆘',75,'pulse'),name+' 친구가 도움을 요청했어!',places.map(([n,ic],i)=>[ic,n,()=>go(i)]),()=>go(place),'따르릉! '+name+' 친구야. 도와줘! 어디로 출동할까?')
   }
   if(step===1){
    const find=i=>{
     if(i!==spot){sound('fish');say('여기는 비어 있네. 움직이는 친구를 찾아봐!');return}
     effect(search(true),'찾았다! '+name+' 여기 있구나!','rabbit',next)
    };
    return show(1,5,search(),where+' 근처에 숨은 '+name+' 어디 있지?',xs.map((x,i)=>['🌳',['왼쪽','가운데','오른쪽'][i],()=>find(i)]),x=>find(x<274?0:x<546?1:2))
   }
   if(step===2){
    const go=()=>effect(trouble(true),line,fx,next,1100);
    return show(2,5,trouble(),msg,[[tool,toolName,go]],go,msg+' '+toolName+'! 도와줄래?')
   }
   if(step===3){
    const go=()=>effect(field()+image(id,408,229,355,'shake')+word(410,260,snack,83,'pop'),'냠냠, 기운이 났어!','apple',next);
    return show(3,5,field()+image(id,410,218,335,'bob')+word(626,110,snack,92,'pulse'),name+'한테 '+food+' 줄까?',[[snack,food+' 주기',go]],go)
   }
   const go=()=>effect(field()+hut+image(id,372,242,248,'shake'),'가족을 만나러 가자!','pony',()=>finish(field()+hut+image(id,328,261,231,'bob')+image(id,511,209,335,'pop')+word(440,73,'💕',62),name+' 가족이 만났어!','와, 집에 왔다! 도와줘서 고마워, 꼬마 구조대!'));
   show(4,5,field()+hut+image(id,199,241,271,'bob')+word(393,244,'➡️',67,'pulse'),'집으로 데려다줄까?',[['🏠','집으로',go]],go)
  }
  function next(){step++;draw()}
  draw()
 })
})();
