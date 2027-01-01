// 배경은 주인공 뒤에 놓고 저장 번호는 주인공의 모든 칸 다음부터 쓴다.
function landscape(d){
 if(bookArt.classic)return '';
 const {P,O,glint,starAt,love,G}=drawingKit;
 const v=[...d.id].reduce((a,c)=>a+c.charCodeAt(0),0)%4;
 const sea=d.cat==='sea'||['sub','sailboat','spino','ferry'].includes(d.id);
 const space=['moon','shootingstar','rocket','spacebun','starfish'].includes(d.id);
 const road=d.cat==='ride'&&!sea&&!space&&d.group!=='fly'&&!['airplane','chopper','airship'].includes(d.id);
 const sky=['sun','rainbow','balloon','raincloud','airship','chopper','airplane','butterfly','bongi','bee','kite','bat','cablecar','umbrella'].includes(d.id);
 const garden=d.cat==='food'||d.cat==='family'||d.cat==='job';
 const high=sea?83:sky?142:garden?102:125;
 const a=high+v*13,b=high+38-v*12;
 const layer=(c,edge)=>P(c,edge+' L400 400H0Z');
 let scene=P(space?'purple':sea?'sky':garden?'cream':'sky','M0 0H400V400H0Z');
 const shade=sea?'blue':space?'lilac':sky?'snow':garden?'pink':'mint';
 scene+=P(shade,'M0 '+a+' C82 '+(a-75)+' 112 '+(a+55)+' 201 '+a+' Q181 169 201 226L201 400H0Z');
 scene+=P(shade,'M201 '+a+' C290 '+(a-55)+' 333 '+(b-39)+' 400 '+b+' V400H201V226Q181 169 201 '+a+'Z');
 if(sea){
  scene+=layer('sea','M0 228Q73 152 156 231T400 209');
  scene+=layer('sand','M0 337Q80 269 201 337T400 305');
  scene+=O('snow',42,45,21)+O('snow',85,74,14)+O('snow',353,55,27);
 }else{
  scene+=layer(space?'blue':road?'leaf':garden?'lilac':sky?'blue':'leaf',v%2?
   'M0 240Q55 158 220 237T400 198':'M0 196Q104 300 223 213T400 246');
  scene+=layer(road?'grey':space?'sky':sky?'cream':garden?'sky':'lime',v<2?
   'M0 315Q118 224 237 303Q320 381 400 309':'M0 313Q90 394 173 306T400 283');
  scene+=layer(road?'sand':space?'purple':sky?'snow':garden?'mint':'sand',v%2?
   'M0 365Q102 400 205 356T400 362':'M0 365Q67 306 200 363T400 349');
  if(space)scene+=starAt(53,50,31)+glint(356,58);
  else if(garden)scene+=love(49,44,22)+glint(352,48);
  else {
   scene+=G(v%2?'translate(400 0) scale(-1 1)':'',O('sun',48,45,27)+P('snow','M302 58Q284 38 316 34C325 9 355 15 358 36Q394 42 372 61Z'))
  }
 }
 return scene;
}
