(() => {
  // Realtime Database URL, copied from the Firebase console
  const DB = 'https://shehr1yar-default-rtdb.asia-southeast1.firebasedatabase.app';
  const url = `${DB}/views.json`;

  const el = document.createElement('div');
  el.hidden = true;
  el.style.cssText = 'position:absolute;left:18px;bottom:16px;display:flex;align-items:center;gap:6px;font-size:13px;line-height:1;color:#888';
  el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 110-8 4 4 0 010 8z"/></svg><span></span>';
  const card = document.querySelector('main');
  card.style.position = 'relative';
  card.style.paddingBottom = '52px';
  card.append(el);

  async function run() {
    let seen = false;
    try { seen = !!localStorage.getItem('viewed'); } catch (e) {}
    try {
      // count each browser once
      if (!seen) {
        const res = await fetch(url, { method: 'PUT', body: JSON.stringify({ '.sv': { increment: 1 } }) });
        if (res.ok) try { localStorage.setItem('viewed', '1'); } catch (e) {}
      }
      const res = await fetch(url);
      const n = await res.json();
      if (!res.ok || typeof n !== 'number') return;
      el.querySelector('span').textContent = n.toLocaleString('en');
      el.setAttribute('aria-label', `${n} views`);
      el.hidden = false;
      // inline display:flex would override hidden, so set it here
      el.style.display = 'flex';
    } catch (e) {}
  }

  el.style.display = 'none';
  run();
})();