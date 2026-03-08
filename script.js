/* ============================================================
   RAMY AL TURKEY — script.js  v5.0  CLEAN
   ============================================================ */
'use strict';

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;

document.addEventListener('DOMContentLoaded', () => {

/* ═══ 1. SMOOTH SCROLL ═══════════════════ */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (!href || href === '#') return;
  const tgt = document.querySelector(href);
  if (!tgt) return;
  e.preventDefault();
  window.scrollTo({ top: tgt.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
});

/* ═══ 2. PRELOADER ═══════════════════════ */
(function() {
  const el = $('#preloader');
  if (!el) return;
  const pctEl = el.querySelector('.pre-pct');
  const barEl = el.querySelector('.pre-bar');
  document.body.style.overflow = 'hidden';
  let v = 0;
  const steps = [[30,100],[65,280],[85,180],[100,140]];
  let si = 0;
  function next() { if (si >= steps.length) return; const [val,ms] = steps[si++]; setTimeout(() => { v = val; next(); }, ms); }
  next();
  (function tick() {
    const cur = lerp(+el.dataset.v||0, v, .09);
    el.dataset.v = cur;
    const n = Math.min(Math.floor(cur), 100);
    if (pctEl) pctEl.textContent = n;
    if (barEl)  barEl.style.width = n + '%';
    if (cur < 99.5) requestAnimationFrame(tick);
    else {
      if (pctEl) pctEl.textContent = 100;
      if (barEl)  barEl.style.width = '100%';
      setTimeout(() => { el.classList.add('done'); document.body.style.overflow = ''; }, 300);
    }
  })();
})();

/* ═══ 3. CURSOR ══════════════════════════ */
(function() {
  const dot = $('#c-dot'), ring = $('#c-ring'), trail = $('#c-trail'), label = $('#c-label');
  if (!dot) return;
  if (window.matchMedia('(pointer:coarse)').matches) {
    [dot,ring,trail,label].forEach(e => e && (e.style.display='none'));
    document.body.style.cursor = 'auto'; return;
  }
  let mx=-300,my=-300,rx=-300,ry=-300,tx=-300,ty=-300;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  (function loop() {
    dot.style.transform = `translate(${mx-4}px,${my-4}px)`;
    rx=lerp(rx,mx-18,.22); ry=lerp(ry,my-18,.22);
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    tx=lerp(tx,mx-50,.07); ty=lerp(ty,my-50,.07);
    trail.style.transform = `translate(${tx}px,${ty}px)`;
    if (label) label.style.transform = `translate(${mx+16}px,${my-8}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    const el = e.target.closest('a,button,[data-magnetic]');
    if (!el) return;
    ring.classList.add('hov'); dot.classList.add('hov');
    const lbl = el.dataset.cursor;
    if (lbl && label) { label.textContent = lbl; label.classList.add('show'); }
  });
  document.addEventListener('mouseout', e => {
    const el = e.target.closest('a,button,[data-magnetic]');
    if (!el) return;
    ring.classList.remove('hov'); dot.classList.remove('hov');
    if (label) label.classList.remove('show');
  });
  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicking'));
  $$('.orb').forEach(orb => {
    const c = getComputedStyle(orb).getPropertyValue('--c').trim();
    orb.addEventListener('mouseenter', () => { ring.style.borderColor=c; ring.style.boxShadow=`0 0 18px ${c}88`; });
    orb.addEventListener('mouseleave', () => { ring.style.borderColor=''; ring.style.boxShadow=''; });
  });
})();

/* ═══ 4. WEBGL PARTICLES ════════════════ */
(function() {
  const canvas = $('#bg-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) return;
  function resize() { canvas.width=innerWidth; canvas.height=innerHeight; gl.viewport(0,0,canvas.width,canvas.height); }
  resize(); window.addEventListener('resize', resize);
  const vs=`attribute vec2 a_pos;attribute float a_size,a_alpha;uniform vec2 u_res;varying float v_a;void main(){vec2 c=(a_pos/u_res)*2.0-1.0;c.y=-c.y;gl_Position=vec4(c,0,1);gl_PointSize=a_size;v_a=a_alpha;}`;
  const fs=`precision mediump float;varying float v_a;uniform vec3 u_col;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;gl_FragColor=vec4(u_col,smoothstep(.5,.1,d)*v_a);}`;
  function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x;}
  const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));
  gl.linkProgram(p); gl.useProgram(p);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  const N=160, pos=new Float32Array(N*2), vel=new Float32Array(N*2), sz=new Float32Array(N), al=new Float32Array(N);
  for(let i=0;i<N;i++){pos[i*2]=Math.random()*canvas.width;pos[i*2+1]=Math.random()*canvas.height;vel[i*2]=(Math.random()-.5)*.35;vel[i*2+1]=(Math.random()-.5)*.35;sz[i]=Math.random()*2.2+.8;al[i]=Math.random()*.45+.08;}
  const bP=gl.createBuffer(),bS=gl.createBuffer(),bA=gl.createBuffer();
  const aP=gl.getAttribLocation(p,'a_pos'),aS=gl.getAttribLocation(p,'a_size'),aA=gl.getAttribLocation(p,'a_alpha');
  const uR=gl.getUniformLocation(p,'u_res'),uC=gl.getUniformLocation(p,'u_col');
  (function draw(){
    for(let i=0;i<N;i++){pos[i*2]+=vel[i*2];pos[i*2+1]+=vel[i*2+1];if(pos[i*2]<0)pos[i*2]=canvas.width;if(pos[i*2]>canvas.width)pos[i*2]=0;if(pos[i*2+1]<0)pos[i*2+1]=canvas.height;if(pos[i*2+1]>canvas.height)pos[i*2+1]=0;}
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uR,canvas.width,canvas.height);
    const l=document.body.classList.contains('light');
    gl.uniform3f(uC,l?.24:.36,l?.49:.61,1);
    gl.bindBuffer(gl.ARRAY_BUFFER,bP);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bS);gl.bufferData(gl.ARRAY_BUFFER,sz,gl.STATIC_DRAW);gl.enableVertexAttribArray(aS);gl.vertexAttribPointer(aS,1,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bA);gl.bufferData(gl.ARRAY_BUFFER,al,gl.STATIC_DRAW);gl.enableVertexAttribArray(aA);gl.vertexAttribPointer(aA,1,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.POINTS,0,N); requestAnimationFrame(draw);
  })();
})();

/* ═══ 5. NAVBAR ══════════════════════════ */
(function() {
  const nav = $('#nav'); if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 50), {passive:true});
  const allLinks = [...$$('.nav-links a'), ...$$('.drw-link')];
  $$('section[id]').forEach(sec => {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) allLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${sec.id}`));
      });
    }, { rootMargin:'-45% 0px -45% 0px' }).observe(sec);
  });
})();

