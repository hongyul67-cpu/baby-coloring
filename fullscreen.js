(() => {
  const root = document.documentElement;
  const bar = document.querySelector('#paint .top, #game .gtop, main > nav');
  if (!bar) return;
  const panel = bar.closest('#paint, #game');
  const main = panel ? null : bar.parentElement;
  const adult = document.querySelector('#adult');
  const button = document.createElement('button');
  button.id = 'fullPlay';
  button.type = 'button';
  bar.append(button);
  const hint = document.createElement('div');
  hint.id = 'rotateHint';
  hint.textContent = '기기를 가로로 돌려 보세요';
  hint.hidden = true;
  document.body.append(hint);
  let active = false, locked = false, timer, pending = false;
  const native = () => document.fullscreenElement || document.webkitFullscreenElement;
  function label() {
    const name = active ? '전체 화면 종료' : '전체 화면';
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(active));
    const corners = active ? 'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6'
                           : 'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="'+corners+'"/></svg><span>'+name+'</span>';
  }
  // 선택지가 늘어나는 장면에서도 아래쪽 버튼까지 한 화면에 넣는다.
  function fit() {
    if (!active || !main) return;
    const height = Math.max(main.offsetHeight, main.scrollHeight);
    main.style.setProperty('--play-scale', Math.min(1, (root.clientHeight - 4) / height));
  }
  if (main && window.ResizeObserver) new ResizeObserver(fit).observe(main);
  window.addEventListener('resize', fit);
  function change(on) {
    active = on;
    root.classList.toggle('fullPlay', on);
    label();
    clearTimeout(timer);
    hint.hidden = !on;
    if (on) {
      timer = setTimeout(() => hint.hidden = true, 2600);
      fit();
    } else {
      if (main) main.style.removeProperty('--play-scale');
      if (locked) screen.orientation.unlock();
      locked = false;
    }
    window.dispatchEvent(new Event('resize'));
  }
  async function exit() {
    if (!active) return;
    change(false);
    if (native()) {
      try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      catch { if (native()) change(true); }
    }
  }
  button.addEventListener('click', async e => {
    e.stopPropagation();
    if (pending) return;
    if (active) return exit();
    pending = true;
    change(true);
    try {
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (enter) await enter.call(root);
    } catch { /* 브라우저 전체 화면이 없는 기기도 놀이 영역은 고정한다. */ }
    pending = false;
    if (active && screen.orientation?.lock) {
      try {
        await screen.orientation.lock('landscape');
        if (active) locked = true;
        else screen.orientation.unlock();
      } catch { /* 수동 회전 안내 유지 */ }
    }
  });
  function onFullscreenChange() {
    if (active && !native()) change(false);
  }
  for (const event of ['fullscreenchange','webkitfullscreenchange'])
    document.addEventListener(event, onFullscreenChange);
  window.addEventListener('keydown', e => { if (e.key === 'Escape') exit(); });
  window.addEventListener('pagehide', exit);
  function checkMenu() {
    button.hidden = document.body.classList.contains('picking');
    if (button.hidden || (panel && !panel.classList.contains('on')) || adult?.classList.contains('on')) exit();
  }
  const observer = new MutationObserver(checkMenu);
  for (const el of [document.body, panel, adult])
    if (el) observer.observe(el, {attributeFilter:['class']});
  for (const type of ['touchmove','gesturestart','gesturechange','dblclick','wheel'])
    document.addEventListener(type, e => {
      if (active && e.cancelable) e.preventDefault();
    }, {passive:false, capture:true});
  label();
  checkMenu();
})();
