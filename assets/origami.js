// A folded, six-piece model. The original illustration is the front view.
// Its SVG stays usable as-is when scripts or movement are turned off.
function createOrigami(button, reduced, fine) {
  const bird = button.querySelector('.bird');
  const artwork = button.querySelector('.landscape');
  const svg = name => document.createElementNS(artwork.namespaceURI,name);
  const clamp = n => Math.max(-1,Math.min(1,n));
  const focal = 1320, cx = 328, cy = 287;
  const lift = (x,y,z) => [(x-cx)*(1-z/focal),(y-cy)*(1-z/focal),z];

  // Fold about a line in the sheet, then swivel that sheet in space.
  function rotation(pitch,yaw,roll,crease=0) {
    const a = Math.cos(pitch), b = Math.sin(pitch);
    const c = Math.cos(yaw), d = Math.sin(yaw);
    const e = Math.cos(roll+crease), f = Math.sin(roll+crease);
    const g = Math.cos(crease), h = Math.sin(crease);
    return (x,y,z) => {
      const along = x*g+y*h, across = y*g-x*h;
      const up = across*a-z*b, out = across*b+z*a;
      const side = along*c+out*d;
      return [side*e-up*f,side*f+up*e,out*c-along*d];
    };
  }

  // Only the change in light is added to the hand-painted gradients.
  function light([p,q,r]) {
    const [x,y,z] = q.map((v,i) => v-p[i]);
    const [u,v,w] = r.map((v,i) => v-p[i]);
    const a = y*w-z*v, b = z*u-x*w, c = x*v-y*u;
    return (.65*c-.34*a-.68*b)/(Math.hypot(a,b,c)||1);
  }
  const guides = svg('g');
  guides.setAttribute('class','join-lines');
  bird.before(guides);

  // Pivot, exploded displacement, pitch/yaw/roll in radians, guide on the body.
  const pieces = [
    ['far',    [280,282,-15],[-46,-178,-54],[.54,-.07,-.14],[268,251,40]],
    ['tail',   [343,305,-11],[178,-82,-50],[-.12,.45,-.04],[367,316,0]],
    ['body',   [289,293,0],  [9,-5,0],      [.1,-.08,.05]],
    ['neck',   [229,305,18], [-123,-13,12],   [.1,-.50,-.12],[213,301,13]],
    ['breast', [282,298,18], [-114,178,16],  [-.24,-.22,-.09],[265,345,4]],
    ['near',   [284,268,0],  [153,158,74],  [.46,.04,.08],[346,339,4]]
  ].map(([name,pivot,offset,angles,joint]) => {
    const panel = bird.querySelector('.'+name);
    const vertices = [];
    const faces = [...panel.querySelectorAll('polygon')].map(poly => {
      const depth = poly.dataset.z.split(' ').map(Number);
      const points = Array.from(poly.points,({x,y},i) => {
        const z = depth[i];
        let point = vertices.find(p => p.x===x && p.y===y);
        if(!point) {
          point = {x,y,rest:lift(x,y,z)};
          vertices.push(point);
        }
        return point;
      });
      let shade;
      if(!poly.classList.contains('grain') && !poly.hasAttribute('opacity')) {
        shade = svg('polygon');
        shade.setAttribute('stroke','#fff');
        shade.setAttribute('stroke-width','.85');
        poly.after(shade);
      }
      return {poly,points,shade,base:light(points.map(p=>p.rest))};
    });
    let guide;
    if(joint) {
      guide = svg('line');
      guides.append(guide);
    }
    return {vertices,faces,pivot:lift(...pivot),offset,angles,wing:panel.classList.contains('wing'),
      guide,joint:joint && lift(...joint)};
  });

  function draw(open,x,y) {
    const size = 1-.235*open;
    const camera = rotation(-.115*y+.038*open,.21*x+.10*open,.04*x-.045*open);
    function screen([x,y,z]) {
      const k = size*focal/(focal-z*size);
      return [(cx+x*k+12*open).toFixed(2),(cy+y*k-6*open).toFixed(2)];
    }
    const sweep = Math.sin(Math.PI*open);
    for(const {vertices,faces,pivot,offset,angles,wing,guide,joint} of pieces) {
      const [a,b,c] = angles;
      const fold = rotation(a*open+(wing ? .32*sweep+.05*y : 0), b*open, c*open, wing ? -.135 : 0);
      const [px,py,pz] = pivot;
      const at = pivot.map((v,i) => v+offset[i]*open);
      for(const v of vertices) {
        const [x,y,z] = v.rest;
        const [rx,ry,rz] = fold(x-px,y-py,z-pz);
        v.xyz = camera(rx+at[0],ry+at[1],rz+at[2]);
        v.xy = screen(v.xyz).join(',');
      }
      for(const {poly,shade,points,base} of faces) {
        const outline = points.map(p=>p.xy).join(' ');
        poly.setAttribute('points',outline);
        if(!shade) continue;
        const change = light(points.map(p=>p.xyz))-base;
        shade.setAttribute('points',outline);
        shade.setAttribute('fill',change>0 ? '#fff' : 'var(--dark)');
        shade.setAttribute('fill-opacity',Math.min(.34,Math.abs(change)*.55).toFixed(3));
        shade.setAttribute('stroke-opacity',(.08+.3*open+.22*Math.max(0,change)).toFixed(2));
      }
      if(guide) {
        const [x1,y1] = screen(camera(...joint));
        const [x2,y2] = screen(camera(...at));
        guide.setAttribute('x1',x1); guide.setAttribute('y1',y1);
        guide.setAttribute('x2',x2); guide.setAttribute('y2',y2);
      }
    }
    artwork.style.setProperty('--spread',open.toFixed(3));
  }

  // One demand-driven clock for the entrance, pointer and theme change.
  let open = 0, x = 0, y = 0, aimX = 0, aimY = 0, frame = 0, last = 0;
  let motion = null, press = null, ignoreClick = false, busy = false;
  let visible = button.getBoundingClientRect().top < innerHeight;
  const still = () => reduced.matches || document.hidden || !visible;
  function schedule() {
    if(!frame && !still()) frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = 0;
    const time = Math.min(42,now-(last || now-16));
    last = now;
    const follow = 1-Math.exp(-time/95);
    x += (aimX-x)*follow;
    y += (aimY-y)*follow;
    let done;
    if(motion) {
      const t = Math.min(1,Math.max(0,(now-motion.start)/motion.duration));
      const ease = t*t*(3-2*t);
      open = motion.from+(motion.to-motion.from)*ease;
      if(t===1) {
        done = motion.done;
        motion = null;
      }
    }
    const moving = Math.abs(aimX-x)+Math.abs(aimY-y)>.001;
    if(!moving) { x=aimX; y=aimY; }
    draw(open,x,y);
    if(moving || motion) schedule();
    else last=0;
    done?.();
  }
  function move(to,duration,done) {
    if(still() || Math.abs(open-to)<.001) {
      motion = null;
      open = still() ? 0 : to;
      if(!still()) draw(open,x,y);
      done?.();
      return;
    }
    motion = {from:open,to,duration:duration*Math.max(.38,Math.sqrt(Math.abs(open-to))),start:performance.now(),done};
    schedule();
  }
  function settle() {
    busy = false;
    move(0,720);
  }
  function reveal(done) {
    busy = true;
    aimX=aimY=0;
    move(1,480,done);
  }
  function reset() {
    cancelAnimationFrame(frame);
    const done = motion?.done;
    motion = press = null;
    frame = last = aimX = aimY = x = y = open = 0;
    button.classList.remove('holding');
    draw(0,0,0);
    done?.();
  }
  function tilt(e) {
    if(still() || busy || (!press && (!fine.matches || e.pointerType==='touch'))) return;
    const r = button.getBoundingClientRect();
    aimX = clamp(2*(e.clientX-r.left)/r.width-1);
    aimY = clamp(2*(e.clientY-r.top)/r.height-1);
    if(press && Math.hypot(e.clientX-press.x,e.clientY-press.y)>10) press.moved=true;
    schedule();
  }
  function begin(id,x,y) {
    if(still() || busy || press) return;
    press = {id,x,y,time:performance.now()};
    button.classList.add('touched','holding');
    move(1,585);
  }
  function end(id,cancelled=false) {
    if(!press || id!==press.id) return;
    ignoreClick = cancelled || press.moved || performance.now()-press.time>290;
    press = null;
    button.classList.remove('holding');
    aimX=aimY=0;
    if(ignoreClick) settle();
    else requestAnimationFrame(() => { if(!busy && !press) settle(); });
  }
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary) return;
    ignoreClick=false;
    begin(e.pointerId,e.clientX,e.clientY);
    if(press?.id===e.pointerId) button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove',tilt,{passive:true});
  button.addEventListener('contextmenu',e=>{ if(press) e.preventDefault(); });
  button.addEventListener('pointerup',e=>end(e.pointerId));
  for(const type of ['pointercancel','lostpointercapture']) button.addEventListener(type,e=>end(e.pointerId,true));
  button.addEventListener('pointerleave',()=>{ if(!press) { aimX=aimY=0; schedule(); } });
  button.addEventListener('keydown',e=>{
    if(e.key==='Escape' && press) end(press.id,true);
    if(e.repeat) return;
    if(e.key==='Enter' || e.code==='Space') ignoreClick=false;
    if(e.code==='Space') begin('space',0,0);
  });
  button.addEventListener('keyup',e=>{ if(e.code==='Space') end('space'); });
  button.addEventListener('blur',()=>{ if(press) end(press.id,true); });
  button.addEventListener('click',e=>{
    if(ignoreClick) { e.stopImmediatePropagation(); ignoreClick=false; }
  });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) reset(); });
  reduced.addEventListener('change',reset);
  if('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting;
    if(!visible && (frame || open || x || y || press)) reset();
  }).observe(button);
  if(!still()) {
    open=.97;
    draw(open,0,0);
    move(0,1520);
  }
  // A return trip folds the panels back together without changing the light.
  function assemble() {
    if(still() || busy || press) return;
    aimX=aimY=0;
    move(.76,345,()=>move(0,960));
  }
  return {reveal,settle,assemble};
}
