/* Homepage hero animation. Timings are in T below; the logo contours are identical to assets/logo/logo.svg. */
(() => {
  const $ = id => document.getElementById('gh-'+id), root = document.documentElement, NS = 'http://www.w3.org/2000/svg';
  const q = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- the score: every beat in seconds ---------- */
  const T = {
    dotIn: .12,                       // silence, then one point
    draw: .6,  lift: 2.1,  land: 2.8, // one unbroken stroke, take-off, landing
    word: 2.78, wordEnd: 3.75,        // the name slides out from behind the mark
    leave: 3.92,                      // growth leaves first...
    dock: 3.97, dockEnd: 4.9,         // ...and the logo follows it out, into the header
    calm: 4.4,                       // "Every business is different."
    stop: 5.55,                       // the dot lands as the full stop
    rest: 5.35, end: 6.5
  };

  const RTL = root.dir==='rtl', dir = RTL?-1:1;   // Arabic is written right to left; the logo itself never flips

  /* ---------- motion maths ---------- */
  const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x)), mix = (a,b,p) => a+(b-a)*p;
  const span = (t,a,b) => clamp((t-a)/(b-a));
  const logmix = (a,b,p) => Math.exp(mix(Math.log(a),Math.log(b),p));
  function bezier(x1,y1,x2,y2){
    const f=(a,b,u)=>3*a*u*(1-u)*(1-u)+3*b*u*u*(1-u)+u*u*u;
    return x=>{ if(x<=0)return 0; if(x>=1)return 1; let lo=0,hi=1,u=x;
      for(let i=0;i<24;i++){ f(x1,x2,u)<x?lo=u:hi=u; u=(lo+hi)/2; } return f(y1,y2,u); };
  }
  const glide = bezier(.62,0,.08,1), settle = bezier(.16,1,.3,1), camera = bezier(.45,0,.2,1), sweep = bezier(.55,0,.28,1);
  const spring = (t,freq=9,damp=8) => t<=0?0:1-Math.exp(-damp*t)*(Math.cos(freq*t)+damp/freq*Math.sin(freq*t));
  // position with matched speeds at both ends, so the dot never stops at a joint
  const hermite = (p,a,b,va,vb,d) => { const p2=p*p,p3=p2*p; return (2*p3-3*p2+1)*a+(p3-2*p2+p)*va*d+(3*p2-2*p3)*b+(p3-p2)*vb*d; };

  /* ---------- geometry ---------- */
  const navyD=$('navy-d'), navyG=$('navy-g'), strand=['c1','c2','c3'].map($);
  const len = new Map([navyD,navyG,...strand].map(p=>[p,p.getTotalLength()]));
  const ARC = len.get(navyG), STRAND = strand.reduce((s,p)=>s+len.get(p),0);
  const mk = d => { const p=document.createElementNS(NS,'path'); p.setAttribute('d',d); return p; };
  // leaves along the tail's own tangent, arcs over the mark and falls into place
  const flight = mk('M159 230C113 150 112 -30 196 -34C240 -36 256 10 256 56'), FLIGHT = flight.getTotalLength();
  const at = (p,s) => p.getPointAtLength(s);

  // the wordmark, split into its ten letters
  const glyphs = 'M365.6 106.3Q376.2 106.3 384.8 109.6Q393.5 112.8 399.8 118.8Q406.1 124.7 409.6 133Q413 141.2 413 151.1Q413 161.1 409.5 169.3Q406.1 177.5 399.7 183.5Q393.3 189.5 384.4 192.8Q375.5 196 364.8 196H327.3V106.3ZM366.1 178.4Q371.5 178.4 376 176.5Q380.5 174.5 383.8 170.9Q387.1 167.3 389 162.3Q390.8 157.4 390.8 151.3Q390.8 145.2 388.9 140.2Q387 135.2 383.5 131.5Q380.1 127.8 375.4 125.9Q370.7 123.9 365.1 123.9H349.1V178.4ZM421.6 127.1H442.7V196H421.6ZM432.2 96Q437.1 96 440.3 99.2Q443.5 102.4 443.5 107.4Q443.5 112.3 440.3 115.5Q437.1 118.7 432.2 118.7Q427.3 118.7 424.1 115.5Q420.8 112.3 420.8 107.4Q420.8 102.4 424.1 99.2Q427.3 96 432.2 96ZM522.5 189.7Q522.5 199.5 517.8 206.7Q513.2 213.8 504.9 217.7Q496.6 221.6 485.4 221.6Q476.5 221.6 468.6 219.1Q460.8 216.5 454.9 212.6L462.5 198.2Q467.2 201.5 472.7 203.3Q478.1 205.1 483.9 205.1Q489.3 205.1 493.3 203.3Q497.2 201.5 499.3 198.1Q501.4 194.8 501.4 190.3V127.1H522.5ZM480.7 126.3Q489.3 126.3 495.4 130.3Q501.5 134.3 504.7 141.6Q507.9 149 507.9 159.1Q507.9 169.4 504.8 176.8Q501.7 184.3 495.7 188.3Q489.7 192.3 481.2 192.3Q472.4 192.3 465.7 188.2Q459 184 455.2 176.5Q451.3 169 451.3 159Q451.3 149.2 455.1 141.9Q458.8 134.6 465.4 130.5Q472.1 126.3 480.7 126.3ZM486.4 142.2Q481.9 142.2 478.5 144.3Q475.1 146.5 473.2 150.5Q471.3 154.4 471.2 159.6Q471.3 164.7 473.2 168.6Q475.1 172.6 478.5 174.8Q481.8 176.9 486.4 176.9Q490.8 176.9 494.2 174.8Q497.6 172.6 499.5 168.6Q501.4 164.7 501.4 159.6Q501.4 154.4 499.5 150.4Q497.6 146.5 494.2 144.3Q490.8 142.2 486.4 142.2ZM536 127.1H557.2V196H536ZM546.6 96Q551.6 96 554.8 99.2Q558 102.4 558 107.4Q558 112.3 554.8 115.5Q551.6 118.7 546.6 118.7Q541.7 118.7 538.5 115.5Q535.3 112.3 535.3 107.4Q535.3 102.4 538.5 99.2Q541.7 96 546.6 96ZM639 133.3Q634.1 128.6 627.7 125.9Q621.2 123.2 614.8 123.2Q609.1 123.2 604.2 125.3Q599.4 127.5 595.7 131.3Q592.1 135 590.1 140.1Q588 145.2 588 151.1Q588 157 590.1 162.1Q592.2 167.2 595.8 171.1Q599.5 174.9 604.4 177.1Q609.3 179.2 615 179.2Q620.2 179.2 626.5 176.8Q632.8 174.4 638 170.4L650.4 185.7Q645.7 189.1 639.5 191.8Q633.2 194.5 626.5 196Q619.8 197.5 613.5 197.5Q603.3 197.5 594.6 194Q585.9 190.5 579.4 184.2Q572.9 177.9 569.3 169.4Q565.7 160.9 565.7 151.1Q565.7 141.2 569.4 132.9Q573.1 124.5 579.7 118.2Q586.4 111.9 595.4 108.4Q604.4 105 614.9 105Q621.6 105 628.2 106.6Q634.8 108.2 640.8 111.2Q646.8 114.1 651.3 118.3ZM631.5 150.6H650.4V185.7H631.5ZM706.7 145.4Q699.9 144.7 694.8 146.8Q689.7 148.9 686.9 153Q684.1 157.2 684.1 162.9L679 162Q679 150.7 682.4 142.7Q685.7 134.7 692 130.5Q698.2 126.2 706.7 126.2ZM663 127.1H684.2V196H663ZM744.9 126.3Q756.1 126.3 764.5 130.7Q772.9 135.1 777.6 143Q782.2 150.9 782.2 161.5Q782.2 172 777.6 180Q772.9 187.9 764.5 192.3Q756.1 196.7 744.9 196.7Q733.7 196.7 725.2 192.3Q716.8 187.9 712.1 180Q707.5 172 707.5 161.5Q707.5 150.9 712.1 143Q716.8 135.1 725.2 130.7Q733.7 126.3 744.9 126.3ZM744.9 143.3Q740.1 143.3 736.5 145.6Q732.8 147.9 730.8 152.1Q728.8 156.3 728.8 161.7Q728.8 167.3 730.8 171.4Q732.8 175.6 736.5 177.9Q740.1 180.3 744.9 180.3Q749.7 180.3 753.3 177.9Q756.9 175.6 758.9 171.4Q760.9 167.3 760.9 161.7Q760.9 156.3 758.9 152.1Q756.9 147.9 753.3 145.6Q749.7 143.3 744.9 143.3ZM781.2 127.1H802.8L817.5 175.6L831.7 127.1H852.2L866.6 175.6L881.1 127.1H902L876.8 196H855.6L841.6 151.3L827.6 196H806.4ZM930.5 172Q930.5 176.3 932.2 178.1Q934 179.9 937 179.8Q938.9 179.8 941.1 179.2Q943.3 178.5 945.9 177.3L950.1 192.2Q946.4 194.4 941.6 195.7Q936.8 196.9 931.9 196.9Q925.4 196.9 920.3 194.5Q915.2 192.1 912.3 187.3Q909.4 182.5 909.4 175.4V111.1H930.5ZM899.8 130.2H948.9V144.2H899.8ZM1006.9 158.5Q1006.9 152.2 1003.5 148.6Q1000.1 145 994.2 145Q987.4 145 983.4 149.8Q979.5 154.6 979.5 162H974.3Q974.3 150 977.8 142.1Q981.3 134.1 987.7 130.2Q994.1 126.2 1002.9 126.2Q1010.6 126.2 1016.2 129.4Q1021.9 132.7 1025 138.6Q1028.1 144.5 1028.1 152.6V196H1006.9ZM958.3 101H979.5V196H958.3Z'.split('Z').filter(Boolean).map(s=>s+'Z');
  const letters = [2,2,3,2,2,2,2,1,2,2].map(n => $('word').appendChild(mk(glyphs.splice(0,n).join(''))));

  const calm = q('.gh-calm');
  calm.innerHTML = calm.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');
  const words=[...calm.children], em=q('.gh h1 em'), stopEl=q('.gh-stop'), hero=q('.gh'), copy=q('.gh-copy'), header=q('.nav'), nav=q('.nav .logo img');
  const tail=[q('.gh-intro'),q('.gh-lede'),q('.gh .dg-actions'),q('.gh-micro')],
        menu=[...document.querySelectorAll('.nav .links,.nav .lang,.nav .btn,.nav .menu')];

  /* ---------- layout: measured from the real page, so every landing is exact ---------- */
  let L;
  function measure(){
    const rel=r=>({x:r.left,y:r.top+scrollY,w:r.width,h:r.height}), box=rel(hero.getBoundingClientRect());
    const W=root.clientWidth, H=Math.min(box.y+box.h,innerHeight);
    const n=rel(nav.getBoundingClientRect()), s=rel(stopEl.getBoundingClientRect()), e=rel(em.getBoundingClientRect());
    const range=document.createRange(); range.selectNodeContents(em);
    const lineH=parseFloat(getComputedStyle(em).lineHeight), lines=Math.max(1,Math.round((e.h-.14*parseFloat(getComputedStyle(em).fontSize))/lineH));
    const rows=Array.from({length:lines},()=>({l:Infinity,r:-Infinity}));
    for(const c of range.getClientRects()){ const b=rel(c); if(b.w<3)continue;
      const row=rows[clamp(Math.floor((b.y+b.h/2-e.y)/lineH),0,lines-1)]; row.l=Math.min(row.l,b.x); row.r=Math.max(row.r,b.x+b.w); }
    const mark=Math.min(360,W*.5,H*.42)/258, lock=Math.min(780,W*.82)/1011;
    const C={x:W/2,y:H*.5};
    const dotHome={x:C.x+(256-529.5)*lock,y:C.y+(56-153)*lock};
    const end={x:s.x+s.w/2,y:s.y+s.h/2,r:s.w/2};
    // one continuous route: off the logo, then along every line of the sentence in reading order
    const reach=Math.min(W*.13,170), open=row=>RTL?row.r+end.r*1.5:row.l-end.r*1.5, close=row=>RTL?row.l-end.r:row.r+end.r;
    const first={x:open(rows[0]),y:end.y-(lines-1)*lineH};
    const bend=RTL?Math.min(first.x+reach*1.5,W+reach*.35):Math.max(first.x-reach*1.5,-reach*.35);
    let d=`M${dotHome.x} ${dotHome.y}C${dotHome.x-dir*reach*.5} ${dotHome.y-reach*.75} ${bend} ${first.y} ${first.x} ${first.y}`;
    rows.forEach((row,i)=>{ const y=end.y-(lines-1-i)*lineH, x0=open(row);
      if(i) d+=`C${close(rows[i-1])+dir*lineH*.9} ${y-lineH} ${x0-dir*lineH*.9} ${y} ${x0} ${y}`;
      row.from=mk(d).getTotalLength(); d+=`L${i===lines-1?end.x:close(row)} ${y}`; row.to=mk(d).getTotalLength(); });
    const turn=mk(d);
    L={W,H,C,mark,lock,nav:n,e,lineH,rows,end,turn,turnLen:turn.getTotalLength()};
  }

  /* ---------- the score, as pure functions of time ---------- */
  const DRAW=T.lift-T.draw, FLY=T.land-T.lift, vLift=455, vLand=190;
  const drawn = t => t<=T.draw?0 : t<T.lift?hermite(span(t,T.draw,T.lift),0,STRAND,0,vLift,DRAW) : STRAND;
  function dotUnit(t){                                      // the dot, in logo units
    if(t<T.lift){ let s=drawn(t); for(const p of strand){ const l=len.get(p); if(s<=l)return at(p,s); s-=l; } return at(strand[2],len.get(strand[2])); }
    if(t<T.land) return at(flight,hermite(span(t,T.lift,T.land),0,FLIGHT,vLift,vLand,FLY));
    const k=t-T.land; return {x:256,y:56+vLand/17*Math.exp(-9*k)*Math.sin(17*k)};   // keeps its landing speed, then settles
  }
  function cam(t){
    const {C,mark,lock,nav:n}=L, pull=camera(span(t,T.draw+.1,T.lift+.25)), wide=glide(span(t,T.word,T.wordEnd));
    const d=dotUnit(Math.min(t,T.lift)), follow=1-pull;
    let x=mix(153+(d.x-153)*follow,529.5,wide), y=153+(d.y-153)*follow;
    let s=logmix(logmix(mark*2.7,mark,pull),lock,wide);
    let cx=C.x, cy=C.y;
    if(t>T.dock){ const p=glide(span(t,T.dock,T.dockEnd)), to=n.w/1011;
      s=logmix(s,to,p); cx=mix(cx,n.x+(529.5-24)*to,p); cy=mix(cy,n.y+(153-26)*to,camera(span(t,T.dock,T.dockEnd-.08))); }
    return {s,tx:cx-x*s,ty:cy-y*s};
  }
  function dotScreen(t){
    if(t<T.leave){ const k=cam(t),d=dotUnit(t); return {x:d.x*k.s+k.tx,y:d.y*k.s+k.ty,r:19*k.s}; }
    const p=sweep(span(t,T.leave,T.stop)), b=at(L.turn,L.turnLen*p);
    return {x:b.x,y:b.y,r:logmix(19*L.lock,L.end.r,camera(clamp(p*1.15)))};
  }

  /* ---------- draw one frame ---------- */
  const lightOf=[...document.querySelectorAll('#gh-light-cam path')]; const beams=[lightOf[0],lightOf[2],lightOf[1]];
  const trace=(p,s)=>{ const l=p.getTotalLength(),k=clamp(s,0,l); p.style.visibility=k>.01?'visible':'hidden'; p.style.strokeDasharray=`${k} ${l+60}`; };
  const rise=(el,p,y,blur)=>{ el.style.opacity=clamp(p*1.15); el.style.transform=p<1?`translateY(${(1-p)*y}px)`:''; el.style.filter=p<.995&&blur?`blur(${(1-p)*blur}px)`:''; };
  function render(t){
    const k=cam(t), m=`translate(${k.tx} ${k.ty}) scale(${k.s})`, s=drawn(t);
    $('cam').setAttribute('transform',m);

    // the coloured strand follows the dot; its navy mirror follows half a beat behind
    let left=s; strand.forEach((p,i)=>{ trace(p,left); trace(beams[i],left); left-=len.get(p); });
    const echo=s-26*span(t,T.draw,T.draw+.4)*(1-span(t,T.lift-.2,T.lift));
    const stem=camera(span(t,T.lift-.28,T.land-.12))*100;
    trace(navyD,Math.min(echo,ARC)+stem); trace(navyG,echo-ARC);

    letters.forEach((g,i)=>{ const p=settle(span(t,T.word+.2+i*.04,T.word+.95+i*.04));
      g.setAttribute('transform',`translate(${-(1-p)*64} 0)`); g.style.opacity=clamp(p*1.25-.1); });

    // the dot: round at rest, slightly drawn out by speed in flight
    const d=dotScreen(t), dot=$('dot'), born=spring(t-T.dotIn,10,9);
    let a=0,st=1;
    if(t>T.lift&&t<T.stop){ const b=dotScreen(t-.012), v=Math.hypot(d.x-b.x,d.y-b.y)/.012;
      const amt=t<T.leave?span(t,T.lift,T.lift+.15)*(1-span(t,T.land-.15,T.land)):1;
      st=1+Math.min(.32,v/(L.W*9))*amt; a=Math.atan2(d.y-b.y,d.x-b.x)*57.2958; }
    dot.setAttribute('rx',Math.max(0,d.r*born*st)); dot.setAttribute('ry',Math.max(0,d.r*born/Math.sqrt(st)));
    dot.setAttribute('transform',`translate(${d.x} ${d.y}) rotate(${a})`);
    // when growth reaches the headline, the logo in the header is completed on the same beat
    const home=spring(t-(T.stop-.1),13,10); $('home-dot').setAttribute('r',Math.max(0,19*home));

    // light: cast by the finished mark, then left behind as the hero's atmosphere
    const glow=camera(span(t,T.draw+.2,T.land)), open=glide(span(t,T.dock-.1,T.dockEnd+.5));
    const big=Math.max(L.W/430,L.H/330);
    const gs=logmix(t<T.dock?k.s:L.lock,big,open), gx=mix(t<T.dock?k.tx:L.C.x-529.5*L.lock,L.W/2-153*big,open), gy=mix((t<T.dock?k.ty:L.C.y-153*L.lock)+26*L.mark,L.H*.56-153*big,open);
    $('light-cam').setAttribute('transform',`translate(${gx} ${gy}) scale(${gs})`);
    $('light').style.opacity=glow*mix(.3,.15,open);

    // headline: the first line simply arrives, the second is written by the dot
    words.forEach((w,i)=>rise(w,settle(span(t,T.calm+i*.06,T.calm+.7+i*.06)),26,7));
    if(t>=T.stop+.02) em.style.maskImage=em.style.webkitMaskImage='';
    else { const f=Math.max(28,L.W*.05), run=t>T.leave?L.turnLen*sweep(span(t,T.leave,T.stop)):0;
      const rows=L.rows.map((row,i)=>{ const end=i===L.rows.length-1;
        if(run<=row.from) return 'linear-gradient(transparent,transparent)';
        if(run>=row.to+(end?1e6:f)) return 'linear-gradient(#000,#000)';
        const x=(RTL?L.e.x+L.e.w-row.r:row.l-L.e.x)+(run-row.from)-L.end.r*2.4, soft=end?Math.min(f,(row.to-run)*.4+1):f;
        return `linear-gradient(${RTL?270:90}deg,#000 ${x-soft}px,transparent ${x}px)`; });
      em.style.maskImage=em.style.webkitMaskImage=rows.join(',');
      em.style.maskRepeat=em.style.webkitMaskRepeat='no-repeat';
      em.style.maskSize=em.style.webkitMaskSize=rows.map((_,i)=>`100% ${i===rows.length-1?L.lineH*1.3:L.lineH}px`).join(',');
      em.style.maskPosition=em.style.webkitMaskPosition=rows.map((_,i)=>`0 ${i*L.lineH}px`).join(','); }
    tail.forEach((el,i)=>rise(el,settle(span(t,T.rest+i*.09,T.rest+.85+i*.09)),18,0));
    menu.forEach(el=>{ el.style.opacity=span(t,T.dockEnd-.1,T.dockEnd+.45); });
  }

  /* ---------- playback ---------- */
  let raf=0, now=0, last=0, rate=1, playing=false;
  const styled=[...words,em,...tail,...menu];
  function stageOn(){ root.classList.add('gh-run','gh-ready'); copy.inert=header.inert=true; }
  function finish(){                                        // hand over to plain HTML: nothing left to keep in sync
    cancelAnimationFrame(raf); playing=false; now=T.end; measure(); render(T.end);
    styled.forEach(el=>el.removeAttribute('style'));
    root.classList.remove('gh-run','gh-ready'); copy.inert=header.inert=false;
    try{ sessionStorage.setItem('dg-intro','1') }catch{}
  }
  function tick(ts){
    const dt=Math.min(.05,(ts-(last||ts))/1000); last=ts; now+=dt*rate;
    if(now>=T.end) return finish();
    render(now); raf=requestAnimationFrame(tick);
  }
  function play(from=0){ cancelAnimationFrame(raf); if(reduce.matches) return finish(); stageOn(); measure(); now=from; last=0; rate=1; playing=true; render(now); raf=requestAnimationFrame(tick); }
  function seek(t){ cancelAnimationFrame(raf); playing=false; if(t>=T.end-.005) return finish(); stageOn(); measure(); now=t; render(t); }
  const hurry=()=>{ rate=5; };                              // anyone who wants to get going can
  ['wheel','touchmove','pointerdown','keydown'].forEach(n=>addEventListener(n,hurry,{passive:true}));
  addEventListener('resize',()=>{                           // ignore phones hiding their address bar
    const intro=root.classList.contains('gh-run'); if(!intro&&L&&L.W===root.clientWidth) return;
    measure(); render(now); if(!intro) styled.forEach(el=>el.removeAttribute('style')); });
  reduce.addEventListener?.('change',e=>{ if(e.matches) finish(); });
  window.dgHero={seek,play,finish,duration:T.end};

  // the page head decides whether the intro should run; otherwise only the background light is placed
  const begin=()=>{ try{ root.classList.contains('gh-run')&&scrollY<40?play():finish(); }catch(err){ root.classList.remove('gh-run','gh-ready'); copy.inert=header.inert=false; console.error(err); } };
  // measure with the real typeface, but never keep anyone waiting for it
  Promise.race([Promise.all([document.fonts.load('650 40px Alexandria',copy.textContent),nav.decode().catch(()=>{})]),new Promise(r=>setTimeout(r,900))]).then(begin,begin);
})();
