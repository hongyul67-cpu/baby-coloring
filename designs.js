/* 아기 놀이 공용 도안 — 색칠놀이(index.html)·짝 맞추기(match.html)가 함께 씁니다.
   도안을 고치거나 더하면 두 놀이에 같이 반영됩니다. 새 도안은 아래 CAT 표에도 한 줄. */
/* ================= 도안 (400×400) =================
   class="r" : 눌러서 칠하는 칸 / "l" : 선 / "d" : 검은 점(눈·코) / "w" : 흰 반짝이 */
function star(cx,cy,R){let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return `<polygon class="r" points="${p.join(' ')}"/>`}
function eye(x,y,r){return `<circle class="d" cx="${x}" cy="${y}" r="${r}"/><circle class="w" cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.38}"/>`}
/* 가장자리가 몽글몽글한 원 (사자 갈기·해·나무 잎) */
function scallop(cx,cy,R,n){let d='';const r=(R*Math.sin(Math.PI/n)*1.15).toFixed(1);for(let i=0;i<=n;i++){const a=i*2*Math.PI/n,x=(cx+R*Math.cos(a)).toFixed(1),y=(cy+R*Math.sin(a)).toFixed(1);d+=i?` A${r} ${r} 0 0 1 ${x} ${y}`:`M${x} ${y}`}return `<path class="r" d="${d} Z"/>`}
function heart(x,y,s){return `<path class="r" d="M${x} ${y+s} C${x-s*1.7} ${y-s*.1} ${x-s*1.1} ${y-s*1.3} ${x} ${y-s*.45} C${x+s*1.1} ${y-s*1.3} ${x+s*1.7} ${y-s*.1} ${x} ${y+s} Z"/>`}
/* 사람(엄마·아빠·할머니…) : 머리 위 가운데가 (cx,top), 키 약 300×s. o.dress 원피스 / o.back 뒷머리 / o.front 앞머리 / o.mouth 입 / o.extra 덧붙임 */
function person(cx,top,s,o){
  const dr=o.dress,ly=dr?222:212,lh=dr?60:70;
  return `<g transform="translate(${cx} ${top}) scale(${s})">${o.back||''}
<ellipse class="r" cx="-58" cy="160" rx="14" ry="46" transform="rotate(18 -58 160)"/><ellipse class="r" cx="58" cy="160" rx="14" ry="46" transform="rotate(-18 58 160)"/>
<circle class="r" cx="-72" cy="203" r="13"/><circle class="r" cx="72" cy="203" r="13"/>
<rect class="r" x="-30" y="${ly}" width="24" height="${lh}" rx="8"/><rect class="r" x="6" y="${ly}" width="24" height="${lh}" rx="8"/>
<ellipse class="r" cx="-20" cy="285" rx="22" ry="12"/><ellipse class="r" cx="20" cy="285" rx="22" ry="12"/>
${dr?'<path class="r" d="M-36 112 L36 112 L66 234 L-66 234 Z"/>':'<path class="r" d="M-46 122 Q-46 110 -34 110 L34 110 Q46 110 46 122 L48 222 L-48 222 Z"/>'}
<circle class="r" cx="0" cy="62" r="54"/>${o.front||''}
${eye(-19,64,6)}${eye(19,64,6)}
<circle class="r" cx="-33" cy="85" r="9"/><circle class="r" cx="33" cy="85" r="9"/>
${o.mouth??'<path class="l" d="M-12 88 Q0 99 12 88"/>'}${o.extra||''}</g>`}
const HAIR={
  momBack:'<path class="r" d="M-60 70 Q-66 -2 0 -4 Q66 -2 60 70 L64 150 Q44 160 34 132 L-34 132 Q-44 160 -64 150 Z"/>',
  momFront:'<path class="r" d="M-54 50 Q-50 4 0 6 Q50 4 54 50 Q30 26 0 36 Q-28 24 -54 50 Z"/>',
  dad:'<path class="r" d="M-56 58 Q-60 0 0 0 Q60 0 56 58 Q46 32 22 34 Q2 22 -18 34 Q-44 30 -56 58 Z"/>',
  kid:'<path class="r" d="M-54 52 Q-56 4 0 4 Q56 4 54 52 Q40 30 10 36 Q-20 24 -54 52 Z"/>'};
const TIE='<polygon class="r" points="-9,112 9,112 14,166 0,184 -14,166"/>';
const GLASSES='<circle class="l" cx="-19" cy="64" r="14" style="stroke-width:4"/><circle class="l" cx="19" cy="64" r="14" style="stroke-width:4"/><path class="l" d="M-5 64 L5 64" style="stroke-width:4"/>';
const drop=(x,y)=>`<path class="r" d="M${x} ${y} C${x-18} ${y+22} ${x-14} ${y+40} ${x} ${y+40} C${x+14} ${y+40} ${x+18} ${y+22} ${x} ${y} Z"/>`;
const waves=y=>`<path class="r" d="M0 ${y} Q25 ${y-15} 50 ${y} T100 ${y} T150 ${y} T200 ${y} T250 ${y} T300 ${y} T350 ${y} T400 ${y} L400 400 L0 400 Z"/>`;
const bubbles=`<circle class="r" cx="55" cy="62" r="12"/><circle class="r" cx="84" cy="28" r="8"/><circle class="r" cx="348" cy="58" r="13"/>`;
const cloud=(dx,dy,s)=>`<path class="r" transform="translate(${dx} ${dy}) scale(${s})" d="M30 75 Q28 52 52 55 Q60 33 85 42 Q102 28 118 48 Q140 48 137 70 Q140 88 118 88 L48 88 Q30 88 30 75 Z"/>`;

