// 도안의 큰 칸에만 곡선 경계를 덧댄다. 좌표는 각 원래 도형의 좌표계다.
// 기존 칸 번호를 유지하며 새 칸은 뒤에 이어 붙인다.
const panels={
 cat:{9:['y',107]},catface:{4:['x',115,285]},dogface:{2:['y',106]},dogrun:{1:['x',130,265]},
 fish:{4:['x',173]},rabbitface:{6:['y',191,330]},bear:{12:['y',111]},bearface:{4:['x',115,285]},
 polarbear:{3:['x',195],10:['x',171]},panda:{0:['x',188]},duck:{2:['x',203],7:['x',130,263]},
 apple:{1:['x',130,270]},car:{1:['x',130,266],7:['x',203]},house:{10:['x',202]},
 chick:{2:['x',200],4:['y',170],10:['x',199]},pig:{1:['y',307]},truck:{1:['x',122,263],3:['x',134]},
 lion:{4:['x',200]},frog:{2:['x',198],6:['y',173]},penguinbaby:{4:['x',205],6:['x',190]},
 whale:{6:['x',184],10:['x',175]},strawberry:{4:['x',135,265]},watermelon:{5:['y',231]},
 sailboat:{10:['x',137,263]},bus:{1:['x',137,263],3:['x',176]},sun:{13:['y',143]},
 tree:{1:['x',200],4:['x',135,256]},octopus:{10:['y',130]},crab:{0:['x',200],13:['y',240]},
 starfish:{4:['y',146]},jellyfish:{10:['y',112]},dolphin:{5:['x',259],8:['x',215]},shark:{7:['x',186]},
 shell:{3:['x',185]},moon:{5:['y',154]},shootingstar:{9:['x',180]},raincloud:{0:['x',84]},
 snowman:{4:['x',210]},mountain:{3:['y',248],5:['y',252],7:['x',140,261]},baby:{18:['y',112]},
 snail:{6:['x',94]},dino:{3:['x',157]},bee:{7:['y',89]},hedgehog:{2:['x',106],5:['y',187]},
 puffer:{3:['x',125,166]},ray:{1:['x',93,187]},sub:{6:['y',177]},orca:{1:['x',149]},
 koala:{4:['y',91,205]},banana:{0:['x',112]},pop:{1:['x',140]},mushroom:{1:['x',101,179]},
 balloon:{1:['y',62]},koko:{13:['y',58]},bongi:{12:['y',82]},doc:{8:['y',68]},
 bag:{2:['x',140],3:['x',140]},band:{0:['x',139]}
};
let partSerial=0;
function oldCount(d){return (d.svg.match(/class="r"/g)||[]).length}
function partCount(d){return oldCount(d)+Object.values(d.redrawn?{}:panels[d.id]||{}).reduce((n,a)=>n+a.length-1,0)}
function inheritParts(store){
 if(store.__parts88)return;
 for(const d of D){
  const cols=store[d.id];
  if(d.redrawn||!Array.isArray(cols)||!panels[d.id])continue;
  let next=oldCount(d);
  for(const [idx,lines] of Object.entries(panels[d.id])){
   for(let j=1;j<lines.length;j++)cols[next++]=cols[idx]||'#ffffff';
  }
 }
 store.__parts88=true;
}
function divideArt(svg,d,cols,blank=true){
 if(d.redrawn)return;
 const ns='http://www.w3.org/2000/svg';
 const make=name=>document.createElementNS(ns,name);
 const base=svg.querySelector('.base'),shapes=base.querySelectorAll('.r');
 // 같은 몸통 안의 경계는 원래 두께의 약 4분의 1로 표시한다.
 if(['mong','pupu'].includes(d.id)){
  const first=d.id==='mong'?7:8;
  for(const i of [first,first+1]){shapes[i].style.strokeWidth='1.55';shapes[i].style.stroke='#696073'}
  const outline=shapes[first-1].cloneNode(false);
  outline.removeAttribute('data-i');outline.setAttribute('class','l');outline.style.cssText='fill:none;pointer-events:none;stroke-width:5.5';
  shapes[first+1].after(outline)
 }
 if(!panels[d.id])return;
 let next=shapes.length;
 for(const [i,[axis,...cuts]] of Object.entries(panels[d.id])){
  const source=shapes[i];if(!source)continue;
  const defs=make('defs'),clip=make('clipPath'),clipId='area'+(++partSerial);
  clip.id=clipId;const mask=source.cloneNode(false);
  for(const name of ['class','data-i','style','transform','id'])mask.removeAttribute(name);
  clip.append(mask);defs.append(clip);
  const group=make('g');group.setAttribute('clip-path','url(#'+clipId+')');
  if(source.hasAttribute('transform'))group.setAttribute('transform',source.getAttribute('transform'));
  const name=source.style.fill||'#fff';
  for(const k of cuts){
    const el=make('path'),pos=(a,b)=>axis==='x'?a+' '+b:b+' '+a;
    const edge='M'+pos(k,-20)+' Q'+pos(k-18,45)+' '+pos(k,110)+' T'+pos(k,240)+' T'+pos(k,370)+' T'+pos(k,500);
    el.setAttribute('d',edge+' L'+pos(520,500)+' L'+pos(520,-20)+' Z');
    el.setAttribute('class','r');el.dataset.i=next;el.dataset.source=i;
    el.style.fill=cols?.[next]||(blank?'#fff':name);
    el.style.stroke='#716979';el.style.strokeWidth=d.id==='raincloud'?'.55':d.fresh?'1.1':'1.5';group.append(el);next++;
  }
  const edge=source.cloneNode(false);edge.setAttribute('class','l');edge.removeAttribute('data-i');
  edge.style.cssText='fill:none;stroke-width:'+(d.id==='raincloud'?2.1:5.5)+';pointer-events:none';
  source.after(defs,group,edge);
 }
}
