/* ==========================================================================
   Wikar Edits portfolio – scroll engine (vanilla JS, no dependencies)
   HERO TIMELINE (P = hero scroll progress 0..1, hero is 360vh tall in CSS):
     0.00-0.42  cards orbit the sphere          (phi)
     0.05-0.55  cards spiral into the sphere    (k per card, staggered by 0.02*i)
     0.36-0.54  portrait blurs and fades        (pf)
     0.50-0.76  sphere + rings shrink to a ball (sh)
     0.60-0.90  ball floats up                  (cy)
     0.70-0.90  headline + CTA fade in          (o)
   Tune the numbers in frame(). Pointer parallax: mx,my. Layout maths: size().
   ========================================================================== */
(()=>{
const D$=window.WIKAR_DATA||{};
const $=s=>document.querySelector(s);

/* ---------- hydrate data-driven sections before binding animations ---------- */
const heroCardsHost=$('#hero-cards');
if(heroCardsHost&&Array.isArray(D$.heroCards)){
 heroCardsHost.outerHTML=D$.heroCards.map(c=>{
  const bg=c.thumbnail?`url('${c.thumbnail}') center/cover`:c.g;
  const vid=!c.thumbnail&&c.videoUrl?`<video class="thumb-vid" src="${encodeURI(c.videoUrl)}#t=0.5" preload="metadata" muted playsinline></video>`:'';
  return `<div class="c" data-a="${c.angle}" style="--w:${c.w};--h:${c.h};--g:${bg}">${vid}<b>${c.label}</b><i></i><span class="bar"></span></div>`;
 }).join('');
}

const workGrid=$('#work-grid');
if(workGrid&&Array.isArray(D$.projects)){
 workGrid.innerHTML=D$.projects.map(p=>{
  const bg=p.thumbnail?`url('${p.thumbnail}') center/cover`:p.g;
  const vid=!p.thumbnail&&p.videoUrl?`<video class="thumb-vid lazy-vid" data-src="${encodeURI(p.videoUrl)}#t=0.5" preload="none" muted playsinline></video>`:'';
  return `<button type="button" class="t ${p.tileClass}" data-id="${p.id}" data-cat="${p.category}" data-s="${p.speed}" style="--g:${bg}" aria-label="Play ${p.title} (${p.categoryLabel}, ${p.duration})">${vid}<span class="cat-tag">${p.categoryLabel}</span><span class="play" aria-hidden="true"></span><span class="scrub" aria-hidden="true"><i></i></span><div class="in"><h3>${p.title}</h3><small>${p.duration}</small></div></button>`;
 }).join('');
}

const metricsGrid=$('#metrics-grid');
if(metricsGrid&&Array.isArray(D$.metrics)){
 metricsGrid.innerHTML=D$.metrics.map(m=>`<div class="metric rv"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('');
}

const servicesGrid=$('#services-grid');
if(servicesGrid&&Array.isArray(D$.services)){
 servicesGrid.innerHTML=D$.services.map(s=>`<article class="svc rv"><div><div class="svc-top"><span class="svc-tag">${s.tag}</span></div><h3>${s.name}</h3><p>${s.desc}</p></div><ul class="svc-list">${s.deliverables.map(d=>`<li>${d}</li>`).join('')}</ul><button type="button" class="pill ghost svc-book" data-format="${s.formatValue}">Book ${s.name} &rarr;</button></article>`).join('');
}

const quotesGrid=$('#quotes-grid');
if(quotesGrid&&Array.isArray(D$.testimonials)){
 quotesGrid.innerHTML=D$.testimonials.map(q=>`<blockquote class="quote rv"><p>“${q.quote}”</p><footer><b>${q.author}</b>${q.role}</footer></blockquote>`).join('');
}

const contactLinks=$('#contact-links'),emailLink=$('#email-link');
if(D$.contact){
 if(emailLink&&D$.contact.email)emailLink.href=`mailto:${D$.contact.email}`;
 if(contactLinks&&Array.isArray(D$.contact.socials)){
  D$.contact.socials.forEach(s=>{
   const a=document.createElement('a');
   a.className='pill ghost';a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.label;
   contactLinks.appendChild(a);
  });
 }
}

/* ---------- hero + scroll engine ---------- */
const stage=$('#stage'),hero=$('#hero'),sbg=$('#sbg'),sgl=$('#sglass'),photo=$('#photo'),core=$('#core'),rB=$('#ringB'),rF=$('#ringF'),hl=$('#hl'),cue=$('#cue'),heroEd=$('#hero-editorial'),orbitHint=$('#orbit-hint'),dust=$('#dust'),dx=dust.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,l,dt)=>reduce?b:a+(b-a)*(1-Math.exp(-l*dt));
const cards=[...document.querySelectorAll('.c')].map(el=>({el,th:+el.dataset.a*Math.PI/180}));
let vw,vh,D,cy0,cy1,Rx,Ry,dpr,cur=0,parts=[],mx=0,my=0,tx=0,ty=0,cxp=-100,cyp=-100,rx_=-100,ry_=-100,lastNow=0,stCur=0,ppCur=0,ballCur=.5;

function size(){
 vw=stage.clientWidth;vh=stage.clientHeight;const port=vh>vw*1.05;
 D=port?Math.min(vw*.6,vh*.33):Math.min(vh*.72,vw*.44);
 cy0=port?vh*.46:vh*.5;cy1=port?vh*.27:vh*.33;
 const hh=D*.22;
 Rx=port?Math.min(D*.88,vw/2-hh-10):Math.min(D*.88,vw/2-hh-40);
 Ry=port?Math.min(D*.94,vh/2-D*.2-76):Math.min(D*.62,vh/2-D*.2-44);
 stage.style.setProperty('--D',D+'px');
 hl.style.top=(cy1+D*.1+30)+'px';
 dpr=Math.min(devicePixelRatio||1,vw<761?1.25:1.5);dust.width=vw*dpr;dust.height=vh*dpr;
 const pCount=vw<761?Math.min(45,Math.round(vw*vh/12000)):Math.round(vw*vh/9000);
 parts=Array.from({length:pCount},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,s:Math.random()*6.28,v:Math.random()*.02+.005,c:Math.random()<.22?'199,255,0':'120,160,255'}));
}

function frame(now){
 const dt=Math.min(.05,Math.max(.001,(now-(lastNow||now))/1000));lastNow=now;
 mx=damp(mx,tx,4.5,dt);my=damp(my,ty,4.5,dt);
 const t=now/1000,r=hero.getBoundingClientRect();
 if(r.bottom>-40){
  const tg=Math.min(1,Math.max(0,-r.top/(r.height-vh)));
  cur=damp(cur,tg,6.5,dt);if(Math.abs(tg-cur)<.0003)cur=tg;const P=cur;
  const eo=x=>1-Math.pow(1-x,2.2),phi=eo(sm(0,.42,P))*1.25+Math.sin(t*.7)*.05*(1-sm(0,.2,P));
  const sh=1-.82*ease(sm(.5,.76,P));
  const cx=vw/2,cy=lerp(cy0,cy1,ease(sm(.6,.9,P)))+Math.sin(t*1.4)*D*.006*sm(.7,1,P);
  const sT=`translate3d(${cx-D/2+mx*D*.012}px,${cy-D/2+my*D*.008}px,0) scale(${sh})`;
  sbg.style.transform=sT;sgl.style.transform=sT;sgl.style.setProperty('--rot',(t*14+P*220)%360+'deg');
  const pf=sm(.36,.54,P);photo.style.opacity=1-pf;photo.style.transform=`scale(${1+.12*pf})`;photo.style.filter=pf>0?`blur(${pf*7}px)`:'none';
  const k=sm(.02,.56,P),idle=Math.sin(t*.7)*.05*(1-sm(0,.18,P)),angOffset=idle+k*Math.PI*1.35,rr=1-.92*k*k,scBase=1-.76*k,opFade=1-sm(.66,1,k),ab=sm(.66,1,k);
  cards.forEach(c=>{
   const ang=c.th+angOffset;
   const z=Math.sin(ang),dp=(z+1)/2,x=cx+Math.cos(ang)*Rx*rr+mx*D*.035*(.4+dp)*rr,y=cy+Math.sin(ang)*Ry*rr+my*D*.025*(.4+dp)*rr;
   const sc=(.8+.2*dp)*scBase,op=opFade*(.78+.22*dp);
   c.el.style.zIndex=z>0?7:1;c.el.style.opacity=op;
   c.el.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) perspective(900px) rotateY(${-Math.cos(ang)*24}deg) rotateZ(${-Math.sin(ang)*4+k*22}deg) scale(${sc})`;
  });
  core.style.opacity=Math.min(1,ab*1.15)*(1-.45*sm(.85,1,P));core.style.transform=`scale(${.7+.5*ab})`;
  const rt=`translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) rotate(${phi*14}deg) scale(${sh*(1-.1*sm(.45,.76,P))})`,ro=1-.88*sm(.48,.76,P);
  rB.style.transform=rt;rF.style.transform=rt;rB.style.opacity=rF.style.opacity=ro;
  const o=sm(.7,.9,P);hl.style.opacity=o;hl.style.transform=`translateY(${(1-o)*40}px)`;
  cue.style.opacity=1-sm(.01,.04,P);lastP=P;
  if(heroEd)heroEd.style.opacity=1-sm(.06,.24,P);
  if(orbitHint)orbitHint.style.opacity=1-sm(.04,.18,P);
  dx.setTransform(dpr,0,0,dpr,0,0);dx.clearRect(0,0,vw,vh);
  parts.forEach(q=>{q.y+=q.v*.004;if(q.y>1)q.y=0;const a=.25+.5*Math.abs(Math.sin(t*.9+q.s));dx.fillStyle=`rgba(${q.c},${a})`;dx.beginPath();dx.arc(q.x*vw,((q.y+P*.06)%1)*vh,q.r,0,6.283);dx.fill()});
 }
 sections(dt);extras(dt,t);requestAnimationFrame(frame);
}