/* ═══ 6. DRAWER ══════════════════════════ */
(function() {
  const hbg=$('#hamburger'), drw=$('#drawer'), ov=$('#drawerOverlay'), cls=$('#drawerClose');
  if (!hbg||!drw) return;
  function open() {
    drw.classList.add('open'); ov.classList.add('open'); hbg.classList.add('open');
    document.body.style.overflow='hidden';
    $$('.drw-link').forEach((l,i) => {
      l.style.cssText='opacity:0;transform:translateX(18px)';
      setTimeout(() => l.style.cssText='opacity:1;transform:translateX(0);transition:opacity .3s,transform .3s', 60+i*50);
    });
  }
  function close() { drw.classList.remove('open'); ov.classList.remove('open'); hbg.classList.remove('open'); document.body.style.overflow=''; }
  hbg.addEventListener('click', () => drw.classList.contains('open') ? close() : open());
  ov.addEventListener('click', close); cls?.addEventListener('click', close);
  $$('.drw-link').forEach(l => l.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key==='Escape') close(); });
})();

/* ═══ 7. HERO — morph + tilt ════════════ */
(function() {
  const el = $('#morph-text');
  if (el) {
    const words=['Full Stack Engineer','Flutter Developer','Dart Expert','React Developer','Node.js Engineer','Mobile App Builder'];
    const g='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
    let wi=0, busy=false;
    function scramble(next) {
      if(busy)return; busy=true;
      let f=0; const max=16, len=Math.max(el.textContent.length,next.length);
      (function t(){ f++; const prog=f/max; let out='';
        for(let i=0;i<len;i++) out+=i<Math.floor(prog*next.length)?(next[i]||''):g[Math.floor(Math.random()*g.length)];
        el.textContent=out; f<max?requestAnimationFrame(t):(el.textContent=next,busy=false);
      })();
    }
    setInterval(() => { wi=(wi+1)%words.length; scramble(words[wi]); }, 2800);
  }
  const card = $('#heroCard');
  if (card) {
    card.addEventListener('mousemove', e => {
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*10}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform='');
  }
})();