const D=[
{id:'cat',name:'고양이',emo:'🐱',svg:`
<path class="r" d="M285 315 Q375 300 360 200 Q355 175 335 185 Q348 270 275 285 Z"/>
<ellipse class="r" cx="200" cy="295" rx="95" ry="78"/>
<ellipse class="r" cx="200" cy="308" rx="50" ry="48"/>
<ellipse class="r" cx="158" cy="365" rx="30" ry="18"/><ellipse class="r" cx="242" cy="365" rx="30" ry="18"/>
<polygon class="r" points="118,128 130,38 192,92"/><polygon class="r" points="282,128 270,38 208,92"/>
<polygon class="r" points="133,100 138,62 165,88"/><polygon class="r" points="267,100 262,62 235,88"/>
<circle class="r" cx="200" cy="158" r="88"/>
<circle class="r" cx="152" cy="188" r="12"/><circle class="r" cx="248" cy="188" r="12"/>
<ellipse class="d" cx="168" cy="145" rx="11" ry="15"/><circle class="w" cx="172" cy="139" r="4.5"/>
<ellipse class="d" cx="232" cy="145" rx="11" ry="15"/><circle class="w" cx="236" cy="139" r="4.5"/>
<path class="r" d="M188 172 L212 172 L200 186 Z"/>
<path class="l" d="M200 186 Q194 202 180 196 M200 186 Q206 202 220 196"/>
<path class="l" d="M134 176 L92 168 M134 192 L92 198 M266 176 L308 168 M266 192 L308 198"/>
<path class="l" d="M126 280Q114 325 137 326Q155 325 150 282 M274 280Q286 325 263 326Q245 325 250 282 M152 375v6m12-6v6m72-6v6m12-6v6 M184 81l3 13M200 76v20M216 81l-3 13" style="stroke-width:4.3"/>`},

{id:'dog',name:'강아지',emo:'🐶',svg:`
<path class="r" d="M280 300 Q345 290 340 230 Q338 215 325 222 Q325 270 275 275 Z"/>
<ellipse class="r" cx="200" cy="300" rx="88" ry="70"/>
<ellipse class="r" cx="200" cy="315" rx="40" ry="35"/>
<ellipse class="r" cx="155" cy="362" rx="30" ry="18"/><ellipse class="r" cx="245" cy="362" rx="30" ry="18"/>
<circle class="r" cx="200" cy="160" r="80"/>
<path class="r" d="M140 225 Q200 255 260 225 L262 242 Q200 274 138 242 Z"/>
<circle class="r" cx="200" cy="266" r="12"/>
<ellipse class="r" cx="232" cy="140" rx="28" ry="26"/>
<ellipse class="r" cx="122" cy="170" rx="28" ry="62" transform="rotate(18 122 170)"/>
<ellipse class="r" cx="278" cy="170" rx="28" ry="62" transform="rotate(-18 278 170)"/>
${eye(172,145,10)}${eye(230,145,10)}
<ellipse class="r" cx="200" cy="194" rx="42" ry="30"/>
<path class="r" d="M191 206 Q200 236 211 206 Z"/>
<ellipse class="d" cx="200" cy="180" rx="15" ry="10"/>
<path class="l" d="M200 189 L200 201 M200 201 Q188 212 176 205 M200 201 Q212 212 224 205"/>
<path class="l" d="M125 283Q112 313 136 321Q155 319 153 283 M275 283Q288 313 264 321Q245 319 247 283 M149 369v9M161 369v9M239 369v9M251 369v9" style="stroke-width:4.3"/>`},

{id:'fish',name:'물고기',emo:'🐟',svg:`
<path class="r" d="M40 400 Q20 350 45 320 Q65 290 45 262 Q78 290 62 322 Q45 355 70 400 Z"/>
<polygon class="r" points="295,200 372,135 358,200 372,265"/>
<path class="r" d="M135 132 Q190 58 262 135 Z"/>
<path class="r" d="M165 268 Q200 322 238 266 Z"/>
<ellipse class="r" cx="185" cy="200" rx="120" ry="78"/>
<path class="r" d="M200 123 Q214 121 228 127 L228 273 Q214 279 200 277 Z"/>
<path class="r" d="M255 137 Q266 142 278 151 L278 249 Q266 258 255 263 Z"/>
<ellipse class="l" cx="185" cy="200" rx="120" ry="78" style="stroke-width:6"/>
<circle class="r" cx="115" cy="180" r="20"/>${eye(118,182,10)}
<path class="l" d="M72 214 Q85 224 98 215"/>
<path class="l" d="M160 158 Q140 200 160 242"/>
<circle class="r" cx="50" cy="95" r="14"/><circle class="r" cx="76" cy="55" r="10"/><circle class="r" cx="38" cy="140" r="8"/>`},

{id:'rabbit',name:'토끼',emo:'🐰',svg:`
<ellipse class="r" cx="165" cy="85" rx="24" ry="68" transform="rotate(-8 165 85)"/>
<ellipse class="r" cx="235" cy="85" rx="24" ry="68" transform="rotate(8 235 85)"/>
<ellipse class="r" cx="165" cy="90" rx="11" ry="48" transform="rotate(-8 165 90)"/>
<ellipse class="r" cx="235" cy="90" rx="11" ry="48" transform="rotate(8 235 90)"/>
<ellipse class="r" cx="200" cy="305" rx="85" ry="72"/>
<ellipse class="r" cx="200" cy="318" rx="45" ry="45"/>
<ellipse class="r" cx="150" cy="370" rx="32" ry="16"/><ellipse class="r" cx="250" cy="370" rx="32" ry="16"/>
<circle class="r" cx="200" cy="180" r="70"/>
<circle class="r" cx="160" cy="202" r="12"/><circle class="r" cx="240" cy="202" r="12"/>
${eye(176,170,9)}${eye(224,170,9)}
<rect class="r" x="191" y="208" width="18" height="14" rx="3"/>
<ellipse class="r" cx="200" cy="192" rx="10" ry="7"/>
<path class="l" d="M200 199 L200 207 M200 207 Q190 214 181 209 M200 207 Q210 214 219 209"/>
<path class="r" d="M318 244 Q298 205 310 198 Q322 218 323 238 Q330 202 346 203 Q340 228 331 242 Z"/>
<polygon class="r" points="296,250 346,238 334,356"/>
<path class="l" d="M306 272 L320 269 M314 302 L328 299 M322 330 L332 328"/>
<path class="l" d="M132 284Q126 331 142 327Q160 326 153 288 M268 284Q274 331 258 327Q240 326 247 288 M143 379v6M158 379v6M242 379v6M257 379v6" style="stroke-width:4.3"/>`},

{id:'bear',name:'곰',emo:'🐻',svg:`
<circle class="r" cx="135" cy="95" r="32"/><circle class="r" cx="265" cy="95" r="32"/>
<circle class="r" cx="135" cy="95" r="16"/><circle class="r" cx="265" cy="95" r="16"/>
<ellipse class="r" cx="200" cy="305" rx="95" ry="75"/>
<ellipse class="r" cx="115" cy="290" rx="25" ry="42" transform="rotate(25 115 290)"/>
<ellipse class="r" cx="285" cy="290" rx="25" ry="42" transform="rotate(-25 285 290)"/>
<ellipse class="r" cx="200" cy="315" rx="55" ry="50"/>
<ellipse class="r" cx="150" cy="370" rx="35" ry="20"/><ellipse class="r" cx="250" cy="370" rx="35" ry="20"/>
<ellipse class="r" cx="150" cy="372" rx="16" ry="9"/><ellipse class="r" cx="250" cy="372" rx="16" ry="9"/>
<circle class="r" cx="200" cy="160" r="85"/>
<polygon class="r" points="162,234 200,250 162,266"/><polygon class="r" points="238,234 200,250 238,266"/>
<circle class="r" cx="200" cy="250" r="10"/>
<ellipse class="r" cx="200" cy="196" rx="42" ry="32"/>
<ellipse class="d" cx="200" cy="181" rx="16" ry="11"/>
<path class="l" d="M200 192 L200 205 M200 205 Q188 216 178 208 M200 205 Q212 216 222 208"/>
${eye(166,145,10)}${eye(234,145,10)}`},

{id:'duck',name:'오리',emo:'🦆',svg:`
<circle class="r" cx="345" cy="65" r="30"/>
<path class="l" d="M345 18 L345 8 M345 112 L345 122 M298 65 L288 65 M392 65 L398 65 M312 32 L305 25 M378 32 L385 25 M312 98 L305 105 M378 98 L385 105"/>
<polygon class="r" points="300,245 352,200 335,275"/>
<ellipse class="r" cx="205" cy="275" rx="120" ry="62"/>
<path class="r" d="M190 258 Q255 218 300 258 Q265 308 190 258 Z"/>
<circle class="r" cx="145" cy="172" r="55"/>
<path class="r" d="M96 167Q76 176 56 171Q38 186 67 195Q89 205 111 190Z"/>
<circle class="r" cx="162" cy="192" r="10"/>
${eye(140,158,9)}
<path class="r" d="M0 322 Q25 307 50 322 T100 322 T150 322 T200 322 T250 322 T300 322 T350 322 T400 322 L400 400 L0 400 Z"/>
<path class="l" d="M40 360 Q55 352 70 360 M170 372 Q185 364 200 372 M300 358 Q315 350 330 358"/>
<path class="l" d="M53 184Q70 190 94 183 M257 264Q271 261 281 253" style="stroke-width:4.3"/>`},

{id:'butterfly',name:'나비',emo:'🦋',svg:`
<path class="r" d="M200 190 Q120 50 55 105 Q25 190 200 202 Z"/>
<path class="r" d="M200 190 Q280 50 345 105 Q375 190 200 202 Z"/>
<path class="r" d="M200 208 Q90 210 98 292 Q140 345 200 218 Z"/>
<path class="r" d="M200 208 Q310 210 302 292 Q260 345 200 218 Z"/>
<circle class="r" cx="110" cy="140" r="22"/><circle class="r" cx="290" cy="140" r="22"/>
<circle class="r" cx="155" cy="182" r="12"/><circle class="r" cx="245" cy="182" r="12"/>
<circle class="r" cx="138" cy="270" r="15"/><circle class="r" cx="262" cy="270" r="15"/>
<ellipse class="r" cx="200" cy="225" rx="14" ry="72"/>
<path class="l" d="M193 142 Q175 95 150 82 M207 142 Q225 95 250 82"/>
<circle class="r" cx="148" cy="80" r="9"/><circle class="r" cx="252" cy="80" r="9"/>
<circle class="r" cx="200" cy="148" r="18"/>
<circle class="d" cx="194" cy="146" r="3"/><circle class="d" cx="206" cy="146" r="3"/>
<path class="l" d="M194 155 Q200 160 206 155" style="stroke-width:3"/>
${cloud(-12,270,0.85)}${cloud(268,300,0.8)}`},

{id:'apple',name:'사과',emo:'🍎',svg:`
<path class="r" d="M194 128 Q188 85 206 58 L219 65 Q203 90 208 128 Z"/>
<path class="r" d="M200 125 C150 85 65 105 68 205 C70 300 140 362 200 340 C260 362 330 300 332 205 C335 105 250 85 200 125 Z"/>
<path class="r" d="M213 88 Q262 40 305 72 Q262 112 213 88 Z"/>
<path class="l" d="M218 88 Q260 74 298 72" style="stroke-width:3.5"/>
<ellipse class="r" cx="118" cy="185" rx="13" ry="30" transform="rotate(20 118 185)"/>
<circle class="r" cx="150" cy="245" r="13"/><circle class="r" cx="250" cy="245" r="13"/>
${eye(170,215,10)}${eye(230,215,10)}
<path class="l" d="M180 248 Q200 268 220 248"/>`},

{id:'car',name:'자동차',emo:'🚗',svg:`
${cloud(240,10,1)}
<rect class="r" x="-5" y="312" width="410" height="95"/>
<rect class="r" x="20" y="352" width="50" height="12" rx="4"/><rect class="r" x="125" y="352" width="50" height="12" rx="4"/>
<rect class="r" x="230" y="352" width="50" height="12" rx="4"/><rect class="r" x="335" y="352" width="50" height="12" rx="4"/>
<path class="r" d="M100 192 L135 122 Q140 112 155 112 L255 112 Q268 112 275 122 L315 192 Z"/>
<path class="r" d="M40 260 L40 212 Q45 190 70 190 L330 190 Q360 192 365 217 L365 260 Q365 276 350 276 L55 276 Q40 276 40 260 Z"/>
<path class="r" d="M125 186 L150 128 L200 128 L200 186 Z"/>
<path class="r" d="M212 186 L212 128 L258 128 L290 186 Z"/>
<path class="l" d="M206 192 L206 270"/>
<rect class="r" x="216" y="206" width="24" height="8" rx="4"/>
<ellipse class="r" cx="352" cy="220" rx="9" ry="14"/>
<rect class="r" x="40" y="208" width="13" height="24" rx="3"/>
<circle class="r" cx="110" cy="276" r="40"/><circle class="r" cx="110" cy="276" r="16"/>
<circle class="r" cx="295" cy="276" r="40"/><circle class="r" cx="295" cy="276" r="16"/>`},

{id:'house',name:'집',emo:'🏠',svg:`
${cloud(-10,0,1)}
<circle class="r" cx="270" cy="62" r="10"/><circle class="r" cx="286" cy="40" r="13"/><circle class="r" cx="308" cy="20" r="11"/>
<rect class="r" x="250" y="80" width="38" height="75"/>
<path class="r" d="M0 350 L400 350 L400 400 L0 400 Z"/>
<rect class="r" x="352" y="270" width="18" height="82"/>
<circle class="r" cx="361" cy="240" r="34"/>
<polygon class="r" points="55,175 200,62 345,175"/>
<circle class="r" cx="200" cy="132" r="20"/><path class="l" d="M200 112 L200 152 M180 132 L220 132" style="stroke-width:4"/>
<rect class="r" x="85" y="175" width="230" height="175"/>
<path class="r" d="M172 350 L172 282 Q172 254 200 254 Q228 254 228 282 L228 350 Z"/>
<circle class="d" cx="218" cy="308" r="5"/>
<rect class="r" x="103" y="205" width="52" height="48"/><rect class="r" x="245" y="205" width="52" height="48"/>
<path class="l" d="M129 205 L129 253 M103 229 L155 229 M271 205 L271 253 M245 229 L297 229" style="stroke-width:4"/>
<path class="r" d="M175 350 L225 350 L245 400 L155 400 Z"/>
<circle class="r" cx="40" cy="372" r="9"/><circle class="r" cx="80" cy="378" r="9"/><circle class="r" cx="300" cy="375" r="9"/>`},

{id:'rocket',name:'로켓',emo:'🚀',svg:`
${star(70,80,24)}${star(330,70,18)}${star(55,300,16)}${star(345,245,22)}${star(105,190,12)}
<circle class="r" cx="335" cy="345" r="32"/><circle class="r" cx="325" cy="335" r="7"/><circle class="r" cx="347" cy="356" r="9"/>
<path class="r" d="M145 225 L92 310 L145 298 Z"/><path class="r" d="M255 225 L308 310 L255 298 Z"/>
<path class="r" d="M160 302 Q165 362 200 392 Q235 362 240 302 Z"/>
<path class="r" d="M180 302 Q184 345 200 368 Q216 345 220 302 Z"/>
<path class="r" d="M145 125 Q140 175 142 225 L142 305 L258 305 L258 225 Q260 175 255 125 Z"/>
<rect class="r" x="142" y="250" width="116" height="24"/>
<path class="r" d="M200 38 Q245 75 255 125 L145 125 Q155 75 200 38 Z"/>
<circle class="r" cx="200" cy="185" r="33"/><circle class="r" cx="200" cy="185" r="21"/>`},

{id:'flower',name:'꽃',emo:'🌷',svg:`
${star(50,55,18)}${cloud(255,10,0.9)}
<path class="r" d="M194 228 Q188 280 195 330 L207 330 Q200 280 206 228 Z"/>
<path class="r" d="M198 300 Q140 258 112 286 Q150 322 198 300 Z"/>
<path class="r" d="M202 280 Q260 238 288 266 Q250 302 202 280 Z"/>
${[0,60,120,180,240,300].map(a=>`<ellipse class="r" cx="200" cy="104" rx="32" ry="48" transform="rotate(${a} 200 158)"/>`).join('')}
<circle class="r" cx="200" cy="158" r="38"/>
${eye(186,150,6)}${eye(214,150,6)}
<path class="l" d="M188 170 Q200 180 212 170" style="stroke-width:4"/>
<rect class="r" x="140" y="318" width="120" height="22" rx="4"/>
<polygon class="r" points="150,340 250,340 238,392 162,392"/>`},

/* ---------- 2026-12-01 추가 8장 ---------- */
{id:'turtle',name:'거북이',emo:'🐢',svg:`
${cloud(-10,0,0.9)}
<path class="l" d="M15 314 L385 314"/>
<polygon class="r" points="62,250 28,266 64,272"/>
<circle class="r" cx="354" cy="222" r="36"/>
<ellipse class="r" cx="120" cy="292" rx="30" ry="22"/><ellipse class="r" cx="280" cy="292" rx="30" ry="22"/>
<path class="r" d="M60 262 Q70 120 200 115 Q330 120 340 262 Z"/>
<polygon class="r" points="170,160 230,160 255,205 230,250 170,250 145,205"/>
<polygon class="r" points="145,205 170,250 92,250 105,195"/>
<polygon class="r" points="255,205 230,250 308,250 295,195"/>
<rect class="r" x="48" y="250" width="304" height="30" rx="15"/>
${eye(364,212,8)}
<path class="l" d="M352 236 Q364 244 376 234" style="stroke-width:4"/>`},

{id:'elephant',name:'코끼리',emo:'🐘',svg:`
<ellipse class="r" cx="110" cy="165" rx="62" ry="78"/><ellipse class="r" cx="290" cy="165" rx="62" ry="78"/>
<ellipse class="r" cx="114" cy="168" rx="38" ry="54"/><ellipse class="r" cx="286" cy="168" rx="38" ry="54"/>
<ellipse class="r" cx="200" cy="298" rx="92" ry="68"/>
<rect class="r" x="128" y="318" width="50" height="64" rx="14"/><rect class="r" x="222" y="318" width="50" height="64" rx="14"/>
<path class="l" d="M140 372 L140 382 M153 372 L153 382 M166 372 L166 382 M234 372 L234 382 M247 372 L247 382 M260 372 L260 382" style="stroke-width:4"/>
<path class="l" d="M292 290Q333 291 317 327Q310 331 312 317"/>
<circle class="r" cx="200" cy="160" r="75"/>
<circle class="r" cx="158" cy="190" r="11"/><circle class="r" cx="242" cy="190" r="11"/>
${eye(172,150,9)}${eye(228,150,9)}
<path class="r" d="M180 191C179 162 221 162 221 191Q212 270 245 264Q260 264 260 243C263 227 290 229 291 247Q294 304 240 305Q175 307 180 191Z"/>
<path class="l" d="M182 221Q194 228 217 222 M186 248Q199 253 221 247 M259 247Q274 256 291 247" style="stroke-width:4"/>`},

{id:'chick',name:'병아리',emo:'🐥',svg:`
${star(60,70,20)}${star(340,80,16)}
<path class="r" d="M0 340 Q100 325 200 340 T400 340 L400 400 L0 400 Z"/>
<path class="r" d="M188 132 Q176 95 198 100 Q206 76 220 104 Q238 98 216 134 Z"/>
<circle class="r" cx="200" cy="220" r="95"/>
<ellipse class="r" cx="100" cy="258" rx="20" ry="38" transform="rotate(40 100 258)"/>
<ellipse class="r" cx="300" cy="258" rx="20" ry="38" transform="rotate(-40 300 258)"/>
<circle class="r" cx="150" cy="226" r="13"/><circle class="r" cx="250" cy="226" r="13"/>
${eye(170,198,10)}${eye(230,198,10)}
<polygon class="r" points="184,218 216,218 200,240"/>
<path class="r" d="M108 272 L138 248 L165 272 L195 248 L225 272 L255 248 L292 272 Q300 362 200 372 Q100 362 108 272 Z"/>`},

{id:'pig',name:'돼지',emo:'🐷',svg:`
<ellipse class="r" cx="200" cy="378" rx="160" ry="18"/>
<path class="l" d="M292 292 Q322 272 318 296 Q314 316 338 302"/>
<ellipse class="r" cx="200" cy="300" rx="95" ry="72"/>
<ellipse class="r" cx="150" cy="364" rx="26" ry="18"/><ellipse class="r" cx="250" cy="364" rx="26" ry="18"/>
<path class="r" d="M128 118 Q96 70 108 54 Q150 58 176 92 Z"/><path class="r" d="M272 118 Q304 70 292 54 Q250 58 224 92 Z"/>
<circle class="r" cx="200" cy="165" r="85"/>
<circle class="r" cx="140" cy="192" r="13"/><circle class="r" cx="260" cy="192" r="13"/>
${eye(165,145,10)}${eye(235,145,10)}
<ellipse class="r" cx="200" cy="195" rx="40" ry="28"/>
<ellipse class="d" cx="186" cy="195" rx="6" ry="9"/><ellipse class="d" cx="214" cy="195" rx="6" ry="9"/>
<path class="l" d="M185 232 Q200 242 215 232" style="stroke-width:4"/>
<path class="l" d="M130 269Q105 305 139 312Q157 312 157 278 M270 269Q295 305 261 312Q243 312 243 278 M150 373v8M250 373v8" style="stroke-width:4.3"/>`},

{id:'rainbow',name:'무지개',emo:'🌈',svg:`
<circle class="r" cx="345" cy="60" r="28"/>
<path class="l" d="M345 18 L345 8 M345 102 L345 112 M303 60 L293 60 M387 60 L397 60 M315 30 L308 23 M375 30 L382 23 M315 90 L308 97 M375 90 L382 97"/>
${[[180,150],[150,120],[120,90],[90,60]].map(([a,b])=>`<path class="r" d="M${200-a} 300 A${a} ${a} 0 0 1 ${200+a} 300 L${200+b} 300 A${b} ${b} 0 0 0 ${200-b} 300 Z"/>`).join('')}
${cloud(-25,215,1.4)}${cloud(200,215,1.4)}`},

{id:'train',name:'기차',emo:'🚂',svg:`
<circle class="r" cx="252" cy="106" r="16"/><circle class="r" cx="282" cy="80" r="20"/><circle class="r" cx="322" cy="52" r="25"/>
<rect class="r" x="0" y="338" width="400" height="12"/>
${[15,85,155,225,295,365].map(x=>`<rect class="r" x="${x}" y="350" width="28" height="12"/>`).join('')}
<rect class="r" x="222" y="148" width="30" height="55"/>
<rect class="r" x="212" y="134" width="50" height="18" rx="4"/>
<rect class="r" x="40" y="150" width="100" height="150"/>
<rect class="r" x="28" y="134" width="124" height="22" rx="6"/>
<rect class="r" x="62" y="174" width="56" height="50" rx="6"/>
<rect class="r" x="140" y="200" width="132" height="100" rx="8"/>
<rect class="r" x="272" y="212" width="18" height="26" rx="4"/>
<polygon class="r" points="272,262 312,302 272,302"/>
<rect class="r" x="34" y="284" width="250" height="22" rx="6"/>
<circle class="r" cx="85" cy="306" r="32"/><circle class="r" cx="85" cy="306" r="11"/>
<circle class="r" cx="175" cy="312" r="26"/><circle class="r" cx="175" cy="312" r="9"/>
<circle class="r" cx="240" cy="312" r="26"/><circle class="r" cx="240" cy="312" r="9"/>`},

{id:'icecream',name:'아이스크림',emo:'🍦',svg:`
${star(70,90,20)}${star(330,110,16)}${star(80,300,14)}${star(322,300,18)}
<polygon class="r" points="140,220 260,220 200,385"/>
<path class="l" d="M180 220 L220 330 M220 220 L240 275 M220 220 L180 330 M180 220 L160 275" style="stroke-width:4"/>
<circle class="r" cx="200" cy="130" r="55"/>
<path class="l" d="M172 112 L182 104 M212 100 L220 110 M190 140 L201 136 M228 132 L236 124 M162 138 L168 148" style="stroke-width:4"/>
<circle class="r" cx="205" cy="70" r="16"/>
<path class="l" d="M208 55 Q214 32 234 26"/>
<path class="r" d="M128 226 Q118 175 165 165 Q200 140 235 165 Q282 175 272 226 Q252 242 236 226 Q216 246 200 228 Q184 246 164 228 Q148 242 128 226 Z"/>
${eye(180,192,8)}${eye(220,192,8)}
<path class="l" d="M188 208 Q200 218 212 208" style="stroke-width:4"/>`},

{id:'truck',name:'덤프트럭',emo:'🚚',svg:`
${cloud(250,8,0.9)}
<rect class="r" x="-5" y="318" width="410" height="90"/>
<path class="r" d="M50 152 Q68 108 110 124 Q140 88 176 116 Q212 102 226 152 Z"/>
<polygon class="r" points="38,150 232,150 216,256 54,256"/>
<path class="l" d="M60 180 L210 180 M64 215 L206 215" style="stroke-width:4"/>
<path class="r" d="M240 256 L240 142 Q240 128 254 128 L310 128 Q324 128 331 144 L355 198 Q360 210 360 222 L360 256 Z"/>
<path class="r" d="M256 146 L306 146 L330 200 L256 200 Z"/>
<rect class="r" x="350" y="218" width="14" height="18" rx="3"/>
<rect class="r" x="30" y="254" width="338" height="26" rx="6"/>
<circle class="r" cx="90" cy="286" r="33"/><circle class="r" cx="90" cy="286" r="12"/>
<circle class="r" cx="170" cy="286" r="33"/><circle class="r" cx="170" cy="286" r="12"/>
<circle class="r" cx="305" cy="286" r="33"/><circle class="r" cx="305" cy="286" r="12"/>`},

/* ---------- 2026-12-01 추가 14장 ---------- */
{id:'lion',name:'사자',emo:'🦁',svg:`
<path class="l" d="M282 322 Q348 330 352 284"/>
${scallop(352,268,20,8)}
<ellipse class="r" cx="200" cy="322" rx="88" ry="62"/>
<ellipse class="r" cx="150" cy="372" rx="30" ry="17"/><ellipse class="r" cx="250" cy="372" rx="30" ry="17"/>
${scallop(200,165,118,14)}
<circle class="r" cx="135" cy="98" r="24"/><circle class="r" cx="265" cy="98" r="24"/>
<circle class="r" cx="200" cy="170" r="82"/>
<circle class="r" cx="144" cy="200" r="12"/><circle class="r" cx="256" cy="200" r="12"/>
${eye(170,150,10)}${eye(230,150,10)}
<ellipse class="r" cx="200" cy="208" rx="42" ry="28"/>
<path class="r" d="M184 186 L216 186 L200 204 Z"/>
<path class="l" d="M200 204 L200 214 M200 214 Q188 226 176 218 M200 214 Q212 226 224 218"/>
<path class="l" d="M142 300Q134 331 150 354 M258 300Q266 331 250 354 M181 319Q166 351 174 360 M219 319Q234 351 226 360 M144 378v8m12-8v8m88-8v8m12-8v8" style="stroke-width:4.3"/>`},

{id:'frog',name:'개구리',emo:'🐸',svg:`
${cloud(-10,0,0.8)}${cloud(255,5,0.8)}
<rect class="r" x="-5" y="300" width="410" height="105"/>
<path class="l" d="M25 388 Q40 380 55 388 M330 392 Q345 384 360 392"/>
<path class="r" d="M200 330 L240 296 Q370 300 365 335 Q360 374 200 376 Q40 374 35 335 Q30 300 160 296 Z"/>
<circle class="r" cx="140" cy="140" r="42"/><circle class="r" cx="260" cy="140" r="42"/>
<ellipse class="r" cx="200" cy="235" rx="125" ry="85"/>
<circle class="r" cx="140" cy="134" r="26"/><circle class="r" cx="260" cy="134" r="26"/>
${eye(140,138,12)}${eye(260,138,12)}
<circle class="r" cx="112" cy="232" r="14"/><circle class="r" cx="288" cy="232" r="14"/>
<circle class="d" cx="190" cy="200" r="3.5"/><circle class="d" cx="210" cy="200" r="3.5"/>
<path class="l" d="M135 236 Q200 284 265 236"/>
<ellipse class="r" cx="200" cy="294" rx="56" ry="24"/>
<ellipse class="r" cx="118" cy="318" rx="34" ry="15"/><ellipse class="r" cx="282" cy="318" rx="34" ry="15"/>`},

{id:'penguin',name:'펭귄',emo:'🐧',svg:`
${star(60,60,16)}${star(345,90,20)}${star(330,28,10)}
<rect class="r" x="-5" y="352" width="410" height="55"/>
<ellipse class="r" cx="98" cy="250" rx="22" ry="62" transform="rotate(22 98 250)"/>
<ellipse class="r" cx="302" cy="250" rx="22" ry="62" transform="rotate(-22 302 250)"/>
<ellipse class="r" cx="200" cy="230" rx="105" ry="140"/>
<ellipse class="r" cx="200" cy="272" rx="68" ry="88"/>
<path class="r" d="M200 196 Q138 204 140 152 Q142 114 176 116 Q196 118 200 134 Q204 118 224 116 Q258 114 260 152 Q262 204 200 196 Z"/>
${eye(178,152,9)}${eye(222,152,9)}
<polygon class="r" points="185,170 215,170 200,192"/>
<path class="r" d="M112 205 Q200 236 288 205 L290 230 Q200 262 110 230 Z"/>
<path class="r" d="M236 240 L262 232 L272 298 L246 302 Z"/>
<ellipse class="r" cx="165" cy="368" rx="32" ry="14"/><ellipse class="r" cx="235" cy="368" rx="32" ry="14"/>`},

{id:'owl',name:'부엉이',emo:'🦉',svg:`
<path class="r" d="M62.9 123.4 A44 44 0 1 1 109.1 59.8 A40 40 0 1 0 62.9 123.4 Z"/>
${star(330,50,16)}${star(362,128,10)}
<path class="r" d="M0 330 L400 318 L400 350 L0 362 Z"/>
<ellipse class="r" cx="335" cy="306" rx="28" ry="13" transform="rotate(-25 335 306)"/>
<polygon class="r" points="112,120 118,52 168,100"/><polygon class="r" points="288,120 282,52 232,100"/>
<ellipse class="r" cx="200" cy="215" rx="108" ry="128"/>
<ellipse class="r" cx="200" cy="268" rx="62" ry="68"/>
<path class="l" d="M178 250 L190 262 L202 250 L214 262 L226 250 M188 284 L200 296 L212 284" style="stroke-width:4"/>
<path class="r" d="M100 200 Q66 270 118 318 Q132 258 100 200 Z"/>
<path class="r" d="M300 200 Q334 270 282 318 Q268 258 300 200 Z"/>
<circle class="r" cx="155" cy="168" r="42"/><circle class="r" cx="245" cy="168" r="42"/>
${eye(155,170,16)}${eye(245,170,16)}
<polygon class="r" points="186,198 214,198 200,226"/>
<ellipse class="r" cx="172" cy="344" rx="18" ry="11"/><ellipse class="r" cx="228" cy="344" rx="18" ry="11"/>`},

{id:'whale',name:'고래',emo:'🐳',svg:`
${cloud(250,0,0.9)}
<path class="r" d="M140 142 Q136 104 108 86 Q130 76 150 102 Q170 76 192 86 Q164 104 160 142 Z"/>
<circle class="r" cx="96" cy="60" r="10"/><circle class="r" cx="204" cy="58" r="10"/><circle class="r" cx="150" cy="40" r="11"/>
<path class="r" d="M285 205 Q325 200 340 160 Q362 148 388 150 Q372 176 362 196 Q388 206 396 232 Q368 234 346 224 Q322 244 285 252 Z"/>
<ellipse class="r" cx="185" cy="225" rx="130" ry="92"/>
<path class="r" d="M70 262 Q180 302 292 258 Q262 312 185 317 Q105 314 70 262 Z"/>
<path class="l" d="M118 286 L116 302 M158 294 L157 312 M200 295 L201 314 M240 289 L243 306" style="stroke-width:4"/>
<ellipse class="r" cx="232" cy="250" rx="32" ry="15" transform="rotate(30 232 250)"/>
${eye(112,212,10)}
<circle class="r" cx="128" cy="240" r="12"/>
<path class="l" d="M64 234 Q86 252 106 246"/>
<path class="r" d="M0 338 Q25 323 50 338 T100 338 T150 338 T200 338 T250 338 T300 338 T350 338 T400 338 L400 400 L0 400 Z"/>
<path class="l" d="M40 372 Q55 364 70 372 M180 380 Q195 372 210 380 M310 370 Q325 362 340 370"/>`},

{id:'giraffe',name:'기린',emo:'🦒',svg:`
${scallop(335,65,34,12)}<circle class="r" cx="335" cy="65" r="25"/>
<rect class="r" x="-5" y="368" width="410" height="40"/>
<path class="l" d="M332 262 Q360 285 362 316"/>
<ellipse class="r" cx="362" cy="328" rx="9" ry="14"/>
<rect class="r" x="178" y="285" width="24" height="90" rx="8"/><rect class="r" x="212" y="285" width="24" height="90" rx="8"/>
<rect class="r" x="262" y="285" width="24" height="90" rx="8"/><rect class="r" x="296" y="285" width="24" height="90" rx="8"/>
<polygon class="r" points="160,262 102,128 146,112 218,240"/>
<ellipse class="r" cx="250" cy="262" rx="95" ry="52"/>
<circle class="r" cx="212" cy="250" r="14"/><circle class="r" cx="258" cy="240" r="16"/><circle class="r" cx="300" cy="262" r="13"/><circle class="r" cx="246" cy="285" r="11"/>
<circle class="r" cx="148" cy="170" r="11"/><circle class="r" cx="172" cy="215" r="11"/>
<path class="l" d="M98 72 L92 44 M126 68 L134 40"/>
<circle class="r" cx="92" cy="38" r="10"/><circle class="r" cx="134" cy="34" r="10"/>
<ellipse class="r" cx="152" cy="80" rx="20" ry="10" transform="rotate(-20 152 80)"/>
<ellipse class="r" cx="112" cy="100" rx="48" ry="36" transform="rotate(-12 112 100)"/>
<ellipse class="r" cx="76" cy="118" rx="26" ry="20"/>
<circle class="d" cx="68" cy="114" r="4"/><circle class="d" cx="84" cy="112" r="4"/>
${eye(118,90,8)}`},

{id:'strawberry',name:'딸기',emo:'🍓',svg:`
${star(60,70,18)}${star(340,300,16)}${star(345,60,12)}
<rect class="r" x="193" y="48" width="14" height="56" rx="6"/>
<path class="r" d="M200 368 C120 335 66 235 88 172 Q108 120 200 130 Q292 120 312 172 C334 235 280 335 200 368 Z"/>
${[[150,168],[250,168],[110,212],[290,212],[122,268],[278,268],[160,292],[200,302],[240,292],[182,332],[218,332]].map(([x,y])=>`<ellipse class="l" cx="${x}" cy="${y}" rx="4" ry="7" style="stroke-width:3"/>`).join('')}
<polygon class="r" points="200,146 160,156 172,128 128,118 172,104 166,74 200,96 234,74 228,104 272,118 228,128 240,156"/>
<circle class="r" cx="142" cy="242" r="12"/><circle class="r" cx="258" cy="242" r="12"/>
${eye(170,214,9)}${eye(230,214,9)}
<path class="l" d="M182 242 Q200 258 218 242" style="stroke-width:4"/>`},

{id:'watermelon',name:'수박',emo:'🍉',svg:`
${star(70,60,18)}${star(330,60,18)}${star(200,40,12)}
<path class="r" d="M40 150 A160 160 0 0 0 360 150 Z"/>
<path class="r" d="M60 150 A140 140 0 0 0 340 150 Z"/>
<path class="r" d="M78 150 A122 122 0 0 0 322 150 Z"/>
${[[110,175],[290,175],[135,232],[265,232],[200,258]].map(([x,y])=>`<ellipse class="d" cx="${x}" cy="${y}" rx="5" ry="8"/>`).join('')}
<circle class="r" cx="150" cy="200" r="12"/><circle class="r" cx="250" cy="200" r="12"/>
${eye(172,180,9)}${eye(228,180,9)}
<path class="l" d="M184 204 Q200 220 216 204" style="stroke-width:4"/>
<path class="l" d="M40 360 L360 360" style="stroke-width:4"/>`},

{id:'cake',name:'케이크',emo:'🎂',svg:`
${star(55,80,18)}${star(345,90,16)}${star(50,200,11)}${star(352,205,12)}
<ellipse class="r" cx="200" cy="358" rx="165" ry="24"/>
<rect class="r" x="150" y="120" width="16" height="62" rx="4"/><rect class="r" x="192" y="108" width="16" height="74" rx="4"/><rect class="r" x="234" y="120" width="16" height="62" rx="4"/>
<path class="r" d="M158 114 Q146 98 158 78 Q170 98 158 114 Z"/><path class="r" d="M200 102 Q188 86 200 66 Q212 86 200 102 Z"/><path class="r" d="M242 114 Q230 98 242 78 Q254 98 242 114 Z"/>
<rect class="r" x="70" y="255" width="260" height="95" rx="12"/>
<path class="r" d="M70 268 Q70 255 82 255 L318 255 Q330 255 330 268 L330 282 Q315 300 300 282 Q285 300 270 282 Q255 300 240 282 Q225 300 210 282 Q195 300 180 282 Q165 300 150 282 Q135 300 120 282 Q105 300 90 282 Q78 296 70 282 Z"/>
<rect class="r" x="115" y="178" width="170" height="80" rx="10"/>
<path class="r" d="M115 188 Q115 178 125 178 L275 178 Q285 178 285 188 L285 200 Q272 216 259 200 Q246 216 233 200 Q220 216 207 200 Q194 216 181 200 Q168 216 155 200 Q142 216 129 200 Q120 212 115 200 Z"/>
${[110,155,200,245,290].map(x=>`<circle class="r" cx="${x}" cy="322" r="12"/>`).join('')}`},

{id:'sailboat',name:'돛단배',emo:'⛵',svg:`
${scallop(70,70,36,12)}<circle class="r" cx="70" cy="70" r="27"/>
<path class="l" d="M280 60 Q292 50 304 60 Q316 50 328 60 M318 100 Q328 92 338 100 Q348 92 358 100"/>
<rect class="r" x="194" y="56" width="12" height="214" rx="4"/>
<polygon class="r" points="206,58 206,82 250,70"/>
<polygon class="r" points="216,90 216,256 332,256"/>
<polygon class="r" points="184,104 184,256 90,256"/>
<path class="r" d="M58 266 L342 266 L302 334 L98 334 Z"/>
<circle class="r" cx="150" cy="292" r="10"/><circle class="r" cx="200" cy="292" r="10"/><circle class="r" cx="250" cy="292" r="10"/>
<path class="r" d="M0 325 Q25 310 50 325 T100 325 T150 325 T200 325 T250 325 T300 325 T350 325 T400 325 L400 400 L0 400 Z"/>
<path class="l" d="M40 365 Q55 357 70 365 M180 378 Q195 370 210 378 M310 362 Q325 354 340 362"/>`},

{id:'airplane',name:'비행기',emo:'✈️',svg:`
${cloud(-15,280,1)}${cloud(250,290,0.9)}${cloud(170,10,0.7)}
<polygon class="r" points="190,192 250,192 222,140 196,140"/>
<polygon class="r" points="64,196 42,112 90,112 140,196"/>
<path class="r" d="M50 228 Q50 190 100 190 L298 190 Q360 192 372 226 Q360 260 298 262 L100 262 Q50 262 50 228 Z"/>
<path class="r" d="M318 198 Q350 204 360 222 L318 222 Z"/>
<circle class="r" cx="125" cy="218" r="12"/><circle class="r" cx="168" cy="218" r="12"/><circle class="r" cx="211" cy="218" r="12"/><circle class="r" cx="254" cy="218" r="12"/>
<polygon class="r" points="172,240 252,240 202,330 160,330"/>`},

{id:'bus',name:'버스',emo:'🚌',svg:`
${cloud(-10,0,0.9)}
<rect class="r" x="-5" y="320" width="410" height="85"/>
<rect class="r" x="150" y="106" width="100" height="30" rx="8"/>
<rect class="r" x="30" y="130" width="340" height="168" rx="24"/>
<rect class="r" x="50" y="150" width="58" height="56" rx="8"/><rect class="r" x="122" y="150" width="58" height="56" rx="8"/><rect class="r" x="194" y="150" width="58" height="56" rx="8"/>
<rect class="r" x="326" y="150" width="30" height="56" rx="6"/>
<rect class="r" x="268" y="150" width="46" height="110" rx="6"/>
<path class="l" d="M291 150 L291 260" style="stroke-width:4"/>
<rect class="r" x="30" y="222" width="238" height="20"/>
<circle class="r" cx="355" cy="250" r="9"/>
<rect class="r" x="20" y="282" width="360" height="18" rx="6"/>
<circle class="r" cx="100" cy="300" r="34"/><circle class="r" cx="100" cy="300" r="13"/>
<circle class="r" cx="300" cy="300" r="34"/><circle class="r" cx="300" cy="300" r="13"/>`},

{id:'sun',name:'해님',emo:'☀️',svg:`
${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,P=(r,b)=>(200+r*Math.cos(b)).toFixed(1)+','+(190+r*Math.sin(b)).toFixed(1);return `<polygon class="r" points="${P(112,a-.13)} ${P(178,a)} ${P(112,a+.13)}"/>`}).join('')}
${scallop(200,190,104,16)}
<circle class="r" cx="200" cy="190" r="80"/>
<circle class="r" cx="152" cy="208" r="13"/><circle class="r" cx="248" cy="208" r="13"/>
${eye(172,175,10)}${eye(228,175,10)}
<path class="l" d="M178 214 Q200 234 222 214"/>
${cloud(-25,290,1.1)}${cloud(235,300,1)}`},

{id:'tree',name:'나무',emo:'🌳',svg:`
${cloud(260,0,0.8)}
<path class="r" d="M0 330 Q200 290 400 330 L400 400 L0 400 Z"/>
<path class="r" d="M168 326 L180 210 L220 210 L232 326 Z"/>
<circle class="r" cx="200" cy="292" r="12"/>
${scallop(200,150,108,11)}
<circle class="r" cx="150" cy="130" r="15"/><circle class="r" cx="240" cy="110" r="15"/><circle class="r" cx="200" cy="190" r="15"/><circle class="r" cx="262" cy="180" r="15"/><circle class="r" cx="140" cy="198" r="15"/>
${scallop(60,330,30,8)}${scallop(345,332,28,8)}`},

/* ---------- 2026-12-01 추가 30장 : 바다 · 하늘 · 가족 · 같은 동물 여러 모양 ---------- */
/* 바다 */
{id:'octopus',name:'문어',emo:'🐙',svg:`
<path class="r" d="M0 372 Q100 360 200 372 T400 368 L400 400 L0 400 Z"/>
${bubbles}
<path class="r" d="M112 220 Q70 280 60 330 Q72 352 92 336 Q100 290 142 240 Z"/><path class="r" d="M288 220 Q330 280 340 330 Q328 352 308 336 Q300 290 258 240 Z"/>
<path class="r" d="M142 236 Q120 300 128 360 Q148 372 158 352 Q156 300 172 246 Z"/><path class="r" d="M258 236 Q280 300 272 360 Q252 372 242 352 Q244 300 228 246 Z"/>
<path class="r" d="M176 244 Q166 312 172 364 Q188 378 196 360 Q190 312 200 246 Z"/><path class="r" d="M224 244 Q234 312 228 364 Q212 378 204 360 Q210 312 200 246 Z"/>
<ellipse class="r" cx="200" cy="165" rx="108" ry="100"/>
<circle class="r" cx="148" cy="108" r="14"/><circle class="r" cx="246" cy="96" r="10"/><circle class="r" cx="272" cy="130" r="12"/>
${eye(165,172,13)}${eye(235,172,13)}
<circle class="r" cx="138" cy="208" r="14"/><circle class="r" cx="262" cy="208" r="14"/>
<path class="l" d="M182 210 Q200 228 218 210"/>`},

{id:'crab',name:'꽃게',emo:'🦀',svg:`
<path class="r" d="M0 352 Q100 340 200 352 T400 348 L400 400 L0 400 Z"/>
<path class="r" d="M118 238 L62 212 L54 228 L112 258 Z"/><path class="r" d="M112 262 L48 262 L48 280 L112 282 Z"/><path class="r" d="M118 286 L66 316 L76 330 L128 304 Z"/>
<path class="r" d="M282 238 L338 212 L346 228 L288 258 Z"/><path class="r" d="M288 262 L352 262 L352 280 L288 282 Z"/><path class="r" d="M282 286 L334 316 L324 330 L272 304 Z"/>
<path class="r" d="M140 205 L100 140 L118 130 L160 195 Z"/><path class="r" d="M260 205 L300 140 L282 130 L240 195 Z"/>
<path class="r" d="M95 110 L80.8 74.8 A38 38 0 1 0 121.9 83.1 Z"/><path class="r" d="M305 110 L319.2 74.8 A38 38 0 1 1 278.1 83.1 Z"/>
<path class="l" d="M178 200 L175 160 M222 200 L225 160"/>
<circle class="r" cx="175" cy="146" r="20"/><circle class="r" cx="225" cy="146" r="20"/>
${eye(175,148,9)}${eye(225,148,9)}
<ellipse class="r" cx="200" cy="260" rx="105" ry="72"/>
<circle class="r" cx="165" cy="222" r="9"/><circle class="r" cx="200" cy="214" r="9"/><circle class="r" cx="235" cy="222" r="9"/>
<circle class="r" cx="140" cy="272" r="14"/><circle class="r" cx="260" cy="272" r="14"/>
<path class="l" d="M178 270 Q200 290 222 270"/>`},

{id:'starfish',name:'불가사리',emo:'🌟',svg:`
${bubbles}
<path class="r" d="M0 360 Q100 345 200 360 T400 355 L400 400 L0 400 Z"/>
${star(200,212,172)}
${[-90,-18,54,126,198].map(a=>{const r=a*Math.PI/180;return `<circle class="r" cx="${(200+112*Math.cos(r)).toFixed(1)}" cy="${(212+112*Math.sin(r)).toFixed(1)}" r="13"/>`}).join('')}
${eye(175,205,10)}${eye(225,205,10)}
<circle class="r" cx="160" cy="232" r="11"/><circle class="r" cx="240" cy="232" r="11"/>
<path class="l" d="M184 232 Q200 248 216 232"/>`},

{id:'jellyfish',name:'해파리',emo:'🎐',svg:`
${bubbles}<circle class="r" cx="345" cy="300" r="11"/><circle class="r" cx="55" cy="320" r="12"/>
${[125,163,200,237,275].map(x=>`<path class="r" d="M${x-8} 195 Q${x-28} 245 ${x-8} 290 Q${x+12} 335 ${x-8} 378 L${x+8} 378 Q${x+28} 335 ${x+8} 290 Q${x-12} 245 ${x+8} 195 Z"/>`).join('')}
<path class="r" d="M80 205 Q80 70 200 70 Q320 70 320 205 Q300 222 280 205 Q260 222 240 205 Q220 222 200 205 Q180 222 160 205 Q140 222 120 205 Q100 222 80 205 Z"/>
<circle class="r" cx="140" cy="115" r="12"/><circle class="r" cx="262" cy="108" r="15"/>
${eye(165,150,11)}${eye(235,150,11)}
<circle class="r" cx="142" cy="178" r="13"/><circle class="r" cx="258" cy="178" r="13"/>
<path class="l" d="M184 172 Q200 188 216 172"/>`},

{id:'seahorse',name:'해마',emo:'🌊',svg:`
${bubbles}
<path class="r" d="M60 400 Q38 340 64 290 Q86 250 60 205 Q98 245 82 295 Q62 345 88 400 Z"/>
<path class="r" d="M340 400 Q362 350 336 305 Q318 270 342 240 Q306 270 320 310 Q338 352 312 400 Z"/>
<path class="r" d="M262 185 Q308 195 304 242 Q292 254 268 240 Z"/>
<path class="r" d="M196 270 Q186 330 214 352 Q248 372 268 345 Q282 318 258 306 Q236 300 232 322 Q234 336 248 334 L250 348 Q222 352 218 324 Q220 290 260 292 Q298 300 288 350 Q270 392 214 374 Q168 352 172 270 Z"/>
<ellipse class="r" cx="225" cy="215" rx="55" ry="80"/>
<ellipse class="r" cx="208" cy="228" rx="26" ry="56"/>
<path class="l" d="M184 205 Q208 212 232 205 M184 230 Q208 237 232 230 M188 255 Q208 262 228 255" style="stroke-width:4"/>
<path class="r" d="M175 98 L110 90 Q98 104 110 118 L175 126 Z"/>
<polygon class="r" points="185,74 190,42 205,64 218,36 230,64 244,46 246,82"/>
<circle class="r" cx="215" cy="110" r="50"/>
${eye(224,100,10)}
<circle class="r" cx="242" cy="130" r="11"/>`},

{id:'dolphin',name:'돌고래',emo:'🐬',svg:`
${cloud(250,0,.85)}
<circle class="r" cx="62" cy="168" r="32"/><path class="r" d="M30 168 A32 32 0 0 1 94 168 Z"/>
<path class="r" d="M190 152 Q205 92 245 88 Q232 120 240 156 Z"/>
<path class="r" d="M178 262 Q165 305 198 318 Q210 292 214 266 Z"/>
<path class="r" d="M80 215 Q110 150 205 146 Q295 143 332 198 L372 172 Q388 205 366 225 Q388 248 368 268 L326 242 Q285 290 192 286 Q112 284 92 245 Q62 250 44 236 Q46 218 80 215 Z"/>
<path class="r" d="M96 240 Q190 278 318 238 Q280 284 192 286 Q122 284 96 240 Z"/>
${eye(120,204,9)}
<circle class="r" cx="140" cy="226" r="10"/>
<path class="l" d="M48 234 Q70 240 92 236"/>
${waves(335)}
<path class="l" d="M40 372 Q55 364 70 372 M180 380 Q195 372 210 380 M310 370 Q325 362 340 370"/>`},

{id:'shark',name:'상어',emo:'🦈',svg:`
${bubbles}
<path class="r" d="M0 360 Q100 348 200 360 T400 356 L400 400 L0 400 Z"/>
<path class="r" d="M175 165 Q205 85 250 80 Q232 120 245 162 Z"/>
<path class="r" d="M165 268 Q150 320 200 326 Q200 296 212 270 Z"/>
<path class="r" d="M300 215 L370 140 Q384 205 372 285 Z"/>
<path class="r" d="M40 225 Q70 160 190 155 Q290 152 330 210 Q300 280 190 282 Q80 282 40 225 Z"/>
<path class="r" d="M52 238 Q190 268 322 222 Q290 280 190 282 Q90 280 52 238 Z"/>
<path class="l" d="M150 190 Q140 210 150 230 M168 188 Q158 208 168 228 M186 188 Q176 208 186 228"/>
${eye(95,200,10)}
<circle class="r" cx="122" cy="222" r="10"/>
<path class="l" d="M52 232 Q75 248 106 240"/>`},

{id:'shell',name:'조개',emo:'🐚',svg:`
${bubbles}
<path class="r" d="M0 345 Q100 332 200 345 T400 340 L400 400 L0 400 Z"/>
${[0,1,2,3,4].map(i=>{const a1=(-150+24*i)*Math.PI/180,a2=(-150+24*(i+1))*Math.PI/180,am=(a1+a2)/2,P=(r,a)=>(200+r*Math.cos(a)).toFixed(1)+' '+(315+r*Math.sin(a)).toFixed(1);return `<path class="r" d="M200 315 L${P(195,a1)} Q${P(222,am)} ${P(195,a2)} Z"/>`}).join('')}
<rect class="r" x="165" y="300" width="70" height="38" rx="10"/>
${star(72,352,26)}
<circle class="r" cx="330" cy="362" r="16"/>`},

/* 하늘 · 자연 */
{id:'moon',name:'달님',emo:'🌙',svg:`
${star(320,250,26)}${star(345,330,16)}${star(300,34,18)}${star(80,60,14)}${star(370,150,12)}
<path class="r" d="M200.7 350.1 A150 150 0 1 1 329.7 124.5 A130 130 0 1 0 200.7 350.1 Z"/>
<path class="l" d="M84 212 Q98 224 112 212 M126 230 Q140 242 154 230"/>
<circle class="r" cx="90" cy="256" r="12"/>
<path class="l" d="M112 268 Q128 282 144 266"/>
${cloud(215,300,.9)}`},

{id:'shootingstar',name:'별똥별',emo:'🌠',svg:`
${star(60,60,14)}${star(330,40,14)}${star(370,230,12)}${star(200,300,14)}${star(50,290,10)}
<path class="r" d="M268 112 Q150 115 30 110 L28 134 Q150 140 268 128 Z"/>
<path class="r" d="M268 128 Q160 160 40 185 L46 208 Q165 182 270 142 Z"/>
<path class="r" d="M270 142 Q190 205 90 252 L102 272 Q200 228 274 156 Z"/>
${star(270,130,72)}
${eye(256,128,6)}${eye(284,128,6)}
<path class="l" d="M262 143 Q270 151 278 143" style="stroke-width:4"/>
<path class="r" d="M0 345 Q110 300 220 345 Q310 315 400 340 L400 400 L0 400 Z"/>`},

{id:'raincloud',name:'비구름',emo:'🌧️',svg:`
${cloud(-21,-33,2.6)}
${eye(160,135,10)}${eye(240,135,10)}
<circle class="r" cx="136" cy="160" r="13"/><circle class="r" cx="264" cy="160" r="13"/>
<path class="l" d="M184 156 Q200 168 216 156"/>
${[[90,222],[150,258],[210,228],[270,258],[330,222],[118,305],[240,312]].map(([x,y])=>drop(x,y)).join('')}
<ellipse class="r" cx="200" cy="375" rx="150" ry="18"/>`},

{id:'snowman',name:'눈사람',emo:'⛄',svg:`
${star(60,60,14)}${star(345,50,12)}${star(50,200,10)}${star(352,190,12)}
<path class="r" d="M0 345 Q200 320 400 345 L400 400 L0 400 Z"/>
<path class="l" d="M126 258 L60 215 M84 230 L70 248 M84 230 L82 206 M274 258 L340 215 M316 230 L330 248 M316 230 L318 206"/>
<circle class="r" cx="200" cy="290" r="82"/>
<circle class="r" cx="200" cy="165" r="60"/>
<circle class="r" cx="200" cy="270" r="9"/><circle class="r" cx="200" cy="302" r="9"/><circle class="r" cx="200" cy="334" r="9"/>
<path class="r" d="M145 205 Q200 232 255 205 L258 226 Q200 254 142 226 Z"/>
<path class="r" d="M222 228 L246 222 L256 282 L232 286 Z"/>
<rect class="r" x="162" y="48" width="76" height="64" rx="6"/><rect class="r" x="162" y="88" width="76" height="18"/>
<rect class="r" x="138" y="108" width="124" height="16" rx="6"/>
${eye(180,155,8)}${eye(220,155,8)}
<polygon class="r" points="200,168 200,186 248,180"/>
<circle class="r" cx="165" cy="182" r="9"/><circle class="r" cx="235" cy="182" r="9"/>
<path class="l" d="M182 196 Q200 206 218 196"/>`},

{id:'mountain',name:'산',emo:'⛰️',svg:`
${scallop(330,62,32,12)}<circle class="r" cx="330" cy="62" r="24"/>
${cloud(-10,0,.8)}
<polygon class="r" points="150,330 270,95 390,330"/>
<polygon class="r" points="236,162 270,95 304,162 288,150 270,170 252,150"/>
<polygon class="r" points="10,330 130,130 250,330"/>
<polygon class="r" points="102,177 130,130 158,177 142,168 130,184 118,168"/>
<rect class="r" x="-5" y="320" width="410" height="85"/>
<rect class="r" x="64" y="338" width="12" height="20"/><polygon class="r" points="40,342 70,282 100,342"/>
<rect class="r" x="324" y="342" width="12" height="20"/><polygon class="r" points="300,346 330,286 360,346"/>`},

/* 가족 · 집 */
{id:'mom',name:'엄마',emo:'👩',svg:`
${heart(60,70,22)}${heart(345,90,18)}${heart(52,300,14)}
<path class="l" d="M20 362 L380 362" style="stroke-width:4"/>
${person(200,48,1.05,{dress:1,back:HAIR.momBack,front:HAIR.momFront,extra:heart(0,172,16)})}`},

{id:'dad',name:'아빠',emo:'👨',svg:`
${cloud(-15,0,.8)}${cloud(265,15,.75)}
<path class="l" d="M20 362 L380 362" style="stroke-width:4"/>
${person(200,48,1.05,{front:HAIR.dad,extra:TIE})}`},

{id:'baby',name:'아기',emo:'👶',svg:`
${star(60,60,16)}${star(345,70,18)}${heart(345,300,16)}${heart(55,290,14)}
<ellipse class="r" cx="200" cy="372" rx="160" ry="18"/>
<ellipse class="r" cx="130" cy="345" rx="40" ry="20" transform="rotate(-8 130 345)"/><ellipse class="r" cx="270" cy="345" rx="40" ry="20" transform="rotate(8 270 345)"/>
<circle class="r" cx="92" cy="342" r="18"/><circle class="r" cx="308" cy="342" r="18"/>
<ellipse class="r" cx="125" cy="270" rx="17" ry="40" transform="rotate(35 125 270)"/><ellipse class="r" cx="275" cy="270" rx="17" ry="40" transform="rotate(-35 275 270)"/>
<ellipse class="r" cx="200" cy="292" rx="80" ry="66"/>
<path class="r" d="M126 305 Q200 335 274 305 Q268 352 200 360 Q132 352 126 305 Z"/>
<path class="r" d="M150 236 Q200 306 250 236 Z"/>
<circle class="r" cx="104" cy="300" r="16"/><circle class="r" cx="296" cy="300" r="16"/>
<circle class="r" cx="117" cy="165" r="18"/><circle class="r" cx="283" cy="165" r="18"/>
<circle class="r" cx="200" cy="160" r="85"/>
<path class="r" d="M194 80 Q178 52 204 46 Q226 50 216 68 Q206 60 202 70 Q204 76 206 78 Z"/>
${eye(170,158,10)}${eye(230,158,10)}
<circle class="r" cx="146" cy="190" r="14"/><circle class="r" cx="254" cy="190" r="14"/>
<path class="l" d="M186 196 Q200 208 214 196"/>`},

{id:'grandma',name:'할머니',emo:'👵',svg:`
${scallop(58,80,22,8)}<circle class="r" cx="58" cy="80" r="11"/>${scallop(342,70,20,8)}<circle class="r" cx="342" cy="70" r="10"/>
<path class="l" d="M20 362 L380 362" style="stroke-width:4"/>
${person(200,48,1.05,{dress:1,back:'<circle class="r" cx="0" cy="2" r="24"/>',front:'<path class="r" d="M-56 62 Q-62 6 0 4 Q62 6 56 62 Q50 40 38 44 Q30 26 14 34 Q0 20 -14 34 Q-30 26 -38 44 Q-50 40 -56 62 Z"/>',extra:GLASSES+'<path class="r" d="M-36 112 L36 112 L30 150 Q0 166 -30 150 Z"/>'})}`},

{id:'grandpa',name:'할아버지',emo:'👴',svg:`
${cloud(-15,0,.8)}${cloud(265,15,.75)}
<path class="l" d="M20 362 L380 362" style="stroke-width:4"/>
${person(200,48,1.05,{front:'<ellipse class="r" cx="-50" cy="50" rx="13" ry="22"/><ellipse class="r" cx="50" cy="50" rx="13" ry="22"/>',mouth:'<path class="r" d="M-24 84 Q-12 72 0 81 Q12 72 24 84 Q12 95 0 89 Q-12 95 -24 84 Z"/><path class="l" d="M-8 101 Q0 106 8 101"/>',extra:GLASSES+'<path class="r" d="M-46 122 Q-46 110 -34 110 L-12 110 L-12 222 L-48 222 Z"/><path class="r" d="M46 122 Q46 110 34 110 L12 110 L12 222 L48 222 Z"/>'})}`},

{id:'family',name:'우리 가족',emo:'👨‍👩‍👧',svg:`
${heart(200,66,26)}${star(55,50,14)}${star(345,45,14)}
<path class="l" d="M10 344 L390 344" style="stroke-width:4"/>
${person(105,100,.8,{front:HAIR.dad,extra:TIE})}
${person(295,100,.8,{dress:1,back:HAIR.momBack,front:HAIR.momFront})}
${person(200,170,.58,{front:HAIR.kid})}`},

/* 같은 동물 여러 모양 (g : 기본 그림 바로 뒤에 놓임) */
{id:'dogface',g:'dog',name:'강아지 얼굴',emo:'🐶',svg:`
<ellipse class="r" cx="92" cy="185" rx="46" ry="100" transform="rotate(18 92 185)"/><ellipse class="r" cx="308" cy="185" rx="46" ry="100" transform="rotate(-18 308 185)"/>
<circle class="r" cx="200" cy="200" r="130"/>
<ellipse class="r" cx="250" cy="165" rx="42" ry="40"/>
${eye(150,168,14)}${eye(250,168,14)}
<circle class="r" cx="108" cy="240" r="16"/><circle class="r" cx="292" cy="240" r="16"/>
<ellipse class="r" cx="200" cy="255" rx="72" ry="50"/>
<path class="r" d="M186 280 Q200 318 214 280 Z"/>
<ellipse class="r" cx="200" cy="228" rx="26" ry="18"/><ellipse class="w" cx="192" cy="222" rx="8" ry="5"/>
<path class="l" d="M200 246 L200 266 M200 266 Q182 286 164 272 M200 266 Q218 286 236 272"/>
<path class="r" d="M100 315 Q200 362 300 315 L306 340 Q200 390 94 340 Z"/>
<circle class="r" cx="200" cy="378" r="15"/>`},

{id:'dogrun',g:'dog',name:'달리는 강아지',emo:'🐕',svg:`
${cloud(-10,0,.8)}
<rect class="r" x="-5" y="340" width="410" height="65"/>
<circle class="r" cx="357" cy="306" r="31"/><path class="r" d="M326 306 A31 31 0 0 1 388 306 Z"/>
<path class="l" d="M30 230 L64 230 M22 256 L60 256 M36 282 L70 282"/>
<path class="r" d="M98 226Q42 207 49 155C49 139 68 142 72 160Q79 186 114 196Z"/>
<ellipse class="r" cx="110" cy="275" rx="17" ry="48" transform="rotate(40 110 275)"/><ellipse class="r" cx="140" cy="282" rx="17" ry="48" transform="rotate(20 140 282)"/>
<ellipse class="r" cx="245" cy="280" rx="17" ry="48" transform="rotate(-35 245 280)"/><ellipse class="r" cx="268" cy="272" rx="17" ry="48" transform="rotate(-58 268 272)"/>
<ellipse class="r" cx="190" cy="230" rx="100" ry="55"/>
<ellipse class="r" cx="172" cy="214" rx="30" ry="22"/>
<circle class="r" cx="286" cy="167" r="64"/>
<ellipse class="r" cx="345" cy="185" rx="32" ry="24"/><ellipse class="d" cx="372" cy="178" rx="9" ry="7"/>
<path class="r" d="M340 203 Q344 236 358 230 Q362 214 354 205 Z"/>
<path class="l" d="M334 200 Q348 210 364 200"/>
<ellipse class="r" cx="236" cy="161" rx="24" ry="48" transform="rotate(46 236 161)"/>
${eye(312,150,9)}`},

{id:'dogsleep',g:'dog',name:'잠자는 강아지',emo:'💤',svg:`
<path class="l" d="M290 70 L320 70 L290 100 L320 100 M332 36 L354 36 L332 58 L354 58"/>
${star(70,60,14)}${star(180,40,10)}
<ellipse class="r" cx="200" cy="318" rx="180" ry="58"/>
<ellipse class="r" cx="200" cy="306" rx="140" ry="34"/>
<path class="r" d="M300 275 Q350 270 345 235 Q362 245 360 268 Q350 300 300 298 Z"/>
<ellipse class="r" cx="225" cy="262" rx="110" ry="52"/>
<ellipse class="r" cx="295" cy="290" rx="32" ry="20"/>
<ellipse class="r" cx="240" cy="240" rx="28" ry="18"/>
<circle class="r" cx="125" cy="240" r="62"/>
<ellipse class="r" cx="152" cy="226" rx="24" ry="46" transform="rotate(-50 152 226)"/>
<ellipse class="r" cx="85" cy="262" rx="28" ry="22"/><ellipse class="d" cx="65" cy="255" rx="9" ry="7"/>
<path class="l" d="M96 226 Q108 236 120 226"/>
<ellipse class="r" cx="110" cy="302" rx="34" ry="16"/><ellipse class="r" cx="168" cy="306" rx="34" ry="16"/>`},

{id:'bearface',g:'bear',name:'곰 얼굴',emo:'🐻',svg:`
<circle class="r" cx="90" cy="95" r="50"/><circle class="r" cx="310" cy="95" r="50"/>
<circle class="r" cx="90" cy="95" r="26"/><circle class="r" cx="310" cy="95" r="26"/>
<circle class="r" cx="200" cy="210" r="140"/>
<polygon class="r" points="285,70 250,48 250,92"/><polygon class="r" points="285,70 320,48 320,92"/><circle class="r" cx="285" cy="70" r="11"/>
${eye(145,195,14)}${eye(255,195,14)}
<circle class="r" cx="110" cy="262" r="20"/><circle class="r" cx="290" cy="262" r="20"/>
<ellipse class="r" cx="200" cy="268" rx="68" ry="52"/>
<path class="r" d="M172 240 Q200 227 228 240 Q215 264 200 266 Q185 264 172 240 Z"/>
<path class="l" d="M200 266 L200 282 M200 282 Q182 300 166 288 M200 282 Q218 300 234 288"/>`},

{id:'polarbear',g:'bear',name:'북극곰',emo:'🐻‍❄️',svg:`
${star(60,60,14)}${star(150,40,10)}${cloud(250,5,.8)}
${waves(325)}
<path class="r" d="M30 300 L370 300 L340 352 L60 352 Z"/>
<circle class="r" cx="72" cy="200" r="15"/>
<rect class="r" x="95" y="238" width="38" height="72" rx="14"/><rect class="r" x="140" y="242" width="38" height="68" rx="14"/>
<rect class="r" x="228" y="242" width="38" height="68" rx="14"/><rect class="r" x="272" y="238" width="38" height="72" rx="14"/>
<ellipse class="r" cx="195" cy="215" rx="122" ry="68"/>
<circle class="r" cx="300" cy="136" r="16"/>
<circle class="r" cx="318" cy="175" r="50"/>
<ellipse class="r" cx="360" cy="192" rx="26" ry="20"/><ellipse class="d" cx="380" cy="186" rx="8" ry="7"/>
${eye(322,165,8)}
<path class="l" d="M346 207 Q358 214 370 206"/>
<ellipse class="r" cx="125" cy="328" rx="24" ry="10"/><polygon class="r" points="146,328 166,316 166,340"/>`},

{id:'panda',g:'bear',name:'판다',emo:'🐼',svg:`
<path class="r" d="M0 345 Q200 325 400 345 L400 400 L0 400 Z"/>
<ellipse class="r" cx="200" cy="282" rx="95" ry="78"/>
<ellipse class="r" cx="140" cy="348" rx="42" ry="28"/><ellipse class="r" cx="260" cy="348" rx="42" ry="28"/>
<circle class="r" cx="132" cy="70" r="30"/><circle class="r" cx="268" cy="70" r="30"/>
<circle class="r" cx="200" cy="145" r="85"/>
<ellipse class="r" cx="165" cy="142" rx="24" ry="30" transform="rotate(25 165 142)"/><ellipse class="r" cx="235" cy="142" rx="24" ry="30" transform="rotate(-25 235 142)"/>
${eye(168,140,8)}${eye(232,140,8)}
<ellipse class="r" cx="200" cy="178" rx="15" ry="10"/>
<path class="l" d="M200 188 L200 196 M200 196 Q190 206 180 200 M200 196 Q210 206 220 200"/>
<circle class="r" cx="146" cy="186" r="11"/><circle class="r" cx="254" cy="186" r="11"/>
<ellipse class="r" cx="118" cy="275" rx="26" ry="55" transform="rotate(25 118 275)"/>
<rect class="r" x="318" y="60" width="22" height="290" rx="6"/>
<path class="l" d="M318 140 L340 140 M318 220 L340 220 M318 300 L340 300" style="stroke-width:4"/>
<ellipse class="r" cx="366" cy="96" rx="30" ry="11" transform="rotate(-30 366 96)"/><ellipse class="r" cx="368" cy="176" rx="28" ry="10" transform="rotate(25 368 176)"/>
<ellipse class="r" cx="300" cy="248" rx="26" ry="52" transform="rotate(-50 300 248)"/>`},

{id:'catface',g:'cat',name:'고양이 얼굴',emo:'😺',svg:`
<polygon class="r" points="85,140 105,30 185,90"/><polygon class="r" points="315,140 295,30 215,90"/>
<polygon class="r" points="105,115 115,62 160,96"/><polygon class="r" points="295,115 285,62 240,96"/>
<ellipse class="r" cx="200" cy="210" rx="150" ry="130"/>
<path class="r" d="M170 82 L186 82 L178 120 Z"/><path class="r" d="M192 80 L208 80 L200 124 Z"/><path class="r" d="M214 82 L230 82 L222 120 Z"/>
<ellipse class="d" cx="140" cy="200" rx="16" ry="22"/><circle class="w" cx="146" cy="192" r="6"/>
<ellipse class="d" cx="260" cy="200" rx="16" ry="22"/><circle class="w" cx="266" cy="192" r="6"/>
<path class="r" d="M186 240 L214 240 L200 256 Z"/>
<path class="l" d="M200 256 Q190 276 172 268 M200 256 Q210 276 228 268"/>
<circle class="r" cx="110" cy="255" r="18"/><circle class="r" cx="290" cy="255" r="18"/>
<path class="l" d="M86 238 L18 222 M86 262 L16 268 M314 238 L382 222 M314 262 L384 268"/>
<polygon class="r" points="200,330 150,300 150,360"/><polygon class="r" points="200,330 250,300 250,360"/><circle class="r" cx="200" cy="330" r="14"/>`},

{id:'catyarn',g:'cat',name:'실뭉치 고양이',emo:'🧶',svg:`
<path class="l" d="M15 345 L385 345"/>
<path class="l" d="M268 312 Q240 345 205 338" style="stroke-width:4"/>
<circle class="r" cx="318" cy="298" r="46"/>
<path class="l" d="M282 278 Q318 300 350 270 M278 305 Q320 330 360 300 M300 255 Q290 300 310 342" style="stroke-width:4"/>
<path class="r" d="M80 300 Q30 300 38 252 Q48 232 62 246 Q54 284 96 284 Z"/>
<ellipse class="r" cx="160" cy="285" rx="95" ry="55"/>
<path class="l" d="M100 248 Q112 268 104 290 M130 238 Q142 258 134 280"/>
<polygon class="r" points="160,150 168,88 210,128"/><polygon class="r" points="262,150 256,88 216,128"/>
<circle class="r" cx="212" cy="190" r="64"/>
<ellipse class="r" cx="232" cy="332" rx="30" ry="14"/><ellipse class="r" cx="178" cy="336" rx="30" ry="14"/>
${eye(190,182,9)}${eye(236,182,9)}
<path class="r" d="M205 202 L221 202 L213 212 Z"/>
<path class="l" d="M213 212 Q207 224 198 220 M213 212 Q219 224 228 220"/>
<circle class="r" cx="174" cy="212" r="10"/><circle class="r" cx="252" cy="212" r="10"/>
<path class="l" d="M162 202 L128 196 M162 214 L128 218 M262 202 L296 196 M262 214 L296 218"/>`},

{id:'penguinbaby',g:'penguin',name:'아기 펭귄',emo:'🐧',svg:`
${star(55,60,16)}${star(345,70,18)}${star(335,175,10)}${star(65,175,10)}
<rect class="r" x="-5" y="352" width="410" height="55"/>
<path class="r" d="M186 128 Q176 90 200 84 Q224 90 214 128 Z"/>
${scallop(200,245,118,18)}
<ellipse class="r" cx="200" cy="300" rx="62" ry="50"/>
<ellipse class="r" cx="200" cy="200" rx="74" ry="58"/>
${eye(174,195,10)}${eye(226,195,10)}
<polygon class="r" points="188,214 212,214 200,232"/>
<circle class="r" cx="150" cy="224" r="12"/><circle class="r" cx="250" cy="224" r="12"/>
<ellipse class="r" cx="96" cy="262" rx="18" ry="42" transform="rotate(25 96 262)"/><ellipse class="r" cx="304" cy="262" rx="18" ry="42" transform="rotate(-25 304 262)"/>
<ellipse class="r" cx="165" cy="366" rx="26" ry="12"/><ellipse class="r" cx="235" cy="366" rx="26" ry="12"/>`},

{id:'penguinfish',g:'penguin',name:'물고기 펭귄',emo:'🐟',svg:`
${cloud(-10,0,.8)}
${waves(330)}
<path class="r" d="M23 327 Q162 305 347 327L316 369Q185 381 56 369Z"/>
<ellipse class="r" cx="268" cy="168" rx="20" ry="58" transform="rotate(40 268 168)"/>
<ellipse class="r" cx="90" cy="245" rx="20" ry="58" transform="rotate(20 90 245)"/>
<ellipse class="r" cx="180" cy="215" rx="95" ry="122"/>
<ellipse class="r" cx="180" cy="252" rx="60" ry="80"/>
<path class="r" d="M180 176 Q120 184 122 134 Q124 98 156 100 Q176 102 180 118 Q184 102 204 100 Q236 98 238 134 Q240 184 180 176 Z"/>
${eye(160,134,9)}${eye(200,134,9)}
<polygon class="r" points="166,150 194,150 180,170"/>
<circle class="r" cx="138" cy="160" r="10"/><circle class="r" cx="222" cy="160" r="10"/>
<ellipse class="r" cx="150" cy="336" rx="30" ry="13"/><ellipse class="r" cx="210" cy="336" rx="30" ry="13"/>
<polygon class="r" points="340,112 372,90 372,134"/><ellipse class="r" cx="315" cy="112" rx="40" ry="20"/><circle class="d" cx="296" cy="106" r="4"/>`},

{id:'rabbitface',g:'rabbit',name:'토끼 얼굴',emo:'🐰',svg:`
<ellipse class="r" cx="140" cy="110" rx="36" ry="90" transform="rotate(-12 140 110)"/><ellipse class="r" cx="260" cy="110" rx="36" ry="90" transform="rotate(12 260 110)"/>
<ellipse class="r" cx="140" cy="115" rx="16" ry="64" transform="rotate(-12 140 115)"/><ellipse class="r" cx="260" cy="115" rx="16" ry="64" transform="rotate(12 260 115)"/>
${scallop(290,40,22,7)}<circle class="r" cx="290" cy="40" r="11"/>
<circle class="r" cx="200" cy="258" r="112"/>
${eye(160,240,12)}${eye(240,240,12)}
<circle class="r" cx="130" cy="282" r="17"/><circle class="r" cx="270" cy="282" r="17"/>
<rect class="r" x="189" y="296" width="22" height="20" rx="4"/>
<ellipse class="r" cx="200" cy="272" rx="13" ry="9"/>
<path class="l" d="M200 281 L200 294 M200 294 Q188 304 176 297 M200 294 Q212 304 224 297"/>`}
];

