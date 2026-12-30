/* 400칸 정사각형. 예시 색은 선택 화면에서만 사용한다.
   같은 id의 도형 순서는 아이가 저장한 색의 순서이므로 유지한다. */
const drawingKit=(()=>{
const colors={cream:'#fff2d3',snow:'#fffefd',ink:'#51435c',blue:'#68b5ff',sea:'#4e8adb',sky:'#c7f0ff',teal:'#35afa5',mint:'#82e1bc',leaf:'#a6da6d',lime:'#d6ef91',coral:'#ff836e',red:'#f65659',orange:'#ffa653',sun:'#ffda58',pink:'#ffb2c0',berry:'#ef6898',lilac:'#c5afff',purple:'#997adc',cocoa:'#bb7b59',sand:'#f4c384',grey:'#b9c9df'};
// 표정은 색칠 칸 위에 두고 펜과 손가락을 가로막지 않는다.
const eye=(x,y,r)=>'<g class="twinkle"><ellipse class="d" cx="'+x+'" cy="'+y+'" rx="'+(r*1.09)+'" ry="'+(r*1.19)+'"/><circle class="w" cx="'+(x+r*.31)+'" cy="'+(y-r*.44)+'" r="'+(r*.41)+'"/><circle class="w" cx="'+(x-r*.42)+'" cy="'+(y+r*.4)+'" r="'+(r*.18)+'"/></g>';
const attr=(c,fine)=>' class="r" data-hue="'+colors[c]+'"'+(fine?' style="stroke-width:2"':'');
const P=(c,d,f)=>'<path'+attr(c,f)+' d="'+d+'"/>',
 O=(c,x,y,r,h=r,f)=>'<ellipse'+attr(c,f)+' cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'"/>',
 R=(c,x,y,w,h,r=12,f)=>'<rect'+attr(c,f)+' x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>',
 L=(d,w=5)=>'<path class="l" d="'+d+'" style="stroke-width:'+w+'"/>',
 G=(t,s)=>'<g transform="'+t+'">'+s+'</g>',
 pair=fn=>fn(-1)+fn(1), flip=s=>s+G('translate(400 0) scale(-1 1)',s),
 cheeks=(x,y,g)=>pair(i=>O('pink',x+i*g,y,15,11,true)),
 face=(x,y,g=42,wink=false)=>cheeks(x,y+20,g+15)+eye(x-g,y,11)+(wink?L('M'+(x+g-10)+' '+(y+2)+'q10 -16 20 0'):eye(x+g,y,11))+L('M'+(x-14)+' '+(y+14)+'q14 19 28 0'),
 starAt=(x,y,r,c='sun')=>star(x,y,r).replace(' class="r"',attr(c)),
 love=(x,y,r=20)=>P('berry','M'+x+' '+(y+r)+'c-'+(r*2)+' -'+(r*1.3)+' -'+r*1.1+' -'+r*2.6+' 0 -'+r*1.7+'c'+r*1.1+' -'+r*.9+' '+r*2+' '+r*.4+' 0 '+r*1.7+'Z'),
 glint=(x,y,s=1)=>G('translate('+x+' '+y+') scale('+s+')',P('sun','M0 -27Q4 -4 21 0Q4 4 0 27Q-4 4 -21 0Q-4 -4 0 -27Z')),
 gem=(x,y)=>glint(x,y)+O('sky',x+30,y-24,14);
let cat='dinos';
function add(id,name,emo,group,words,svg){
 const cues=words.split('|');
 D.push({id,name,emo,cat,group,cues,svg,edition:2,fresh:true});
}
const feet=(c,y=337)=>pair(i=>O(c,200+i*64,y,47,32)+L('M'+(184+i*64)+' '+(y+28)+'v-12m18 15v-14',4));
const tummy=(c,b='cream')=>O(c,200,267,107,94)+(b?O(b,200,290,66,61,true):'');
const toes=(x,y,c)=>R(c,x,y,51,62,20)+L('M'+(x+16)+' '+(y+60)+'v-13m16 13v-13',4);
const spots=(c,...args)=>args.map(([x,y,r])=>O(c,x,y,r,r,true)).join('');
const spikes=(c,x,y,scale=1)=>G('translate('+x+' '+y+') scale('+scale+')',P(c,'M0 48Q0 -27 44 29Q78 -17 87 36Q141 4 122 67L77 100Z'));
const tail=(c)=>P(c,'M245 274Q314 311 343 245Q364 207 369 250Q389 350 239 337Z');
add('rex','티라노사우루스','🦖','dino','쿵쿵! 짧은 팔을 흔들어 봐!|아기 티라노가 아하하 웃어요!',
 glint(39,83,.85)+spikes('orange',121,24,1.17)+tail('mint')+tummy('mint')+feet('teal')+
 P('mint','M77 163Q41 132 67 92Q87 61 151 78C212 32 322 72 323 155Q332 243 214 241Q102 247 77 163Z')+
 P('cream','M66 159Q180 207 265 161Q256 222 178 223Q91 218 66 159Z')+
 P('snow','M109 175L141 179Q125 230 109 175Z')+P('snow','M172 179L204 176Q190 228 172 179Z')+
 eye(131,127,12)+eye(240,127,12)+cheeks(187,147,76)+L('M79 118v6m16 -8v6')+
 spots('teal',[279,90,11],[297,116,8])+pair(i=>O('mint',200+i*80,260,29,23))+love(200,296,23));
add('trio','트리케라톱스','🦕','dino','뿔이 하나, 둘, 셋!|세 뿔 친구랑 코를 콕!',
 tail('blue')+tummy('blue')+feet('sea')+
 P('lilac','M84 214C23 225 6 144 59 127C24 69 98 27 137 64C152 6 248 6 263 64C302 27 376 69 341 127C394 144 377 225 316 214Q211 291 84 214Z')+
 flip(O('pink',87,102,20)+O('sun',62,171,15))+O('pink',200,63,20)+
 O('blue',200,173,120,96)+flip(P('cream','M106 143Q89 41 116 75L161 129Q145 157 106 143Z'))+
 O('sky',200,219,86,49)+eye(137,175,12)+eye(263,175,12)+cheeks(200,202,94)+
 P('cream','M178 201Q200 107 222 201Q201 216 178 201Z')+L('M157 215v4m86 -4v4M184 234Q200 250 216 234')+starAt(200,304,27));
add('bronto','브라키오사우루스','🦕','dino','목이 쭉! 나뭇잎이 닿을까?|긴 목을 위로 쭉 뻗어요!',
 toes(114,296,'teal')+toes(227,296,'teal')+spikes('leaf',98,160,1.15)+
 P('mint','M180 194Q121 167 86 231Q62 268 24 234Q3 221 22 260Q50 319 136 318L255 322Q319 298 283 138L211 137Q224 226 180 194Z')+
 P('cream','M261 157Q305 272 212 307L249 323Q319 304 283 146Z',true)+toes(85,305,'mint')+toes(195,305,'mint')+
 O('mint',258,106,108,76)+face(258,104,47)+spots('teal',[120,238,18],[168,255,14],[205,228,12])+
 L('M318 136Q334 166 334 198')+P('leaf','M334 178Q293 181 302 145Q330 145 334 178Z')+P('lime','M334 195Q339 155 375 165Q372 198 334 195Z')+gem(57,91));
add('stego','스테고사우루스','🦕','dino','등에 알록달록 산이 솟았네!|등판을 하나씩 칠해 볼까?',
 [ [98,110, -27],[155,82,-9],[215,79,10],[267,101,30],[304,148,46] ].map(([x,y,a],i)=>G('translate('+x+' '+y+') rotate('+a+')',P(i%2?'coral':'sun','M-28 57L-27 -6Q0 -66 27 -6L28 57Z'))).join('')+
 toes(148,287,'teal')+toes(243,287,'teal')+
 P('leaf','M86 245C51 145 232 57 294 204Q317 244 359 217Q391 193 373 239Q356 300 249 311L137 321Z')+
 toes(102,300,'leaf')+toes(210,300,'leaf')+spots('teal',[210,167,15],[251,195,14],[272,238,11])+
 O('lime',118,225,100,78)+face(111,219,40,true)+glint(342,88));
add('anky','안킬로사우루스','🦕','dino','꼬리 끝에 동그란 공이 있어!|단단한 갑옷 친구가 왔어!',
 P('orange','M265 250Q311 238 330 170L358 174Q360 291 255 309Z')+O('coral',340,151,43,43)+
 toes(148,286,'cocoa')+toes(243,286,'cocoa')+
 O('orange',192,227,126,95)+P('coral','M74 216Q77 91 192 94Q297 91 315 216Q195 249 74 216Z')+
 [ [134,149],[194,132],[254,149],[172,193],[232,193] ].map(([x,y])=>O('sun',x,y,23,20,true)).join('')+
 toes(213,299,'orange')+toes(96,299,'orange')+
 P('cream','M90 209L34 153Q13 140 25 216ZM173 225L242 188Q261 190 214 252Z')+
 O('sun',121,252,102,71)+face(120,248,43)+gem(58,84));
add('spino','스피노사우루스','🦖','dino','커다란 돛이 등 위에 쏙!|찰랑찰랑, 물놀이하자!',
 tail('blue')+P('coral','M133 221Q149 74 245 51Q336 52 312 265Z')+
 P('sun','M219 194L237 54Q281 40 301 86L264 205Z',true)+
 O('blue',207,250,119,87)+O('sky',200,280,70,48,true)+spots('sea',[273,213,13],[297,242,9])+
 P('blue','M111 122Q164 62 220 110Q261 152 213 220Q170 262 73 226Q-5 192 39 147Q50 134 111 122Z')+
 eye(135,145,11)+eye(193,145,11)+L('M60 158v4m20 -7v4M44 185Q97 220 178 179')+O('pink',205,178,16,10,true)+
 P('snow','M74 197L108 199Q92 249 74 197Z')+O('blue',191,264,33,19)+
 P('sky','M28 310Q68 277 114 310T200 310T286 310T372 310L357 348Q312 377 269 348T184 348T98 348Q59 372 31 341Z')+O('sky',74,85,21)+O('sky',109,48,13));
add('hatch','알에서 쏙','🐣','dino','톡톡, 누가 나올까?|까꿍! 아기 공룡이 태어났어!',
 glint(52,130)+glint(333,68)+O('mint',200,160,115,93)+
 P('cream','M130 77Q191 -19 276 70L255 96L222 77L192 108L163 78L134 100Z')+face(200,160,53,true)+
 P('cream','M65 232L116 263L154 226L203 264L244 226L287 263L336 235C340 425 57 411 65 232Z')+
 pair(i=>O('mint',200+i*79,242,27,21))+O('lilac',129,304,20)+O('pink',268,310,18)+starAt(200,319,34)+love(338,173));
add('para','파라사우롤로푸스','🦕','dino','머리 위로 볏이 길게 쑥!|뿌우, 공룡이 친구를 불러요!',
 tail('lilac')+tummy('lilac')+feet('purple')+
 P('purple','M162 120Q212 48 327 34Q392 32 361 74Q355 83 256 119Z')+
 P('lilac','M99 129Q121 58 219 85C334 114 269 261 167 241Q39 244 47 179Q51 146 99 129Z')+
 O('cream',109,196,67,40)+L('M78 177v6m24 -7v5M93 205q21 23 47 1')+eye(142,144,12)+eye(221,143,12)+O('pink',240,174,16,11,true)+
 pair(i=>O('lilac',200+i*73,263,30,22))+P('leaf','M203 323Q138 307 166 268Q217 279 203 323Z')+P('lime','M202 325Q211 277 247 284Q247 323 202 325Z')+glint(66,83));

// 바퀴와 창문을 큼직하게, 원 안쪽과 차체 띠는 가는 선으로.
cat='ride';
const wheel=(x,y,r=41)=>O('ink',x,y,r)+O('grey',x,y,r*.54,r*.54,true),
 wheels=(y=288)=>wheel(105,y)+wheel(295,y),
 beacon=(x=200,y=78)=>R('red',x-33,y-18,66,46,20)+R('blue',x-38,y+6,76,23,8)+L('M'+(x-46)+' '+(y-7)+'l-17 -11m126 0l-17 11'),
 plus=(x,y,r=31)=>G('translate('+x+' '+y+') scale('+r/30+')',P('red','M-11 -30H11V-11H30V11H11V30H-11V11H-30V-11H-11Z')),
 bumper=()=>R('grey',29,256,342,42,20)+wheels(300),
 headlamp=()=>flip(O('sun',83,215,23,18));
const cab=(c)=>P(c,'M62 192L94 127Q105 103 131 103H272Q297 103 307 127L338 192Q370 198 370 245V275H30V245Q30 198 62 192Z')+
 P('sky','M94 181L120 135Q124 127 140 127H260Q276 127 280 135L306 181Z')+headlamp()+face(200,210,45);
add('patrol','경찰차','🚓','help','삐용삐용, 길을 비켜 주세요!|번쩍번쩍, 경찰차가 왔어요!',
 beacon(200,72)+cab('blue')+bumper()+starAt(200,277,28));
add('medvan','구급차','🚑','help','삐뽀삐뽀, 아픈 친구를 도와요!|구급차야, 병원으로 가자!',
 beacon(291,94)+R('cream',31,92,192,204,32)+R('coral',31,208,190,53,8,true)+plus(125,151,40)+
 P('snow','M209 130H293Q342 136 359 212L374 235V293H209Z')+
 P('sky','M233 150H290Q316 151 332 191H233Z')+face(286,222,33)+wheels(298)+glint(145,46,.72));
add('cabby','택시','🚕','city','택시야, 우리 집에 가자!|손을 번쩍! 여기예요!',
 R('sun',144,67,112,52,18)+love(200,90,15)+cab('sun')+bumper()+
 R('cream',158,258,84,38,10)+L('M185 259V294M214 259V294',4));
add('racer','경주차','🏎️','city','하나, 둘, 셋! 쌩쌩 달려요!|결승선까지 슝!',
 L('M282 147V210M310 147V210',12)+R('red',256,115,115,39,12)+
 P('sky','M103 218Q121 101 207 113Q259 120 277 212Z')+
 P('red','M33 257Q40 206 127 194L303 179Q362 175 375 228V285H34Z')+
 P('sun','M147 195L221 187L195 231H239L157 285L172 243H124Z',true)+
 R('coral',20,263,351,36,15)+wheel(98,282,46)+wheel(297,273,59)+eye(157,163,10)+eye(221,155,10)+L('M176 168q14 14 26 -4')+
 starAt(69,138,29)+L('M270 68H359M305 88H367',7));
add('scoop','굴착기','🚧','work','흙을 푹 떠서 번쩍!|커다란 삽이 위로 쭉!',
 P('sun','M241 178L311 61Q321 46 338 59L372 201L341 208L312 116L274 212Z')+O('orange',322,82,17)+
 P('orange','M331 198Q365 177 378 206L371 238Q341 276 291 233L317 231Z')+
 R('sun',57,102,191,157,38)+R('sky',84,126,135,92,25)+face(151,163,31)+
 R('orange',28,220,254,63,20)+L('M59 240H98M59 257H98',6)+starAt(228,251,25)+
 R('ink',30,281,261,76,38)+[75,158,241].map(x=>O('grey',x,319,26)).join('')+glint(136,55));
add('mixer','레미콘','🚚','work','빙글빙글, 통을 돌려요!|큰 바퀴도 데굴데굴!',
 G('rotate(-24 251 174)',R('blue',153,104,211,136,65)+P('snow','M207 105Q273 156 231 240H275Q325 169 251 104Z',true)+O('sea',344,172,24,55))+
 R('orange',26,245,346,52,18)+P('sun','M31 246V172Q39 110 99 110H166V246Z')+
 P('sky','M58 172Q70 133 96 133H140V177H58Z')+face(99,206,27)+wheel(86,294)+wheel(239,292)+wheel(327,292)+glint(138,60));
add('tractor','트랙터','🚜','work','덜컹덜컹, 밭을 갈아요!|큰 바퀴, 작은 바퀴를 찾아봐!',
 R('ink',85,124,27,100,10)+R('leaf',145,84,177,185,20)+R('sky',167,105,133,113,18)+face(234,144,35)+
 R('teal',125,66,220,41,20)+R('leaf',37,197,244,95,29)+R('lime',53,210,67,53,12)+L('M76 220V253M98 220V253',5)+
 wheel(96,292,53)+wheel(283,273,89)+O('sun',283,273,29)+O('sky',77,86,19)+O('sky',48,46,12));
add('icevan','아이스크림 차','🍦','city','딩동! 시원한 아이스크림이에요!|딸기 맛이랑 바나나 맛이 있네!',
 R('pink',24,132,350,166,25)+R('cream',27,164,181,99,15)+
 [60,116,172].map((x,i)=>P('sand','M'+(x-20)+' 222h44l-22 43Z')+O(['berry','sun','mint'][i],x,210,21)).join('')+
 [0,1,2,3].map(i=>R(i%2?'cream':'coral',19+49*i,131,49,57,16)).join('')+
 P('sand','M82 77L125 144L161 77Z')+O('pink',121,70,43,39)+O('red',144,32,14)+
 R('sky',232,146,121,56,15)+face(295,224,32,true)+wheels(303)+glint(300,85));
add('chopper','헬리콥터','🚁','fly','두두두두, 하늘로 올라가요!|날개가 빙글빙글 돌아요!',
 L('M167 249V322M278 249V322M98 311Q100 326 126 326H317',12)+
 P('sun','M191 161L66 134L48 100L22 110L45 212L158 232Z')+O('coral',59,146,28)+
 R('grey',208,65,37,78,10)+R('teal',86,34,286,37,18)+O('sun',226,52,24)+
 O('coral',238,201,139,99)+P('sky','M236 127Q323 114 355 202H237Z')+O('sky',168,165,37)+
 face(271,239,46)+glint(67,282));
add('airship','열기구','🎈','fly','바구니 타고 둥실둥실!|구름 위에서 손을 흔들어 봐!',
 L('M133 202L157 315M267 202L243 315',8)+
 P('coral','M154 260C-26 92 97 27 200 27C303 27 426 92 246 260Z')+
 P('sun','M171 260C95 127 124 27 200 27C276 27 305 127 229 260Z',true)+
 face(200,134,54)+R('teal',142,238,116,34,16)+R('sand',137,301,126,72,20)+love(200,336,23)+
 glint(55,252)+glint(350,84,.8));

cat='job';
const animal=(kind,c,y=166,s=1,customEars)=>{
 let ears='',mark='',nose='<path class="d" d="M186 202Q184 194 200 194Q216 194 214 202Q201 223 186 202Z"/>',mouth=L('M200 211Q182 229 169 212M200 211Q218 229 231 212',4);
 if((kind==='fox'&&c==='orange')||kind==='tiger')ears='';
 else if(['fox','cat'].includes(kind))ears=flip(P(c,'M92 145Q78 38 105 61L167 112Z')+P('pink','M102 115L101 79L137 101Z',true));
 else if(kind==='rabbit')ears=flip(P(c,'M133 131C85 18 154 -18 176 113Z')+O('pink',143,70,12,32,true));
 else if(kind==='puppy')ears=flip(P('cocoa','M122 100Q70 68 48 197Q48 263 114 204L150 139Z'));
 else if(kind!=='chick')ears=flip(O(kind==='panda'?'ink':c,103,119,43)+(['monkey','bear'].includes(kind)&&s===1?'':O('pink',103,119,23,23,true)));
 if(kind==='chick'){
  ears=P('orange','M164 98Q136 42 194 68Q225 16 237 92Z');
  nose=O('orange',200,197,32,19);mouth=L('M170 196Q200 209 230 196',4)
 }
 if(kind==='panda')mark=flip(O('ink',149,168,29,35));
 if(kind==='fox')mark=P('cream','M88 177Q165 153 200 205Q235 153 312 177Q306 259 200 255Q94 259 88 177Z',true);
 if(kind==='monkey')mark=P('cream','M200 137C110 64 57 239 200 243C343 239 290 64 200 137Z',true);
 if(kind==='tiger')mark=flip(P('cocoa','M94 143L130 155L87 170Z',true));
 if(['bear','puppy','tiger'].includes(kind))mark+=O('cream',200,213,46,30,true);
 if(kind==='cat')mouth+=flip(L('M103 190L69 181M103 203L67 213',4));
 if(customEars!==undefined)ears=customEars;
 return G('translate(200 '+y+') scale('+s+') translate(-200 -166)',ears+O(c,200,168,114,87)+mark+eye(150,169,12)+eye(250,169,12)+cheeks(200,176,77)+nose+mouth)
};
const worker=(kind,fur,coat,hat,uniform,prop,back='',opts={})=>
 back+flip(O('ink',150,352,43,23))+P(coat,'M136 222Q87 246 106 338Q200 355 294 338Q313 246 264 222Z')+
 (['rabbit','fox'].includes(kind)?'':R('cream',167,238,66,93,18,true))+uniform+(kind==='rabbit'?'':animal(kind,fur,166,1,opts.ears))+hat+
 O(fur,110,288,32,30)+(opts.holding||['cat','puppy','fox','tiger','monkey'].includes(kind)?'':O(fur,290,288,32,30))+prop;
const cap=(c,edge)=>P(c,'M87 129Q87 35 200 35Q313 35 313 129Z')+
 R(edge,70,112,260,34,17);
add('firebear','소방관 곰돌이','🧑‍🚒','help','물줄기가 쏴아! 불을 꺼요!|소방관 곰돌이, 출동!',
 worker('bear','sand','red',cap('red','coral')+starAt(200,84,34),R('sun',105,295,190,28,9,true),
 G('rotate(-24 310 256)',R('grey',293,236,36,100,9)+R('blue',279,225,64,34,10))+
 P('sky','M299 212Q315 145 377 157Q354 160 341 183L374 185Q327 209 299 212Z')));
add('nursecat','간호사 야옹이','🩺','help','야옹! 따뜻하게 돌봐 줄게!|아픈 친구야, 내 손 잡아!',
 worker('cat','cream','mint',P('snow','M140 116L114 43Q200 11 286 43L260 116Z')+plus(200,75,29),
 love(200,290,28),G('rotate(13 302 283)',R('sand',255,231,98,115,15)+R('snow',267,248,74,84,10)+R('blue',280,223,49,27,10)+L('M279 278H328M279 300H316',5))));
add('pancook','요리사 판다','🧑‍🍳','make','보글보글, 따뜻한 수프야!|판다 요리사님, 잘 먹겠습니다!',
 worker('panda','snow','coral',P('snow','M114 125V100C42 85 86 0 151 42C177 3 228 3 249 42C314 0 358 85 286 100V125Z')+
 R('cream',111,99,178,32,10)+L('M157 96V74M244 96V74',4),
 '',P('teal','M113 309L287 309Q278 376 200 375Q122 376 113 309Z')+O('sun',200,309,88,24)+O('leaf',166,305,14)+O('orange',224,311,16)+
 G('rotate(24 304 273)',R('cocoa',292,237,25,97,8)+O('sand',304,222,28,39))));
add('spacebun','우주인 토끼','🧑‍🚀','explore','달 위에서 깡충깡충!|별 하나를 살포시 잡았어!',
 worker('rabbit','snow','blue',O('snow',200,150,134,130)+O('sky',200,150,115,110)+animal('rabbit','snow',162,.76)+flip(R('orange',41,136,32,58,15)),
 R('grey',142,279,116,56,16)+O('red',173,307,13)+R('teal',198,294,42,23,6),
 starAt(313,271,45)+glint(48,63,.7)+glint(354,95,.75)));
add('paintpuppy','화가 강아지','🧑‍🎨','make','붓 끝으로 콕콕!|어떤 색을 섞어 볼까?',
 worker('puppy','cream','sky',G('rotate(-10 191 86)',O('mint',188,78,116,46)+R('teal',103,101,168,27,11)),
 love(200,281,21),G('rotate(-22 94 282)',R('sand',81,224,26,127,11)+R('grey',75,222,39,34,6)+P('berry','M77 223Q51 194 98 152Q95 183 111 195Q122 217 104 223Z'))+
 G('rotate(-17 301 308)',O('sand',294,304,76,52)+O('red',251,288,14)+O('sun',291,280,14)+O('blue',333,293,14)+O('snow',305,325,12))));
add('farmerfox','농부 여우','🧑‍🌾','make','밭에서 당근을 쏙 뽑았어!|물도 주고, 햇살도 듬뿍!',
 worker('fox','orange','leaf',O('sun',200,97,159,39)+P('sand','M102 96Q117 20 200 25Q283 20 298 96Z')+R('coral',99,76,202,29,10),R('teal',147,265,106,76,15)+L('M166 302H233',4),
 G('rotate(18 303 292)',P('leaf','M285 254Q209 191 286 217Q284 153 318 208Q387 178 318 257Z')+P('orange','M260 266Q276 222 329 252Q355 272 297 360Q273 348 260 266Z')+L('M268 281H293M309 304H322',4))));
add('pilotcat','조종사 호랑이','🧑‍✈️','explore','안전띠 딸깍! 출발할까요?|구름 사이로 비행기가 슈웅!',
 worker('tiger','orange','sea',P('blue','M105 113Q36 52 125 43L200 26L275 43Q364 52 295 113Z')+O('ink',200,114,112,23)+starAt(200,75,31),
 P('sun','M199 245L221 301L200 331L179 301Z'),G('translate(294 295) rotate(-18)',P('sky','M-75 11L-23 -8L-16 -51Q0 -88 16 -51L23 -8L75 11V29L16 20L12 50L32 64H-32L-12 50L-16 20L-75 29Z')+O('blue',0,-28,11,13))));
add('builder','건축가 원숭이','🦺','make','블록을 차곡차곡 올려요!|튼튼한 집을 지었네!',
 worker('monkey','cocoa','orange',cap('sun','orange')+R('sun',178,28,44,84,14),R('sun',104,304,192,24,9,true),
 R('coral',236,281,64,71,8)+R('blue',300,281,64,71,8)+P('sun','M224 278L298 212L376 278Z')+O('sky',298,256,14)));

cat='animal';
const paws=(c)=>flip(O(c,125,262,33,29));
add('bamboo','아기 레서판다','🐾','forest','폭신폭신한 꼬리를 안았어!|레서판다가 빼꼼!',
 G('rotate(24 293 252)',O('coral',296,262,55,113)+R('cream',247,199,101,40,13,true)+R('cream',244,281,103,42,15,true))+
 G('translate(-38 15) scale(.94)',tummy('coral')+feet('cocoa')+animal('fox','coral')+flip(O('cream',148,131,18,12,true))+paws('coral')+love(200,294,33))+glint(335,79));
add('bunnycarrot','당근 토끼','🐇','home','아삭아삭, 당근이 달콤해!|귀를 쫑긋! 누구 소리지?',
 tummy('pink',null)+feet('pink')+animal('rabbit','snow',166,.99)+
 G('rotate(14 210 286)',P('leaf','M176 265Q144 221 192 239Q197 214 226 239Q279 223 230 265Z')+
 P('orange','M142 276Q200 227 258 276Q236 350 200 370Q164 350 142 276Z')+L('M156 291H187M214 322H229',4))+
 paws('snow')+glint(53,107,.85)+love(328,68,19));
add('milky','젖소','🐄','farm','음메! 얼룩무늬가 몇 개일까?|딸랑딸랑, 목에 방울이 있어!',
 tummy('snow',null)+feet('ink')+flip(O('pink',72,138,48,29)+P('sun','M117 113Q79 66 138 36Q130 77 170 92Z'))+
 O('snow',200,170,123,104)+P('cocoa','M79 161Q99 50 203 66Q217 104 167 111Q155 193 79 161Z',true)+
 eye(143,158,12)+eye(257,158,12)+cheeks(200,165,85)+O('pink',200,220,81,48)+
 L('M166 208v8m68 -8v8M184 232Q200 251 216 232')+R('red',131,266,138,29,14)+O('sun',200,311,29)+L('M183 320H217M200 321V337'));
add('wool','아기 양','🐑','farm','메에, 보송보송한 털이야!|풀밭에서 폴짝 뛰어요!',
 tummy('cream','snow')+feet('sand')+flip(O('sand',65,177,41,27))+
 O('cream',200,173,122,110)+O('sand',200,184,104,82)+face(200,181,44)+
 P('snow','M94 130C41 101 84 36 130 56Q151 14 195 41C242 8 265 47 272 59C331 38 355 125 295 137Q274 166 235 135Q207 169 173 137Q134 169 94 130Z')+
 L('M160 98Q153 61 200 72C246 80 204 130 188 101',4)+paws('cream')+starAt(200,307,32));
add('pony','조랑말','🐴','farm','따각따각, 발굽 소리!|바람에 갈기가 살랑살랑!',
 P('lilac','M240 257Q345 186 371 317Q330 298 328 340Q288 314 280 271Z')+
 tummy('sand')+feet('cocoa')+flip(P('sand','M107 117Q77 -4 147 54L176 99Z')+O('pink',132,78,14,23,true))+
 O('sand',200,168,120,107)+O('cream',200,223,80,55)+eye(139,159,11)+eye(261,159,11)+cheeks(200,164,88)+
 L('M166 213v7m68 -7v7M180 239Q201 257 219 239')+P('lilac','M120 108Q197 4 299 116Q246 101 218 131L208 108Q167 143 120 108Z')+
 love(200,311,24));
add('hippo','하마','🦛','wild','쩌억! 커다란 입을 벌렸어!|하마가 물에 풍덩!',
 tummy('lilac','pink')+flip(O('lilac',114,94,36)+O('pink',114,94,20,20,true))+
 O('lilac',200,180,124,99)+eye(147,139,12)+eye(253,139,12)+
 O('purple',200,238,101,71)+R('snow',144,248,34,42,10)+R('snow',222,248,34,42,10)+
 O('pink',200,206,133,55)+flip(O('lilac',135,205,17,22,true))+L('M184 234Q200 246 216 234')+
 P('sky','M22 310Q64 275 112 310T200 310T288 310T378 310L357 349Q316 384 276 349T197 349T118 349Q79 378 39 347Z')+O('sky',49,98,18)+O('sky',329,49,22));
add('rhino','코뿔소','🦏','wild','코 위에 뿔이 뾰족!|쿵쿵, 씩씩하게 걸어요!',
 tummy('grey','sky')+feet('blue')+flip(P('grey','M100 132Q11 112 49 47Q120 46 138 100Z')+O('pink',81,89,21,19,true))+
 O('grey',200,171,133,105)+O('sky',200,228,91,53)+eye(138,157,12)+eye(262,157,12)+cheeks(200,163,96)+
 P('cream','M165 197Q213 167 203 100Q261 171 229 208Q194 221 165 197Z')+L('M146 224v6m107 -6v6M180 246Q200 264 220 246')+paws('grey')+starAt(200,315,28));
add('walnut','다람쥐','🐿️','forest','도토리를 꼬옥 안았어요!|꼬리가 빙글 말렸네!',
 P('orange','M175 264Q213 214 248 273Q306 250 242 161C150 6 401 -6 373 135Q347 222 288 162Q415 312 284 354Q190 390 175 264Z')+
 L('M288 162Q239 97 313 83Q339 87 325 111',6)+G('translate(-24 79) scale(.78)',tummy('sand',null)+feet('orange')+animal('bear','orange')+
 O('cocoa',200,303,62,67)+R('sand',126,240,148,52,23)+R('cocoa',187,229,26,22,8)+paws('sand'))+glint(64,87));
add('hammy','햄스터','🐹','home','볼이 빵빵, 해바라기 씨가 쏙!|작은 손을 모아 볼까?',
 tummy('sand',null)+feet('pink')+animal('bear','sand',157,1.09)+
 P('cream','M143 299Q145 253 200 241Q255 253 257 299L200 361Z')+L('M200 250V344',4)+paws('cream')+love(65,61)+love(330,85,24));
add('roo','캥거루','🦘','wild','주머니에서 아기가 빼꼼!|엄마랑 아기랑 깡충깡충!',
 tail('sand')+tummy('sand',null)+feet('cocoa')+animal('rabbit','sand',127,.75)+
 G('translate(0 4)',animal('bear','sand',224,.57))+P('cream','M119 262Q200 309 281 262Q274 364 200 355Q126 364 119 262Z')+paws('sand')+love(200,319,18)+glint(60,115));
// 기존 식별자와 칸 번호는 유지하고, 관련 주제에서도 찾을 수 있게 한다.
FOLDERS.splice(2,0,{k:'friends',name:'병원놀이',emo:'🩺'},{k:'dinos',name:'공룡',emo:'🦕'},{k:'job',name:'직업',emo:'🧑‍🚒'});
const tags={dino:'dinos',doc:'job'};
const hospital=['mong','pupu','doc','bag','band','scope','nursecat','medvan'];
for(const d of D){
 d.topics=[d.cat,tags[d.id],hospital.includes(d.id)?'friends':null].filter(Boolean);
}
return {P,O,R,L,G,flip,pair,face,eye,cheeks,love,glint,gem,starAt,plus,wheel,beacon,animal,feet,tummy,worker,colors};
})();

