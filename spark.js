// 꾸미기 기록은 기존 펜과 같은 순서로 저장한다. 한 그림 안에서만 쓰는 고유한 채우기 이름.
function paintDefs(id){
 const stops=['#ff6784','#ffa542','#ffe258','#73db96','#5bcaff','#8e8afc','#ec8fdd'];
 return '<defs><linearGradient id="'+id+'rain" x2=".9" y2=".45">'+stops.map((c,i)=>'<stop offset="'+i/6+'" stop-color="'+c+'"/>').join('')+'</linearGradient><pattern id="'+id+'shine" width="38" height="38" patternUnits="userSpaceOnUse"><rect width="38" height="38" fill="#bc94ff"/><path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1" fill="#fff7bb"/><circle cx="29" cy="29" r="4" fill="white"/></pattern></defs>'
}
function paintValue(v,id){
 return v==='rain'||v==='shine'?'url(#'+id+v+')':v
}
function applyFills(svg,cols,id){
 svg.dataset.paint=id;
 svg.querySelectorAll('.base .r').forEach(el=>{const c=cols?.[+el.dataset.i];if(c)el.style.fill=paintValue(c,id)})
}
const shapes={
 '별':'M0-27L8-10 27-8 13 5 17 25 0 15-17 25-13 5-27-8-8-10Z',
 '하트':'M0 24C-53-9-14-37 0-15C15-37 52-9 0 24Z',
 '발바닥':'M-16 0a6 8 0 1 1 .1 0M-5-10a6 8 0 1 1 .1 0M8-10a6 8 0 1 1 .1 0M20 1a6 8 0 1 1 .1 0M-14 8Q1-12 16 8Q29 29 1 20Q-27 29-14 8Z'
};
function paintStroke(s,id){
 const c=paintValue(s[0],id);
 if(s[1]==='stamp')return '<path transform="translate('+Number(s[3])+' '+Number(s[4])+')" d="'+shapes[s[2]]+'" fill="'+c+'" stroke="#473959" stroke-width="2.8" stroke-linejoin="round"/>';
 return '<path d="'+s[2]+'" stroke="'+c+'" stroke-width="'+s[1]+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
}