/* 같은 동물의 다른 모양(g)은 기본 그림 바로 뒤로 */
(()=>{const base=D.filter(d=>!d.g),o=[];base.forEach(b=>{o.push(b);D.filter(v=>v.g===b.id).forEach(v=>o.push(v))});D.splice(0,D.length,...o)})();

/* 폴더 */
const CAT={fish:'sea',whale:'sea',octopus:'sea',crab:'sea',starfish:'sea',jellyfish:'sea',seahorse:'sea',dolphin:'sea',shark:'sea',shell:'sea',
  car:'ride',rocket:'ride',train:'ride',truck:'ride',sailboat:'ride',airplane:'ride',bus:'ride',
  apple:'food',icecream:'food',strawberry:'food',watermelon:'food',cake:'food',
  rainbow:'sky',sun:'sky',moon:'sky',shootingstar:'sky',raincloud:'sky',snowman:'sky',mountain:'sky',tree:'sky',flower:'sky',
  house:'family',mom:'family',dad:'family',baby:'family',grandma:'family',grandpa:'family',family:'family'};
D.forEach(d=>d.cat=CAT[d.id]||'animal');   /* 표에 없으면 동물 */
const FOLDERS=[{k:'fav',name:'즐겨찾기',emo:'⭐'},{k:'animal',name:'동물',emo:'🐾'},{k:'sea',name:'바다',emo:'🐠'},{k:'ride',name:'탈것',emo:'🚗'},{k:'food',name:'먹을거리',emo:'🍓'},{k:'sky',name:'하늘·자연',emo:'🌈'},{k:'family',name:'가족·집',emo:'🏠'},{k:'all',name:'전체',emo:'📚'}];

