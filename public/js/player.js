(() => {
  const audio = document.getElementById('audio');
  const songs = [
    ['audio/bitingbullets.webm', 'Biting Bullets', 'Ridgeclub'],
    ['audio/champagnecoast.webm', 'Champagne Coast', 'Blood Orange']
  ];
  let n = 0;
  const play = () => audio.play().catch(() => {});
  function load(i, go) {
    n = (i + songs.length) % songs.length;
    audio.src = songs[n][0];
    if (go) play();
    show();
  }
  let show = () => {};
  audio.onended = () => load(n + 1, true);

  // phones and tablets: music only, no player
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const style = document.createElement('style');
  style.textContent = `
    #mp-btn,#mp{position:fixed;z-index:5;background:#000c;border:1px solid #ffffff24;box-shadow:0 0 40px #ffffff14;color:#fff}
    #mp-btn{bottom:20px;left:20px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:2px solid #5e5e5e;box-shadow:0 0 16px #fff6}
    #mp{bottom:68px;left:20px;width:270px;max-width:calc(100% - 40px);padding:16px 18px;border-radius:18px;text-align:left;transform-origin:left bottom;transition:opacity .25s,scale .25s,visibility .25s}
    #mp:not(.open){opacity:0;scale:.7;visibility:hidden}
    body:not(.go) #mp-btn,body:not(.go) #mp{display:none}
    #mp-btn,#mp button,#mp input{cursor:url("cursor/Link.cur"),pointer}
    #mp button{border:0;background:none;color:#fff;display:grid;place-items:center}
    #mp svg{width:20px;height:20px;fill:currentColor}
    #mp-btn svg{width:17px;height:17px;fill:currentColor}
    .mp-head{display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid #ffffff24}
    .mp-head img{width:40px;height:40px;border-radius:8px;object-fit:cover}
    .mp-head div{min-width:0}
    .mp-head b,.mp-head span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .mp-head b{font-size:15px}
    .mp-head span{font-size:12px;color:#888}
    #mp input{width:100%;accent-color:#fff}
    #mp-seek{margin-top:14px}
    .mp-time,.mp-vol{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;color:#888;white-space:nowrap}
    .mp-keys{display:flex;justify-content:center;gap:28px;margin:12px 0}
    #mp .mp-keys svg{width:28px;height:28px}`;
  document.head.append(style);

  const PLAY = 'M7 4l13 8-13 8z';
  const PAUSE = 'M6 4h4v16H6zM14 4h4v16h-4z';
  const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;

  document.body.insertAdjacentHTML('beforeend', `
    <button id="mp-btn" type="button" aria-label="Music player" aria-expanded="false">${icon('M3 9h4l6-5v16l-6-5H3zm13-2c4 2 4 8 0 10v-2c2-1 2-5 0-6z')}</button>
    <section id="mp" aria-label="Music player">
      <div class="mp-head"><img src="img/icon.webp" alt=""><div><b></b><span></span></div></div>
      <input id="mp-seek" type="range" min="0" max="1000" value="0" aria-label="Seek">
      <div class="mp-time"><span>0:00</span><span>0:00</span></div>
      <div class="mp-keys">
        <button type="button" aria-label="Previous">${icon('M11 12l9-7v14zM2 12l9-7v14z')}</button>
        <button type="button" aria-label="Play">${icon(PLAY)}</button>
        <button type="button" aria-label="Next">${icon('M13 12L4 5v14zM22 12l-9-7v14z')}</button>
      </div>
      <div class="mp-vol">Vol -<input type="range" min="0" max="100" value="100" aria-label="Volume">Vol +</div>
    </section>`);

  const btn = document.getElementById('mp-btn');
  const box = document.getElementById('mp');
  const title = box.querySelector('b');
  const artist = box.querySelector('.mp-head span');
  const seek = document.getElementById('mp-seek');
  const [now, total] = box.querySelectorAll('.mp-time span');
  const [prev, toggle, next] = box.querySelectorAll('.mp-keys button');
  const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';

  function progress() {
    seek.value = audio.duration ? audio.currentTime / audio.duration * 1000 : 0;
    now.textContent = fmt(audio.currentTime);
    total.textContent = fmt(audio.duration);
  }
  function state() {
    toggle.querySelector('path').setAttribute('d', audio.paused ? PLAY : PAUSE);
    toggle.setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
  }
  show = () => {
    title.textContent = songs[n][1];
    artist.textContent = songs[n][2];
    progress();
  };
  const open = v => {
    box.classList.toggle('open', v);
    btn.setAttribute('aria-expanded', v);
  };

  let timer;
  const enter = () => { clearTimeout(timer); open(true); };
  // short delay so the mouse can cross the gap to the player
  const leave = () => { timer = setTimeout(() => open(false), 350); };
  for (const el of [btn, box]) {
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
  }
  btn.onclick = enter;
  document.addEventListener('pointerdown', e => {
    if (!box.contains(e.target) && !btn.contains(e.target)) open(false);
  });
  toggle.onclick = () => audio.paused ? play() : audio.pause();
  prev.onclick = () => load(n - 1, !audio.paused);
  next.onclick = () => load(n + 1, !audio.paused);
  seek.oninput = () => {
    if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration;
  };
  box.querySelector('.mp-vol input').oninput = e => audio.volume = e.target.value / 100;
  audio.onplay = audio.onpause = state;
  audio.ontimeupdate = audio.onloadedmetadata = progress;
  audio.onerror = () => artist.textContent = 'could not load ' + songs[n][0];
  show();
})();