/* ═══ 8. SCROLL REVEAL ═══════════════════
   RULE: only .reveal class, no tl-item conflicts
═══════════════════════════════════════════ */
(function() {
  const els = $$('.reveal');
  if (!els.length) return;
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    els.forEach(el => { el.style.opacity='1'; el.style.transform='none'; }); return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      setTimeout(() => el.classList.add('visible'), parseInt(el.dataset.delay||0,10));
      io.unobserve(el);
    });
  }, { threshold:0.07, rootMargin:'0px 0px -30px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ═══ 9. SKILL BARS ══════════════════════ */
(function() {
  const sec = $('#skills'); if (!sec) return;
  let done=false;
  new IntersectionObserver(([e]) => {
    if(!e.isIntersecting||done) return; done=true;
    $$('.skill-item',sec).forEach((item,i) => {
      const fill=item.querySelector('.si-fill'), pct=item.dataset.pct||'0';
      if(fill) setTimeout(()=>fill.style.width=pct+'%', i*90);
    });
  }, {threshold:.15}).observe(sec);
})();

/* ═══ 10. MAGNETIC BUTTONS ══════════════ */
(function() {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  $$('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r=el.getBoundingClientRect();
      el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.28}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform='');
  });
})();

/* ═══ 11. CONTACT FORM ═══════════════════ */
(function() {
  const form=$('#contactForm'); if(!form) return;
  const btnTxt=$('#btn-send-txt'), success=$('#cfSuccess');
  const re=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name=$('#cf-name').value.trim(), email=$('#cf-email').value.trim(), msg=$('#cf-msg').value.trim();
    if(!name||!re.test(email)||!msg) {
      form.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:380,easing:'ease'});
      return;
    }
    if(btnTxt) btnTxt.textContent='Sending...';
    setTimeout(() => {
      if(btnTxt) btnTxt.textContent='Send Message →';
      if(success){success.classList.add('show');setTimeout(()=>success.classList.remove('show'),5000);}
      form.reset();
    },1400);
  });
})();

/* ═══ 12. TESTIMONIALS ═══════════════════ */
(function() {
  const track=$('#testiTrack'), dotsBox=$('#testiDots');
  if(!track||!dotsBox) return;
  const cards=$$('.testi-card',track), total=cards.length;
  let cur=0, timer;
  const isMob=()=>innerWidth<=768;
  cards.forEach((_,i) => {
    const d=document.createElement('button');
    d.className='testi-dot'+(i===0?' active':'');
    d.addEventListener('click',()=>{go(i);restart();});
    dotsBox.appendChild(d);
  });
  function go(idx) {
    cur=((idx%total)+total)%total;
    if(isMob()) cards.forEach((c,i)=>c.classList.toggle('active',i===cur));
    else cards.forEach((c,i)=>{c.style.opacity=i===cur?'1':'.45';c.style.transform=i===cur?'translateY(-6px) scale(1.015)':'';c.style.transition='opacity .4s,transform .4s';});
    $$('.testi-dot',dotsBox).forEach((d,i)=>d.classList.toggle('active',i===cur));
  }
  function restart(){clearInterval(timer);timer=setInterval(()=>go(cur+1),4500);}
  $('#testPrev')?.addEventListener('click',()=>{go(cur-1);restart();});
  $('#testNext')?.addEventListener('click',()=>{go(cur+1);restart();});
  track.addEventListener('mouseenter',()=>clearInterval(timer));
  track.addEventListener('mouseleave',restart);
  let t0=0;
  track.addEventListener('touchstart',e=>{t0=e.touches[0].clientX;},{passive:true});
  track.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-t0;if(Math.abs(dx)>50){go(dx<0?cur+1:cur-1);restart();}});
  window.addEventListener('resize',()=>go(cur));
  go(0); restart();
})();

/* ═══ 13. STATS COUNT-UP ════════════════ */
(function() {
  $$('.stat-num').forEach(el => {
    let fired=false;
    new IntersectionObserver(([e]) => {
      if(!e.isIntersecting||fired) return; fired=true;
      const end=+(el.dataset.target||0), suffix=el.dataset.suffix||'', t0=performance.now(), dur=1700;
      (function tick(now){ const p=Math.min((now-t0)/dur,1), ease=1-Math.pow(1-p,4);
        el.textContent=Math.floor(ease*end)+suffix; p<1?requestAnimationFrame(tick):(el.textContent=end+suffix);
      })(t0);
    },{threshold:.35}).observe(el);
  });
})();

/* ═══ 14. TIMELINE LINE DRAW ════════════ */
(function() {
  const fill=$('.tl-line-fill'); if(!fill) return;
  new IntersectionObserver(([e])=>{if(e.isIntersecting){fill.classList.add('drawn');}},{threshold:.05}).observe($('.tl-line')||fill);
})();

