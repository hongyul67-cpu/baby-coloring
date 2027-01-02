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
  const holdMs = 1500;
  let holding = null, holdTimer, ignoreRelease = false;
  button.style.setProperty('--hold-time', holdMs + 'ms');
  const native = () => document.fullscreenElement || document.webkitFullscreenElement;
  function label() {
    const name = active ? '전체 화면 종료' : '전체 화면';
    button.title = active ? '전체 화면 종료 (1.5초 꾹 누르기)' : name;
    button.setAttribute('aria-label', button.title);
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
    cancelHold();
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
  function cancelHold() {
    clearTimeout(holdTimer);
    holding = null;
    button.classList.remove('holding');
  }
  function startHold(id) {
    if (holding !== null) return;
    ignoreRelease = false;
    if (!active || pending) return;
    holding = id;
    button.classList.add('holding');
    holdTimer = setTimeout(() => {
      // 종료 직후 손을 뗄 때 발생하는 클릭으로 다시 열리지 않게 한다.
      ignoreRelease = true;
      exit();
    }, holdMs);
  }
  button.addEventListener('pointerdown', e => {
    if (e.isPrimary && e.button === 0) startHold(e.pointerId);
  });
  button.addEventListener('pointermove', e => {
    if (holding !== e.pointerId) return;
    const r = button.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cancelHold();
  });
  for (const type of ['pointerup','pointercancel','pointerleave','lostpointercapture'])
    button.addEventListener(type, e => { if (holding === e.pointerId) cancelHold(); });
  button.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (active || e.repeat) e.preventDefault();
    if (!e.repeat) startHold(e.key);
  });
  button.addEventListener('keyup', e => { if (holding === e.key) cancelHold(); });
  button.addEventListener('blur', cancelHold);
  window.addEventListener('blur', cancelHold);
  document.addEventListener('visibilitychange', cancelHold);
  button.addEventListener('click', async e => {
    e.stopPropagation();
    if (ignoreRelease) { ignoreRelease = false; return; }
    if (pending) return;
    if (active) {
      clearTimeout(timer);
      hint.textContent = '나가려면 1.5초 동안 꾹 눌러 주세요';
      hint.classList.add('exitHint');
      hint.hidden = false;
      timer = setTimeout(() => hint.hidden = true, 1800);
      return;
    }
    hint.classList.remove('exitHint');
    hint.textContent = '기기를 가로로 돌려 보세요';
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
  // 길게 누르기 메뉴, 링크 끌기, 가운데 버튼 자동 스크롤은 놀이 중에만 차단한다.
  // 첫 손가락의 pointer 이벤트는 그림 그리기와 종료 버튼에 그대로 전달한다.
  function guard(e) {
    if (!active) return;
    if (e.type === 'pointerdown' && e.isPrimary && e.button === 0) return;
    if (e.type === 'touchstart' && e.touches.length === 1) return;
    if (e.cancelable) e.preventDefault();
    if (e.type === 'pointerdown' || e.type === 'auxclick') e.stopImmediatePropagation();
  }
  for (const type of ['pointerdown','mousedown','auxclick','contextmenu','selectstart',
    'dragstart','drop','touchstart','touchmove','gesturestart','gesturechange','dblclick','wheel'])
    window.addEventListener(type, guard, {passive:false, capture:true});
  label();
  checkMenu();
})();
