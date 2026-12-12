(() => {
  const $ = s => document.querySelector(s), nav = $('.nav'), menu = $('.menu');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });
  const form = $('form');
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form), v = n => (d.get(n) || '').trim();
    const k = document.documentElement.lang === 'ar' ? ['الأهداف', 'القطاع', 'الأسواق', 'الموقع'] : ['Goals', 'Industry', 'Markets', 'Website'];
    const line = (i, x) => x ? `${k[i]}: ${x}` : '';
    const body = [v('message'), '', line(0, d.getAll('goal').join('; ')), line(1, v('industry')), line(2, v('markets')), line(3, v('website')), '', v('name'), v('company')].join('\n').replace(/\n{3,}/g, '\n\n');
    location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('DigiGrowth: ' + v('company'))}&body=${encodeURIComponent(body)}`;
  };
})();
