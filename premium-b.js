/* Digi Growth Premium & Expressive — homepage-only progressive enhancement. */
(() => {
  const page = document.querySelector('body.premium-b');
  if (!page) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = [...page.querySelectorAll('[data-reveal]')];

  // Do not hide content unless a working observer is available and motion is wanted.
  if ('IntersectionObserver' in window && !reduced.matches) {
    page.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px 45px 0px' });
    elements.forEach(el => observer.observe(el));

    // Bring already-visible content in immediately without waiting for scroll.
    requestAnimationFrame(() => elements.filter(el => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    }).forEach(el => el.classList.add('is-visible')));
  }

  // Modest depth response on fine-pointer devices, without scroll hijacking.
  const art = page.querySelector('.p-art');
  const hero = page.querySelector('.dg-hero-visual');
  if (art && hero && window.matchMedia('(pointer:fine)').matches && !reduced.matches) {
    let frame = null;
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        art.style.setProperty('--tilt-x', (y * -4).toFixed(2) + 'deg');
        art.style.setProperty('--tilt-y', (x * 5).toFixed(2) + 'deg');
      });
    }, {passive:true});
    hero.addEventListener('pointerleave', () => {
      art.style.setProperty('--tilt-x', '0deg');
      art.style.setProperty('--tilt-y', '0deg');
    });
  }

  // Re-enable static layout immediately if motion preference changes.
  reduced.addEventListener?.('change', event => {
    if (event.matches) {
      page.classList.remove('motion-ready');
      elements.forEach(el => el.classList.add('is-visible'));
    }
  });
})();