/* ═══ 15. SCROLL PROGRESS ═══════════════ */
(function() {
  const bar=$('#scroll-progress'); if(!bar) return;
  function upd(){const t=document.documentElement.scrollHeight-innerHeight;if(t>0)bar.style.width=Math.min(scrollY/t*100,100)+'%';}
  window.addEventListener('scroll',upd,{passive:true}); upd();
})();

/* ═══ 16. BACK TO TOP ════════════════════ */
(function() {
  const btn=$('#back-to-top'); if(!btn) return;
  window.addEventListener('scroll',()=>btn.classList.toggle('visible',scrollY>400),{passive:true});
  btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();

/* ═══ 17. THEME TOGGLE ═══════════════════ */
(function() {
  const btn=$('#theme-toggle'), icon=$('#theme-icon'); if(!btn) return;
  function apply(t){
    document.body.classList.toggle('light',t==='light');
    if(icon) icon.textContent = t==='light' ? '☀️' : '🌙';
    localStorage.setItem('theme',t);
  }
  // Always default to dark unless user explicitly chose light
  const saved = localStorage.getItem('theme');
  apply(saved === 'light' ? 'light' : 'dark');
  btn.addEventListener('click',()=>apply(document.body.classList.contains('light')?'dark':'light'));
})();

/* ═══ 18. SECTION TITLE REVEAL ══════════ */
(function() {
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const st=document.createElement('style');
  st.textContent='.sec-title{clip-path:inset(0 100% 0 0);transition:clip-path .9s cubic-bezier(.16,1,.3,1)}.sec-title.revealed{clip-path:inset(0 0 0 0)}';
  document.head.appendChild(st);
  new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');}});
  },{threshold:.08,rootMargin:'0px 0px -10px 0px'}).observe ? $$('.sec-title').forEach(el=>
    new IntersectionObserver(([e])=>{if(e.isIntersecting)e.target.classList.add('revealed');},{threshold:.08}).observe(el)
  ) : null;
})();

/* ═══ 19. HERO PARALLAX ══════════════════ */
(function() {
  if(window.matchMedia('(max-width:1100px),(prefers-reduced-motion:reduce)').matches) return;
  const card=$('#heroCard'); if(!card) return;
  let hov=false;
  card.addEventListener('mouseenter',()=>hov=true);
  card.addEventListener('mouseleave',()=>hov=false);
  let tick=false;
  window.addEventListener('scroll',()=>{
    if(tick||hov) return; tick=true;
    requestAnimationFrame(()=>{ card.style.transform=`translateY(${scrollY*.06}px)`; tick=false; });
  },{passive:true});
})();

/* ═══ 20. EXPERIENCE — CINEMATIC CARDS ════════════════════════════════
   Cards slide in from their side with staggered 3D depth.
   NO conflict with .reveal — tl-item has its OWN observer.
   Each card gets: entrance anim + hover lift + glowing border + dot pulse
══════════════════════════════════════════════════════════════════════ */
(function() {
  const items = $$('.tl-item');
  if (!items.length) return;

  // Inject keyframes once
  const st = document.createElement('style');
  st.textContent = `
    @keyframes tlInRight{from{opacity:0;transform:translateX(-60px) rotateY(-12deg) scale(.95)}to{opacity:1;transform:none}}
    @keyframes tlInLeft {from{opacity:0;transform:translateX( 60px) rotateY( 12deg) scale(.95)}to{opacity:1;transform:none}}
    @keyframes tlDotPop {0%{transform:scale(1)}50%{transform:scale(1.8)}100%{transform:scale(1.3)}}

    /* Base state — hidden, no animation yet */
    .tl-item { opacity: 0; }

    /* Triggered state */
    .tl-item.tl-right.tl-in {
      animation: tlInRight .75s cubic-bezier(.16,1,.3,1) forwards;
    }
    .tl-item.tl-left.tl-in {
      animation: tlInLeft  .75s cubic-bezier(.16,1,.3,1) forwards;
    }

    /* Dot pop on entrance */
    .tl-item.tl-in .tl-dot {
      animation: tlDotPop .5s .4s cubic-bezier(.34,1.56,.64,1) forwards;
    }

    /* Hover — card lifts */
    .tl-card {
      transition:
        transform   .4s cubic-bezier(.16,1,.3,1),
        box-shadow  .4s,
        border-color .4s;
    }
    .tl-item:hover .tl-card {
      transform: translateY(-8px);
      box-shadow: 0 24px 60px rgba(0,0,0,.45);
      border-color: rgba(91,155,255,.35);
    }

    /* Date color shift on hover */
    .tl-date { transition: color .3s, letter-spacing .3s; }
    .tl-item:hover .tl-date { color: var(--a2); letter-spacing: 2.5px; }

    /* Dot glow on hover */
    .tl-dot { transition: transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .35s; }
    .tl-item:hover .tl-dot {
      transform: scale(1.6);
      box-shadow: 0 0 0 4px var(--bg2), 0 0 0 6px var(--a1), 0 0 32px rgba(91,155,255,.75);
    }

    /* Chip hover shimmer */
    .tl-chips span {
      transition: background .25s, border-color .25s, color .25s, transform .25s;
    }
    .tl-item:hover .tl-chips span:hover {
      background: rgba(91,155,255,.2);
      border-color: rgba(91,155,255,.4);
      transform: translateY(-2px);
    }
  `;
  document.head.appendChild(st);

  const mob = window.matchMedia('(max-width:1100px)').matches;
  let stagger = 0;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      const delay = stagger++ * 140;
      // On mobile everything becomes tl-right for correct animation direction
      if (mob) item.classList.add('tl-right');
      item.style.animationDelay = delay + 'ms';
      setTimeout(() => item.classList.add('tl-in'), delay);
      io.unobserve(item);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

  items.forEach(item => io.observe(item));
})();

