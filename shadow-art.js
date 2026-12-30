// 그림자 놀이 전용 그림. 아이가 칠한 기존 도안의 식별자와 칸 순서는 그대로 둔다.
const littleFriends = [
['여우','fox','깡총! 여우야!',
'<g class="tail"><path fill="url(#fur)" d="M126 214C113 114 56 160 19 81C-11 149 12 227 103 233Z"/><path fill="#fff3d9" d="M19 81Q37 118 66 129L41 138L49 155L22 147L9 161Q0 126 19 81"/></g>'+
'<path fill="#e25c26" d="M97 127C61 211 68 236 108 233H179Q222 219 179 122Z"/><path fill="#fff2d8" d="M104 143L145 215L182 139Z"/>'+
'<g fill="#61353a"><ellipse cx="114" cy="224" rx="17" ry="13"/><ellipse cx="165" cy="224" rx="17" ry="13"/></g>'+
'<g class="head"><g class="ear"><path fill="url(#fur)" d="M68 95Q52 60 61 13Q65-1 125 58L164 56Q222-5 226 17Q235 69 210 108Z"/><path fill="#99423b" d="M76 77L73 32L113 69M171 69L214 31L207 85"/></g>'+
'<path fill="url(#fur)" d="M143 45C83 42 68 91 49 117Q41 124 53 133Q142 205 233 132Q244 124 229 115C207 81 201 47 143 45"/>'+
'<path fill="#fff3df" d="M49 119Q75 102 112 126Q142 103 175 126Q207 104 234 120Q243 128 213 146Q138 193 63 141Q41 127 49 119"/>'+
'<use href="#eye" x="107" y="110"/><use href="#eye" x="178" y="110"/><path fill="#392f32" d="M131 126Q143 120 154 126Q155 132 143 139Q130 134 131 126"/><path stroke="#402932" d="M132 140Q143 151 154 140" stroke-width="3.5" fill="none"/><g fill="#ff9d8e"><ellipse cx="87" cy="128" rx="11" ry="6"/><ellipse cx="196" cy="128" rx="11" ry="6"/></g></g>'],
['달팽이','snail','꼬물꼬물, 달팽이야!',
'<g class="neck"><path d="M160 216Q166 152 173 112L232 103L223 219Z" fill="#ffbf43"/><path stroke="#de9231" stroke-width="9" d="M180 94L166 41M226 90L249 39"/><g fill="#fb8544"><circle cx="166" cy="38" r="14"/><circle cx="250" cy="37" r="14"/></g>'+
'<ellipse cx="204" cy="117" rx="60" ry="54" fill="#ffda60"/><use href="#eye" x="186" y="113"/><use href="#eye" x="231" y="113"/><g fill="#ff9870"><ellipse cx="171" cy="130" rx="10" ry="6"/><ellipse cx="246" cy="130" rx="10" ry="6"/></g><path d="M198 131Q208 146 219 131" stroke="#623b29" fill="none" stroke-width="4"/></g>'+
'<path d="M14 203Q75 185 173 189L225 190Q276 205 238 226Q215 240 45 230Q8 227 14 203" fill="#ffcf51"/>'+
'<path fill="#db5366" d="M28 199Q88 222 164 197C197 144 168 68 94 68C25 68 4 144 28 199"/><circle cx="96" cy="137" r="72" fill="url(#shell)"/><path d="M70 196C-2 148 74 62 124 109C175 165 88 199 81 150Q81 130 103 137" stroke="#ffdf9c" stroke-width="13" fill="none"/><path d="M48 102Q56 88 74 85" stroke="#fff5e6" stroke-width="7" fill="none"/>'],
['공룡','dino','쿵쿵! 공룡이야!',
'<path fill="#ff9e47" d="M204 60Q239 56 233 79L217 95Q251 108 226 124L209 137L171 125L123 158Q77 153 84 131Q89 119 110 125Q105 86 143 112L184 121Z"/>'+
'<path fill="#189789" d="M77 172H200L194 223Q185 242 167 229L158 200L124 205L117 228Q97 241 89 226Z"/>'+
'<path fill="url(#leaf)" d="M167 127Q165 87 176 59L218 54Q216 100 229 161Q236 190 211 211L212 229Q209 239 182 235L175 210L121 208L120 229Q112 241 90 235L84 206Q24 201 9 151Q6 138 20 145Q43 167 74 146Q113 95 167 127"/>'+
'<path fill="#dbf09d" d="M202 103L219 94Q223 130 229 161Q235 192 211 209L183 208Q211 192 202 103"/>'+
'<g class="head"><path fill="url(#leaf)" d="M162 74C139 8 219-10 237 43Q275 44 271 81Q258 113 190 103L168 98Z"/><ellipse cx="235" cy="79" rx="37" ry="23" fill="#dbf09d"/><circle fill="#428777" cx="253" cy="73" r="4"/><use href="#eye" x="202" y="52"/><ellipse fill="#ff9b87" cx="188" cy="70" rx="11" ry="6"/><path d="M211 84Q220 99 242 88" stroke="#215a54" stroke-width="4" fill="none"/></g>'+
'<g fill="#269a8d"><circle cx="111" cy="154" r="11"/><circle cx="136" cy="142" r="8"/><circle cx="133" cy="166" r="5"/></g><path d="M93 225h19m74 0h17" stroke="#d3f3bc" stroke-width="6"/>'],
['꿀벌','bee','붕붕, 꿀벌!',`
<g class="wing" stroke="#78bcd6" stroke-width="5" fill="#ebfcff">
<ellipse cx="94" cy="72" rx="32" ry="61" transform="rotate(-40 94 72)"/><ellipse cx="138" cy="65" rx="30" ry="55" transform="rotate(24 138 65)"/></g>
<path fill="#553b3a" d="M53 129L5 152L57 166Z"/>
<ellipse fill="#603c37" cx="122" cy="149" rx="88" ry="64"/>
<path fill="#ffcc32" d="M66 100Q50 149 68 200Q92 215 106 211Q81 145 105 86Q85 86 66 100M137 86Q116 146 139 212Q163 208 180 196L176 99Z"/>
<g stroke="#553b3a" stroke-width="7" fill="none"><path d="M189 93Q175 41 149 45M210 85Q224 37 250 44"/></g>
<g fill="#553b3a"><circle cx="150" cy="44" r="11"/><circle cx="250" cy="44" r="11"/></g>
<circle cx="203" cy="138" r="68" fill="#ffdb58"/>
<use href="#eye" x="180" y="134"/><use href="#eye" x="231" y="134"/>
<path d="M193 153Q206 172 219 153" fill="none" stroke="#57382d" stroke-width="5"/>
<g fill="#fc9468"><ellipse cx="167" cy="154" rx="11" ry="7"/><ellipse cx="245" cy="154" rx="11" ry="7"/></g>`],
['고슴도치','hedgehog','쫑긋, 고슴도치!',`
<g fill="#633936"><ellipse cx="88" cy="218" rx="23" ry="15"/><ellipse cx="188" cy="218" rx="23" ry="15"/></g>
<path fill="#945036" stroke="#945036" stroke-linejoin="round" stroke-width="9" d="M33 182L11 151L34 145L14 108L43 105L30 69L73 74L73 35L108 49L125 15L150 50L181 22L187 65L226 53L212 108L230 182Q176 237 40 202L16 194Z"/>
<path fill="#d4864e" d="M50 132l15-25 8 31M95 100l14-26 10 30M132 123l20-27 1 36M56 176l17-21 6 29"/>
<ellipse cx="198" cy="90" rx="26" ry="33" fill="#ffe6b1"/><ellipse cx="198" cy="90" rx="15" ry="19" fill="#f79675"/>
<path fill="#ffe6b1" d="M46 192Q118 198 142 134Q167 63 212 104Q232 134 260 143Q269 196 191 217Q108 229 46 192"/>
<use href="#eye" x="203" y="139"/><ellipse cx="259" cy="146" rx="14" ry="12" fill="#513536"/>
<ellipse cx="185" cy="162" rx="15" ry="9" fill="#fc9977"/><path d="M211 165Q225 183 238 164" stroke="#69352b" stroke-width="4" fill="none"/>`],
['복어','puffer','동글동글, 복어!',`
<path fill="#ffa13b" d="M96 91Q145 8 166 78M96 170Q145 258 167 180"/>
<g class="fin"><path fill="#ff8543" d="M88 134Q16 56 12 98Q35 134 12 175Q20 208 88 134"/></g>
<circle cx="159" cy="128" r="99" fill="#ffce4c"/>
<path d="M69 168Q169 134 256 150Q239 220 161 227Q97 225 69 168" fill="#fff4ce"/>
<g fill="#ee9334"><circle cx="105" cy="98" r="13"/><circle cx="136" cy="67" r="9"/><circle cx="98" cy="133" r="7"/></g>
<path d="M149 151C98 112 88 193 149 166" fill="#ff9536"/>
<use href="#eye" x="189" y="117"/><use href="#eye" x="236" y="117"/>
<ellipse cx="174" cy="139" rx="12" ry="7" fill="#fc9172"/><ellipse cx="216" cy="144" rx="12" ry="10" fill="#9f4844" stroke="#fe8656" stroke-width="7"/>`],
['가오리','ray','팔랑팔랑, 가오리!',`
<path fill="none" stroke="#3566af" stroke-width="10" d="M137 143Q118 239 190 235Q221 230 223 208"/>
<path fill="#488bc8" d="M4 51Q47 34 97 65Q146 27 189 65Q234 35 276 51Q245 84 221 134Q135 233 59 134Q36 79 4 51"/>
<path fill="#c7f5f5" d="M64 137Q140 75 218 137Q139 226 64 137"/>
<g fill="#93dfed"><circle cx="55" cy="70" r="8"/><circle cx="80" cy="88" r="6"/><circle cx="225" cy="70" r="8"/><circle cx="200" cy="88" r="6"/></g>
<use href="#eye" x="110" y="107"/><use href="#eye" x="171" y="107"/>
<path d="M127 127Q140 147 154 127" stroke="#26395b" fill="none" stroke-width="5"/>
<g fill="#ff969b"><ellipse cx="94" cy="124" rx="14" ry="8"/><ellipse cx="187" cy="124" rx="14" ry="8"/></g>`],
['잠수함','sub','뽀글뽀글, 잠수함!',`
<path d="M143 91V36H184" stroke="#326482" fill="none" stroke-width="19"/><rect x="173" y="17" width="27" height="39" rx="8" fill="#ff7949"/>
<rect x="90" y="58" width="114" height="58" rx="21" fill="#f98942"/>
<rect x="14" y="140" width="62" height="20" rx="9" fill="#355374"/>
<g class="fin" fill="#38b6b4"><ellipse cx="20" cy="123" rx="14" ry="32"/><ellipse cx="20" cy="176" rx="14" ry="32"/></g>
<rect x="45" y="87" width="225" height="134" rx="67" fill="#ff943c"/><rect x="45" y="84" width="225" height="116" rx="58" fill="#ffd64c"/>
`+[100,158,216].map(x=>'<circle cy="139" cx="'+x+'" r="23" fill="#54cad7" stroke="#254e75" stroke-width="7"/><circle cy="132" cx="'+(x-5)+'" r="6" fill="#e2ffff"/>').join('')]
];
littleFriends.push(['범고래','orca','첨벙, 범고래!',`
<g class="fin" fill="#101925"><path d="M80 149Q43 68 6 95Q8 115 43 137Q7 140 7 180Q42 184 80 149"/></g>
<path fill="#101925" d="M44 142Q91 134 129 92Q127 49 100 20Q162 22 174 79C237 68 281 111 268 159Q245 211 133 185Q71 170 44 142"/>
<path fill="#fff" d="M85 159Q150 182 194 158Q221 138 267 160Q229 215 135 183Z"/>
<path fill="#101925" d="M189 161Q162 222 112 221Q134 197 139 165Z"/>
<ellipse cx="180" cy="122" rx="23" ry="13" fill="white" transform="rotate(-25 180 122)"/>
<circle cx="222" cy="130" r="11" fill="white"/><use href="#eye" x="223" y="130"/>
<path d="M230 158Q243 170 260 153" fill="none" stroke="#182637" stroke-width="4"/>
<ellipse cx="204" cy="146" rx="11" ry="6" fill="#ffafac"/>`]);
const special= littleFriends.map(([name,id,voice,art],i)=>({name,id,voice,art,cat:i<5?'animal':i===7?'ride':'sea'}));
const shadowDeck=D.map(d=>{
 const pic=special.find(x=>x.id===d.id);
 return pic&&!d.redrawn?{...d,...pic}:d;
});
function portrait(d,shadow=false){
 return '<svg class="art friend '+d.id+(shadow?' silhouette':'')+'" viewBox="0 0 280 250" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d.art+'</svg>';
}

