(() => {
  // not shown on phones and tablets
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const style = document.createElement('style');
  style.textContent = `
    #repo{position:fixed;left:68px;bottom:20px;z-index:5;display:flex;width:auto;height:38px;padding:0 16px;align-items:center;gap:7px;border-radius:19px;border:2px solid #5e5e5e;background:#000c;box-shadow:0 0 16px #fff6;color:#fff;font-size:13px;text-decoration:none;cursor:url("cursor/Link.cur"),pointer}
    #repo:hover{transform:scale(1.05)}
    #repo svg{width:16px;height:16px;fill:currentColor}
    body:not(.go) #repo{display:none}`;
  document.head.append(style);

  const link = document.createElement('a');
  link.id = 'repo';
  link.href = 'https://github.com/shehr1yar/me';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 2h14v17H7a1 1 0 000 2h12v1H7a3 3 0 01-3-3V5a3 3 0 011-3zm3 3v2h2V5zm0 4v2h2V9z"/></svg>repository';
  document.body.append(link);
})();