const tiles=[...document.querySelectorAll('.t')],r1=$('#r1'),r2=$('#r2');
function sections(dt){
 const h=innerHeight;
 if(workSec&&innerWidth>=761){
  const wr=workSec.getBoundingClientRect();
  if(wr.top<h*1.5&&wr.bottom>-h*.5){
   tiles.forEach(t=>{
    if(t.classList.contains('is-hidden'))return;
    const b=t.getBoundingClientRect();
    t.style.transform=`perspective(900px) translateY(${(b.top+b.height/2-h/2)*parseFloat(t.dataset.s)}px) rotateX(${t._rx}deg) rotateY(${t._ry}deg)`;
   });
  }
 }else if(innerWidth<761){
  tiles.forEach(t=>{if(t.style.transform)t.style.transform=''});
 }
 if(r1){
  const st=r1.parentElement.getBoundingClientRect();
  if(st.top<h*1.3&&st.bottom>-h*.3){
   const k=(h-st.top)/(h+st.height);
   stCur=damp(stCur,k,7,dt);
   r1.style.transform=`translateX(${-stCur*40}%)`;r2.style.transform=`translateX(${-60+stCur*40}%)`;
  }
 }
}

/* ---------- extras: progress, cursor, tilt, magnetic, process, header contrast ---------- */
const bar=$('#bar'),cd=$('#cur'),cr=$('#cur2'),proc=$('#process'),track=$('#track'),pfill=$('#pfill'),ball=$('#ball'),me=document.querySelector('.me'),header=$('#site-header'),limeSec=document.querySelector('.lime'),panelSec=document.querySelector('.panel'),guideOrb=$('#guide-orb'),goTip=$('#go-tip');
const stateSec=document.querySelector('.state'),gradeSec=$('#grade-lab'),workSec=$('#work'),impactSec=$('#impact'),contactSec=$('#contact');
let gx=innerWidth/2,gy=innerHeight/3,gsc=1,lastTip='',tipTimer=0,lastP=0;
const pills=[...document.querySelectorAll('.pill')];
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce;

addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;cxp=e.clientX;cyp=e.clientY},{passive:true});
tiles.forEach(t=>{t._rx=t._ry=t._tx=t._ty=0;
 t.addEventListener('pointermove',e=>{if(!fine)return;const b=t.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;t._ty=(u-.5)*12;t._tx=-(v-.5)*12;t.style.setProperty('--gx',u*100+'%');t.style.setProperty('--gy',v*100+'%')});
 t.addEventListener('pointerleave',()=>{t._tx=t._ty=0});
});

if(fine){
 document.documentElement.classList.add('cc');
 document.addEventListener('pointerover',e=>cr.classList.toggle('h',!!e.target.closest('a,button,.t,.flt')));
 addEventListener('pointermove',e=>pills.forEach(p=>{const b=p.getBoundingClientRect(),dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height/2);p.style.transform=Math.hypot(dx,dy)<b.width*.9?`translate(${dx*.28}px,${dy*.28}px)`:''}),{passive:true});
 const pn=document.querySelector('.panel');
 if(pn&&me){pn.addEventListener('pointermove',e=>{const b=pn.getBoundingClientRect(),u=(e.clientX-b.left)/b.width-.5,v=(e.clientY-b.top)/b.height-.5;me.style.transform=`perspective(900px) rotateY(${u*12}deg) rotateX(${-v*9}deg)`});pn.addEventListener('pointerleave',()=>{me.style.transform=''})}
}

