// 확대 진료실. 색과 무늬는 이번 방문이 끝날 때까지 유지한다.
const fabrics=[['바다','#58bcf4','★'],['딸기','#fc809f','♥'],['숲','#52d4ac','✿'],['포도','#ac94f6','☾']];
let fabric=0, badge=0;
function decoration(i,x,y,size){
 return '<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" text-anchor="middle" fill="#fff9cb" stroke="#5b415b" stroke-width="2" paint-order="stroke">'+fabrics[i][2]+'</text>'
}
function cast(d=3){
 const ink=fabrics[fabric][1],len=110*d;
 return '<g transform="translate(113,87)"><rect width="'+len+'" height="152" rx="27" fill="'+ink+'" stroke="#343451" stroke-width="6"/>'+
 Array.from({length:d*2-1},(_,i)=>'<path d="M'+(67+55*i)+' 4l-26 144" stroke="#ffffff82" stroke-width="11"/>').join('')+
 '<path d="M19 22H'+(len-19)+'" stroke="#fff6" stroke-width="12" stroke-linecap="round"/>'+decoration(badge,55,106,78)+(d===3?decoration(badge,275,106,78):'')+'</g>'
}
function sew(part){
 return sticker(part,'<svg viewBox="88 69 382 188" style="rotate:-18deg;width:100%">'+cast()+'</svg>','miniProp castOn')
}
function swatches(choose){
 fabrics.forEach(([name,c,mark],i)=>{
  const b=button(name+' 무늬','<span style="background:'+c+'">'+mark+'</span>',()=>{
   fabric=i;badge=i;choose();tone(460+80*i);speak(name+' 무늬!');
   for(const a of options.children)a.setAttribute('aria-pressed',a===b)
  });
  b.className='fabric';b.setAttribute('aria-pressed',i===fabric)
 })
}
function closeCare(k,part){
 clearWard();dots(step,sequence.length);
 let n=0,locked=false;const scan=k==='scan';
 const board=document.createElement('button');
 board.className='closeCare';board.setAttribute('aria-label',scan?'뼈 사진 찍기':'돌돌 감기');
 view.append(board);
 const paw={mong:'#98dfab',pupu:'#b4a4f4',dog:'#ffcd93',panda:'#555771'}[patient];
 const bones='<g fill="#edffff"><rect x="103" y="148" width="324" height="30" rx="15"/>'+[104,426].map(x=>[143,183].map(y=>'<circle cx="'+x+'" cy="'+y+'" r="25"/>').join('')).join('')+'</g>';
 const draw=()=>{
 board.innerHTML='<svg viewBox="0 0 620 320" xmlns="http://www.w3.org/2000/svg">'+
 '<rect x="8" y="15" width="604" height="292" rx="66" fill="#fffdf5"/><ellipse cx="300" cy="241" rx="259" ry="31" fill="#c9e3df"/>'+
 '<path d="M38 90Q59 64 112 83L437 104C576 32 641 246 500 244Q466 244 438 224L102 247Q42 251 38 228Z" fill="'+paw+'" stroke="#363455" stroke-width="7"/><path d="M551 149q-27 8-16 29m18 10q-21-4-26 20" stroke="#39364e" stroke-width="6" fill="none" stroke-linecap="round"/>'+
 (scan?'<defs><clipPath id="windowX"><rect x="-122" y="56" width="244" height="210" rx="26"/></clipPath></defs><g id="reader" transform="translate(140)"><rect x="-128" y="47" width="256" height="228" rx="32" fill="#193958" stroke="#796cc7" stroke-width="14"/><g clip-path="url(#windowX)"><g id="insideX" transform="translate(-140)">'+bones+'</g></g><circle id="lightX" cx="0" cy="47" r="17" fill="#ffc55b" stroke="#343451" stroke-width="5"/><path d="M-113 110h226" stroke="#53f6ee" stroke-width="6" opacity=".8"/></g><path d="M362 156h90l-25-25m25 25-25 25" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>':
 (n?cast(n):'<ellipse cx="260" cy="164" rx="37" ry="30" fill="#e0757a"/>')+
 (n<3?'<g transform="translate('+(116+n*110)+' 105)"><rect width="73" height="137" rx="30" fill="'+fabrics[fabric][1]+'" stroke="#343451" stroke-width="6"/><ellipse cx="37" cy="10" rx="37" ry="25" fill="white" stroke="#343451" stroke-width="6"/><ellipse cx="37" cy="10" rx="15" ry="9" fill="#9d899e"/></g>':''))+'</svg>'
 };
 draw();
 const finish=()=>{locked=true;board.disabled=true;tone(902);talk.rest(660,()=>perform(k,part))};
 if(scan){
  promptText('뼈 사진을 찰칵!','사진기를 밀거나 톡 눌러 봐!');
  options.innerHTML='<span class="touchHint">👆 팔 위를 톡!</span>';
  const move=x=>{ $('reader').setAttribute('transform','translate('+x+')');$('insideX').setAttribute('transform','translate('+(-x)+')') };
  board.onpointerdown=e=>{if(!locked)board.setPointerCapture(e.pointerId)};
  board.onpointermove=e=>{if(!locked&&board.hasPointerCapture(e.pointerId)){const r=board.firstChild.getBoundingClientRect();move(Math.min(470,Math.max(140,620*(e.clientX-r.left)/r.width)))}};
  board.onclick=()=>{if(!locked){move(292);$('lightX').setAttribute('fill','#50ff89');board.querySelector('svg>path:last-child').remove();finish()}};
  board.onpointerup=()=>board.click()
 }else{
  promptText(part+'에 돌돌 감아요','무늬를 고르거나 바로 눌러 봐. 하나, 둘, 셋!');
  swatches(draw);
  board.onclick=()=>{
   if(locked)return;
   ++n;draw();tone(420+120*n);
   $('prompt').textContent=['','하나, 돌돌!','둘, 한 번 더!','셋, 완성!'][n];speak($('prompt').textContent);
   if(n===3)finish()
  }
 }
}
function warmScarf(html){
 return html.replace(/#ff6276|#ff7485|#ff5168/g,fabrics[fabric][1]).replace('</svg>',decoration(badge,157,55,33)+'</svg>')
}
function guestHello(){
 const guest=mix(Object.keys(patients).filter(x=>x!==patient))[0];
 const msg=story===2?'목소리가 돌아왔어!':story===7?'손을 흔들어 볼게!':story===8?'배가 편안해졌어!':phrase('bye',['고마워!','또 만나!','활짝 웃자!','선생님 최고!']);
 const tag=document.createElement('div');tag.className='palBye';tag.innerHTML=pic(guest)+'<span>'+msg+'</span>';view.append(tag)
}