// 새 친구들 · 큰 칸 위주로 나누고 원래 64장의 번호와 칠한 칸은 유지한다.
(()=>{
 const path=d=>'<path class="r" d="'+d+'Z"/>';
 const line=d=>'<path class="l" d="'+d+'"/>';
 const oval=(x,y,a,b=a)=>'<ellipse class="r" cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"/>';
 const rect=(x,y,w,h,r)=>'<rect class="r" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
 const face=(x,y,g)=>eye(x-g,y,7)+eye(x+g,y,7)+oval(x-g-11,y+17,10,7)+oval(x+g+11,y+17,10,7)+line('M'+(x-10)+' '+(y+17)+'q10 14 20 0');
 function add(id,name,emo,cat,parts){
   D.push({id,name,emo,cat,fresh:true,svg:'<g transform="translate(18 38) scale(1.3)">'+parts.join('')+'</g>'});
 }
 add('fox','여우','🦊','animal',[
  path('M126 214C113 114 56 160 19 81C-11 149 12 227 103 233'),
  path('M19 81Q37 118 66 129L41 138L49 155L22 147L9 161Q0 126 19 81'),
  path('M97 127C61 211 68 236 108 233H179Q222 219 179 122'),
  path('M104 143L145 215L182 139'),oval(114,224,17,13),oval(165,224,17,13),
  path('M68 95Q52 60 61 13Q65-1 125 58L164 56Q222-5 226 17Q235 69 210 108'),
  path('M76 77L73 32L113 69'),path('M171 69L214 31L207 85'),
  path('M143 45C83 42 68 91 49 117Q41 124 53 133Q142 205 233 132Q244 124 229 115C207 81 201 47 143 45'),
  path('M49 119Q75 102 112 126Q142 103 175 126Q207 104 234 120Q243 128 213 146Q138 193 63 141Q41 127 49 119'),
  eye(107,107,7),eye(178,107,7),path('M131 126Q143 120 154 126Q155 132 143 139Q130 134 131 126'),line('M132 142Q143 153 154 142')]);
 add('snail','달팽이','🐌','animal',[
  line('M180 94L166 41M226 90L249 39'),oval(166,38,14),oval(250,37,14),
  path('M14 203Q75 185 154 189L173 112L232 103L225 190Q276 205 238 226Q215 240 45 230Q8 227 14 203'),
  oval(204,117,60,54),face(207,111,21),oval(92,140,72),
  line('M65 206C-6 150 74 62 124 109C175 165 88 199 81 150Q81 130 103 137')]);
 add('dino','공룡','🦕','animal',[
  path('M64 152Q55 119 85 126Q74 90 107 105Q115 72 143 107Q155 81 178 96L199 142Z'),
  rect(121,177,30,51,10),rect(164,183,29,47,10),
  path('M158 122Q168 91 168 56L220 59Q210 107 224 157Q235 192 210 209L210 224Q210 238 185 234L175 207L121 207L120 227Q114 241 87 233L80 208Q28 201 9 151Q6 138 20 145Q49 173 74 144Q110 100 158 122'),
  line('M201 103Q194 125 201 159Q207 187 179 208M96 226v9M107 226v9M192 226v8M201 226v8'),
  path('M162 74C139 8 219-10 237 43Q275 44 271 81Q258 113 190 103Q169 96 162 74'),
  oval(234,79,36,23),eye(197,48,8),oval(181,67,10,7),line('M211 80Q224 97 243 85'),eye(250,72,3),
  oval(100,157,11),oval(132,143,9),oval(129,175,8)]);
 add('bee','꿀벌','🐝','animal',[
  path('M128 110C-38 25 104-60 128 110'),path('M128 110C105-48 252 12 128 110'),
  path('M53 129L5 152L57 166'),oval(122,149,88,64),
  path('M66 100Q50 149 68 200Q92 215 106 211Q81 145 105 86Q85 86 66 100'),
  line('M189 93Q175 41 149 45M210 85Q224 37 250 44'),oval(150,44,11),oval(250,44,11),oval(203,138,68),face(204,134,25)]);
 add('hedgehog','고슴도치','🦔','animal',[
  oval(88,218,23,15),oval(188,218,23,15),
  path('M33 182L11 151L34 145L14 108L43 105L30 69L73 74L73 35L108 49L125 15L150 50L181 22L187 65L226 53L212 108L230 182Q176 237 40 202L16 194'),
  line('M50 132l15-25 8 31M95 100l14-26 10 30M132 116l20-27 1 28M56 176l17-21 6 29'),
  oval(198,90,26,33),oval(198,90,15,19),
  path('M46 192Q118 198 142 134Q167 63 212 104Q232 134 260 143Q269 196 191 217Q108 229 46 192'),
  eye(203,139,8),oval(259,146,14,12),oval(185,162,15,9),line('M211 165Q225 183 238 164')]);
 add('puffer','복어','🐡','sea',[
  path('M96 91Q145 8 166 78'),path('M96 170Q145 258 167 180'),
  path('M88 134Q16 56 12 98Q35 134 12 175Q20 208 88 134'),oval(159,128,99),
  line('M69 168Q169 134 256 150'),oval(105,98,13),oval(136,67,9),oval(98,133,7),
  path('M149 151C98 112 88 193 149 166'),eye(189,117,7),eye(236,117,7),oval(174,139,12,7),oval(216,144,13,11)]);
 add('ray','가오리','🌊','sea',[
  path('M132 149Q118 239 190 235Q221 230 223 208Q202 224 183 222Q135 221 149 150'),
  path('M4 51Q47 34 97 65Q146 27 189 65Q234 35 276 51Q245 84 221 134Q135 233 59 134Q36 79 4 51'),
  line('M67 143Q140 108 214 143'),oval(55,70,8),oval(80,88,7),oval(225,70,8),oval(200,88,7),face(140,99,27)]);
 add('sub','잠수함','🌊','ride',[
  path('M133 90V27H188V46H153V91'),rect(173,17,27,39,8),rect(90,58,114,58,21),
  rect(14,140,62,20,9),oval(20,123,14,30),oval(20,177,14,30),
  rect(45,84,225,137,65),line('M64 201H249'),...[100,158,216].map(x=>oval(x,139,24)+oval(x,139,14))]);
 add('orca','범고래','🐋','sea',[
  path('M80 149Q43 68 6 95Q8 115 43 137Q7 140 7 180Q42 184 80 149'),
  path('M44 142Q91 134 129 92Q127 49 100 20Q162 22 174 79C237 68 281 111 268 159Q245 211 133 185Q71 170 44 142'),
  line('M85 159Q150 182 194 158Q221 138 267 160'),
  path('M189 161Q162 222 112 221Q134 197 139 165'),oval(179,120,22,12),
  eye(222,130,8),line('M230 158Q243 170 260 153'),oval(204,146,10,6)]);
 add('ladybug','무당벌레','🐞','animal',[
  line('M114 47L85 17M166 47L195 17M61 121L27 107M61 159L20 167M72 193L45 217M219 121L253 107M219 159L260 167M208 193L235 217'),
  oval(85,17,10),oval(195,17,10),oval(140,150,90,89),
  path('M140 88Q44 57 50 160Q57 222 125 238Z'),path('M140 88Q236 57 230 160Q223 222 155 238Z'),
  oval(91,136,17),oval(189,136,17),oval(97,193,14),oval(183,193,14),oval(140,72,60,45),face(140,64,23)]);
 add('koala','코알라','🐨','animal',[
  oval(58,74,49),oval(222,74,49),oval(58,74,32),oval(222,74,32),oval(140,139,104,91),
  eye(94,125,9),eye(186,125,9),oval(140,145,23,30),oval(78,159,16,11),oval(202,159,16,11),line('M123 186Q140 202 157 186')]);
 add('fire','소방차','🚒','ride',[
  rect(25,32,181,33,9),...[55,90,125,160].map(x=>line('M'+x+' 32v32')),
  rect(12,81,148,124,12),rect(159,88,105,117,14),rect(197,59,32,29,9),
  rect(178,108,70,48,7),rect(28,100,115,53,6),line('M41 118h88M41 135h88'),
  rect(15,169,246,21,7),oval(66,202,31),oval(66,202,13),oval(210,202,31),oval(210,202,13)]);
 add('banana','바나나','🍌','food',[
  path('M188 48L181 13L211 9L225 46C260 83 252 165 187 205Q127 246 22 203L16 171Q157 176 188 48'),
  line('M188 48L225 46M36 171L41 210M59 205Q193 239 233 97'),eye(144,164,7),eye(187,139,7),line('M159 171Q175 184 186 159')]);
 add('pop','막대사탕','🍭','food',[
  rect(128,152,24,86,12),oval(140,95,85),oval(140,95,59),oval(140,95,34),oval(140,95,12),
  path('M139 191Q66 135 81 218Q102 233 139 191'),path('M139 191Q214 135 199 218Q178 233 139 191'),oval(140,191,15)]);
 add('mushroom','버섯','🍄','sky',[
  path('M95 111Q31 245 140 234Q249 245 185 111'),path('M19 123C29 50 90 8 140 8S251 50 261 123Q275 155 140 147Q5 155 19 123'),
  oval(142,59,30),oval(71,105,19),oval(211,105,19),face(140,181,26)]);
 add('balloon','풍선','🎈','sky',[
  line('M140 173C189 208 96 210 145 243'),path('M140 157L122 190H158'),oval(140,91,76,83),
  oval(109,50,13,17),face(140,98,27)]);
 add('koko','코알라 코코','🐨','animal',[
  oval(100,224,29,16),oval(180,224,29,16),
  path('M106 151Q73 206 40 162Q19 126 43 123Q60 121 76 143L95 125'),
  path('M171 157Q216 226 233 199Q251 179 188 132'),
  rect(81,132,118,93,35),path('M93 142L113 144L117 170H163L167 144L188 142L187 173L199 181V200Q198 224 169 224H111Q81 224 81 200V181L93 172'),
  oval(106,174,6),oval(174,174,6),star(140,195,21),
  oval(61,69,45),oval(219,69,45),oval(61,69,29),oval(219,69,29),
  oval(140,94,94,68),oval(140,116,43,37),eye(96,89,10),eye(184,89,10),
  oval(140,102,19,21),oval(76,114,13,9),oval(204,114,13,9),line('M126 132Q140 146 154 132'),
  line('M122 45Q130 35 139 45T157 45')]);
 add('bongi','꿀벌 붕이','🐝','animal',[
  oval(66,157,50,37),oval(214,157,50,37),oval(82,197,36,23),oval(198,197,36,23),
  oval(117,228,15,12),oval(163,228,15,12),oval(140,178,60,54),
  path('M81 174Q140 189 199 174L197 194Q140 209 83 194'),
  oval(78,175,15,21),oval(202,175,15,21),
  line('M99 67Q91 28 64 19M181 67Q189 28 216 19'),oval(64,18,12),oval(216,18,12),
  oval(140,105,91,61),eye(100,106,10),eye(180,106,10),oval(80,129,13,9),oval(200,129,13,9),
  path('M122 122Q140 129 158 122Q140 155 122 122'),
  ...[99,181,140].map(x=>scallop(x,x===140?33:52,x===140?21:17,6)+oval(x,x===140?33:52,8))]);
 add('mong','괴물 몽이','💚','animal',[
  path('M67 90Q31 62 63 12Q70 44 107 53'),path('M213 90Q249 62 217 12Q210 44 173 53'),
  oval(91,222,34,19),oval(189,222,34,19),
  path('M54 128Q6 110 14 151Q25 184 62 179'),path('M226 128Q274 110 266 151Q255 184 218 179'),
  path('M140 42C34 42 39 140 45 184Q52 224 140 219Q228 224 235 184C241 140 246 42 140 42'),
  path('M45 150Q81 166 140 161Q199 166 235 150L235 184Q228 224 140 219Q52 224 45 184'),
  path('M44 108Q52 41 140 42Q228 41 236 108Q194 78 140 86Q86 78 44 108'),
  oval(140,186,50,28),heart(140,182,15),oval(140,97,47,44),eye(140,96,25),
  oval(75,129,15,10),oval(205,129,15,10),line('M122 143Q140 160 158 143')]);
 add('pupu','괴물 푸푸','💜','animal',[
  path('M54 98L18 51Q72 40 99 84'),path('M225 98L262 51Q208 40 181 84'),
  path('M103 62L140 8L177 62'),line('M122 35H158'),
  oval(95,221,33,18),oval(185,221,33,18),
  path('M49 168Q14 186 16 149Q27 105 80 119'),path('M231 168Q266 186 264 149Q253 105 200 119'),
  path('M84 61Q104 34 140 53Q175 34 196 61Q238 58 233 104Q255 136 230 165Q236 221 140 215Q44 221 50 165Q25 136 47 104Q42 58 84 61'),
  path('M50 165Q140 146 230 165Q236 221 140 215Q44 221 50 165'),
  path('M48 90Q47 58 84 61Q104 34 140 53Q175 34 196 61Q233 58 232 90Q190 66 140 80Q90 66 48 90'),
  oval(106,104,23),oval(174,104,23),eye(106,105,12),eye(174,105,12),
  oval(73,133,16,10),oval(207,133,16,10),path('M113 133Q140 144 167 133Q140 172 113 133'),
  star(140,182,22)]);
 add('doc','토끼 의사 라라','🐰','animal',[
  oval(99,54,23,48),oval(181,54,23,48),oval(99,54,11,35),oval(181,54,11,35),
  oval(103,227,21,13),oval(177,227,21,13),
  path('M96 130Q17 139 40 182Q49 202 82 179L78 218H202L198 179Q231 202 240 182Q263 139 184 130'),
  path('M112 138L140 190L168 138'),line('M140 190V218'),oval(140,107,84,58),face(140,104,30),
  rect(104,34,72,36,13),heart(140,52,11),
  line('M173 164Q202 198 172 205Q151 206 157 185'),oval(157,183,11)]);
 add('bag','의사 가방','👜','family',[
  rect(92,17,96,67,22),rect(112,35,56,42,12),rect(16,65,248,163,27),
  rect(16,66,248,74,22),rect(45,119,31,44,8),rect(204,119,31,44,8),oval(140,145,46),heart(140,144,26)]);
 add('band','별 반창고','⭐','family',[
  '<g transform="rotate(-23 140 125)">',rect(8,76,264,98,44),rect(88,76,104,98,15),star(140,126,36),
  ...[39,66,214,241].map(x=>oval(x,111,7)+oval(x,139,7)),'</g>']);
 add('scope','청진기','🩺','family',[
  path('M47 29V86Q47 141 98 141Q149 141 149 86V29H131V84Q131 121 98 121Q65 121 65 84V29'),
  rect(36,12,47,31,12),rect(113,12,47,31,12),
  path('M87 141V173C87 261 232 266 232 166V127H211V166C211 240 109 235 109 173V141'),
  oval(222,93,47),oval(222,93,31),heart(222,93,17)]);
 FOLDERS.unshift({k:'new',name:'새 친구들',emo:'🆕'});
})();
const linesForKids={
 mong:'안녕, 나는 몽이야!',pupu:'뿌뿌, 푸푸가 왔어요!',doc:'토끼 의사 라라예요!',bag:'의사 가방을 열어 볼까?',band:'별 반창고를 톡!',scope:'콩닥콩닥, 청진기!',
 koko:'안녕! 나는 코알라 코코야!',bongi:'붕붕! 나는 꿀벌 붕이야!',
 fox:'살랑살랑, 여우 꼬리!',snail:'꼬물꼬물, 달팽이!',dino:'쿵쿵, 공룡이 걸어요!',bee:'붕붕, 꿀벌이 날아요!',hedgehog:'쫑긋, 고슴도치!',puffer:'동글동글, 복어!',ray:'팔랑팔랑, 가오리!',sub:'뽀글뽀글, 잠수함!',orca:'첨벙, 범고래!',
 ladybug:'점이 콕콕, 무당벌레!',koala:'코알라가 꼭 안아 줘요!',fire:'삐뽀삐뽀, 소방차 출동!',banana:'쭉쭉, 바나나 껍질을 벗겨요!',pop:'빙글빙글, 막대사탕!',mushroom:'버섯이 쑥 자랐어요!',balloon:'둥실둥실, 풍선!',
 cat:'야옹, 고양이야!',dog:'멍멍, 강아지야!',duck:'뒤뚱뒤뚱, 오리!',frog:'개굴개굴, 개구리!',rabbit:'깡충깡충, 토끼!',bear:'어흥, 곰이야!',pig:'꿀꿀, 돼지!',chick:'삐약삐약, 병아리!',lion:'어흥, 사자야!',elephant:'코가 긴 코끼리!',owl:'부엉부엉, 부엉이!',fish:'뻐끔뻐끔, 물고기!',car:'빵빵, 자동차!',train:'칙칙폭폭, 기차!',airplane:'슈웅, 비행기!',rocket:'쓩, 로켓 발사!',whale:'푸우, 고래가 물을 뿜어요!',butterfly:'팔랑팔랑, 나비!',turtle:'엉금엉금, 거북이!',apple:'아삭아삭, 사과!',sun:'반짝, 해가 떴어요!',giraffe:'목이 긴 기린!',crab:'옆으로 걷는 꽃게!',penguin:'뒤뚱뒤뚱, 펭귄!'
};

