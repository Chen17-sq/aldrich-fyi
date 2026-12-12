// One small paper silhouette carries the cover into the map, then the stamp.
// Keep all positions in viewport coordinates, including the SVG's local path.
function createFlightPath() {
  const map = document.querySelector('.city-route');
  const route = map.querySelector('.itinerary');
  const arrow = map.querySelector('.shuttle');
  const pathLength = route.getTotalLength();
  const stops = Array.from({length:161},(_,i)=>route.getPointAtLength(pathLength*i/160));
  const traveller = document.createElementNS('http://www.w3.org/2000/svg','svg');
  traveller.setAttribute('viewBox','0 0 48 40');
  traveller.setAttribute('aria-hidden','true');
  traveller.classList.add('voyager');
  traveller.innerHTML = '<use href="#crane-mark" width="48" height="40"/>';
  document.body.append(traveller);
  const art = document.querySelector('.landscape');
  const model = art.querySelector('.paper-motion');
  const horizon = document.querySelector('.horizon');
  const address = postage.querySelector('.postal-bird');
  const unit = n=>Math.min(1,Math.max(0,n));
  const smooth = t=>unit(t)**2*(3-2*unit(t));
  const mix = (a,b,t)=>a+(b-a)*t;
  const wave = t=>Math.sin(Math.PI*t);
  let cursor = null, at = 0, last = 0, docked = false, away = false, flying = false;
  let printing = false;

  function place(x,y,width,turn,heading=1,alpha=1) {
    traveller.style.transform = `translate3d(${x-24}px,${y-20}px,0) rotate(${turn}deg) scale(${heading*width/48},${width/48})`;
    traveller.style.opacity = alpha;
  }
  function clear() {
    if(!flying) return;
    flying = away = docked = printing = false;
    cursor = null;
    document.body.classList.remove('on-route');
    model.style.removeProperty('transform');
    model.style.removeProperty('opacity');
    traveller.style.opacity = 0;
    arrow.style.removeProperty('transform');
    postage.classList.remove('awaiting');
    art.style.removeProperty('--depart');
    art.parentElement.classList.remove('leaving');
  }
  function follow(progress,top) {
    if(reducedMotion.matches || document.hidden) return clear();
    const vh = innerHeight;
    const r = map.getBoundingClientRect();
    const margin = readingContent.getBoundingClientRect().left;
    const gap = Math.min(54,innerWidth<=760?28:innerWidth*.04);
    const edge = margin*.49, small = Math.min(34,margin*.72);
    const cover = art.getBoundingClientRect();
    const line = horizon.getBoundingClientRect();
    const start = Math.max(10,cover.top+scrollY-top-vh*.12);
    const distance = Math.max(180,line.bottom+scrollY-start-vh*.29);
    const departure = unit((scrollY-start)/distance);
    const stampBox = address.getBoundingClientRect();
    const endY = stampBox.y+stampBox.height/2;
    const endX = stampBox.x+stampBox.width/2;
    const remaining = document.documentElement.scrollHeight-vh-scrollY;
    const landing = smooth(Math.max((vh*.96-endY)/Math.min(230,vh*.29),
      1-remaining/Math.min(vh*.23,160)));
    const railY = mix(.24,.58,progress)*vh;
    const mapStart = .77*vh, mapEnd = Math.max(top+38,.27*vh);
    const arrive = smooth((vh*.96-r.top)/(.19*vh));
    const leave = smooth((mapEnd-r.top)/Math.max(1,mapEnd-top+26));
    const local = unit((mapStart-r.top)/Math.max(1,mapStart-mapEnd));
    const now = performance.now();
    const dt = Math.max(1,Math.min(45,now-(last||now-16)));
    const manual = cursor!==null && r.bottom>top && r.top<vh;
    const i = manual ? stops.findIndex(p=>p.x>=(cursor-r.left)*480/r.width) : 0;
    const goal = manual ? Math.min(155,Math.max(5,i<0?155:i)) : 6+148*local;
    last = now;
    if(!flying || r.top>vh || r.bottom<top || leave===1 && !manual) at=goal;
    at += (goal-at)*(1-Math.exp(-dt/(manual?70:90)));
    if(Math.abs(at-goal)>.04) requestFrame();
    const p = stops[Math.floor(at)], q = stops[Math.ceil(at)], f = at%1;
    const x = mix(p.x,q.x,f), y = mix(p.y,q.y,f);
    const a = stops[Math.max(0,Math.round(at)-4)], b = stops[Math.min(160,Math.round(at)+4)];
    const tilt = Math.atan2(b.y-a.y,b.x-a.x)*36;
    const ratio = r.width/480;

    if(!flying) { flying=true; document.body.classList.add('on-route'); }
    // The stamp is part of the ordinary, static page for print and reduced motion.
    if(landing===0) printing=false;
    postage.classList.toggle('awaiting',landing<1 && !printing);
    if(landing===1 && !docked && !printing) stamp(55);
    docked=landing===1;
    art.parentElement.classList.toggle('leaving',departure>.1);
    if(departure>.85) away=true;
    if(away && scrollY<4) {
      away=false;
      requestAnimationFrame(()=>crane?.assemble());
    }
    if(departure<1) {
      // Recede inside the illustration first, then skim the clear space below the dial.
      const u = smooth(departure/.55);
      const v = smooth((departure-.55)/.45);
      const cx=cover.x+cover.width*328/700, cy=cover.y+cover.width*287/620;
      const crossing=innerWidth*(innerWidth>720 ? .64 : .53);
      const through=mix(line.top-46,line.bottom+24,smooth((departure-.32)/.26));
      const xx=mix(mix(cx,crossing,u),edge,v);
      const yy=mix(mix(cy,through,u),line.bottom+gap,v)+wave(v)*4;
      const w=mix(cover.width*.91,mix(Math.max(small,28),small,v),u);
      const turn=16*wave(u)-15*wave(v);
      const blend=smooth((departure-.39)/.15);
      const k=700/cover.width;
      model.style.transform=`translate(${(xx-cx)*k}px,${(yy-cy)*k}px) rotate(${turn}deg) scale(${w/(cover.width*.91)})`;
      model.style.opacity=1-blend;
      art.style.setProperty('--depart',u);
      place(xx,yy,w,turn,1,blend);
      return;
    }
    if(model.style.opacity!=='0') {
      model.style.opacity=0;
      art.style.setProperty('--depart',1);
    }
    if(landing>0) {
      // Descend inside the left margin, then bank across the perforated edge.
      const k=smooth((landing-.49)/.51);
      const descent=smooth(landing/.69);
      place(mix(edge,endX,k),mix(railY,endY,descent)-12*wave(k),
        mix(small,stampBox.width*.91,k),mix(-28,-7,landing)+24*wave(landing),1,printing||landing===1?0:1);
    } else if(leave<1 || manual) {
      const enter=manual?1:arrive, exit=manual?0:leave;
      const join=enter*(1-exit);
      const enterX=smooth((enter-.72)/.28);
      const px=mix(edge,r.left+x*ratio,enterX*(1-exit));
      const py=mix(mix(Math.max(railY,line.bottom+gap),r.top+y*ratio,enter),railY,exit)-wave(exit)*35;
      const dir=1-2*smooth((enter-.33)/.56)+2*smooth((exit-.10)/.48);
      const heading=dir<0 ? Math.min(-.4,dir) : Math.max(.4,dir);
      place(px,py,mix(small,48*ratio,enterX*(1-exit)),tilt*join+wave(exit)*12,heading);
      arrow.style.transform=`translate(${x}px,${y}px) rotate(${tilt}deg)`;
    } else {
      place(edge,railY,small,Math.sin(progress*25)*9-7);
    }
  }
  function steer(e) {
    if(!e.isPrimary || reducedMotion.matches) return;
    cursor=e.clientX;
    requestFrame();
  }
  function release() { cursor=null; requestFrame(); }
  map.addEventListener('pointerdown',steer,{passive:true});
  map.addEventListener('pointermove',steer,{passive:true});
  map.addEventListener('pointerup',e=>{ if(e.pointerType!=='mouse') release(); });
  map.addEventListener('pointerleave',release);
  map.addEventListener('pointercancel',release);
  postage.addEventListener('postage:imprint',()=>{
    printing=true;
    postage.classList.remove('awaiting');
    requestFrame();
  });
  reducedMotion.addEventListener('change',release);
  document.addEventListener('visibilitychange',release);
  return follow;
}

