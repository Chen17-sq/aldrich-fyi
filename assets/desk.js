// A single reading surface. Reuse the actual demos and links so that turning
// a page never resets a correction, a graph position, or an open issue.
function bindDesk() {
  const desk = document.querySelector('#desk');
  const books = desk.querySelector('.books');
  const rows = Array.from(books.querySelectorAll('.tool'));
  if(rows.length!==3 || !books.querySelector('.wb-proof') || !books.querySelector('.journal')) return;
  const element = (tag, cls) => Object.assign(document.createElement(tag), {className:cls});
  const pin = element('div','desk-pin');
  const pile = element('div','folio-pile');
  const contents = element('div','folio-list');
  const rail = element('div','desk-distance');
  rail.setAttribute('aria-hidden','true');
  pin.append(...desk.children);
  desk.append(pin,rail);
  const leaves=[], choices=[], details=[];
  rows.forEach((row,i)=>{
    const name=row.querySelector('.name');
    const original=name.querySelector('a');
    const label=original.textContent;
    const selector=element('button','folio-select');
    selector.type='button';
    selector.id='folio-'+i;
    selector.setAttribute('aria-controls','leaf-'+i+' note-'+i);
    const num=element('span','folio-num');
    num.setAttribute('aria-hidden','true');
    num.textContent=String(i+1).padStart(2,'0');
    selector.append(num,document.createTextNode(label));
    name.prepend(selector);
    original.setAttribute('aria-label',label);
    original.title=label;
    original.replaceChildren(row.querySelector('.url svg').cloneNode(true));
    const detail = element('div','folio-note');
    detail.id='note-'+i;
    const inner = element('div','folio-text');
    inner.append(row.querySelector('.desc'),row.querySelector('.url'));
    detail.append(inner);
    row.append(detail);
    const leaf=element('div','folio-leaf');
    leaf.id='leaf-'+i;
    leaf.append(row.querySelector('.project-cover'));
    pile.append(leaf);
    contents.append(row);
    leaves.push(leaf); choices.push(selector); details.push(detail);
    selector.addEventListener('click',()=>choose(i));
    selector.addEventListener('keydown',e=>{
      const next={ArrowDown:(i+1)%3,ArrowRight:(i+1)%3,ArrowUp:(i+2)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];
      if(next===undefined) return;
      e.preventDefault();
      choices[next].focus({preventScroll:true});
      choose(next);
    });
  });
  books.append(pile,contents);
  desk.classList.add('open-desk');

  let current=-1, step=0, upper=0, raf=0, flex=0;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const wide=matchMedia('(min-width: 841px)');
  const bar=document.querySelector('.reading-bar');
  function show(id){
    if(id===current) return;
    const prev=current;
    current=id;
    const dir=prev<id?1:-1;
    rows.forEach((row,i)=>{
      const active=i===id;
      const depth=(i-id+3)%3;
      const leaf=leaves[i];
      row.classList.toggle('reading',active);
      choices[i].setAttribute('aria-expanded',String(active));
      if(!active && (leaf.contains(document.activeElement)||details[i].contains(document.activeElement))) {
        choices[id].focus({preventScroll:true});
      }
      details[i].inert=leaf.inert=!active;
      leaf.dataset.depth=depth;
      leaf.getAnimations().forEach(anim=>anim.cancel());
      if(active && prev!==-1 && !motion.matches) {
        leaf.animate([
          {transform:'translate3d(-1%,'+(dir*9)+'%,0) rotate('+(-dir*4)+'deg) scale(.954)',opacity:.32},
          {opacity:1,offset:.42},
          {transform:'translate3d(0,0,0) rotate(0) scale(1)',opacity:1}
        ],{duration:520,easing:'cubic-bezier(.2,.77,.22,1)'});
      }
    });
  }
  // Let the document do all the scrolling. A short viewport and reduced motion
  // use just the three selectors, without any sticky travel.
  function measure(){
    upper=bar.offsetHeight+24;
    // Reserve the tallest description before deciding if the stage fits.
    // The page length stays constant even as the index opens and closes.
    const titles=choices.reduce((sum,el)=>sum+el.parentElement.offsetHeight+1,1);
    const extra=Math.max(...details.map(el=>el.firstElementChild.scrollHeight));
    contents.style.minHeight=wide.matches ? (titles+extra)+'px' : '';
    const fits=pin.offsetHeight+upper+12<=innerHeight;
    step=wide.matches && fits && !motion.matches ? Math.min(360,Math.round(innerHeight*.39)) : 0;
    desk.classList.toggle('turning-pages',step>0);
    rail.style.height=step*2+'px';
    if(!step) {flex=0; pile.style.removeProperty('--fan');}
    read();
  }
  function choose(i){
    if(step) {
      const top=desk.getBoundingClientRect().top;
      window.scrollTo({top:window.scrollY+top-upper+i*step,behavior:'instant'});
    } else if(!wide.matches && pile.getBoundingClientRect().top<bar.offsetHeight-6) {
      pile.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
    }
    show(i);
  }
  function read(){
    raf=0;
    if(!step) return;
    const offset=upper-desk.getBoundingClientRect().top;
    const t=Math.min(2,Math.max(0,offset/step));
    const i=Math.round(t);
    if(current<0 || Math.abs(t-current)>.53) show(i);
    const f=t===0||t===2?0:Math.sin(Math.PI*t)**2;
    if(Math.abs(flex-f)>.002 || (!f && flex)) {
      flex=f;
      pile.style.setProperty('--fan',f.toFixed(3));
    }
  }
  function queue(){
    if(step && !raf) raf=requestAnimationFrame(read);
  }
  show(0);
  measure();
  addEventListener('resize',measure,{passive:true});
  addEventListener('scroll',queue,{passive:true});
  motion.addEventListener('change',measure);
  if ('ResizeObserver' in window) {
    const observer=new ResizeObserver(measure);
    observer.observe(pin); observer.observe(bar);
  }
  document.fonts.ready.then(measure);
  new MutationObserver(measure).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

  // The corner and the diagonal cut share a crease. Follow its real position,
  // and hand the drag back to the newspaper as soon as a finger presses.
  const journal=leaves[0].querySelector('.journal');
  const paper=journal.querySelector('.newspaper');
  function rest(){journal.style.removeProperty('--lift')}
  journal.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||motion.matches||e.buttons||journal.getAttribute('aria-expanded')==='true') return;
    const r=paper.getBoundingClientRect();
    const distance=Math.hypot(e.clientX-(r.right-r.width*.09),e.clientY-(r.bottom-r.height*.1));
    const proximity=Math.max(0,1-distance/(r.width*.88));
    journal.style.setProperty('--lift',(proximity*proximity*(3-2*proximity)*.88).toFixed(3));
  },{passive:true});
  for(const evt of ['pointerdown','pointerleave','pointercancel','blur']) journal.addEventListener(evt,rest);
  motion.addEventListener('change',rest);
}
bindDesk();
