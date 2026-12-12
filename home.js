(() => {
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)');
  // Challenges gallery. Signs flip on right-to-left pages.
  const rail = $('.hm-rail'), [prev, next] = document.querySelectorAll('.hm-arrows button');
  const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
  const ends = () => { const x = Math.abs(rail.scrollLeft); prev.disabled = x < 8; next.disabled = x + rail.clientWidth > rail.scrollWidth - 8; };
  const go = d => rail.scrollBy({ left: d * dir * (rail.firstElementChild.offsetWidth + 20), behavior: calm.matches ? 'auto' : 'smooth' });
  prev.onclick = () => go(-1); next.onclick = () => go(1);
  rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  // Two hotels comparison. Bar lengths are illustrative, not data.
  const shapes = { a: ['34%', '28%', '23%'], b: ['100%', '88%', '24%'] }, weak = { a: 0, b: 2 };
  const bars = [...document.querySelectorAll('.hm-funnel li')];
  const show = k => {
    bars.forEach((b, i) => { b.style.setProperty('--w', shapes[k][i]); b.classList.toggle('hm-weak', i === weak[k]); });
    document.querySelectorAll('.hm-answer').forEach(a => a.hidden = a.dataset.hotel !== k);
  };
  $('.hm-switch').onchange = e => show(e.target.value); show($('.hm-switch input:checked').value);
  // Method: each step adds a stroke to the mark
  const stage = $('.hm-stage'), steps = [...document.querySelectorAll('.hm-steps li')];
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) stage.dataset.at = steps.indexOf(e.target) + 1; }), { rootMargin: '-60% 0px -35% 0px' });
  steps.forEach(s => seen.observe(s)); stage.dataset.at = 1; stage.parentElement.classList.add('hm-js');
})();