document.querySelectorAll('.sp').forEach(el=>{const s=el.textContent.trim();el.setAttribute('aria-label',s);el.innerHTML=s.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
document.querySelectorAll('.rv,.sp,.t').forEach(el=>io.observe(el));

function extras(dt,t){
 const h=innerHeight,de=document.documentElement;
 bar.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,de.scrollHeight-h))})`;
 if(fine){rx_=damp(rx_,cxp,11,dt);ry_=damp(ry_,cyp,11,dt);cd.style.transform=`translate3d(${cxp}px,${cyp}px,0)`;cr.style.transform=`translate3d(${rx_}px,${ry_}px,0)`}
 const pr=proc.getBoundingClientRect(),pp=Math.min(1,Math.max(0,-pr.top/(pr.height-h)));
 ppCur=damp(ppCur,pp,12,dt);
 track.style.transform=`translate3d(${-ppCur*Math.max(0,track.offsetWidth-innerWidth)}px,0,0)`;pfill.style.transform=`scaleX(${ppCur})`;
 const lb=ball.parentElement.getBoundingClientRect(),k=(h-lb.top)/(h+lb.height);
 ballCur=damp(ballCur,k,7,dt);
 ball.style.transform=`translate3d(0,${(.5-ballCur)*260}px,0) rotate(${ballCur*200}deg)`;
 if(header&&limeSec){const lr=limeSec.getBoundingClientRect(),pr2=panelSec?panelSec.getBoundingClientRect().top:1e9;header.classList.toggle('on-lime',lr.top<68&&lr.bottom>24&&pr2>68)}
 if(guideOrb&&!reduce){
  const mob=innerWidth<761,hr=hero.getBoundingClientRect();
  const active=lastP>=.92||hr.bottom<innerHeight*.95;
  const lr=limeSec?limeSec.getBoundingClientRect():null;
  const inLime=lr&&lr.top<innerHeight*.58&&lr.bottom>innerHeight*.35&&(panelSec?panelSec.getBoundingClientRect().top>innerHeight*.55:true);
  if(!active||inLime){
   guideOrb.classList.remove('vis');
   if(!active){gx=innerWidth/2;gy=cy1}
   else if(ball){const br=ball.getBoundingClientRect();gx=damp(gx,br.left+br.width/2,4.5,dt);gy=damp(gy,br.top+br.height/2,4.5,dt)}
  }else{
   guideOrb.classList.add('vis');
   let txG=mob?innerWidth-34:innerWidth-54,tyG=mob?innerHeight-34:innerHeight*.5,scG=1,tip='',leftSide=false;
   const mid=innerHeight*.5;
   const inView=el=>el&&el.getBoundingClientRect().top<=mid&&el.getBoundingClientRect().bottom>=mid;
   if(inView(contactSec)){txG=mob?innerWidth-34:innerWidth-54;tyG=mob?innerHeight-34:innerHeight-54;tip='Top ↑';scG=1.05}
   else if(inView(impactSec)){txG=mob?innerWidth-34:54;tyG=mob?innerHeight-34:innerHeight*.48;tip='05 · Client Impact';leftSide=!mob}
   else if(inView(workSec)){txG=mob?innerWidth-34:innerWidth-54;tyG=mob?innerHeight-34:innerHeight*.52;tip='04 · Selected Cuts'}
   else if(inView(gradeSec)){txG=mob?innerWidth-34:54;tyG=mob?innerHeight-34:innerHeight*.45;tip='03 · Color Suite';leftSide=!mob}
   else if(inView(proc)){txG=mob?innerWidth-34:lerp(innerWidth-60,64,ppCur);tyG=mob?innerHeight-34:innerHeight-54;tip='02 · Editing Process';leftSide=!mob&&ppCur>.6}
   else{txG=mob?innerWidth-34:innerWidth-54;tyG=mob?innerHeight-34:innerHeight*.42;tip='01 · Approach'}
   const bob=mob?0:Math.sin(t*1.5)*6,breathe=1+Math.sin(t*1.9)*.04;
   gx=damp(gx,txG+mx*12,4.2,dt);gy=damp(gy,tyG+my*12+bob,4.2,dt);gsc=damp(gsc,scG*breathe,5,dt);
   guideOrb.classList.toggle('left-side',leftSide);
   guideOrb.style.transform=`translate3d(${gx}px,${gy}px,0) scale(${gsc})`;
   guideOrb.style.setProperty('--rot',(t*32+scrollY*.06)%360+'deg');
   if(goTip&&tip&&tip!==lastTip){
    lastTip=tip;goTip.textContent=tip;
    guideOrb.classList.add('show-tip');clearTimeout(tipTimer);
    tipTimer=setTimeout(()=>guideOrb.classList.remove('show-tip'),1800);
   }
  }
 }
 tiles.forEach(t=>{t._rx=damp(t._rx,t._tx,7.5,dt);t._ry=damp(t._ry,t._ty,7.5,dt)});
}

/* ---------- category filters ---------- */
const filterBtns=[...document.querySelectorAll('.filters .flt')];
filterBtns.forEach(btn=>btn.addEventListener('click',()=>{
 const cat=btn.dataset.cat;
 filterBtns.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on))});
 tiles.forEach(t=>{
  const match=cat==='all'||t.dataset.cat===cat;
  t.classList.toggle('is-hidden',!match);
  if(match)t.classList.add('in');
 });
}));

/* ---------- lazy-load offscreen videos & Color & Finishing 3-up 9:16 lab ---------- */
const vidIO=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;
 const v=e.target;
 if(v.dataset.src&&!v.src){v.src=v.dataset.src;v.preload='metadata'}
 vidIO.unobserve(v);
}),{rootMargin:'250px'});
document.querySelectorAll('.lazy-vid,.ba-vid-after,.ba-vid-before').forEach(v=>vidIO.observe(v));

const lookBtns=[...document.querySelectorAll('.look-pills .flt')];
const baAfters=[...document.querySelectorAll('.ba-after')];
lookBtns.forEach(btn=>btn.addEventListener('click',()=>{
 lookBtns.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on))});
 baAfters.forEach(el=>{el.dataset.look=btn.dataset.look});
}));

document.querySelectorAll('.grade-card').forEach(card=>{
 const wrap=card.querySelector('.ba-wrap'),range=card.querySelector('.ba-range');
 const vidA=card.querySelector('.ba-vid-after'),vidB=card.querySelector('.ba-vid-before'),playBtn=card.querySelector('.grade-play');
 if(wrap&&range){
  const setPos=v=>wrap.style.setProperty('--pos',v+'%');
  setPos(range.value);
  range.addEventListener('input',()=>setPos(range.value));
 }
 if(vidA&&vidB&&playBtn){
  const ensureSrc=v=>{if(v.dataset.src&&!v.src){v.src=v.dataset.src;v.preload='metadata'}};
  playBtn.addEventListener('click',()=>{
   ensureSrc(vidA);ensureSrc(vidB);
   if(vidA.paused){
    vidB.currentTime=vidA.currentTime;
    Promise.all([vidA.play().catch(()=>{}),vidB.play().catch(()=>{})]);
    playBtn.textContent='Pause';
   }else{
    vidA.pause();vidB.pause();
    playBtn.textContent='Play';
   }
  });
  vidA.addEventListener('timeupdate',()=>{
   if(!vidA.paused&&Math.abs(vidA.currentTime-vidB.currentTime)>0.15){
    vidB.currentTime=vidA.currentTime;
   }
  });
 }
});

/* ---------- modals: video lightbox & inquiry form ---------- */
let lastFocus=null;
function openModal(id){
 lastFocus=document.activeElement;
 const m=document.getElementById(id);if(!m)return;
 m.hidden=false;document.body.style.overflow='hidden';
 const closeBtn=m.querySelector('.modal-close');if(closeBtn)closeBtn.focus();
}
function closeModal(id){
 const m=document.getElementById(id);if(!m||m.hidden)return;
 m.hidden=true;document.body.style.overflow='';
 if(id==='lightbox'){$('#lb-stage').innerHTML='';duckAmbient(false)}
 if(lastFocus&&typeof lastFocus.focus==='function')lastFocus.focus();
}
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>closeModal(el.dataset.close)));
addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeModal('lightbox');closeModal('inquiry-modal')}
});

function buildVideoEmbed(url){
 if(!url)return '';
 const yt=url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
 if(yt)return `<iframe src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video player"></iframe>`;
 const vm=url.match(/vimeo\.com\/(\d+)/);
 if(vm)return `<iframe src="https://player.vimeo.com/video/${vm[1]}?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video player"></iframe>`;
 return `<video src="${encodeURI(url)}" controls autoplay playsinline></video>`;
}

