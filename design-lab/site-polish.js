/* Digi Growth Design Lab: page sections only. Existing hero scripts untouched. */
(() => {
  const root=document.body;
  if(!root || !root.classList.contains('lab-site')) return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches || !('IntersectionObserver' in window)) return;
  // Eligible objects start AFTER the hero/top introductory section.
  const targets=[...document.querySelectorAll([
    'main .hm:not(.hm-promise) .hm-head',
    'main .hm:not(.hm-promise) .hm-rail article',
    'main .hm:not(.hm-promise) .hm-hotels > *',
    'main .hm:not(.hm-promise) .hm-card',
    'main .hm:not(.hm-promise) .hm-panel',
    'main .pad > h2',
    'main .groups > div',
    'main .steps > li',
    'main .rows > li',
    'main .views > li',
    'main .what > ul > li',
    'main .faq details',
    'main .how ol > li',
    'main .duo > div',
    'main .three > .tile'
  ].join(','))].filter(el=>!el.closest('.gh, .hero, .gh-stage'));
  targets.forEach((el,i)=>{el.dataset.labReveal='';if(i%4)el.dataset.delay=String(i%4)});
  if(!targets.length)return;
  const io=new IntersectionObserver(entries=>{
    for(const entry of entries){if(!entry.isIntersecting)continue;entry.target.classList.add('lab-visible');io.unobserve(entry.target)}
  },{threshold:.07,rootMargin:'0px 0px 65px 0px'});
  // Observe first, then enable the hidden initial state only for downstream objects.
  targets.forEach(el=>io.observe(el));
  root.classList.add('lab-motion-ready');
  for(const el of targets){
    const r=el.getBoundingClientRect();
    if(r.top<innerHeight && r.bottom>0)el.classList.add('lab-visible');
  }
  reduce.addEventListener?.('change',e=>{
    if(e.matches){io.disconnect();root.classList.remove('lab-motion-ready');targets.forEach(el=>el.classList.add('lab-visible'))}
  });
})();
/* Load original brand symbols on all lab pages from this script's own folder.
 * No modification to the homepage hero and no third-party icon library. */
(()=>{
  const self=document.currentScript;
  if(!document.body?.classList.contains('lab-site') || !self?.src)return;
  const script=document.createElement('script');
  script.src=new URL('dg-icons.js',self.src).href;
  document.head.appendChild(script);
})();
