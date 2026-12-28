(() => {
  const audio = document.getElementById('audio');
  // hold the song until the visitor enters
  audio.autoplay = false;
  audio.pause();

  const style = document.createElement('style');
  style.textContent = `
    #enter{position:fixed;inset:0;z-index:10;width:100%;border:0;background:transparent;color:#fff;font:700 26px Satoshi,system-ui,sans-serif;text-shadow:0 0 18px #fff;cursor:url("cursor/Link.cur"),pointer;-webkit-tap-highlight-color:transparent;user-select:none;transition:opacity .5s,scale .5s,filter .5s,visibility 0s .5s}
    body:not(.go) .stack,body:not(.go)::before{visibility:hidden}
    body:not(.go) .stack,body:not(.go) .stack *,body:not(.go)::before{animation-play-state:paused!important}
    body.go #enter{opacity:0;scale:2;filter:blur(12px);visibility:hidden;pointer-events:none}
    @media (prefers-reduced-motion:no-preference){#enter span{animation:breathe 1.8s ease-in-out infinite}}
    @keyframes breathe{50%{opacity:.4}}`;
  document.head.append(style);

  const button = document.createElement('button');
  button.id = 'enter';
  button.type = 'button';
  button.innerHTML = '<span data-nosnippet>click to enter...</span>';
  document.body.append(button);

  button.onclick = () => {
    document.body.classList.add('go');
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };
})();