function openLightbox(item){
 if(!item)return;
 duckAmbient(true);
 const stageEl=$('#lb-stage'),embed=buildVideoEmbed(item.videoUrl);
 const isVert=item.aspect==='9/16'||item.category==='reels';
 stageEl.classList.toggle('is-vertical',isVert);
 stageEl.innerHTML=embed||`<div class="lb-empty"><strong>Video preview ready</strong><p>Add a YouTube, Vimeo, or MP4 link to <code>videoUrl</code> for <b>${item.title}</b> inside <code>js/projects.js</code>.</p></div>`;
 const vidEl=stageEl.querySelector('video');
 if(vidEl){
  vidEl.addEventListener('loadedmetadata',()=>{
   if(vidEl.videoWidth&&vidEl.videoHeight){
    stageEl.classList.toggle('is-vertical',vidEl.videoHeight>vidEl.videoWidth);
   }
  },{once:true});
 }
 $('#lb-cat').textContent=item.categoryLabel||item.category||'Edit';
 $('#lb-dur').textContent=item.duration||'';
 $('#lb-title').textContent=item.title;
 $('#lb-outcome').textContent=item.outcome||'';
 $('#lb-client').textContent=item.client||'—';
 $('#lb-role').textContent=item.role||'—';
 $('#lb-tools').textContent=Array.isArray(item.tools)?item.tools.join(' · '):(item.tools||'—');
 openModal('lightbox');
}