// Moving the pointer offsets two planes against the stationary sun.
function createNightSky(mast,reduced,fine) {
  const stars = mast.querySelector('.stars');
  const near = document.createElementNS(stars.namespaceURI,'g');
  const far = document.createElementNS(stars.namespaceURI,'g');
  near.classList.add('near-stars');
  far.classList.add('far-stars');
  const points = Array.from(stars.children);
  near.append(points[0],points[2],points[3]);
  far.append(points[1],points[4]);
  stars.append(far,near);
  function reset() {
    stars.style.removeProperty('--sx');
    stars.style.removeProperty('--sy');
  }
  mast.addEventListener('pointermove',e=>{
    if(document.documentElement.dataset.edition!=='night' || reduced.matches ||
      (!fine.matches && !e.buttons) || !e.isPrimary) return;
    const rect=mast.getBoundingClientRect();
    const value=n=>Math.max(-1,Math.min(1,2*n-1)).toFixed(3);
    stars.style.setProperty('--sx',value((e.clientX-rect.left)/rect.width));
    stars.style.setProperty('--sy',value((e.clientY-rect.top)/rect.height));
  },{passive:true});
  mast.addEventListener('pointerleave',reset);
  mast.addEventListener('pointercancel',reset);
  mast.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse') reset();});
  window.addEventListener('blur',reset);
  reduced.addEventListener('change',reset);
}

