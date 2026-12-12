(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nav = $('.nav'), menu = $('.menu');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  $$('.links a').forEach(a => a.addEventListener('click', () => toggle(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

  const tabs = $$('[role=tab]');
  const pick = t => tabs.forEach(x => {
    const on = x === t;
    x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
    $('#' + x.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.onclick = () => pick(t);
    t.onkeydown = e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const n = tabs[(i + step * (document.dir === 'rtl' ? -1 : 1) + tabs.length) % tabs.length];
      pick(n); n.focus();
    };
  });

  const reel = $('.reel');
  if (reel) {
  const [prev, next] = $$('.arrows button'), sign = document.dir === 'rtl' ? -1 : 1;
  const go = d => reel.scrollBy({ left: d * sign * 360, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  prev.onclick = () => go(-1); next.onclick = () => go(1);
  const ends = () => { const x = Math.abs(reel.scrollLeft); prev.disabled = x < 8; next.disabled = x > reel.scrollWidth - reel.clientWidth - 8; };
  reel.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  }

  $('form').onsubmit = e => {
    e.preventDefault();
    const f = e.target, v = n => f.elements[n].value.trim();
    const body = [v('message'), '', v('name'), v('business')].join('\n');
    location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('DigiGrowth: ' + v('need'))}&body=${encodeURIComponent(body)}`;
  };
})();
