// 아기가 연달아 눌러도 말과 장면이 한 번에 하나씩 나오게 한다.
// 직업놀이 12개 · 병원놀이 · 생활놀이가 함께 쓴다. 말 속도는 아래 RATE 하나로 바꾼다(1이 보통 속도).
const talk=(()=>{
 const RATE=.76,PITCH=1.1;
 const PAUSE=250; // 한마디가 끝나고 다음으로 넘어가기 전에 쉬는 시간
 const synth=window.speechSynthesis,clock=()=>performance.now();
 let now=null,line='',watch,endedAt=-PAUSE,jobs=[],ticking;
 const busy=()=>!!now||jobs.length>0;
 // 기다리는 동안 버튼을 살짝 흐리게 해서 아직 누를 때가 아님을 보여 준다.
 const mark=()=>document.body.classList.toggle('waitTalk',busy());
 function ended(){clearTimeout(watch);if(now)endedAt=clock();now=null;line='';mark()}
 function stop(){
  ended();
  if(synth&&(synth.speaking||synth.pending))synth.cancel()
 }
 function say(text,delay=0){
  if(!synth||!text)return;
  if(now&&line===text)return; // 하고 있는 말을 처음부터 되풀이하지 않는다.
  if(synth.speaking||synth.pending)delay=Math.max(delay,90); // 끊자마자 말하면 첫 글자가 씹히는 기기가 있다.
  stop();
  const u=new SpeechSynthesisUtterance(text),done=()=>{if(now===u)ended()};
  u.lang='ko-KR';u.rate=RATE;u.pitch=PITCH;
  u.onend=u.onerror=done;
  // 끝났다는 신호가 안 오는 기기에서도 놀이가 멈추지 않게 한다.
  u.onstart=()=>{if(now===u){clearTimeout(watch);watch=setTimeout(done,2500+text.length*400)}};
  now=u;line=text;mark();
  watch=setTimeout(()=>{
   if(now!==u)return;
   watch=setTimeout(done,2000);
   try{synth.speak(u)}catch{done()}
  },delay)
 }
 function tick(){
  ticking=0;
  for(const job of jobs.slice()){
   const t=clock();
   if(!jobs.includes(job)||t<job.due||now||t-endedAt<PAUSE)continue;
   jobs=jobs.filter(j=>j!==job);
   job.fn?.()
  }
  mark();
  if(jobs.length&&!ticking)ticking=setTimeout(tick,60)
 }
 // ms가 지나고 하던 말도 끝난 뒤에 fn을 부른다. 그동안 busy()는 참이다.
 function rest(ms,fn){
  jobs.push({due:clock()+ms,fn});mark();
  if(!ticking)ticking=setTimeout(tick,60)
 }
 function clear(){jobs=[];stop();mark()}
 return {say,stop,clear,rest,busy}
})();
