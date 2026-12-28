// 정답을 맞힌 뒤에는 화면 어디에서든 한 번의 터치로 계속한다.
const tapNext=(()=>{
 const game=document.getElementById('game');
 const hint=document.createElement('button');
 hint.id='tapNext';hint.hidden=true;game.append(hint);
 let advance=null;
 function clear(){
  advance=null;hint.hidden=true;game.classList.remove('readyToGo')
 }
 function offer(label,go){
  hint.textContent='👆 화면 어디든 톡!  '+label;
  hint.hidden=false;advance=go;game.classList.add('readyToGo')
 }
 game.addEventListener('click',e=>{
  if(!advance||e.target.closest('.gtop a,.gtop button,#gear'))return;
  const go=advance;clear();e.preventDefault();e.stopPropagation();go(e.target)
 },true);
 const result=document.getElementById('win');
 result.addEventListener('click',e=>{
  if(!result.classList.contains('on')||e.target.closest('.btns button,.btns a'))return;
  document.getElementById('winAgain').click()
 });
 return {offer,clear}
})();
