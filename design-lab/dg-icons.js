/* Digi Growth original animated icon set.
 * Components are original illustrations, NOT Apple SF Symbols.
 * Brand palette and shape language: navy rounded open paths, vivid accents, growth-green terminal node.
 * Reduced motion supported through dg-icons.css.
 */
(function(){
  'use strict';
  const N='#0B1545',Y='#FFC700',C='#FF4D5E',P='#B03BE8',B='#0066FF',G='#12D6A0';
  const path=(d,color=N,cls='main',w=5.5)=>'<path class="dg-icon-'+cls+'" d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot=(x,y,r=4,color=G)=>'<circle class="dg-icon-growth" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const rect=(x,y,w,h,r=8,color=N,cls='main',th=5)=>'<rect class="dg-icon-'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" stroke="'+color+'" stroke-width="'+th+'" fill="none"/>';
  const circle=(x,y,r,color=N,cls='main',th=5)=>'<circle class="dg-icon-'+cls+'" cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+color+'" stroke-width="'+th+'" fill="none"/>';
  const symbols={
    intelligence: path('M16 50V34C16 20 27 13 40 13S64 23 64 36',N)+path('M16 50c0 9 7 15 16 15s16-7 16-16',Y,'accent')+path('M48 49c0-9 7-15 16-15',C,'accent')+dot(64,34,5),
    communication: path('M12 24C12 16 19 12 28 12h25c10 0 16 7 16 16v16c0 10-7 16-17 16H33L20 70V57c-5-3-8-8-8-14Z')+path('M25 37h12m9 0h9',C,'accent')+dot(60,17,5),
    innovation: path('M40 8v12M40 60v12M8 40h12M60 40h12',P,'accent')+path('M40 21c3 10 9 16 19 19-10 3-16 9-19 19-3-10-9-16-19-19 10-3 16-9 19-19Z')+dot(63,18,5),
    growth: path('M12 63h56M18 58V46m14 12V35m14 23V27m14 31V15',N)+path('M13 47c11-2 19-10 27-17s16-10 27-16',G,'accent')+path('M55 12h12v12',G,'accent')+dot(67,14,5),
    audits: rect(19,14,43,54,7)+path('M30 30l4 4 8-9M30 47l4 4 8-9',Y,'accent',4.7)+path('M47 32h8M47 49h7',N,'detail',3)+dot(60,17,5),
    research: circle(35,36,22)+path('M51 52l16 16',N)+path('M20 40l11-12 9 7 13-14',B,'accent')+dot(53,21,5),
    strategy: path('M12 59c11-10 18-18 28-18s15 8 27-12',N)+path('M55 29h12v12',P,'accent')+circle(16,59,4,N,'detail',3)+circle(40,41,4,N,'detail',3)+dot(67,29,5),
    marketing: path('M13 53l14-17 12 9 20-25',B,'accent')+path('M48 20h11v11',B,'accent')+path('M11 68h58',N)+path('M18 68V58m17 10V54m17 14V44',N,'detail',5)+dot(59,20,5),
    branding: path('M12 20c0-5 5-9 11-9h34c7 0 11 4 11 11v26c0 8-5 13-12 13H31L17 72V60c-3-2-5-6-5-12Z')+path('M25 37c7-7 13-7 20 0',C,'accent')+dot(55,37,5),
    media: rect(12,17,56,46,10)+path('M34 30l18 10-18 10Z',C,'accent')+dot(63,17,5),
    ai: rect(18,18,44,44,11)+path('M40 28v24m-12-12h24',P,'accent',4)+path('M40 28c0 8 4 12 12 12-8 0-12 4-12 12-1-8-4-12-12-12 8 0 12-4 12-12Z',P,'accent',3.8)+path('M40 10v8m0 44v8M10 40h8m44 0h8',N,'detail',3.5)+dot(62,18,5),
    technology: rect(11,19,58,43,8)+path('M27 36l-7 6 7 6m26-12 7 6-7 6',B,'accent',4)+path('M45 32l-9 20',N,'detail',4)+dot(64,19,5),
    analytics: path('M13 65h56M13 65V16',N)+path('M19 54l13-13 11 6 20-26',B,'accent')+circle(32,41,3,N,'detail',2)+dot(63,21,5),
    sales: path('M13 59c9-4 16-18 29-16 7 1 13-6 24-25',G,'accent')+path('M54 18h12v12',G,'accent')+path('M15 66h50',N)+circle(26,22,9)+circle(45,18,6)+path('M9 44c2-10 8-15 17-15s16 5 17 12',N)+dot(66,18,5),
    international: circle(40,40,27)+path('M13 40h54M40 13c-14 15-14 39 0 54M40 13c14 15 14 39 0 54',B,'accent',3.4)+dot(63,22,5),
    training: path('M12 51V27l27 7 29-7v25L40 61Z')+path('M12 27l28-14 28 14-28 13Z',Y,'accent')+path('M68 27v25',N,'detail',3.5)+dot(68,55,5)
  };
  const labels={
    intelligence:'Intelligence',communication:'Communication',innovation:'Innovation',growth:'Growth',
    audits:'Business Audits',research:'Market Research',strategy:'Business Strategy',marketing:'Digital Marketing',
    branding:'Branding and Communication',media:'Creative Production',ai:'AI and Automation',
    technology:'Digital Technology',analytics:'Data and Analytics',sales:'Sales and Business Development',
    international:'International Business',training:'Training and Development'
  };
  const resolve=href=>{
    const p=(href||'').replace(/\/index\.html.*$/,'').replace(/\/$/,'').split('/').filter(Boolean).pop();
    return ({
      'business-audits':'audits','market-research':'research','business-strategy-consulting':'strategy',
      'digital-marketing-seo':'marketing','branding-communication':'branding',
      'creative-media-production':'media','ai-solutions-automation':'ai','digital-technology':'technology',
      'data-performance-analytics':'analytics','sales-business-development':'sales',
      'international-business':'international','training-development':'training'
    })[p];
  };
  function svg(name){
    if(!symbols[name])return null;
    const wrap=document.createElement('span');
    wrap.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" class="dg-brand-icon" role="img" aria-label="'+labels[name]+' icon">'+symbols[name]+'</svg>';
    return wrap.firstElementChild;
  }
  function appendIcon(host,name,position='prepend'){
    if(!host||host.querySelector(':scope > .dg-brand-icon'))return;
    const el=svg(name);if(!el)return;
    if(position==='prepend')host.prepend(el);else host.append(el);
  }
  function hydrate(){
    // Homepage: discipline cards, downstream of the original hero.
    document.querySelectorAll('main .hm a[href]').forEach(a=>{
      if(a.closest('.gh,.hero'))return;
      if(!a.querySelector('h3'))return;
      const key=resolve(a.getAttribute('href'));
      const group={research:'intelligence',branding:'communication',ai:'innovation',sales:'growth'}[key];
      if(group && a.parentElement?.classList.contains('hm-pillar-grid'))appendIcon(a,group);
    });
    // Expertise directory: twelve service icons, plus the four discipline emblems.
    const groups=document.querySelectorAll('main .groups > div');
    const pillars=['intelligence','communication','innovation','growth'];
    groups.forEach((group,i)=>{
      const h=group.querySelector('h3');
      if(h)appendIcon(h,pillars[i]);
      group.querySelectorAll('li a[href]').forEach(a=>{
        const name=resolve(a.getAttribute('href'));
        if(name)appendIcon(a,name);
      });
    });
    // Product/service pages: add relevant identity by page path, below the header, without touching homepage hero.
    if(!document.querySelector('main .gh')){
      const key=resolve(location.pathname);
      const top=document.querySelector('main .top:not(.nav) .wrap');
      if(key&&top)appendIcon(top,key);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hydrate,{once:true});else hydrate();
  window.DigiGrowthIcons=Object.freeze({svg,labels:Object.freeze(labels),names:Object.freeze(Object.keys(symbols))});
})();