// 각 줄은 해당 도안의 색칠 칸 순서다. 같은 칸에 아이가 칠한 색이 있으면 그 그림을 우선한다.
const swatch={a:'#ffc36b',b:'#a5694d',c:'#fff1d0',d:'#111620',e:'#98dbfa',f:'#ff8461',g:'#72cc80',h:'#ffb699',i:'#b2a0f5',j:'#4065ac',k:'#79473c',l:'#cbefa6',m:'#51cfc3',n:'#568ddf',o:'#ff943f',p:'#ff95a4',q:'#dd5369',r:'#ff594c',s:'#ffcfaa',t:'#329e80',u:'#bceeea',v:'#ae70c4',w:'#ffffff',x:'#a7b7c9',y:'#ffdb51',z:'#ffe6ed'};
const paints={
 mong:'yymmmmtmlurwhh',pupu:'vvyiivvivzwwhhry',doc:'wwppwwwewhhwrn',bag:'nwmenywr',band:'ywrhhhhhhhh',scope:'mnntnew',
 koko:'eeeejnwwyeeppewdpp',bongi:'uueebbykyykkypprpypyrw',
 ladybug:'ddrrrddddwpp',koala:'eeppuhhp',fire:'yrrfuuydxdx',banana:'y',pop:'aypumqqy',mushroom:'crywwpp',balloon:'rrwhh',
 cat:'oacccaappahhp',catface:'aappakkkphhqqy',catyarn:'paaaaaccrhh',
 dog:'bbbbbaqykkkdp',dogface:'kkakhhcpdqy',dogrun:'wgrwbabaacbakpk',dogsleep:'yyiiabckabccc',
 fish:'mofrayywuee',rabbit:'wwppwccwwhhwfog',rabbitface:'wwpppywhhwp',
 bear:'bbppbbbcaahhabcpk',bearface:'bbppbqqyhhck',polarbear:'wwwewwwwwwwwwwed',panda:'gwddddwddwhhdgggg',
 duck:'yoyayohm',butterfly:'iippyyuuaavrryhh',apple:'kggrwh',car:'wdwwwwnruecyqdxdx',
 house:'wwwwbgbgrcypueecoy',rocket:'yywyynwerrorywrue',flower:'wwgggppppppyob',
 turtle:'wggllttggm',elephant:'eeppxeexhhe',chick:'yygoyyahhoq',pig:'zphhppphhf',
 rainbow:'yroymww',train:'wwwdbbbbbbrrjruynndxdxdxd',icecream:'ypiyaprw',
 truck:'wdyoruyrdxdxdx',lion:'byyaobbahhck',frog:'wwmlgggwwhhlgg',penguin:'wwwedddwwoqqoo',
 penguinbaby:'wwwweppxwohhxxoo',penguinfish:'wewdddwwohhoooy',owl:'wywkgbbabbbwwyoo',
 whale:'weeeenneuhm',giraffe:'wygaaaaaaybbbbyybbych',strawberry:'yywgrghh',watermelon:'yyygcrhh',
 cake:'ypiyiypmyyypwawrrrgg',sailboat:'wykrwrnuuem',airplane:'wwwnewneeeer',bus:'wdyyeeeeeqrbdxdx',
 sun:'ooooooooooooyyhhww',tree:'wgbkgrrrrryy',octopus:'meeeppppppphhhff',crab:'mrrrrrrrrffwwrhhhhy',
 starfish:'eeemoyyyyyhh',jellyfish:'eeeeeiviviphhhh',seahorse:'eeeggoaycoyhh',dolphin:'wynnneenm',shark:'eeemnnnxwh',shell:'eeemipzipiyy',
 moon:'ywywyyhw',shootingstar:'yywywroyyj',raincloud:'whheeeeennm',snowman:'wwwwewwrnjqqnnnohh',
 mountain:'wywtwgwgktkg',mom:'pypkppssccbbpskhhr',dad:'wwnnssjjbbnskhhq',baby:'yywpweessssypwhhsskphp',
 grandma:'yppyxvvsscckkvsxhhp',grandpa:'wwmmssjjkkmsxxhhxxx',family:'ryynnssjjbbnskhhqkppssccbbpskhhyyssnnrryskhh'
};
