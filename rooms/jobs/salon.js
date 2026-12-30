(()=>{
const {play,other,pick,at,word,path,box,oval,show,effect,finish}=workshop;
const colors=[['#ff89b0','딸기'],['#76c9ff','하늘'],['#ae93ef','포도'],['#9ee084','새싹']];
const styles=[['🌊','물결 머리'],['🍡','양갈래'],['⚡','삐죽 머리']];
const pins=[['🎀','리본'],['🌻','꽃'],['👑','왕관'],['⭐','별']];
const clients=[['몽이','#8be4cd',1],['푸푸','#cfb8ff',2],['보리','#ffc68a',2]];
const ink='#4b3856';
let last;
play(()=>{
 const [name,skin,eyes]=last=other(clients,last);
 let step=0,hair='#96674f',style=-1,pin='',soap=0;
 const eye=x=>oval(x,232,eyes===1?61:29,eyes===1?65:38,'#fff',ink,6)+oval(x,235,eyes===1?36:18,eyes===1?42:24,ink)+oval(x+7,222,8,9,'white');
 const glass=box(0,0,820,440,0,'#ffd6d9')+Array.from({length:11},(_,i)=>box(i*80,0,36,440,0,'#fff1e866')).join('')+
 box(131,12,558,449,109,'#afdee8','#fffdf6',15)+path('M296 29L149 241V335L367 29Z','#ddf8ff',0)+box(0,374,820,75,5,'#d19781')+
 [58,123,718,776].map((x,i)=>box(x-18,318,41,62,10,colors[i][0],ink)+box(x-11,301,27,21,5,'#fff',ink)+word(x,350,['🌸','💦','🌿','⭐'][i],22)).join('')+
 [90,203,316].map(y=>oval(143,y,15,15,'#fff3bd')+oval(677,y,15,15,'#fff3bd')).join('');
 const fringe=[
  'M251 208C183 64 336 33 405 80Q569 9 572 197Q520 140 474 172Q433 210 381 150Q310 219 301 164Z',
  'M252 184Q213 89 328 69Q410 36 488 69Q603 89 568 184Q456 205 410 108Q361 192 252 184Z',
  'M247 204L223 105Q215 84 289 116L277 50Q289 22 358 86L403 21Q418 6 452 85L524 39Q546 27 534 103L608 77Q628 86 569 200L523 174L469 193L402 140L343 197L316 165Z'
 ];
 function picture(fx=''){
  const messy=style<0,wet=step===2||fx==='wash',happy=step>=6;
  const back=messy?path('M234 317C114 262 295 221 188 172Q138 115 269 124Q256 39 383 83Q583 12 598 159Q720 138 594 329Z',hair,7):style===1?[233,587].map(x=>oval(x,126,78,80,hair,ink,7)+path('M'+(x-50)+' 140q48 40 89-8','none',5)).join(''):'';
  const face=path('M237 237C205 14 605 16 583 232Q635 364 409 364Q184 364 237 237Z',skin,7)+
   (wet?[328,492].map(x=>path('M'+(x-22)+' 230q22-25 44 0','none',8)).join(''):eyes===1?eye(410):eye(337)+eye(483))+
   [283,537].map(x=>oval(x,276,26,16,'#ff91aa')).join('')+
   (happy?path('M370 308Q410 320 450 308Q415 383 370 308Z','#ef6197',5):path('M386 314q24 24 48 0','none',7))+
   path(messy?'M225 214C140 164 191 66 279 93Q308 17 376 78C443 7 524 27 538 92Q661 78 581 217L546 154Q507 216 445 145C446 183 383 200 361 146Q333 204 274 171Z':fringe[style],hair,7);
  const cape=path('M218 444Q230 347 319 346Q410 382 501 346Q590 348 602 444Z','#ffe398',7)+word(410,398,'🎀',60);
  const shiny=path('M306 115q17-17 36-12m34-8q17-10 33-7','none',6).replace(ink,'#fff9');
  const foam=step===1||fx==='foam'?Array.from({length:14},(_,i)=>oval(242+i%7*55,103+Math.floor(i/7)*44+17*Math.sin(i*4),33,32,['#fff5fc','#eefaff','#fff9e5'][soap],'white',5)).join(''):'';
  const dirt=step===0?word(316,116,'🍂',56)+word(491,90,'🍃',62):'';
  const drops=wet?[259,317,452,543,587].map((x,i)=>word(x,151+i%2*50,'💧',32,'float')).join(''):'';
  const tool={foam:'🧼',wash:'🚿',dry:'🌬️',cut:'✂️',dye:'🖌️',pin:pin}[fx];
  return glass+at(0,0,back+face+shiny+cape+foam+dirt+drops+word(pin==='👑'?410:528,pin==='👑'?64:120,pin,87,'pop'),1,fx?'shake':happy?'bob':'')+
   (tool?word(605,96,tool,106,'sway'):'')+(fx==='cut'?word(212,290,'✂️',71,'shake')+word(571,327,'〰️',60,'float'):'')
 }
 function go(fx,text,sound){effect(picture(fx),text,sound,()=>{step++;draw()},860)}
 function draw(){
  if(step===6)return finish(picture(),name+'의 새 머리 완성!',pick(['거울 속에 누가 있지? 정말 멋져!','우와, 새 머리가 마음에 쏙 들어!','고마워, 멋쟁이 미용사님!']));
  const msg=[name+' 머리에 나뭇잎이 붙었어!','보글보글! 물로 씻어 줘!','젖은 머리를 말려 줘!','어떤 머리로 자를까?','무슨 색으로 바꿀까?','예쁜 장식을 골라 줘!'][step];
  const menus=[
   [['🍓','딸기 샴푸'],['🫧','구름 샴푸'],['🍋','레몬 샴푸']],
   [['🚿','헹구기']],[['💨','말리기']],styles,colors,pins
  ];
  function select(i){
   if(step===0){soap=i;go('foam','조물조물, 거품이 퐁퐁!','pancook')}
   else if(step===1)go('wash','쏴아! 뽀득뽀득!','firebear');
   else if(step===2)go('dry','후우, 보송보송!','airship');
   else if(step===3){style=i;go('cut','싹둑싹둑! '+styles[i][1]+'!','crab')}
   else if(step===4){hair=colors[i][0];go('dye',colors[i][1]+' 색으로 슥슥!','paintpuppy')}
   else{pin=pins[i][0];go('pin',pins[i][1]+' 장식이 쏙!','unicorn')}
  }
  const items=menus[step];
  show(step,6,picture(),msg,items.map(([icon,label],i)=>[icon,label,()=>select(i)]),()=>select(Math.floor(Math.random()*items.length)),step===0?msg+' 샴푸로 씻어 줄래?':msg)
 }
 draw()
})
})();
