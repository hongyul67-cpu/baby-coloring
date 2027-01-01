// 새 도안은 그림 식별자와 주제를 유지한다. 배경은 놀이나 그림자에 들어가지 않는다.
const bookArt=(()=>{
 const {P,O,R,L,G,flip,pair,face,eye,cheeks,love,glint,gem,starAt,plus,wheel,beacon,animal,feet,tummy,worker}=drawingKit;
 const at=(x,y,svg,s=1,r=0)=>G('translate('+x+' '+y+') rotate('+r+') scale('+s+')',svg);
 const turn=(deg,svg,x=200,y=200)=>G('rotate('+deg+' '+x+' '+y+')',svg);
 const dot=(x,y,r=13,c='cream')=>O(c,x,y,r,r,true);
 const seed=(x,y)=>at(x,y,P('leaf','M0 0Q-53-5-40-31Q-8-37 0 0Q9-47 40-33Q55-4 0 0Z'));
 const ribbon=(x,y,c='berry',s=1)=>at(x,y,P(c,'M0 0C-60-60-69 53-4 12C50 53 62-55 0 0Z')+O('sun',0,6,15),s,-12);
 const bloom=(x,y,s=1,c='pink')=>at(x,y,P(c,'M0-20C-41-60-66-6-30 4C-70 30-13 66 0 30C23 66 69 28 30 4C66-16 33-58 0-20Z')+O('sun',0,4,17),s);
 const spot=(x,y,r=11)=>'<circle class="d" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 const spark=(x,y)=>at(x,y,glint(0,0,.81));
 const snoot=(y=203)=>at(200,y,'<path class="d" d="M-15-3 Q0-13 15-3Q17 5 0 13Q-17 5-15-3"/>'+L('M0 11Q-17 28-29 13M0 11Q17 29 29 13',4));
 const grin=(x,y)=>at(x,y,P('berry','M-28 0Q0 7 28 0C22 45-22 45-28 0Z'));
 const wink=(x,y)=>at(x,y,L('M-13 4Q0-12 13 4',6));
 const fluff=(x,y,g=48,nap=false)=>pair(i=>nap?wink(x+i*g,y):eye(x+i*g,y,13))+cheeks(x,y+22,g+22);
 const ovalHead=c=>P(c,'M200 87C286 81 314 133 313 161C359 253 258 268 200 267C99 271 56 219 87 165Q95 81 200 87Z');
 const arms=c=>flip(P(c,'M122 236C65 239 80 325 130 310Q173 289 122 236Z'));
 const pads=c=>flip(O(c,131,332,51,43)+O('pink',131,342,20,16,true)+L('M111 319l-4-6m24 2v-7m19 11l5-6',4));
 const baggy=(c,b='cream')=>P(c,'M128 208Q62 281 126 351Q198 379 274 351Q331 284 272 208Z')+O(b,200,303,61,49,true);
 const sitting=(c,head,toy='',back='',tilt=0)=>back+baggy(c)+pads(c)+turn(tilt,head,200,171)+arms(c)+toy;
 const tail=(c)=>P(c,'M264 317C385 333 279 217 353 196C400 191 407 385 261 350Z');
 const bow=ribbon(200,265);
 const drawings={};
 function put(id,svg){drawings[id]=svg}
 function pet(k,c,nap=false){
  const kitty=k==='cat',bun=k==='rabbit',dog=k==='dog';
  let ears=kitty?flip(P(c,'M86 167Q43 7 154 86L182 111Z')+P('pink','M100 132L93 83Q108 76 143 109Z',true))
   :bun?flip(P(c,'M128 128C41 15 139-39 175 103Z')+P('pink','M133 98Q89 19 129 47Q156 64 154 109Z',true))
   :dog?flip(P('cocoa','M129 115C80 8 7 172 44 212Q105 240 134 160Z'))
   :flip(O(k==='panda'?'ink':c,103,112,52)+O('pink',103,112,29,29,true));
  let pattern=kitty?P('orange','M135 103Q197 72 262 103Q255 144 226 116Q202 161 181 118Q147 145 135 103Z',true)+flip(L('M84 192l-33-9m36 25l-35 9',4)):
   dog?turn(-18,O('cocoa',144,161,43,48,true),144,161):
   k==='panda'?flip(turn(26,O('ink',146,172,37,45,true),146,172)):'';
  return ears+ovalHead(c)+pattern+(!kitty&&!bun?O('cream',200,214,50,33,true):'')+fluff(200,174,53,nap)+snoot();
 }
 const cat=pet('cat','sand'),pup=pet('dog','cream'),bun=pet('rabbit','snow'),bear=pet('bear','sand');
 put('cat',sitting('sand',cat,bow+starAt(200,314,26),tail('orange'),-6));
 put('catface',turn(-8,at(-45,-8,cat,1.22))+ribbon(272,101,'berry',1.06)+love(326,309,25));
 put('catyarn',tail('berry')+turn(11,cat)+L('M80 342C176 421 171 312 107 334')+O('lilac',216,300,79,76)+L('M150 263Q223 270 269 353M168 240Q241 253 282 331M141 288Q200 298 243 367M253 240L222 254')+flip(O('sand',111,282,41,34)));
 put('dog',sitting('cream',pup,starAt(200,292,39),tail('cocoa'),6));
 put('dogface',at(-12,-33,turn(6,pup),1.07)+P('coral','M185 209Q201 268 215 209Z')+ribbon(200,293,'blue',1.5)+spark(343,73));
 put('dogrun',P('sand','M282 177Q341 191 354 129C407 168 349 236 284 218Z')+P('cream','M167 186C246 159 313 172 329 226C368 251 381 277 361 298Q330 314 285 268Q241 302 158 302Q67 367 39 320Q27 284 118 273Z')+at(-4,2,turn(-12,pup),.79)+P('sky','M207 180Q292 172 298 257L224 292L186 280Z')+starAt(251,228,26)+ribbon(168,220,'blue')+L('M300 330h64m-34 21h31M63 297l12 17M348 270l-9 12')+love(294,78));
 put('dogsleep',P('sky','M33 296C-6 218 104 210 176 255C266 193 414 236 364 312Q232 392 33 296Z')+O('sand',256,215,111,83)+at(4,66,turn(-11,pet('dog','cream',true)),.78)+O('cream',127,284,43,25)+O('cream',207,282,43,26)+L('M243 103h34l-34 31h38m12-88h47l-47 40h52',7)+spark(115,66));
 put('rabbit',sitting('snow',bun,love(200,300,38),'',-6)+bloom(284,108,.69));
 put('rabbitface',at(-20,13,turn(7,bun),1.1)+ribbon(197,329,'lilac',1.21)+spark(51,127));
 put('bear',sitting('sand',bear,P('orange','M152 279H248Q288 361 200 363Q112 361 152 279Z')+R('sun',145,268,110,30,14)+love(200,321),'' ,-4));
 put('bearface',at(-29,16,turn(6,bear),1.15)+bloom(282,127,.72)+love(77,331));
 put('polarbear',sitting('snow',pet('bear','snow'),P('blue','M197 271L224 360L265 342L239 254Z')+R('sky',102,244,192,48,24)+starAt(216,266,22), '',4)+spark(51,78));
 put('panda',sitting('ink',pet('panda','snow'),turn(28,R('leaf',184,259,34,117,14)+L('M184 299h34m-34 40h34'),200,309),'',-7)+seed(298,108));
 put('fox',P('orange','M256 319Q292 186 356 149Q420 343 270 349Z')+P('cream','M298 219L357 150L377 242L341 220L320 251Z',true)+baggy('orange')+pads('cocoa')+flip(P('orange','M74 169Q50 10 95 33L180 118Z')+P('pink','M96 134L87 69L138 111Z',true))+animal('fox','orange',181,1.07)+ribbon(196,279,'mint'));
 put('koala',sitting('grey',flip(O('grey',83,144,64)+O('cream',83,144,42,42,true))+ovalHead('grey')+fluff(200,172,59)+O('ink',200,196,25,33)+L('M185 235q15 17 30 0'),bloom(198,300,.78),'',-5));
 put('koko',sitting('sky',flip(O('sky',93,134,66)+O('pink',93,134,39,39,true))+ovalHead('sky')+eye(144,171,15)+wink(258,171)+cheeks(200,194,76)+O('ink',200,187,26,31)+grin(200,221),starAt(200,299,39),'',6)+starAt(131,78,36));
 put('lion',sitting('sun',P('orange','M200 47C260-7 290 71 288 79Q380 52 350 148Q419 205 320 233Q309 299 240 263Q201 331 157 269Q70 306 78 229Q-15 195 51 142Q21 55 111 78Q126 0 200 47Z')+at(13,11,pet('bear','sun'),.93),bow,'',3));
 put('pig',sitting('pink',flip(P('berry','M101 145Q7 51 121 72L163 116Z'))+ovalHead('pink')+fluff(200,175,64)+O('coral',200,204,48,32)+spot(184,205,7)+spot(216,205,7)+L('M184 243Q200 256 216 243'),bloom(207,309,.72,'sun'),L('M278 284Q376 260 344 215C313 173 293 254 378 223'),-3));
 put('elephant',flip(P('blue','M107 111C7 6-31 309 133 247L179 156Z')+P('pink','M86 140C23 87 22 247 102 216Z',true))+baggy('sky')+pads('blue')+ovalHead('sky')+fluff(200,170,64)+P('sky','M175 192C160 355 296 338 302 264C306 235 266 226 259 253Q228 288 225 193')+L('M178 224l25-3m-20 28l21-7m-11 35l18-11',4)+bloom(284,99,.65,'sun')+love(213,48));
 put('giraffe',P('sun','M138 364Q176 204 134 150L266 171Q241 258 294 364Q217 393 138 364Z')+P('orange','M165 301Q226 323 151 351Z',true)+P('orange','M261 258Q209 273 271 310Z',true)+turn(-8,flip(P('sun','M109 133Q-1 134 38 81Q88 76 138 107Z')+R('orange',135,40,29,99,14)+O('cocoa',149,46,25))+ovalHead('sun')+fluff(200,166,59)+O('cream',200,230,91,51)+spot(163,218,6)+spot(237,218,6)+L('M181 244q19 18 38 0'))+ribbon(196,309,'mint'));
 put('hedgehog',P('cocoa','M42 296Q4 251 36 224Q-3 167 56 155Q43 82 110 97Q130 30 181 65Q224 6 259 73Q341 49 322 127Q392 148 339 209L267 330Z')+P('cream','M75 273Q219 245 209 152Q276 77 313 206L367 238Q366 331 191 340Q77 337 75 273Z')+O('sand',211,177,29)+eye(273,223,15)+O('pink',254,253,23,14,true)+spot(363,236,17)+L('M305 263q19 17 36-2M76 153l18-13 10 21m29-57l14 17 16-21m-48 121l19-24 19 18')+flip(O('sand',134,340,38,25))+bloom(127,98,.59));


 const wings=c=>flip(P(c,'M123 215C30 198 51 332 113 305Q148 270 123 215Z'));
 function bird(c,yellow=false,small=false){
  const hc=small?'grey':c;
  return flip(O('orange',142,346,60,27))+wings(hc)+P(hc,'M199 66Q319 59 305 189C328 261 304 345 200 348Q57 355 93 186Q74 72 199 66Z')+
   (!yellow?P('cream','M200 149C281 59 320 219 269 244Q321 340 200 343Q78 345 130 242C73 211 121 61 200 149Z',true):'')+
   fluff(200,184,56)+P('orange','M162 208Q200 170 238 208Q200 254 162 208Z')+L('M166 208q34 8 68 0',4)
 }
 put('chick',bird('sun',true)+P('sun','M151 86Q110 15 174 50Q189 1 210 58Q287 26 236 78')+ribbon(200,265,'mint'));
 put('penguin',bird('sea')+ribbon(200,263,'coral',1.17)+spark(57,67));
 put('penguinbaby',at(26,53,bird('grey',false,true),.87)+P('berry','M97 149Q122 38 239 70Q289 73 303 140Z')+O('cream',222,57,31)+R('pink',86,122,230,47,23)+love(124,143));
 const fry=at(0,0,P('orange','M-50 0Q-16-50 32-12L64-30L60 34L30 14Q-9 50-50 0Z')+spot(-19,-4,6));
 put('penguinfish',bird('ink')+at(200,282,fry,1.12,-8)+flip(O('ink',122,267,30,24)));
 put('duck',P('sun','M148 193C51 55 300-21 323 135Q329 187 289 203C379 348 73 398 31 198Q99 232 148 193Z')+P('orange','M267 143Q385 116 361 172Q321 204 267 178Z')+eye(217,131,15)+O('pink',209,161,23,15,true)+P('cream','M110 242Q174 193 215 239C225 280 151 327 110 242Z')+L('M297 166l57-4')+bloom(167,78,.67));
 put('owl',wings('cocoa')+flip(O('orange',153,338,36,24))+P('sand','M66 75L143 104Q206 86 257 104L334 75Q315 167 319 212Q335 344 200 346Q63 344 81 195Z')+O('cream',200,269,81,69,true)+flip(O('cream',145,175,67)+eye(145,173,22))+cheeks(200,210,83)+P('orange','M177 208Q200 178 223 208L200 239Z')+L('M143 269q13 22 26 0m14 0q15 22 30 0m17 0q14 22 26 0M164 302q13 21 28 0m12 0q13 21 28 0')+starAt(286,95,28));
 put('frog',flip(O('leaf',90,297,59,51))+baggy('leaf')+flip(O('leaf',118,324,49,31))+P('leaf','M200 103C94 38 44 133 74 171Q8 278 200 268Q388 278 326 171Q342 41 200 103Z')+flip(O('cream',130,131,50)+eye(132,136,19))+cheeks(200,203,91)+grin(200,196)+P('sun','M163 98L144 42L180 61L203 23L221 61L263 40L241 99Z'));
 put('turtle',flip(turn(27,O('mint',105,301,54,41),105,301))+P('leaf','M49 273Q67 131 199 132Q339 128 351 274Q207 337 49 273Z')+P('teal','M130 274L160 191H240L270 274L200 303Z',true)+L('M130 274L59 240M270 274L341 240')+R('lime',38,267,324,43,22)+turn(-6,O('mint',201,140,107,84)+face(201,144,54))+bloom(267,79,.61));
 put('snail',L('M226 139L201 60M307 135L343 53')+O('sun',201,56,19)+O('sun',343,52,19)+P('lime','M33 289Q192 301 190 174C193 76 403 76 360 203Q336 373 90 339Q26 328 33 289Z')+face(282,163,37)+O('coral',130,217,108)+O('pink',130,217,77,77,true)+L('M131 207C106 213 135 252 165 224C203 188 139 145 99 177Q31 253 141 294')+bloom(62,146,.61));
 put('butterfly',flip(P('lilac','M182 201C28-112-54 188 84 219C-30 336 122 427 188 261Z')+P('pink','M144 168Q30 9 62 156Q87 202 151 198Z',true)+O('sky',111,278,47,41,true)+love(112,278,24))+L('M171 142Q171 68 128 55M227 142Q235 65 274 55')+O('berry',128,55,17)+O('berry',274,55,17)+O('sun',200,265,37,87)+L('M167 270h66m-60 36h54',4)+O('cream',200,179,73,67)+face(200,172,32));
 put('ladybug',L('M172 131L135 54M232 124L272 50')+flip(O('berry',138,53,18))+flip(P('red','M203 153C6 99-18 387 115 353Q175 338 197 266Z')+O('ink',104,242,27)+O('ink',132,303,20))+O('cream',200,137,98,77)+face(200,137,44)+love(200,280,27));
 const bee=(c)=>flip(O('sky',104,135,76,55))+O('sun',200,262,90,90)+P('cocoa','M110 269Q207 303 290 269L276 308Q211 334 125 306Z',true)+L('M153 100L127 52M245 100L273 52')+flip(O('cocoa',128,52,18))+O(c,200,171,115,91)+face(200,169,53)+flip(O('cocoa',115,254,28,28));
 put('bee',turn(-12,bee('sun')));
 put('bongi',bee('cream')+bloom(211,74,.98)+love(201,272,25));
 put('dino',P('mint','M55 187Q89 146 173 188C267 261 293 258 344 201Q403 149 362 269Q325 348 145 333Q33 311 55 187Z')+P('sun','M187 200Q221 142 247 214Q310 177 299 244L220 237Z')+O('lime',165,280,69,53,true)+[103,235].map(x=>R('mint',x,265,63,90,30)+L('M'+(x+23)+' 351v-13m19 13v-13')).join('')+P('mint','M175 225C283 89 154 7 80 93Q-15 160 83 206Q132 225 175 225Z')+O('cream',89,166,61,40,true)+eye(150,125,16)+spot(61,154,4)+L('M78 173q16 17 33-1')+O('pink',164,165,19,12,true)+spark(289,94));
 const uni= P('lilac','M248 292C368 154 397 277 363 310Q338 349 301 331Z')+P('pink','M240 313Q299 228 349 275Q294 282 339 338Q285 375 240 313Z')+
 baggy('snow')+flip(O('lilac',139,340,49,38))+P('pink','M160 129Q281-3 332 136Q378 184 342 218Q383 257 348 302Q334 327 295 315L229 182Z')+
 flip(P('cream','M96 153Q47 4 155 96Z'))+ovalHead('snow')+P('mint','M88 145Q130 36 260 95Q301 109 305 144Q254 160 221 123Q192 172 163 128Q123 152 88 145Z')+P('lilac','M224 101Q271 82 301 133Q293 194 244 137Z',true)+
 P('sun','M166 104L208 13Q224 4 232 101Z')+P('pink','M187 59L222 48L226 72L177 82Z',true)+fluff(200,172,60)+O('pink',200,222,68,40,true)+spot(178,209,5)+spot(222,209,5)+L('M180 228q20 21 40 0')+arms('snow')+starAt(197,300,35)+spark(42,145);
 put('unicorn',uni);
 // 고개를 갸웃한 표범. 꽃 모양 반점은 가운데가 털색으로 보이는 한 칸이다.
 const rosette=(x,y,s=1,r=0)=>at(x,y,P('ink',
  'M-7-16C-1-26 12-23 13-14C24-13 26 1 18 6C20 18 8 24 0 17C-10 25-23 14-17 5C-27-4-18-18-7-16Z M-8 0C-8 11 9 10 8 0C7-11-8-10-8 0Z',true),s,r);
 const leopardTail=P('sun','M268 309C375 334 370 226 318 222C276 219 273 158 316 136C371 107 397 163 366 170Q351 174 338 163C310 166 316 190 334 191C411 200 420 375 266 346Z')+
  P('ink','M327 131C374 115 395 165 366 170Q351 174 338 163Q341 143 327 131Z')+
  O('ink',304,190,10,13,true)+O('ink',343,211,12,9,true)+O('ink',373,259,10,14,true)+O('ink',358,309,12,10,true);
 const leopardBody=P('sun','M102 329Q79 230 160 191C246 146 348 246 308 330Q286 367 102 329Z')+
  O('cream',174,282,61,64,true)+rosette(262,238,.67,50)+
  P('sun','M230 330C204 232 317 237 319 307Q320 364 226 350Z')+rosette(273,292,.84,-38)+
  O('cream',252,342,48,20)+L('M237 360q-5-10 1-16M254 362q-4-10 1-16',4);
 const leopardLeg= P('sun','M-23-14Q-32 49-20 93H23Q31 51 23-14')+
  rosette(0,41,.62,30)+O('cream',0,94,37,22)+L('M-12 114q-5-11 1-17M8 115q-5-11 1-17',4);
 const leopardHead=flip(O('sun',116,84,45,44)+O('pink',116,84,25,24,true))+
  P('sun','M200 57C275 57 313 104 312 162C331 241 250 255 200 253C150 255 69 241 88 162C87 104 125 57 200 57Z')+
  rosette(200,94,.94,32)+flip(rosette(152,101,.62,-24)+O('ink',109,146,9,12,true)+O('ink',123,124,6,7,true))+
  flip(eye(153,158,15)+O('pink',130,187,17,11,true))+
  P('cream','M200 179C146 164 119 225 166 232Q200 255 234 232C281 225 254 164 200 179Z',true)+
  flip(L('M156 203L80 191M154 216L86 227',4)+spot(165,194,3)+spot(174,201,3))+
  snoot(195);
 put('leopard',leopardTail+leopardBody+at(124,251,leopardLeg)+at(201,251,leopardLeg)+G('translate(-39 0) rotate(-7 200 147)',leopardHead));
 // 앞발을 모으고 엎드린 아기 호랑이. 줄무늬도 한 칸씩 따로 칠한다.
 const tigerTail=P('orange','M270 295C351 304 312 180 353 166C386 154 400 210 367 259Q341 331 274 333Z')+
  P('ink','M332 206Q337 171 353 166C376 158 388 183 385 207Q360 190 332 206Z')+
  P('ink','M326 235Q353 220 377 240L367 259Q347 245 321 258Z',true)+
  P('ink','M309 278Q330 270 350 292L331 310Q323 288 294 291Z',true);
 const tigerHead=flip(O('orange',103,86,50,51)+O('pink',103,86,29,30,true))+
  P('orange','M200 48C290 48 336 116 335 194C344 279 269 300 200 300C131 300 56 279 65 194C64 116 110 48 200 48Z')+
  P('ink','M181 50Q200 47 219 50Q218 91 200 116Q182 91 181 50Z',true)+
  flip(P('ink','M126 66Q138 59 153 55Q167 79 161 103Q139 94 126 66Z',true)+
   P('ink','M70 146Q91 142 117 167Q91 174 66 165Z',true)+
   P('ink','M65 193Q88 181 112 194Q91 210 65 215Z',true))+
  P('cream','M200 209C158 177 137 228 79 231Q98 296 200 297Q302 296 321 231C263 228 242 177 200 209Z',true)+
  flip(L('M125 140Q140 129 153 136',5)+eye(144,177,15)+O('pink',121,213,18,12,true)+
   L('M123 238L53 227M126 253L63 266',4))+
  P('berry','M178 242H222Q220 270 200 270Q180 270 178 242Z')+
  flip(O('snow',176,230,32,23,true))+snoot(217);
 const tigerPaws=flip(P('orange','M90 277Q48 287 55 331Q64 367 148 357Q210 348 178 301Q152 268 90 277Z')+
  P('cream','M57 337C67 304 132 294 184 336Q174 355 132 358Q72 363 57 337Z',true)+
  L('M91 354Q87 341 93 332M132 355Q127 343 133 331',4));
 put('tiger',tigerTail+O('orange',200,288,146,58)+O('cream',200,309,85,40,true)+tigerHead+tigerPaws);
 // 늑대의 귀, 볼, 꼬리 끝과 목도리는 각각 칠할 수 있는 큰 칸으로 둔다.
 const wolfTail=P('grey','M240 308Q315 333 320 250Q318 210 350 190Q343 218 368 240C417 307 345 386 244 350Z')+
  P('cream','M320 250Q318 210 350 190Q343 218 368 240Q380 257 381 273L360 261L351 282L338 260L319 269Z');
 const wolfHead=flip(P('grey','M85 148Q44 84 67 21Q77 5 165 93Z')+
  P('pink','M97 120Q74 80 81 49Q104 62 136 101Z',true))+
  P('grey','M200 70Q291 69 311 155L332 170L315 179L338 201Q311 258 200 262Q89 258 62 201L85 179L68 170L89 155Q109 69 200 70Z')+
  P('cream','M200 200Q176 109 118 154Q105 165 99 191L76 187L95 207L76 210Q114 258 200 260Q286 258 324 210L305 207L324 187L301 191Q295 165 282 154Q224 109 200 200Z',true)+
  flip(L('M130 128Q142 119 155 125',5))+fluff(200,175,54)+
  O('snow',200,216,49,32,true)+snoot(209);
 const wolfScarf=P('red','M245 250Q300 246 323 306L294 303L284 325Q250 312 245 250Z')+
  P('red','M106 230Q200 263 294 230L285 264Q196 296 115 264Z')+O('coral',258,265,22,20);
 put('wolf',wolfTail+baggy('grey','snow')+wolfScarf+wolfHead+
  flip(P('grey','M106 270Q83 288 102 345H157Q167 306 144 285')+
   O('cream',129,347,40,26)+L('M117 369l2-13m20 13-2-13',4)));
 put('pachy',tail('blue')+baggy('blue')+pads('sky')+arms('blue')+P('mint','M99 141C58-4 347-10 299 146Z')+ovalHead('sky')+P('mint','M86 160Q198 112 311 161Q290 75 204 84Q115 86 86 160Z',true)+fluff(200,190,58)+grin(200,215)+[103,152,201,250,299].map((x,i)=>O('sun',x,140+[15,0,-5,0,15][i],24)).join('')+love(200,306,25));


 // 물속 친구들
 const fin=c=>P(c,'M248 211C348 195 359 65 373 134L352 211C397 345 333 270 248 244Z');
 const spout=P('sky','M118 97C-11 47 124-22 154 74C184-26 289 47 177 97Z');
 const swimmer=(c,detail='',top='')=>fin(c)+top+P(c,'M319 235Q307 110 180 103C44 78-13 254 82 300Q201 365 319 235Z')+
  P('cream','M49 248Q162 298 319 235Q227 345 114 318Q67 305 49 248Z',true)+detail+(c==='ink'?O('cream',130,198,78,47,true):'')+face(135,196,47)+P(c,'M211 234C259 208 300 300 241 280Q209 263 211 234Z');
 put('fish',swimmer('orange',P('snow','M195 105Q238 156 202 231L242 238Q279 135 228 113Z',true),P('sun','M130 107Q202 11 241 124Z')));
 put('whale',swimmer('blue',dot(230,174,16,'sky')+dot(262,202,10,'sky'),spout));
 put('orca',swimmer('ink',O('snow',204,149,33,21,true),P('ink','M132 123Q236-17 219 135Z')));
 put('shark',swimmer('grey',L('M235 164l-9 35m29-25l-7 30',4),P('grey','M114 114L205 32L230 138Z'))+P('snow','M109 216L118 240L129 224L145 242L160 218Z',true));
 put('dolphin',turn(-14,fin('sky')+P('blue','M122 125Q224 10 229 141Z')+P('blue','M303 247C307 45 65 67 73 186C-71 222 95 277 156 218Q226 173 303 247Z')+P('cream','M42 225Q145 211 174 183Q231 159 296 237Q219 199 156 224Q102 251 42 225Z',true)+eye(135,162,15)+O('pink',164,183,19,12,true)+P('blue','M196 206Q172 304 255 250Z'))+love(271,63));
 put('ray',P('sea','M167 214C152 356 277 376 339 321Q192 362 234 205Z')+P('blue','M201 89C261 72 307 167 380 125C363 251 310 199 242 277Q200 315 158 277C76 195 30 246 20 125Q72 148 132 111Q162 86 201 89Z')+face(200,173,54)+flip(dot(91,169,18,'sky')+dot(133,139,11,'cream'))+L('M161 237q39 28 78 0',4));
 put('puffer',fin('orange')+P('orange','M90 114L77 72L146 91L181 44L215 93L261 58L259 135Z')+O('sun',180,205,143,125)+P('cream','M46 247Q180 278 311 246Q263 334 180 330Q81 330 46 247Z',true)+dot(171,117)+dot(227,131,17)+face(162,185,60)+O('orange',278,211,38,23));
 put('octopus',Array.from({length:8},(_,i)=>turn((i-3.5)*27,P(i%2?'pink':'lilac','M169 186Q126 360 209 348Q263 342 227 293Q213 276 217 197Z'),200,200)).join('')+O('pink',200,164,128,112)+fluff(200,163,61)+O('coral',200,198,24,21)+spot(200,198,10)+ribbon(282,85,'lilac'));
 put('jellyfish',[-2,-1,0,1,2].map((i,j)=>at(200+i*52,188,P(j%2?'mint':'lilac','M-16 0Q-24 61-5 93C15 138-54 161-8 176C68 146 6 70 16 0Z'),j%2?1:.85)).join('')+
 P('pink','M48 199C43 10 363-17 353 199Q337 250 297 217Q259 259 211 222Q165 258 116 221Q70 249 48 199Z')+face(198,154,62)+dot(114,108,17)+dot(161,85)+bloom(279,88,.62,'lilac'));
 put('crab',flip([0,1,2].map(i=>at(88,233+31*i,P('orange','M0 0Q-58-12-53 33L7 18Z'))).join('')+P('coral','M109 233Q-19 132 41 81L74 135L106 77Q172 115 99 177L148 222Z')+O('snow',155,135,43)+eye(155,131,17))+O('coral',200,248,134,82)+cheeks(200,241,73)+grin(200,229)+ribbon(200,318,'blue'));
 put('shell',P('pink','M87 286C-19 230 21 150 67 158C43 99 114 75 144 115C157 35 243 35 256 115C289 71 356 105 333 158C398 148 401 242 302 286Z')+P('lilac','M145 114Q200 14 255 114L228 265H171Z',true)+L('M67 158L133 260M333 158L263 260')+O('cream',200,226,78)+face(200,212,34)+P('berry','M44 246Q200 319 356 246Q329 348 200 345Q78 349 44 246Z')+love(200,310));
 put('starfish',P('coral','M148 131Q201-66 252 131Q480 103 291 242Q382 445 200 304Q18 445 109 242Q-80 103 148 131Z')+face(200,191,56)+[[200,106],[99,174],[302,174],[133,296],[267,296]].map(([x,y])=>dot(x,y,17,'sun')).join(''));
 put('seahorse',P('orange','M130 126Q109 40 187 81Q223 12 251 89Q331 67 278 135Q344 154 280 186Q339 232 265 241L205 192Z')+P('sun','M105 151C83 39 344 36 252 208C190 308 240 370 278 314C285 275 236 358 230 294C317 208 363 386 229 374Q124 362 160 219Q18 252 55 174Z')+O('cream',186,276,42,60,true)+L('M149 253Q185 263 225 253M146 286Q193 299 227 286',4)+eye(166,133,18)+O('pink',194,164,21,14,true)+L('M90 197q25 13 43-8')+bloom(239,76,.66));

 // 간식과 자연
 const sprig=at(204,104,turn(-23,seed(0,0),0,0),1.5);
 put('apple',P('red','M200 106C-2 13 23 359 142 343Q200 328 258 343C381 358 402 15 200 106Z')+P('coral','M200 106Q168 209 204 336Q390 391 342 162Q315 53 200 106Z',true)+sprig+face(200,209,62)+glint(110,157,.72));
 put('strawberry',P('berry','M200 357C94 323-88 67 200 85C470 62 317 316 200 357Z')+P('leaf','M173 91Q95 52 98 97L153 119Q113 177 200 132Q285 179 251 117L302 88Q292 55 224 81Q209-10 173 91Z')+face(200,192,59)+[[109,163],[294,165],[143,266],[207,296],[255,259],[193,246]].map(([x,y])=>O('sun',x,y,8,13,true)).join(''));
 put('watermelon',P('leaf','M24 157Q196 115 376 157C364 410 33 410 24 157Z')+P('lime','M43 153Q200 117 357 153C322 374 67 374 43 153Z',true)+P('coral','M62 149Q200 121 338 149C307 338 98 338 62 149Z')+face(200,209,53)+[102,151,201,250,296].map((x,i)=>spot(x,165+9*(i%2),6)).join('')+spark(306,82)+love(98,78));
 put('banana',P('sun','M271 52Q301 37 324 63C308 117 402 202 300 298Q213 389 44 315Q20 301 48 279Q217 313 263 161Z')+
 P('cream','M103 274C266 215 204 62 296 77C359 90 314 248 237 279L146 310Z')+
 P('sun','M164 244C106 212 101 147 45 167C86 175 14 235 94 275Q138 296 164 244Z')+
 P('sun','M154 245Q242 204 325 266Q402 338 302 339Q311 308 259 310Q167 331 154 245Z')+
 at(262,156,face(0,0,33),.77,22)+spark(115,70));
 const scoop=(x,y,c)=>at(x,y,P(c,'M-93 0Q-98-105 0-99Q89-111 93 0Q113 49 62 31Q26 57-1 32Q-49 57-59 29Q-111 50-93 0Z'));
 put('icecream',P('sand','M101 207L187 363Q202 384 218 363L299 207Z')+L('M145 228l82 108M198 227l54 70M266 225l-88 116m33-114l-60 73',4)+scoop(200,202,'mint')+scoop(200,125,'pink')+face(200,181,38)+love(197,90,25));
 put('cake',O('lilac',200,330,170,36)+R('sand',65,160,270,163,30)+P('pink','M65 251Q203 273 335 251V300Q200 326 65 300Z',true)+P('cream','M60 159Q200 111 340 159Q362 223 298 211Q250 253 217 206Q181 235 142 210Q51 252 60 159Z')+R('blue',183,75,34,82,10)+P('sun','M201 25Q145 85 200 82Q238 84 201 25Z')+flip(O('red',118,134,31,34)+at(118,110,seed(0,0),.55))+face(200,248,48));
 put('pop',turn(17,R('sky',182,187,36,196,18)+O('pink',200,156,134)+P('cream','M79 168C49-13 379-15 321 187C299 287 89 275 137 132Q180 47 247 132C195 97 166 178 215 185C300 198 278 60 159 89Z',true)+face(202,181,66)+ribbon(205,293,'mint')));
 put('mushroom',P('cream','M146 167Q14 387 200 358Q378 370 253 164Z')+P('red','M38 189C11 143 122 34 200 40Q316 32 364 177Q367 255 200 208Q61 248 38 189Z')+O('cream',199,118,50,57)+flip(O('cream',92,165,28,34))+face(200,273,47)+bloom(287,221,.64));
 const cloud=P('snow','M58 268C-10 232 35 161 87 175C90 98 164 113 190 137C235 66 325 113 316 171C395 152 423 283 311 281Q170 300 58 268Z');
 put('raincloud',[85,155,225,295].map((x,i)=>at(x,298,P(i%2?'sky':'blue','M0 0Q-41 55 0 59Q42 54 0 0Z'))).join('')+cloud+face(205,199,64)+love(149,111));
 put('sun',Array.from({length:10},(_,i)=>turn(i*36,P(i%2?'orange':'coral','M161 98Q203-57 239 98Z'))).join('')+O('sun',200,200,126)+fluff(200,191,58)+grin(200,219));
 put('rainbow',['berry','orange','sun','mint','blue','lilac'].map((c,i)=>at(200,256,P(c,'M-177 0C-177-256 177-256 177 0L141 0C141-202-141-202-141 0Z',i>0),1-i*.141)).join('')+at(-5,190,cloud+face(200,207,57),.53)+at(191,180,cloud+face(200,207,57),.53)+love(204,274,29));
 put('moon',P('sun','M272 49C-46-8-27 435 277 343Q361 315 368 224C205 369 90 89 272 49Z')+face(126,204,38)+starAt(271,147,68)+face(271,136,22)+spark(351,65));
 put('shootingstar',P('berry','M212 142Q22 182 22 360Q82 258 273 244Z')+P('sun','M236 155Q76 193 33 334Q108 238 267 213Z',true)+starAt(254,149,138)+face(254,139,43)+spark(82,129)+spark(331,293));
 put('flower',P('leaf','M187 351Q85 352 70 256Q165 250 187 325V206H218V325Q233 254 331 252Q320 349 218 359Z')+Array.from({length:7},(_,i)=>turn(i*360/7,O(i%2?'pink':'coral',200,88,56,67),200,166)).join('')+O('sun',200,167,85)+face(200,155,34));
 put('tree',P('cocoa','M125 359Q183 272 123 150L191 225L279 130Q230 299 272 357Z')+P('leaf','M123 248Q14 280 47 176Q20 100 107 110C119 21 227 3 265 76Q361 51 353 156Q407 233 288 245Q221 305 123 248Z')+face(203,172,60)+[[99,145],[171,87],[292,120],[295,211]].map(([x,y])=>dot(x,y,23,'red')).join('')+bloom(142,350,.6));
 put('mountain',P('teal','M12 319Q54 75 116 128L239 320Z')+P('leaf','M87 329Q192 18 243 62Q308 92 383 326Z')+P('snow','M156 168Q236-61 313 167L258 139L219 187L198 145Z')+face(232,235,50)+at(9,17,cloud,.36));
 put('snowman',O('snow',200,285,111,91)+O('snow',200,156,117,94)+P('blue','M87 123Q115 1 220 55L308 113Z')+O('pink',196,47,29)+R('sky',82,95,236,39,20)+fluff(200,168,57)+P('orange','M185 205Q178 176 245 194Q218 217 185 205Z')+R('coral',100,225,200,43,19)+turn(-17,R('berry',216,248,47,89,18))+starAt(177,305,29));
 put('balloon',L('M200 278C296 352 85 300 164 385')+P('coral','M200 293C-76 173 109-85 286 63Q421 182 200 293Z')+P('pink','M200 292Q113 156 201 28C326 28 335 193 200 292Z',true)+fluff(200,158,56)+grin(200,184)+ribbon(202,295,'mint')+spark(48,228));


 // 탈것
 const tires=wheel(104,293,46)+wheel(299,293,46);
 put('car',P('coral','M51 200Q86 184 110 114Q146 36 261 92Q292 111 316 181Q395 190 376 275Q351 311 40 286Q3 251 51 200Z')+P('sky','M115 177Q158 24 279 177Z')+P('mint','M204 102Q243 110 279 177H204Z',true)+face(191,221,50)+flip(O('sun',70,223,22,17))+tires+love(309,101));
 const glass=(x,y,w,h)=>R('sky',x,y,w,h,19)+L('M'+(x+12)+' '+(y+26)+'l13-12',4);
 put('bus',P('sun','M37 260V135Q36 71 109 71H274Q341 66 357 158L374 261Q367 312 34 282Z')+glass(59,108,73,84)+glass(146,108,73,84)+P('sky','M238 108Q328 73 333 192H238Z')+face(211,226,43)+tires+starAt(76,225,22)+R('orange',142,49,120,40,17));
 const lorry=c=>P(c,'M215 123Q322 90 342 189Q380 201 373 276L214 284Z')+P('sky','M249 151Q307 117 317 196H248Z')+face(289,222,37)+R('grey',30,264,342,37,16)+wheel(100,295)+wheel(284,295);
 put('truck',P('sun','M25 122L220 75L198 259L83 259Z')+P('orange','M9 97L222 44L229 85L21 143Z')+L('M94 158L117 217M152 142L166 208',10)+lorry('teal'));
 put('fire',R('red',33,136,200,130,18)+O('cream',121,207,47)+L('M124 207q20-28 24 0q-12 44-53 10Q69 163 149 167')+turn(-9,R('grey',32,76,222,50,12)+L('M69 79v44m43-44v44m43-44v44m43-44v44'),147,100)+beacon(278,89)+lorry('red'));
 put('train',R('teal',47,87,149,191,32)+glass(76,115,91,72)+R('sun',24,57,196,48,19)+R('ink',253,97,54,85,17)+R('grey',236,81,88,38,15)+P('coral','M162 277L163 174Q184 127 287 152Q351 158 357 264Z')+face(259,202,47)+starAt(105,229,30)+R('orange',33,255,335,39,17)+wheel(113,295,60)+wheel(232,303,42)+wheel(331,303,42)+love(299,42));
 put('airplane',turn(-15,P('sea','M170 211Q80 7 175 66L287 166Z')+P('snow','M97 182L44 83Q3 75 32 197Q31 261 205 269C462 294 402 89 251 141Z')+O('blue',123,209,19)+O('blue',183,193,19)+face(289,193,40)+P('blue','M178 243Q54 406 188 353L288 250Z')+starAt(63,152,23)));
 put('rocket',turn(22,flip(P('coral','M162 182Q68 191 82 334L181 273Z'))+P('orange','M149 281Q143 330 200 380Q257 330 251 281Z')+P('sun','M172 282L200 350L228 282Z',true)+P('snow','M135 282Q78 123 200 26Q322 123 265 282Z')+P('coral','M135 111Q171 44 200 26Q243 59 266 111Z')+O('sky',200,185,61)+face(200,178,26)+R('blue',132,262,136,32,14)));
 put('sub',P('orange','M24 158Q82 170 67 221Q80 281 20 300L32 224Z')+R('teal',128,114,158,98,26)+R('sun',179,59,43,78,16)+R('orange',167,49,94,45,20)+P('sun','M41 224C60 69 392 83 373 247Q345 358 125 300Q38 293 41 224Z')+O('blue',118,222,43)+O('sky',118,222,29)+face(264,213,46)+dot(299,67,19,'sky'));
 put('sailboat',R('cocoa',184,49,25,228)+P('red','M198 31L297 61L198 92Z')+P('sky','M162 85Q41 160 36 236H162Z')+P('cream','M223 102L351 236H222Q251 170 223 102Z')+starAt(115,187,33)+P('orange','M25 253Q191 273 375 253Q352 371 179 356Q57 363 25 253Z')+face(204,294,46));
 put('house',R('cocoa',254,74,62,99,11)+R('cream',71,149,258,207,31)+P('coral','M30 169Q184-7 228 46L373 167Q395 224 314 193L199 105L77 204Q3 228 30 169Z')+love(201,111,24)+P('mint','M146 355V271Q198 192 254 271V355Z')+face(200,287,27)+flip(glass(83,214,52,67))+bloom(94,336,.64)+bloom(297,335,.61,'sun'));

 // 가족과 병원
 function person(k,coat){
  const baby=k==='baby',young=k==='mom'||k==='dad',grey=k==='grandma'||k==='grandpa';
  const hair=grey?'grey':'cocoa';
  const back=k==='mom'?P('cocoa','M83 296Q16 54 193 58Q380 43 333 297Z'):k==='grandma'?O('grey',211,62,55,42):'';
  const fringe=baby?L('M170 89C160 34 239 23 214 65Q193 89 186 52'):
    P(hair,'M78 167C53 6 338 12 322 165Q279 153 261 100Q216 164 185 106Q116 145 78 167Z');
  const details=grey?flip(O('sky',143,172,37,31,true))+L('M181 172h38')+L('M116 150l28-9m113 0l27 9',4):'';
  return back+P(coat,'M84 357Q78 243 199 233Q323 234 317 357Z')+flip(O('cream',100,319,36,33))+
   flip(O('cream',85,191,28,29))+ovalHead('cream')+fringe+details+fluff(200,180,55)+
   (baby?O('mint',200,221,30)+O('sun',200,225,16):grin(200,204))+
   (k==='mom'?bloom(290,98,.66)+love(194,305,34):k==='grandma'?bloom(205,312,.75,'lilac'):baby?starAt(200,307,36):ribbon(200,280,k==='dad'?'berry':'blue',1.1))
 }
 for(const [k,c] of Object.entries({mom:'pink',dad:'sky',baby:'sun',grandma:'lilac',grandpa:'mint'}))put(k,person(k,c));
 put('family',at(-19,36,person('mom','pink'),.66,-4)+at(163,13,person('dad','sky'),.68,4)+at(87,162,person('baby','sun'),.57)+love(195,52,24));
 put('mong',P('mint','M93 330Q10 270 92 196C23 5 374 5 310 191Q391 294 290 342Q204 382 93 330Z')+flip(P('berry','M100 113Q29 11 94 61L151 94Z'))+O('snow',200,151,87,81)+eye(200,155,47)+cheeks(200,207,100)+O('lime',200,298,71,56,true)+love(200,291,37)+arms('mint')+flip(O('teal',123,348,49,29))+L('M181 235q19 20 38 0'));
 put('pupu',flip(P('purple','M106 133Q46 79 112 25Q120 78 176 89Z')+L('M79 93l47-24'))+baggy('lilac')+pads('purple')+ovalHead('lilac')+fluff(200,158,63)+grin(200,188)+arms('lilac')+starAt(200,303,43));
 put('doc',P('snow','M88 347Q98 205 201 208Q322 222 311 346Z')+at(22,8,bun,.89)+R('mint',126,64,148,56,23)+plus(201,92,22)+L('M149 244Q148 331 184 310Q214 304 230 242',8)+O('blue',219,304,26)+flip(O('cream',110,304,31,33))+love(261,284));
 put('bag',R('teal',125,64,150,117,43)+R('cream',157,94,86,62,23)+R('mint',41,134,318,190,51)+P('teal','M41 209Q188 266 359 209V184Q350 127 297 135H98Q37 127 41 209Z')+O('snow',200,180,53)+plus(200,180,35)+face(200,264,63));
 put('band',turn(-31,R('sand',18,127,364,146,71)+R('cream',115,124,170,151,35)+face(200,205,39)+love(198,161)+flip(dot(77,172,13)+dot(60,215,12)+dot(90,236,11))));
 put('scope',L('M93 89Q19 228 144 234Q246 231 202 89M144 233C98 404 368 389 310 211',24)+P('teal','M79 82Q23 239 145 246Q253 242 217 80L192 92Q225 222 145 220Q50 212 104 93Z')+O('pink',100,73,27)+O('pink',202,73,27)+O('blue',293,165,78)+O('cream',293,165,61)+face(293,153,26)+love(232,345));

 const classic=new URLSearchParams(location.search).has('classic');
 const sharedPage=location.pathname.endsWith('play.html');
 const clinic=sharedPage&&['clinic',''].includes(new URLSearchParams(location.search).get('game')||'');
 if(!classic&&!clinic){
  for(const d of D){
   if(!drawings[d.id])continue;
   d.oldSvg=d.svg;d.svg=drawings[d.id];d.redrawn=true
  }
  for(const [id,name,emo,cat,group,cues] of [
   ['unicorn','무지개 유니콘','🦄','animal','forest',['이마에 반짝이는 뿔이 하나!','알록달록 갈기가 찰랑찰랑!']],
   ['pachy','파키케팔로사우루스','🦕','dinos','dino',['동글동글 튼튼한 머리야!','머리띠처럼 볼록볼록해!']]
  ])D.push({id,name,emo,cat,group,cues,topics:[cat],edition:2,fresh:true,svg:drawings[id]});
  // 새 직업의 도구, 모자, 옷은 각각 독립된 색칠 칸이다.
  const visor=(main,trim)=>P(main,'M93 115C84 10 292 10 308 107L275 128Q205 93 93 115Z')+P(trim,'M94 110Q200 76 304 105C345 113 292 154 227 126Q170 105 94 132Z');
  const pin=(x,y)=>at(x,y,O('snow',0,0,32)+flipPaw(),.94);
  function flipPaw(){return O('coral',0,9,16,11,true)+L('M-15 -7v-2M0 -12v-3M15 -7v-2',8)}
  const badge=(x,y)=>P('sun','M'+x+' '+(y-25)+'q14 12 29 9q4 36 -29 48q-33 -12 -29 -48q15 3 29 -9Z');
  const neck=ribbon(198,272,'berry',.88);
  const jobEars={
   cat:flip(P('cream','M93 112Q46 -7 95 31L151 94Z')+P('pink','M87 75L78 38L117 75Z',true)),
   chick:''
  };
  const dress=(kind,...args)=>worker(kind,...args,'',{holding:true,ears:jobEars[kind]});
  const careers=[
   ['stylist','미용사 야옹이','✂️','town','싹둑싹둑! 어떤 머리로 해 줄까?','폭신폭신 구름 머리가 됐어!',
    dress('cat','cream','lilac',
     P('pink','M107 123C63 85 110 48 137 67C127 13 186 12 199 46C231 4 281 33 266 69C331 47 331 130 284 126Q230 101 196 128Q164 149 107 123Z')+ribbon(258,76,'berry',.92),
     neck,
     at(318,282,P('sky','M-16 11Q-74 -82 -53 -87Q-26 -82 18 7Z')+P('grey','M-23 4Q12 -100 39 -88Q53 -64 6 20Z')+O('pink',-28,30,28)+O('mint',29,30,28)+O('snow',-28,30,13,13,true)+O('snow',29,30,13,13,true)+O('sun',0,-4,13),.89,16)+glint(54,86,.88))],
   ['rescuer','동물 구조대원 멍멍이','🛟','help','구명 튜브를 꼭 잡아!','동물 친구를 구하러 출발!',
    dress('puppy','sand','orange',
     P('coral','M86 118Q78 31 200 31Q322 31 314 118Z')+R('orange',65,105,270,32,15)+pin(200,75),
     R('sun',126,276,133,33,14),
     at(300,285,O('snow',0,0,71)+pair(k=>at(0,0,P('coral','M-26 -66Q0 -76 26 -66L12 -31H-12Z',true)+P('coral','M66 -26Q76 0 66 26L31 12V-12Z',true),1,k*90-45))+O('sky',0,0,32))+glint(365,158))],
   ['keeper','공룡 사육사 곰돌이','🥚','help','알에서 누가 나올까?','아기 공룡아, 밥 먹자!',
    dress('bear','sand','teal',
     P('sand','M103 107Q124 11 172 37Q204 18 225 37Q288 16 296 112Z')+R('leaf',107,78,186,34,12)+P('cream','M58 119Q53 82 122 102Q199 114 283 98C351 79 380 145 268 132Q184 117 123 134Q64 147 58 119Z')+seed(230,85),
     O('orange',200,291,23),
     at(301,286,P('mint','M-56 9C-65 -66 -5 -102 46 -44L69 -3Q72 52 4 53Q-54 57 -56 9Z')+O('lime',27,-11,43,33)+eye(-19,-31,9)+L('M36 -25v4M52 -18v4M14 0q10 12 22 5',4)+P('cream','M-67 6L-29 23L-8 6L17 29L69 8Q65 73 2 73Q-61 73 -67 6Z')+O('teal',0,46,15,12,true)))],
   ['mechanic','자동차 정비사 원숭이','🔧','town','렌치로 빙글빙글!','자동차가 다시 씽씽 달려요!',
    dress('monkey','cocoa','sea',visor('blue','sea')+starAt(182,76,28),R('sky',159,265,81,57,12)+L('M165 283H234',4),
     at(302,263,P('grey','M-19 -4C-61 -22 -51 -77 -21 -83L-16 -42L10 -34L26 -45L24 -83Q82 -46 19 -2L21 73Q0 103 -21 73Z')+O('blue',0,57,12,12,true),.97,23)+glint(53,220,.84))],
   ['baker','제빵사 토끼','🥐','town','밀가루 반죽을 통통통!','갓 구운 빵 냄새가 솔솔!',
    dress('rabbit','snow','pink',animal('rabbit','snow',166,1,flip(P('snow','M110 120C-3 1 82 -28 153 98Z')+P('pink','M101 94C42 31 72 20 125 87Z',true)))+
     P('snow','M142 122L132 91C76 80 110 21 155 46C170 -2 240 1 249 48C294 26 328 93 265 95L250 122Z')+R('sun',128,98,140,35,16),
     R('cream',146,246,100,94,25,true)+neck,
     at(293,286,P('sand','M-50 53Q-60 51 -57 3C-111 -82 114 -86 57 3Q68 61 43 59Z')+P('cream','M-39 39Q-40 3 -51 -12C-54 -50 51 -55 52 -13L40 4V38Z',true)+eye(-19,-1,7)+eye(19,-1,7)+L('M-8 12Q0 25 8 12',4),1,12)+glint(57,195,.8))],
   ['officer','경찰관 호랑이','🚓','help','삐익! 길을 건널 땐 잠깐 멈춰요.','초록불에 손을 잡고 건너요!',
    dress('tiger','orange','sea',
     P('blue','M102 120Q19 69 118 52L200 22L282 52Q381 69 298 120Z')+P('ink','M99 107H301Q301 142 203 134Q102 145 99 107Z')+badge(200,69),
     badge(200,284),
     at(314,274,R('cream',-13,0,26,87,12)+O('red',0,-29,54)+R('snow',-36,-40,72,22,9,true),.97,12))],
   ['postie','우편배달부 삐약이','✉️','town','딩동, 편지가 왔어요!','누가 하트를 보냈을까?',
    dress('chick','sun','teal',visor('mint','teal')+R('snow',152,53,65,38,7)+L('M155 57L185 77L214 57',4),
     P('sand','M117 246L138 234L253 333L215 344Z'),
     at(286,291,R('cream',-78,-52,156,104,15)+L('M-69 -44L0 10L69 -44M-67 43L-20 -5M67 43L20 -5',4)+love(0,1,23),1,-12)+love(55,117,21))],
   ['florist','꽃집 주인 판다','💐','town','향긋한 꽃다발을 만들어요!','꽃잎에 살며시 물을 뿌려요!',
    dress('panda','snow','leaf',
     P('lilac','M99 115Q188 37 302 113Q278 145 250 118Q161 95 101 141Z')+bloom(251,83,.82,'berry')+bloom(185,84,.68,'pink'),
     neck,
     at(298,273,P('cream','M-66 -22L-11 82H20L65 -22Z')+bloom(-32,-21,.77,'pink')+bloom(32,-22,.81,'orange')+bloom(-2,-67,.78,'lilac')+ribbon(4,41,'coral',.77),1,10))],
  ];
  for(const [id,name,emo,group,line,more,svg] of careers){
   D.push({id,name,emo,cat:'job',group,cues:[line,more],topics:['job'],edition:2,fresh:true,svg})
  }
  bookTopics.subtopics.job.push(['town','🏘️','우리 동네','']);
  D.push({id:'wolf',name:'늑대',emo:'🐺',cat:'animal',group:'forest',topics:['animal'],
   cues:['아우우! 늑대가 달을 보고 울어요.','늑대가 빨간 목도리를 둘렀네!'],edition:2,fresh:true,svg:drawings.wolf});
  D.push({id:'tiger',name:'호랑이',emo:'🐯',cat:'animal',group:'forest',topics:['animal'],
   cues:['어흥! 아기 호랑이가 앞발을 모았네!','호랑이 꼬리에도 줄무늬가 있네!'],edition:2,fresh:true,svg:drawings.tiger});
  D.push({id:'leopard',name:'표범',emo:'🐆',cat:'animal',group:'forest',topics:['animal'],
   cues:['표범이 고개를 갸웃!','표범 털에 꽃처럼 생긴 무늬가 있네!'],edition:2,fresh:true,svg:drawings.leopard});
  // 새 그림은 기존 저장 번호와 인쇄 순서를 유지하도록 맨 뒤에만 추가한다.
  function picture(id,name,emo,cat,group,a,b,svg){
   D.push({id,name,emo,cat,group,topics:[cat],edition:2,fresh:true,collection:'picnic',cues:[a,b],svg});
  }
  const bubbles=(x,y)=>O('snow',x,y,21)+O('sky',x+29,y-39,12);
  const leaves=(x,y)=>at(x,y,P('leaf','M0 0Q-82 9-86-57Q-29-65 0 0Z')+P('teal','M0 0Q16-66 75-51Q68 8 0 0Z')+L('M-55-36L0 0L50-32',4));
  const antler=P('cocoa','M137 110Q77 77 62 42Q63 25 81 35L109 63L108 28Q119 7 132 26L136 66L161 94Z');
  picture('fawn','아기 사슴','🦌','animal','forest','사슴 뿔이 나뭇가지 같아!','등에 하얀 점이 콕콕!',
   O('sand',210,262,100,73)+O('cream',286,224,33,21)+
   [117,178,244,289].map(x=>R('sand',x-22,269,44,90,20)+R('cocoa',x-22,335,44,29,12)).join('')+
   O('sand',210,261,104,59)+[229,264,294].map((x,i)=>dot(x,256-i%2*23,11)).join('')+
   at(-14,6,flip(antler+P('sand','M118 162Q40 164 30 94Q94 83 127 133Z')+P('pink','M111 147Q70 139 60 112Q99 109 111 147Z',true))+
    ovalHead('sand')+flip(P('cream','M189 223Q190 112 113 135Q68 197 119 224Z',true))+O('cream',200,219,67,43,true)+fluff(200,171,51)+snoot(209)+dot(200,111,10),.83));
  picture('forklift','지게차','📦','ride','work','두 갈래 포크로 상자를 번쩍!','상자를 살살 내려놓자!',
   R('orange',44,98,180,187,22)+R('sky',67,121,134,104,12)+R('sun',31,83,204,34,14)+
   R('sun',24,211,234,101,30)+R('orange',28,264,217,41)+face(134,162,37)+
   R('ink',241,60,26,251,8)+P('grey','M263 190H285V235H381V253H263Z')+
   R('sand',281,136,92,96,6)+R('cream',314,136,26,41,4)+L('M306 210h43')+wheel(77,309,39)+wheel(211,304,48)+glint(323,77));
  picture('seal','아기 물개','🦭','sea','','물개가 지느러미로 짝짝!','긴 수염이 살랑살랑!',
   P('sea','M240 306Q313 341 345 285C386 248 390 311 356 330Q390 375 326 359L236 342Z')+
   O('grey',198,270,111,85)+O('snow',197,288,71,61,true)+
   flip(P('grey','M133 231C74 201 3 286 49 301Q97 310 142 257Z'))+
   O('grey',200,163,114,103)+fluff(200,158,53)+O('snow',200,209,61,39)+snoot(195)+
   flip(L('M155 207L64 189M151 221L68 233',4))+bubbles(317,90));
  picture('grapes','포도','🍇','food','','동글동글 포도알이 모였어!','보랏빛 포도 한 송이!',
   P('cocoa','M180 140Q162 58 220 23L243 44Q192 79 211 141Z')+leaves(199,112)+
   [[200,322],[155,267],[245,267],[111,198],[289,198],[97,132],[303,132],[164,134],[236,134]].map(([x,y],i)=>O(i%3?'purple':'lilac',x,y,43)).join('')+
   O('lilac',200,203,79,62)+face(200,196,36));
  picture('carno','카르노타우루스','🦖','dinos','dino','눈 위에 뿔이 두 개야!','작은 앞발이 꼬물꼬물!',
   tail('coral')+tummy('coral')+feet('orange')+flip(P('cream','M128 132Q81 118 72 37Q124 49 163 109Z'))+
   ovalHead('coral')+flip(P('orange','M142 266Q92 241 99 282Q118 308 146 281Z'))+
   O('cream',200,217,88,47,true)+fluff(200,166,57)+spot(179,201,5)+spot(221,201,5)+grin(200,218)+
   [160,200,240].map((x,i)=>dot(x,i===1?110:122,10,'sun')).join(''));
  picture('kite','가오리연','🪁','sky','','바람을 타고 연이 훨훨!','긴 꼬리에 리본이 달렸네!',
   L('M185 274C106 348 344 286 249 372',6)+ribbon(194,310,'berry',.6)+ribbon(264,336,'teal',.58)+
   turn(10,P('sun','M200 29L355 137L200 284L45 137Z')+P('coral','M45 137L200 29V137Z')+P('sky','M200 137H355L200 284Z')+
   O('cream',200,139,62,54)+face(200,133,27))+glint(60,242)+glint(343,66,.8));
  const camera=R('ink',151,230,94,40)+R('teal',92,250,216,107,23)+O('cream',201,303,51)+O('sea',201,303,34)+O('snow',188,290,11)+R('sun',266,268,28,18,6);
  picture('snapbun','사진사 토끼','📷','job','make','하나, 둘, 셋, 찰칵!','토끼가 사진을 찍어요!',
   flip(O('cream',136,94,38,81)+O('pink',136,89,18,57,true))+ovalHead('cream')+fluff(200,163)+snoot(192)+camera+
   flip(O('cream',92,305,29,33))+glint(325,220)+glint(54,156,.7));
  const raccoonTail=P('grey','M250 346C365 403 413 218 346 216Q313 210 310 276Q300 318 250 306Z')+
   P('ink','M311 269C313 205 375 189 378 261Q341 243 311 269Z')+P('ink','M299 297L365 308L346 335L284 316Z',true);
  picture('raccoon','라쿤','🦝','animal','forest','라쿤이 눈가에 가면을 썼네!','꼬리에 줄무늬도 있어!',
   sitting('grey',flip(P('grey','M91 161Q65 122 87 54Q134 58 163 99Z')+O('pink',113,101,19,23,true))+
   ovalHead('grey')+flip(O('ink',147,177,56,44,true)+O('cream',147,174,25,27,true)+eye(147,175,14))+
   O('cream',200,224,57,40,true)+snoot(212),love(200,308,27),raccoonTail,-4));
  picture('bulldozer','불도저','🚜','ride','work','넓은 삽으로 흙을 밀어요!','두두두, 길을 만들자!',
   R('orange',57,73,145,157,22)+R('sky',74,96,111,99,11)+face(130,139,29)+R('sun',40,59,178,32,14)+
   R('ink',236,125,28,83,8)+R('sun',38,195,253,95,21)+L('M204 213v32m24 0v-32m23 0v32',7)+
   R('ink',23,256,259,88,43)+[71,151,231].map(x=>O('grey',x,300,31)+dot(x,300,11,'blue')).join('')+
   R('grey',250,268,87,31,8)+P('orange','M306 202H354Q330 292 382 342H308Q273 279 306 202Z')+R('sun',300,328,86,23,9));
  picture('squid','오징어','🦑','sea','','오징어가 물을 뿜고 슝!','뾰족한 머리처럼 보이는 건 지느러미야!',
   flip(P('purple','M117 226C130 323 51 282 51 348Q68 377 94 337Q173 334 161 231Z')+
   P('lilac','M162 229Q101 362 158 350Q178 348 190 240Z'))+
   O('purple',200,288,24,72)+P('pink','M200 25Q129 55 64 168L118 194H282L336 168Q271 55 200 25Z')+
   R('lilac',103,119,194,153,62)+face(200,191,48)+L('M127 242Q199 260 273 242',4)+bubbles(322,105));
  picture('donut','도넛','🍩','food','','가운데 구멍이 뻥!','알록달록 달콤한 도넛!',
   O('sand',200,213,157,145)+P('pink','M51 223C29 147 94 53 200 53C298 53 369 137 348 218Q327 264 302 225Q275 201 256 250Q229 299 199 254Q175 219 142 250Q97 275 98 228Q85 199 51 223Z')+
   O('cream',200,175,61,51)+O('sky',200,181,44,34)+face(200,287,52)+
   [[109,148,32],[163,98,-32],[241,100,44],[291,155,-14],[122,206,-30],[277,206,45]].map(([x,y,r],i)=>at(x,y,R(['sun','mint','snow'][i%3],-9,-20,18,40,9,true),1,r)).join(''));
  picture('diplodocus','디플로도쿠스','🦕','dinos','dino','목도 길고 꼬리도 길어요!','높은 잎을 냠냠!',
   P('teal','M212 250Q333 285 364 185Q383 161 382 213Q371 323 235 319Z')+
   [117,178,241,290].map(x=>R('teal',x-21,272,42,84,17)+O('mint',x,346,26,16)).join('')+
   P('mint','M75 135Q49 339 174 320Q360 333 294 230Q255 179 162 215L155 109Z')+
   [180,223,266].map((x,i)=>dot(x,i===1?231:246,14,'teal')).join('')+
   O('mint',114,104,89,69)+face(114,105,39)+leaves(286,98));
  picture('cactus','선인장','🌵','sky','','선인장에 꽃이 활짝!','양팔을 높이 들었네!',
   P('mint','M140 280V232Q51 233 51 149Q51 109 91 123Q107 129 105 162Q105 187 140 181V112C140 36 260 36 260 112V156Q291 155 291 129C291 79 347 84 347 130Q347 210 260 211V280Z')+
   face(200,161,31)+L('M70 145l15 5M307 121l16 5M182 222l-7 12M219 97l8 14',4)+bloom(164,66,.94,'berry')+
   P('orange','M89 265H311L284 362H116Z')+R('sand',74,241,252,47,16)+love(200,325,26));
  const mane=Array.from({length:5},(_,i)=>O('ink',142+i*29,76-(2-Math.abs(i-2))*9,20,29)).join('');
  picture('zebra','얼룩말','🦓','animal','wild','하얀 털에 까만 줄무늬!','얼룩말이 따그닥따그닥!',
   mane+flip(P('snow','M121 140Q49 116 72 34Q139 39 148 118Z')+O('pink',103,84,14,26,true))+
   P('snow','M200 66C335 59 297 203 320 255Q330 361 200 361Q70 361 80 255C103 203 65 59 200 66Z')+
   flip(P('ink','M102 122L154 144L93 150Z')+P('ink','M91 188L134 210L85 221Z')+
   P('ink','M126 86L175 120L157 72Z'))+P('ink','M179 67L200 143L221 67Z')+
   fluff(200,172,53)+O('sand',200,284,122,77)+flip(O('cocoa',151,267,16,21,true))+grin(200,303));
  picture('ferry','여객선','🛳️','ride','fly','뿌우, 배가 떠나요!','동그란 창문이 나란히!',
   R('red',115,66,57,82,8)+R('orange',218,66,57,82,8)+R('snow',90,122,220,101,25)+
   R('sky',70,178,260,58,17)+[124,200,276].map(x=>O('blue',x,206,19)).join('')+
   P('coral','M22 235H378L308 329H94Z')+face(200,265,61)+
   P('sea','M21 317Q61 358 111 317Q155 359 203 317Q249 357 289 317Q336 357 379 317Q348 387 290 364Q251 385 201 364Q152 387 111 364Q57 387 21 317Z')+
   O('grey',173,34,21,14)+O('grey',267,33,29,17));
  picture('clownfish','흰동가리','🐠','sea','','주황색 물고기가 살랑살랑!','하얀 줄을 찾아볼까?',
   P('orange','M120 130Q161 11 274 105L271 154Z')+P('coral','M280 196Q387 63 366 190Q394 339 280 241Z')+
   O('orange',175,205,146,104)+P('snow','M125 108Q93 204 125 302L164 309Q133 204 164 101Z')+
   P('snow','M221 106Q262 202 221 304Q258 295 274 282Q309 201 274 128Z')+
   P('coral','M151 218C208 178 251 264 187 263Q156 248 151 218Z')+eye(76,183,17)+O('pink',88,216,15,11,true)+L('M35 231Q53 247 69 229')+bubbles(52,79));
  picture('pineapple','파인애플','🍍','food','','뾰족뾰족 초록 왕관!','노란 파인애플이 방긋!',
   P('teal','M193 167Q116 142 91 59Q159 68 183 102Q160 52 201 17Q240 55 222 104Q246 68 311 59Q288 147 193 167Z')+
   P('leaf','M143 140L120 94Q161 98 179 129L201 72L222 129Q239 100 281 94L254 148Z')+
   R('sun',81,122,238,254,105)+face(200,234,54)+
   [[200,162],[138,182],[262,182],[143,308],[257,308],[200,326]].map(([x,y])=>at(x,y,P('orange','M-23 0L0-19L23 0L0 19Z',true))).join(''));
  picture('tulips','튤립 화분','🌷','sky','','튤립이 하나, 둘, 셋!','어떤 꽃이 제일 클까?',
   R('teal',188,93,24,193)+P('leaf','M109 128L179 276H146L85 140Z')+P('leaf','M291 128L221 276H254L315 140Z')+leaves(199,244)+
   [[87,143,-21,'pink'],[313,143,21,'purple'],[200,98,0,'red']].map(([x,y,r,c])=>at(x,y,P(c,'M-57-45L-25-18L0-59L26-18L57-45Q68 51 0 54Q-67 51-57-45Z'),1,r)).join('')+
   P('sky','M79 249H321L292 366H108Z')+R('blue',64,221,272,48,16)+face(200,307,47));
  picture('macaque','원숭이','🐵','animal','forest','원숭이가 바나나를 잡았어!','꼬리가 돌돌 말렸네!',
   P('cocoa','M241 316C375 376 393 215 339 249Q308 281 344 284Q365 291 343 306C270 323 283 188 359 214C426 239 382 422 226 343Z')+
   sitting('cocoa',flip(O('cocoa',90,177,49)+O('sand',90,177,30))+O('cocoa',200,145,111,108)+
   P('sand','M200 110C137 61 84 131 132 181Q89 241 200 252Q311 241 268 181C316 131 263 61 200 110Z')+fluff(200,157,43)+grin(200,203),
   P('sun','M132 287Q191 349 260 268L280 278Q216 398 121 299Z')+R('teal',250,247,26,31,5)));
  picture('pizza','피자','🍕','food','','세모난 피자 한 조각!','동그란 토핑을 세어 볼까?',
   P('sun','M48 104Q200 31 352 104L212 363Q200 377 188 363Z')+
   P('sand','M34 118Q7 83 61 64Q200 5 339 64Q395 83 366 118Q352 134 318 116Q200 74 82 116Q48 134 34 118Z')+
   O('coral',130,144,29)+O('coral',270,144,29)+O('coral',201,291,26)+
   O('leaf',199,137,19)+face(200,211,45));
 }
 // 처음 한 번만 같은 도형인 최근 36장의 색과 펜을 이어받는다.
 function saved(key){
  try{
   const raw=localStorage.getItem(key+(classic?'v1':'v2'));
   if(raw!==null)return JSON.parse(raw)||{};
   if(!classic){
    const old=JSON.parse(localStorage.getItem(key+'v1')||'{}');
    return Object.fromEntries(D.filter(d=>!d.redrawn&&old[d.id]).map(d=>[d.id,old[d.id]]))
   }
  }catch{}
  return {}
 }
 return {classic,saved}
})();
