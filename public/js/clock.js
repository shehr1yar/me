(() => {
  // not shown on phones and tablets
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const style = document.createElement('style');
  style.textContent = `
    #clock{position:fixed;left:22px;bottom:68px;z-index:4;font-size:13px;line-height:1;color:#888;font-variant-numeric:tabular-nums}
    #clock b{color:#fff;font-weight:700}
    body:not(.go) #clock,body:has(#mp.open) #clock{visibility:hidden}`;
  document.head.append(style);

  const el = document.createElement('div');
  el.id = 'clock';
  el.setAttribute('data-nosnippet', '');
  el.innerHTML = '<b></b> PKT';
  document.body.append(el);

  const time = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit', second: '2-digit' });
  const tick = () => el.firstChild.textContent = time.format(new Date());
  tick();
  setInterval(tick, 1000);
})();