/* ═══ 21. FLUTTER SHOWCASE — living ambient glow ═══ */
(function() {
  const card = $('.flutter-showcase'); if (!card) return;
  let h = 185, dir = 1;
  // Breathing glow — hue cycles 185→215→185
  setInterval(() => {
    h += dir * 0.3;
    if (h >= 215) dir = -1;
    if (h <= 185) dir = 1;
    const intensity = 0.06 + 0.04 * Math.sin((h - 185) / 30 * Math.PI);
    card.style.boxShadow = [
      `0 0 80px hsla(${h},85%,65%,${intensity})`,
      `0 0 140px hsla(${h+15},75%,60%,${intensity * 0.5})`,
      `inset 0 0 50px hsla(${h},85%,65%,${intensity * 0.4})`
    ].join(',');
  }, 50);

  // Code lines inside — typing cursor blink on last line
  const code = card.querySelector('.fcw-code code');
  if (code) {
    const lines = code.innerHTML.split('\n');
    const last  = lines[lines.length - 1];
    // Add blinking cursor to last line
    lines[lines.length - 1] = last + '<span class="code-cursor">|</span>';
    code.innerHTML = lines.join('\n');
    // Inject cursor CSS
    const st = document.createElement('style');
    st.textContent = `
      .code-cursor {
        display: inline-block;
        width: 2px;
        background: var(--teal);
        margin-left: 2px;
        animation: cursorBlink 1.1s step-end infinite;
        vertical-align: text-bottom;
        height: 1.1em;
      }
      @keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }
    `;
    document.head.appendChild(st);
  }

  // Hover: code window tilts slightly
  const win = card.querySelector('.fshow-code-win');
  if (win) {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const xp = (e.clientX - r.left) / r.width  - 0.5;
      const yp = (e.clientY - r.top)  / r.height - 0.5;
      win.style.transform = `perspective(800px) rotateY(${xp * 5}deg) rotateX(${-yp * 3}deg) translateZ(8px)`;
      win.style.transition = 'transform .15s ease';
    });
    card.addEventListener('mouseleave', () => {
      win.style.transform = '';
      win.style.transition = 'transform .5s ease';
    });
  }
})();

/* ═══ 22. PROJECT STAGGER ════════════════ */
(function() {
  $$('.proj-item').forEach((el,i) => el.style.transitionDelay=`${i*70}ms`);
})();

/* ═══ 23. SERVICES — tap to flip on touch ══ */
(function() {
  if (!window.matchMedia('(hover:none)').matches) return;
  $$('.srv-card').forEach(card => {
    card.addEventListener('click', () => {
      const on = card.classList.contains('flipped');
      $$('.srv-card').forEach(c => c.classList.remove('flipped'));
      if (!on) card.classList.add('flipped');
    });
  });
})();

/* ═══ 24. CONSOLE SIGNATURE ══════════════ */
console.log('%c 👨‍💻 Ramy Al Turkey ','background:linear-gradient(135deg,#5b9bff,#b06aff);color:#fff;font-weight:900;font-size:16px;padding:8px 20px;border-radius:8px');
console.log('%c Full Stack & Flutter Engineer — available for hire','color:#5b9bff;font-size:12px');
console.log('%c ramy.alturkey@email.com','color:#8892aa;font-size:11px');

}); // end DOMContentLoaded
