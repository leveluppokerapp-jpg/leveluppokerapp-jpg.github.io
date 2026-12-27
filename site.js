// menu on phones
const m = document.querySelector('.menu'), n = document.querySelector('.nav');
if (m) m.onclick = () => { const on = n.classList.toggle('on'); m.setAttribute('aria-expanded', on); m.textContent = on ? 'Close' : 'Menu'; };
const $ = i => document.getElementById(i);
// newest version number, beside every download button
fetch('version.json?t=' + Date.now()).then(r => r.json()).then(j => { if (j.version) document.querySelectorAll('.ver').forEach(v => { v.textContent = `Version ${j.version} for Android. Free. Google Play and iPhone are coming.`; }); }).catch(() => {});
// ?league=CODE (league invite) or ?code=CODE (a friend's code) turns the first page into the invite
const q = new URLSearchParams(location.search), lg = q.get('league'), c = (q.get('code') || lg || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
if (c && $('inv')) {
  $('inv').hidden = false; $('top').hidden = true; document.querySelector('.clock').hidden = true; $('code').textContent = c.length === 8 ? c.slice(0, 4) + ' ' + c.slice(4) : c;
  if (lg) { // p and n say who the invite is for, so the app can fill in their name
    $('invL').hidden = false; const who = ['p', 'n'].map(k => q.get(k) ? '&' + k + '=' + encodeURIComponent(q.get(k).slice(0, 80)) : '').join('') + (q.get('d') === '1' ? '&d=1' : ''), deal = q.get('d') === '1',
      mine = (location.hash.match(/^#i=[A-Za-z0-9_-]{4,400}$/) || [''])[0]; // their own email and phone, passed on to the app only
    const nm = (q.get('n') || '').trim().split(' ')[0].slice(0, 20); $('invH').textContent = nm ? `${nm}, you're invited to a league` : "You're invited to a league"; if (deal) { $('invH').textContent = nm ? `${nm}, you're invited to deal` : "You're invited to deal"; $('invL').querySelectorAll('li')[2].textContent = "Add your name. The admin says yes, and your table shows up on game night."; $('jb').textContent = 'I have the app. Be a dealer'; } $('jb').href = 'leveluppoker://join?league=' + c + who + mine;
    // the app reads this link the first time it opens, so nobody has to type the code
    const keep = () => { const t = location.origin + '/?league=' + c + who + mine, old = () => { const x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); }; try { navigator.clipboard.writeText(t).catch(old); } catch (e) { old(); } };
    document.querySelectorAll('[data-dl]').forEach(b => b.addEventListener('click', keep));
  } else { $('invF').hidden = false; $('invH').textContent = 'A friend sent you their code'; }
}
// the sample clock on the first page really runs
if ($('ckT')) {
  const L = [[100, 200], [200, 400], 0, [300, 600], [400, 800], [500, 1000]], names = ['Level 3', 'Level 4', 'Break', 'Level 5', 'Level 6', 'Level 7'], bl = a => a ? a.map(v => v.toLocaleString('en-US')).join(' / ') : 'Break';
  const t0 = Date.now() - 1000 * (20 * 60 + 5 * 60 + 13), mins = i => L[i] ? 20 : 10, show = () => { let s = Math.floor((Date.now() - t0) / 1000), i = 0; while (s >= mins(i) * 60) { s -= mins(i) * 60; i = (i + 1) % L.length; } const r = mins(i) * 60 - s, nx = L[(i + 1) % L.length];
    $('ckT').textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); $('ckL').textContent = names[i]; $('ckB').textContent = bl(L[i]); $('ckN').textContent = 'Next: ' + (nx ? bl(nx) : '10-minute break'); };
  show(); setInterval(show, 500);
}