cards.forEach((c,i)=>c.el.addEventListener('click',()=>{
 const hc=(D$.heroCards||[])[i];
 if(hc&&hc.videoUrl){
  const match=(D$.projects||[]).find(p=>p.videoUrl===hc.videoUrl);
  if(match){openLightbox(match);return}
  openLightbox({title:hc.label==='Reels'?'Reel Cut':`Edit · ${hc.label}`,categoryLabel:hc.label==='Reels'?'Reels':'Edit',aspect:hc.aspect,duration:hc.label,videoUrl:hc.videoUrl,client:'Wikar Edits',role:'Video Editor & Colorist',tools:['Premiere Pro','DaVinci Resolve'],outcome:''});
  return;
 }
 const proj=(D$.projects||[])[i%(D$.projects||[]).length]||D$.showreel;
 openLightbox(proj);
}));
tiles.forEach(t=>t.addEventListener('click',()=>{
 const item=(D$.projects||[]).find(p=>p.id===t.dataset.id);
 openLightbox(item);
}));
const reelBtn=$('#reel-btn');
if(reelBtn)reelBtn.addEventListener('click',()=>openLightbox(D$.showreel));

if(guideOrb){
 const stops=[stateSec,proc,gradeSec,workSec,impactSec,contactSec].filter(Boolean);
 guideOrb.addEventListener('click',()=>{
  const y=scrollY+innerHeight*.45;
  const next=stops.find(s=>s.getBoundingClientRect().top+scrollY>y+40);
  (next||hero).scrollIntoView({behavior:'smooth'});
 });
}