// 색칠놀이와 그림자 놀이가 같은 세부 묶음을 사용한다.
const bookTopics=(()=>{
const featured={
 dinos:['trio','#daf4c4','#a2cc92'],ride:['patrol','#cdefff','#93c7e3'],
 job:['firebear','#ffe2bd','#f2bb8d'],animal:['bunnycarrot','#ffdae6','#eeb3ca']
};
const subtopics={
 ride:[['city','🚕','씽씽','car bus train'],['help','🚑','출동','fire'],['work','🚜','일하는 차','truck'],['fly','🚁','하늘·물','rocket sailboat airplane sub']],
 job:[['help','🩺','도와줘요','doc'],['make','🧑‍🍳','만들어요',''],['explore','🚀','날아요','']],
 animal:[['home','🐱','집','cat catface catyarn dog dogface dogrun dogsleep rabbit rabbitface'],['farm','🐮','농장','chick duck pig'],['forest','🐿️','숲','fox owl hedgehog bear bearface'],['wild','🐘','동물원','elephant giraffe lion polarbear panda koala koko penguin penguinbaby penguinfish'],['little','🐞','작은 친구','bee butterfly ladybug snail frog turtle bongi'],['buddy','👾','친구','dino mong pupu doc']]
};
return {featured,subtopics};
})();