// Keep the line the visitor is reading in place as translations reflow.
function changeLanguage(lang) {
  languageMenu.open = false;
  languageMenu.querySelector('summary').focus({preventScroll:true});
  if(document.documentElement.lang===lang) return;
  const text = [...document.querySelectorAll(
    '.index-nav a, .tagline, .standfirst, .hero-nav a, .perspective p, .lede p, h2, .firm-head, .tier-label, .plate, .desk-intro, .tool, .invitation, .contact-line, .editors-note-body'
  )];
  const top = bar.offsetHeight;
  const onScreen = text.filter(el=>{
    const r=el.getBoundingClientRect();
    return r.width && r.bottom>top && r.top<innerHeight;
  });
  const center = (innerHeight+top)/2;
  const distance = el=>{
    const r=el.getBoundingClientRect();
    return Math.abs(r.top+r.height/2-center);
  };
  const pin = onScreen.filter(el=>!mast.contains(el) && !bar.contains(el) && !el.classList.contains('firm-head'))
    .sort((a,b)=>distance(a)-distance(b))[0];
  const position = pin?.getBoundingClientRect().top;
  const atEnd = window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  setLang(lang);
  fitTitle();
  if(atEnd) window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
  else if(pin && window.scrollY>top) {
    window.scrollBy({top:pin.getBoundingClientRect().top-position,behavior:'instant'});
  }
  if(reducedMotion.matches) return;
  const base = window.scrollY+top;
  for(const el of onScreen) {
    const delay = Math.min(115,Math.max(0,(el.getBoundingClientRect().top+window.scrollY-base)*.16));
    el.animate?.([{opacity:.18,translate:'0 .32em'},{opacity:1,translate:'0 0'}],
      {duration:360,delay,fill:'backwards',easing:'cubic-bezier(.19,.76,.24,1)'});
  }
}
