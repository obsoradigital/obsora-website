(()=>{'use strict';const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();const toggle=$('.menu-toggle'),nav=$('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a')){toggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}})}
// Quote picker uses one shared visual and interaction model for every service option.
const quoteSend=$('[data-quote-send]');if(quoteSend){const status=$('[data-quote-status]');const params=new URLSearchParams(location.search);const initial=params.get('service');if(initial){const match=$(`input[value="${({ 'website-development':'Website Development','seo':'SEO & Google Business Profile','social-media':'Social Media Management','ads':'Google & Meta Ads','content-video':'Content, Video & Design','automation':'Business Workflow Automation'})[initial]||''}"]`);if(match)match.checked=true}quoteSend.addEventListener('click',()=>{const selected=$$('input[name="service"]:checked').map(x=>x.value);if(!selected.length){status.textContent='Select at least one service to prepare your message.';return}const msg='Hello Obsora Digital, I would like to discuss a project.\n\nServices: '+selected.join(', ')+'\n\nBusiness type: \nGoals: \nPreferred timeline: \nUseful links or references: ';status.textContent='Opening WhatsApp. Review your message before sending.';window.open('https://wa.me/919266725508?text='+encodeURIComponent(msg),'_blank','noopener')})}
// Native browser scroll plus modest reveal: no scroll hijacking or continuous JS animation.
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const el=e.target;const sibs=[...el.parentElement.children].filter(c=>c.classList.contains('reveal'));el.style.setProperty('--d',Math.min(sibs.indexOf(el),6)*60+'ms');el.classList.add('is-visible');obs.unobserve(el);setTimeout(()=>el.style.removeProperty('--d'),1700)}}),{threshold:.12});$$('.principle-grid article,.accountability-grid article,.capability-stack article,.deliverables li,.other-grid a,.faq-item,.bento-card').forEach(el=>{el.classList.add('reveal');obs.observe(el)})}
// Process timeline: the line draws itself as the section scrolls into view.
const tl=$('.process-timeline');
if(tl&&'IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const steps=[...tl.querySelectorAll('.step')],n=steps.length-1,narrow=matchMedia('(max-width:860px)');let raf=0;
 tl.classList.add('is-live');
 const update=()=>{raf=0;const r=tl.getBoundingClientRect(),vh=innerHeight;
  const p=Math.min(1,Math.max(0,(vh*(narrow.matches?.72:.85)-r.top)/(narrow.matches?r.height*.9:vh*.5)));
  steps.forEach((s,i)=>{s.style.setProperty('--f',Math.min(1,Math.max(0,p*n-i)).toFixed(3));s.classList.toggle('on',p>0&&p*n>=i-.02)})};
 const tick=()=>{if(!raf)raf=requestAnimationFrame(update)};
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick()}else{removeEventListener('scroll',tick);removeEventListener('resize',tick)}}),{rootMargin:'25% 0px'}).observe(tl);
 update();
}
const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
// Service rows: a soft glow and light line follow the cursor (CSS variable only).
if(finePointer){$$('.premium-svc').forEach(r=>r.addEventListener('pointermove',e=>{r.style.setProperty('--mx',(e.clientX-r.getBoundingClientRect().left).toFixed(0)+'px')},{passive:true}))}
// Spotlight hover on every card (glow follows the cursor via CSS variables)
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('.principle-grid article,.accountability-grid article,.capability-stack article,.faq-item,.deliverables li,.other-grid a,.insight-card,.quote-notes article,.bento-card,.tool').forEach(el=>el.classList.add('spot'));
if(finePointer){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.spot');if(!c)return;const b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left).toFixed(0)+'px');c.style.setProperty('--my',(e.clientY-b.top).toFixed(0)+'px')},{passive:true})}
// Scroll progress bar + subtle heading depth
const prog=$('.scroll-progress i'),depthEls0=0;let lastP='';const depthEls=$$('main section h2,main article h2,.contact-cta').filter(e=>!e.closest('.hero,.page-hero'));let sraf=0;
const navEl=$('#nav'),navHome=location.pathname==='/'||location.pathname==='/index.html';
if(navEl&&!navHome)setTimeout(()=>navEl.classList.add('on'),reduceMotion?0:700);
const onScroll=()=>{sraf=0;const vh=innerHeight,max=document.documentElement.scrollHeight-vh;if(navEl&&navHome&&scrollY>vh*.6)navEl.classList.add('on');
 if(prog){const pv=max>0?Math.min(1,scrollY/max).toFixed(3):'0';if(pv!==lastP){lastP=pv;prog.style.setProperty('--scroll-progress',pv)}}
 if(!reduceMotion)depthEls.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom<-120||r.top>vh+120)return;const v=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh)).toFixed(2);if(e._sy!==v){e._sy=v;e.style.setProperty('--sy',v)}})};
