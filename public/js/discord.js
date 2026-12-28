(() => {
  const ID = '769414463106580550';

  const style = document.createElement('style');
  style.textContent = `
    a.dc{flex:none;display:flex;align-items:center;gap:12px;width:calc(100% - 64px);max-width:320px;height:auto;margin-top:16px;padding:14px 18px;border-radius:14px;background:#ffffff0a;border:1px solid #ffffff24;box-shadow:0 0 40px #ffffff14;text-align:left;text-decoration:none}
    a.dc:hover{transform:scale(1.02)}
    @media (min-width:900px) and (orientation:landscape){a.dc{max-width:460px}}
    @media (prefers-reduced-motion:no-preference){a.dc{animation:rise .8s 2.4s both}}
    a.dc[hidden]{display:none}
    .dc-av{position:relative;flex:none;width:52px;height:52px}
    .dc-av img{width:100%;height:100%;border-radius:50%}
    .dc-av i{position:absolute;right:0;bottom:0;width:14px;height:14px;border-radius:50%;border:3px solid #000}
    .dc-text{flex:1;min-width:0}
    .dc-text::before{content:"Discord";display:block;margin-bottom:2px;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8b95f6}
    .dc-text b,.dc-text span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .dc-text b{font-size:15px}
    .dc-text span{font-size:12px;color:#999}
    .dc-art{flex:none;width:48px;height:48px;border-radius:10px}`;
  document.head.append(style);

  const card = document.createElement('a');
  card.className = 'dc';
  card.hidden = true;
  card.target = '_blank';
  card.rel = 'noopener noreferrer';
  card.href = `https://discord.com/users/${ID}`;
  card.innerHTML = '<span class="dc-av"><img alt=""><i></i></span><span class="dc-text"><b></b><span></span><span></span></span><img class="dc-art" alt="" hidden>';
  // wrapper keeps the status out of Google's preview text
  const wrap = document.createElement('div');
  wrap.setAttribute('data-nosnippet', '');
  wrap.style.display = 'contents';
  wrap.append(card);
  document.querySelector('.stack').append(wrap);

  const [avatar, art] = card.querySelectorAll('img');
  const dot = card.querySelector('i');
  const [name, line1, line2] = card.querySelectorAll('.dc-text > *');
  const colors = { online: '#23a55a', idle: '#f0b232', dnd: '#f23f43', offline: '#80848e' };
  const verbs = ['Playing', 'Streaming', 'Listening to', 'Watching', '', 'Competing in'];

  function artUrl(act, spotify) {
    if (act.type === 2 && spotify) return spotify.album_art_url;
    const img = act.assets && act.assets.large_image;
    if (!img) return '';
    if (img.startsWith('mp:')) return 'https://media.discordapp.net/' + img.slice(3);
    return `https://cdn.discordapp.com/app-assets/${act.application_id}/${img}.png`;
  }

  async function update() {
    try {
      const { success, data } = await (await fetch(`https://api.lanyard.rest/v1/users/${ID}`)).json();
      if (!success) return;
      const user = data.discord_user;
      const act = data.activities.find(a => a.type !== 4);
      const custom = data.activities.find(a => a.type === 4);

      avatar.src = user.avatar
        ? `https://cdn.discordapp.com/avatars/${ID}/${user.avatar}.png?size=128`
        : 'https://cdn.discordapp.com/embed/avatars/0.png';
      dot.style.background = colors[data.discord_status];
      name.textContent = user.global_name || user.username;

      if (act) {
        line1.textContent = act.type === 2 ? `Listening to ${act.name}` : `${verbs[act.type]} ${act.name}`;
        line2.textContent = [act.details, act.state].filter(Boolean).join(' · ');
      } else {
        line1.textContent = (custom && custom.state) || data.discord_status.replace('dnd', 'do not disturb');
        line2.textContent = '';
      }

      const url = act ? artUrl(act, data.spotify) : '';
      art.hidden = !url;
      if (url) art.src = url;
      card.hidden = false;
    } catch (e) {
      // keep the last shown state if the request fails
    }
  }

  update();
  setInterval(update, 15000);
})();