// 말이 바로 반복되지 않도록 사진과 상황별로 순환한다.
const turns=Object.create(null);
function phrase(key,options){
 if(turns[key]===undefined)turns[key]=Math.floor(Math.random()*options.length);
 return options[turns[key]++%options.length];
}
function kidLine(d){
 if(d.cues)return phrase(d.id,d.cues);
 const more={
  mong:['몽이야, 하트를 보여 줘!','몽이가 방긋 웃어요!'],pupu:['푸푸 배에 별이 반짝!','푸푸야, 뿔이 멋지다!'],
  doc:['라라가 인사해요!','의사 선생님, 안녕하세요!'],koko:['코코야, 손을 흔들어 봐!','코코의 별이 반짝!'],
  bongi:['붕이야, 꽃을 찾았니?','붕이의 꽃 왕관이 예쁘네!'],
  cat:['고양이 수염이 쫑긋!','고양이가 야옹야옹!'],dog:['강아지가 꼬리를 흔드네!','멍멍! 강아지랑 놀자!'],
  fire:['소방차 사다리가 쭉!','빨간 불빛 반짝, 소방차!'],scope:['청진기로 콩닥콩닥!','청진기로 귀 기울여 봐!'],
  balloon:['풍선이 하늘로 둥실!','풍선아, 같이 놀자!'],dino:['공룡은 발이 커요!','쿵쿵, 공룡이 왔어요!'],
  fox:['여우 귀가 쫑긋!','여우가 살금살금!'],snail:['달팽이 더듬이가 쏙!','달팽이가 느릿느릿!'],
  bee:['꿀벌이 꽃을 찾았어!','꿀벌 날개가 파닥파닥!']
 };
 const name=d.name;
 return phrase(d.id,[linesForKids[d.id]||name+'!',...(more[d.id]||[name+' 그림을 찾았네!','짜잔! '+name+'!'])])
}
// 기존 몸통 색을 물려받고, 그 뒤에 저장해 둔 눈과 볼 등의 칸 번호도 옮긴다.
function splitMonsterColors(data){
 if(data.__monsterParts===2)return;
 for(const [id,body] of [['mong',6],['pupu',7]]){
  const a=data[id];
  if(Array.isArray(a)&&a.length>body)a.splice(body+1,0,a[body],a[body]);
 }
 data.__monsterParts=2;
}