const inquireBtn=$('#inquire-btn');
if(inquireBtn)inquireBtn.addEventListener('click',()=>openModal('inquiry-modal'));
document.querySelectorAll('.svc-book').forEach(btn=>btn.addEventListener('click',()=>{
 const sel=document.querySelector('#inquiry-form select[name="format"]');
 if(sel&&btn.dataset.format)sel.value=btn.dataset.format;
 openModal('inquiry-modal');
}));

if(window.emailjs){
 window.emailjs.init({
  publicKey:'w6l5hZdAhGS_rqyUz',
  limitRate:{id:'wikar-edits-inquiry',throttle:1000}
 });
}

const inqForm=$('#inquiry-form'),inqStatus=$('#inq-status'),inqSubmit=$('#inq-submit');
let isSending=false;
if(inqForm){
 inqForm.addEventListener('submit',async e=>{
  e.preventDefault();
  if(isSending)return;
  if(!inqForm.reportValidity())return;
  const nameVal=inqForm.elements.name.value.trim();
  const emailVal=inqForm.elements.email.value.trim();
  const msgVal=inqForm.elements.message.value.trim();
  if(!nameVal||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)||!msgVal){
   inqStatus.textContent='Please enter your name, a valid email address, and your project brief.';
   return;
  }
  if(!window.emailjs){
   inqStatus.textContent='Email service is still loading—please try again in a moment.';
   return;
  }
  isSending=true;
  if(inqSubmit)inqSubmit.disabled=true;
  inqStatus.textContent='Sending...';
  try{
   await window.emailjs.sendForm('service_x07lbsf','template_77gh6zq',inqForm,{publicKey:'w6l5hZdAhGS_rqyUz'});
   inqStatus.textContent='Your project inquiry has been sent successfully!';
   inqForm.reset();
  }catch(err){
   console.error('EmailJS error:',err);
   const detail=(err&&(err.text||err.message))?` (${err.status?err.status+': ':''}${err.text||err.message})`:'';
   inqStatus.textContent=`Could not send inquiry${detail}. Please check your EmailJS service/template or email wikarwani36@gmail.com.`;
  }finally{
   isSending=false;
   if(inqSubmit)inqSubmit.disabled=false;
  }
 });
}