addEventListener('scroll',()=>{if(!sraf)sraf=requestAnimationFrame(onScroll)},{passive:true});addEventListener('resize',onScroll);onScroll();
// Count-up numbers: add data-count="120" (optional data-prefix, data-suffix, data-decimals) to any element
const counters=$$('[data-count]');
if(counters.length){const run=el=>{const end=parseFloat(el.dataset.count),dec=+el.dataset.decimals||0,pre=el.dataset.prefix||'',suf=el.dataset.suffix||'',t0=performance.now();
 const f=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=pre+(end*(1-Math.pow(1-k,3))).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)};
 reduceMotion?el.textContent=pre+end.toFixed(dec)+suf:requestAnimationFrame(f)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io.unobserve(e.target)}}),{threshold:.4});counters.forEach(c=>io.observe(c))}
// FAQ: smooth open/close
$$('.faq-item').forEach(d=>{const s=d.querySelector('summary'),p=d.querySelector('p');if(!s||!p)return;
 const w=document.createElement('div');w.className='faq-body';d.insertBefore(w,p);w.appendChild(p);if(d.open)d.classList.add('is-open');
 s.addEventListener('click',e=>{e.preventDefault();const opening=!d.classList.contains('is-open');
  if(reduceMotion){d.open=opening;d.classList.toggle('is-open',opening);return}
  if(d._a)d._a.cancel();d.classList.toggle('is-open',opening);if(opening)d.open=true;
  const from=opening?0:w.offsetHeight,to=opening?w.scrollHeight:0;
  const a=d._a=w.animate([{height:from+'px',opacity:opening?0:1},{height:to+'px',opacity:opening?1:0}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
  a.onfinish=()=>{if(!opening)d.open=false;a.cancel();d._a=null}})});
// Escape closes the mobile menu
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=document.querySelector('.menu-open .menu-toggle');if(m)m.click()}});
// Tools & technology: uniform moving belts (static, wrapped grid without JS or with reduced motion)
const stackEl=$('.stack-section');
if(stackEl&&!reduceMotion){$$('.belt-track').forEach(t=>{const s=t.querySelector('.belt-set');if(!s)return;for(let i=0;i<3;i++){const c=s.cloneNode(true);c.setAttribute('aria-hidden','true');t.appendChild(c)}});stackEl.classList.add('is-live')}
// Bowl glow: 96x60 canvas stretched by CSS; fixed behind the hero, deepens and widens as you scroll
{const atmo=$('.atmo'),cv=$('#bg'),hero=$('.hero,.page-hero');
if(atmo&&cv&&hero){
 const ctx=cv.getContext('2d'),W=96,H=60,img=ctx.createImageData(W,H),pix=img.data;
 const OUT=[6,8,15],RIM=[16,38,104],CORE=[20,76,200],RND=.25,N=48;
 const K=[0,.03,.08,.18,.40,.66,.87,1.15,1.43,1.8],TP=[.30,.45,.65,.80,.95,1.05,1.05,1.10,1.30,2.40],HF=[.34,.38,.38,.38,.38,.46,.66,.90,1.60,3.00],SF=[.22,.26,.22,.22,.19,.16,.13,.10,.10,.10];
 const at=(q,A)=>{if(q<=K[0])return A[0];for(let i=1;i<K.length;i++)if(q<=K[i])return A[i-1]+(A[i]-A[i-1])*(q-K[i-1])/(K[i]-K[i-1]);return A[A.length-1]};
 const sm=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
 const CX=new Float32Array(N+1),CY=new Float32Array(N+1);
 const draw=(tip,half,soft,asp)=>{
  const T=Math.max(tip,.02),lift=Math.max(0,.02-tip);
  for(let i=0;i<=N;i++){const yy=-.3+(T+.3)*i/N;CX[i]=half*asp*Math.pow(Math.max(0,1-yy/T),.72);CY[i]=yy}
  for(let y=0;y<H;y++){const py=(y+.5)/H,edge=py<T?half*asp*Math.pow(1-py/T,.72):-1;
   for(let x=0;x<W/2;x++){const px=Math.abs((x+.5)/W-.5)*asp;let best=1e9;
    for(let i=0;i<N;i++){const ax=CX[i],ay=CY[i],dx=CX[i+1]-ax,dy=CY[i+1]-ay,l2=dx*dx+dy*dy;let t=l2?((px-ax)*dx+(py-ay)*dy)/l2:0;t=t<0?0:t>1?1:t;const ex=ax+dx*t-px,ey=ay+dy*t-py,dd=ex*ex+ey*ey;if(dd<best)best=dd}
    let sd=Math.sqrt(best);if(px<edge)sd=-sd;sd=sd-RND+lift;
    const g=1-sm((sd+soft)/(2*soft));let r,gr,b;
    if(g<.38){const t=sm(g/.38);r=OUT[0]+(RIM[0]-OUT[0])*t;gr=OUT[1]+(RIM[1]-OUT[1])*t;b=OUT[2]+(RIM[2]-OUT[2])*t}
    else{const t=sm((g-.38)/.62);r=RIM[0]+(CORE[0]-RIM[0])*t;gr=RIM[1]+(CORE[1]-RIM[1])*t;b=RIM[2]+(CORE[2]-RIM[2])*t}
    const o=(y*W+x)*4,m=(y*W+(W-1-x))*4;pix[o]=pix[m]=r;pix[o+1]=pix[m+1]=gr;pix[o+2]=pix[m+2]=b;pix[o+3]=pix[m+3]=255}}
  ctx.putImageData(img,0,0)};
 const from={tip:-.3,half:.3,soft:.1},cur={...from};let t0=0,introDone=reduceMotion,raf=0,skip=false,lv='',lc='',ld=0,heroH=hero.offsetHeight||innerHeight;
 const frame=now=>{raf=0;const q=Math.max(0,scrollY/innerHeight),tg={tip:at(q,TP),half:at(q,HF),soft:at(q,SF)};
  if(!introDone){if(!t0)t0=now;const k=Math.min(1,Math.max(0,(now-t0-250)/1050)),e=sm(k);for(const p in cur)cur[p]=from[p]+(tg[p]-from[p])*e;if(k>=1)introDone=true}
  else if(reduceMotion){for(const p in cur)cur[p]=tg[p]}
  else{for(const p in cur)cur[p]+=(tg[p]-cur[p])*.12}
  const dr=introDone&&!reduceMotion?1:0,settled=introDone&&Math.abs(tg.tip-cur.tip)+Math.abs(tg.half-cur.half)<.002;skip=settled&&now-ld<70;
  if(!skip){ld=now;draw(cur.tip+dr*Math.sin(now*.00033+1.3)*.02,cur.half+dr*Math.sin(now*.0005)*.015,cur.soft,innerWidth/innerHeight)}
  const bottom=heroH-scrollY,vis=bottom>0?'visible':'hidden',clip='inset(0 0 '+Math.max(0,Math.round(innerHeight-bottom))+'px 0)';if(vis!==lv){lv=vis;atmo.style.visibility=vis}if(clip!==lc){lc=clip;atmo.style.clipPath=clip}
  if(bottom>0)raf=requestAnimationFrame(frame)};
 const kick=()=>{if(!raf&&heroH-scrollY>0)raf=requestAnimationFrame(frame)};
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{heroH=hero.offsetHeight||innerHeight;kick()});kick()}}

// Pause looping animations while their section is off-screen
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'80px'});$$('.marquee,.stack-section').forEach(e=>io.observe(e))}
const gnav=$('#site-nav');
if(gnav&&finePointer){const g=document.createElement('span');g.className='nav-glide';g.setAttribute('aria-hidden','true');gnav.prepend(g);
const mv=a=>{if(innerWidth<=820)return;g.style.width=a.offsetWidth+'px';g.style.transform='translateX('+a.offsetLeft+'px)';g.classList.add('on')};
$$('a:not(.nav-quote)',gnav).forEach(a=>{a.addEventListener('mouseenter',()=>{if(!g.classList.contains('on')){g.style.transition='none';mv(a);g.offsetWidth;g.style.transition=''}else mv(a)});a.addEventListener('focus',()=>mv(a))});
gnav.addEventListener('mouseleave',()=>g.classList.remove('on'));gnav.addEventListener('focusout',()=>g.classList.remove('on'))}
const tt=$('.to-top');
if(tt){let t=0;const f=()=>{t=0;tt.classList.toggle('show',scrollY>innerHeight*.8)};addEventListener('scroll',()=>{t||(t=requestAnimationFrame(f))},{passive:true});f();tt.addEventListener('click',()=>scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}))}
})();