/* ---------- soft ambient cinema music (Web Audio pad + optional mp3) ---------- */
const soundBtn=$('#sound-btn');
let actx=null,masterGain=null,audioEl=null,soundOn=false,userMuted=false,ambientBuilt=false;
const BASE_VOL=0.11;

function setSoundUI(on){
 if(!soundBtn)return;
 soundBtn.classList.toggle('is-playing',on);
 soundBtn.setAttribute('aria-pressed',String(on));
 const txt=soundBtn.querySelector('.sound-txt');
 if(txt)txt.textContent=on?'Sound · On':'Sound';
}

function buildAmbient(){
 if(ambientBuilt)return;ambientBuilt=true;
 const url=D$.ambientAudioUrl;
 if(url){
  audioEl=new Audio(url);audioEl.loop=true;audioEl.volume=0;
  return;
 }
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)return;
 actx=new AC();
 masterGain=actx.createGain();
 masterGain.gain.value=0;
 const filter=actx.createBiquadFilter();
 filter.type='lowpass';filter.frequency.value=520;filter.Q.value=0.7;
 masterGain.connect(actx.destination);
 filter.connect(masterGain);

 /* Warm Dmin9 / Fmaj7 cinematic pad: soft detuned sines + slow LFO filter sweep */
 const notes=[146.83,220.00,261.63,329.63,440.00];
 notes.forEach((freq,idx)=>{
  [-4,4].forEach(detune=>{
   const osc=actx.createOscillator(),g=actx.createGain();
   osc.type=idx===0?'triangle':'sine';
   osc.frequency.value=freq;
   osc.detune.value=detune;
   g.gain.value=idx===0?0.16:0.09;
   osc.connect(g);g.connect(filter);osc.start();
  });
 });
 const lfo=actx.createOscillator(),lfoGain=actx.createGain();
 lfo.frequency.value=0.07;lfoGain.gain.value=220;
 lfo.connect(lfoGain);lfoGain.connect(filter.frequency);lfo.start();
}

function fadeAudioTo(target,sec){
 if(audioEl){
  if(target>0&&audioEl.paused)audioEl.play().catch(()=>{});
  const start=audioEl.volume,t0=performance.now();
  const step=now=>{
   const p=Math.min(1,(now-t0)/(sec*1000));
   audioEl.volume=start+(target-start)*p;
   if(p<1)requestAnimationFrame(step);
   else if(target===0)audioEl.pause();
  };
  requestAnimationFrame(step);
  return;
 }
 if(!actx||!masterGain)return;
 if(target>0&&actx.state==='suspended')actx.resume();
 const now=actx.currentTime;
 masterGain.gain.cancelScheduledValues(now);
 masterGain.gain.setValueAtTime(masterGain.gain.value,now);
 masterGain.gain.linearRampToValueAtTime(target,now+sec);
}

function startAmbient(){
 if(reduce||userMuted)return;
 buildAmbient();
 soundOn=true;setSoundUI(true);
 fadeAudioTo(BASE_VOL,2.4);
}
function stopAmbient(){
 soundOn=false;setSoundUI(false);
 fadeAudioTo(0,0.6);
}
function duckAmbient(duck){
 if(!soundOn)return;
 fadeAudioTo(duck?0.015:BASE_VOL,0.5);
}

if(soundBtn){
 soundBtn.addEventListener('click',e=>{
  e.stopPropagation();
  if(soundOn){userMuted=true;stopAmbient()}
  else{userMuted=false;startAmbient()}
 });
}
['pointerdown','keydown','wheel','touchstart'].forEach(ev=>{
 addEventListener(ev,e=>{if(e.target&&e.target.closest&&e.target.closest('#sound-btn'))return;if(!soundOn&&!userMuted)startAmbient()},{once:true,passive:true});
});

addEventListener('resize',size);size();requestAnimationFrame(frame);
})();
