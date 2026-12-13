// A postcard for every entry. Keep names, credits and websites in one place.
(() => {
  const deck = document.querySelector('#product-deck');
  if (!deck?.showModal) return;
  const entries = [...document.querySelectorAll('#portfolio .plate')];
  if (!entries.length) return;
  const $ = cls => deck.querySelector(cls);
  const stack = $('.paper-stack');
  const album = $('#print-album');
  const collection = document.querySelector('.album-open');
  const overview = $('.deck-overview');
  const nav = $('.deck-nav');
  const dismiss = $('.deck-close');
  const prev = $('.deck-prev');
  const next = $('.deck-next');
  const current = $('.deck-position');
  const announcement = $('.deck-announcement');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const format = num => String(num).padStart(2, '0');
  const wrap = n => (n + entries.length) % entries.length;
  const words = {
    'zh-CN':['明信片','上一张','下一张','收起明信片','查看 % 的明信片','总览','翻看明信片'],
    'zh-TW':['明信片','上一張','下一張','收起明信片','查看 % 的明信片','總覽','翻看明信片'],
    en:['Postcards','Previous','Next','Close postcards','Open the % postcard','Overview','Browse postcards'],
    fr:['Cartes postales','Précédente','Suivante','Fermer les cartes','Voir la carte de %','Aperçu','Voir les cartes']
  };
  const ruler = $('.deck-index input');
  const hint = $('.deck-hint');
  ruler.max = entries.length - 1;
  ruler.style.setProperty('--step', (100 / entries.length) + '%');
  const markers = entries.map(() => {
    const tick = document.createElement('i');
    $('.deck-index').append(tick);
    return tick;
  });
  const artKeys = entries.map(entry => entry.querySelector('.ico').classList[1]);
  // The small stamp remains the original animated line drawing. Keep it
  // separate from the illustration so the margin index can reuse it.
  const fan = collection.querySelector('.album-fan');
  ['sleep','coffee','audio'].forEach(key => fan.append(postcardPrint(key)));
  const openers = entries.map((entry, i) => {
    const icon = entry.querySelector('.ico');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'deck-open';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-controls',deck.id);
    const miniature = document.createElement('span');
    miniature.className = 'mini-print';
    miniature.setAttribute('aria-hidden','true');
    icon.replaceWith(button);
    miniature.append(postcardPrint(artKeys[i]),icon);
    const pair = document.createElement('span');
    pair.className = 'print-pair';
    pair.append(miniature);
    button.append(pair);
    button.addEventListener('click', () => showCard(i,button));
    return button;
  });
  let index = 0, names = [], pointer = null, leaving = false;
  let turn = null, start = null;
  const sheets = [];
  function localize() {
    const [title, back, forward, closeLabel, action, all, browse] = words[document.documentElement.lang] || words.en;
    $('#deck-title').textContent = title;
    collection.querySelector('.album-action').textContent = browse;
    collection.hidden = false;
    overview.querySelector('span').textContent = all;
    prev.querySelector('span').textContent = back;
    next.querySelector('span').textContent = forward;
    dismiss.setAttribute('aria-label', closeLabel);
    $('.deck-total').textContent = format(entries.length);
    names = entries.map(entry => {
      const name = entry.querySelector('.nm').cloneNode(true);
      name.querySelector('.exit-note')?.remove();
      return name.textContent.trim();
    });
    openers.forEach((button, i) => {
      button.setAttribute('aria-label',action.replace('%',names[i]));
    });
    if (deck.open) deck.close();
    album.replaceChildren();
  }
  function sheetFor(i) {
    const entry = entries[i];
    const sheet = document.getElementById('project-slip').content.firstElementChild.cloneNode(true);
    const firm = entry.closest('.firm-block');
    const group = entry.closest('.pgrid');
    const meta = sheet.querySelector('.slip-meta');
    meta.firstElementChild.textContent = firm.querySelector('.firm-name').textContent;
    meta.lastElementChild.textContent = group.previousElementSibling.textContent;
    sheet.classList.toggle('execution',group.classList.contains('exec'));
    sheet.setAttribute('aria-label',names[i]);
    const artwork = sheet.querySelector('.slip-art');
    artwork.append(postcardPrint(artKeys[i]));
    // Offset only the spot colour. Lines and typography remain registered.
    artwork.addEventListener('pointermove', event => {
      if (motion.matches || event.pointerType !== 'mouse' || event.buttons) return;
      const bounds = artwork.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - .5) * 8;
      const y = ((event.clientY - bounds.top) / bounds.height - .5) * 8;
      artwork.style.setProperty('--shift',x+'px '+y+'px');
    });
    artwork.addEventListener('pointerleave',()=>artwork.style.removeProperty('--shift'));
    const title = entry.querySelector('.nm');
    const exit = title.querySelector('.exit-note');
    if (exit) meta.append(exit.cloneNode(true));
    const heading = sheet.querySelector('h3');
    const site = title.querySelector('a');
    const products = entry.querySelectorAll('.product-links > *');
    const summary = entry.querySelector('.desc[data-i18n], .desc > [data-i18n]');
    const sparse = products.length <= 1;
    sheet.classList.toggle('sparse',sparse);
    sheet.classList.toggle('compact',products.length >= 4);
    if (site) {
      const home = site.cloneNode(true);
      home.removeAttribute('class');
      heading.append(home);
    } else {
      heading.textContent = names[i];
    }
    if (/[一-龥]/.test(names[i])) heading.classList.add('bilingual');
    sheet.querySelector('.slip-heading p').textContent = summary.textContent.trim();
    const stamp = document.querySelector('#register-template').content.querySelector('.impression').cloneNode(true);
    stamp.querySelector('.denomination').textContent = format(i+1);
    stamp.querySelector('.press').replaceChildren(...Array.from(openers[i].querySelector('.ico svg').children, part => part.cloneNode(true)));
    sheet.querySelector('.slip-print').append(stamp);
    const list = sheet.querySelector('.slip-products');
    for (const product of products) {
      const row = product.cloneNode(false);
      row.className = 'slip-product';
      row.removeAttribute('data-product');
      row.removeAttribute('aria-description');
      const label = document.createElement('strong');
      label.textContent = product.textContent.trim();
      row.append(label);
      const copy = product.getAttribute('aria-description');
      if (copy) {
        const description = document.createElement('span');
        description.textContent = copy;
        row.append(description);
      }
      const arrow = product.querySelector('svg');
      if (arrow) row.append(arrow.cloneNode(true));
      list.append(row);
    }
    if (!products.length) {
      const signature = document.createElement('span');
      signature.className = 'slip-signature';
      signature.textContent = 'Aldrich FYI';
      signature.prepend($('.album-title svg').cloneNode(true));
      list.append(signature);
    }
    sheet.hidden = true;
    stack.append(sheet);
    return sheet;
  }
  // Only print a face when it reaches the visible stack. Both neighbours
  // can be uncovered during the same gesture.
  function arrange(direction = 1) {
    const order = [index, wrap(index + direction), wrap(index + 2*direction)];
    order.forEach(i => { sheets[i] ??= sheetFor(i); });
    sheets.forEach((sheet,i) => {
      const place = order.indexOf(i);
      sheet.hidden = place === -1;
      sheet.inert = place !== 0;
      sheet.dataset.place = place;
    });
  }
  function update() {
    current.textContent = format(index + 1);
    ruler.value = index;
    ruler.setAttribute('aria-valuetext', names[index]);
    hint.hidden = true;
    markers.forEach((mark,i)=>mark.classList.toggle('current', i === index));
    announcement.textContent = names[index] + ', ' + (index+1) + ' / ' + entries.length;
  }
  function setOverview(browse) {
    album.hidden = !browse;
    if (browse) announcement.textContent = '';
    overview.hidden = browse;
    stack.hidden = nav.hidden = browse;
    deck.classList.toggle('browsing',browse);
    if (!deck.open) deck.showModal();
  }
  function showAlbum() {
    if (leaving) return;
    start?.cancel();
    resetDrag();
    finishTurn();
    if (!album.childElementCount) {
      names.forEach((name,i) => {
        const pick = document.createElement('button');
        pick.type = 'button';
        pick.className = 'proof';
        const label = document.createElement('span');
        label.textContent = name;
        pick.append(postcardPrint(artKeys[i]),label);
        pick.addEventListener('click',()=> showCard(i,pick));
        album.append(pick);
      });
    }
    const fromCard = deck.open;
    if (!fromCard) document.dispatchEvent(new Event('cards:open'));
    setOverview(true);
    if (fromCard) {
      const active = album.children[index];
      active.focus({preventScroll:true});
      active.scrollIntoView({block:'nearest'});
    } else album.scrollTop = 0;
  }
  collection.addEventListener('click',showAlbum);
  overview.addEventListener('click',showAlbum);
  album.addEventListener('keydown',event => {
    if (!event.key.startsWith('Arrow') || event.altKey || event.ctrlKey || event.metaKey) return;
    const columns = getComputedStyle(album).gridTemplateColumns.split(' ').length;
    const step = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key];
    const pos = Array.prototype.indexOf.call(album.children,event.target);
    event.preventDefault();
    album.children[pos+step]?.focus();
  });
  function showCard(i,button) {
    if (leaving) return;
    const source = button.getBoundingClientRect();
    const fromAlbum = deck.open;
    index = i;
    // Clear a hover annotation before taking the translated copy.
    document.dispatchEvent(new Event('cards:open'));
    arrange();
    update();
    sheets[index].scrollTop = 0;
    setOverview(false);
    if (fromAlbum) overview.focus({preventScroll:true});
    if (motion.matches || !deck.animate) return;
    const target = stack.getBoundingClientRect();
    const dx = source.left + source.width/2 - target.left - target.width/2;
    const dy = source.top + source.height/2 - target.top - target.height/2;
    start = stack.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(.46,source.width/target.width)+') rotate(-4deg)',opacity:.35},
      {offset:.74,transform:'translateY(-3px) scale(1.008) rotate(.6deg)',opacity:1},
      {transform:'none',opacity:1}
    ],{duration:400,easing:'cubic-bezier(.18,.8,.25,1)'});
  }
  function finishTurn() {
    if (!turn) return;
    const active = turn;
    turn = null;
    active.forEach(animation=>animation.cancel());
    arrange();
  }
  function close() {
    if (!deck.open || leaving) return;
    resetDrag();
    finishTurn();
    start?.cancel();
    if (motion.matches || !deck.animate) { deck.close(); return; }
    leaving = true;
    const exit = deck.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(9px) scale(.957)'}],
      {duration:155,easing:'ease-in'});
    exit.onfinish = ()=>deck.close();
  }
  function move(direction, from = 'none') {
    if (leaving || !album.hidden) return;
    resetDrag();
    start?.cancel();
    finishTurn();
    const out = sheets[index];
    arrange(direction);
    if (out.contains(document.activeElement)) (direction>0 ? next : prev).focus({preventScroll:true});
    index = wrap(index + direction);
    const incoming = sheets[index];
    const stacked = getComputedStyle(incoming).transform;
    incoming.scrollTop = 0;
    out.inert = true;
    incoming.inert = false;
    out.style.removeProperty('transform');
    update();
    if (motion.matches || !out.animate) { arrange(); return; }
    const timing = {duration:385, easing:'cubic-bezier(.2,.74,.21,1)',fill:'both'};
    const exit = out.animate([
      {transform:from,opacity:1},
      {offset:.65,transform:'translate3d('+(-direction*62)+'%,-4%,35px) rotate('+(-direction*11)+'deg) rotateY('+(direction*16)+'deg)',opacity:.75},
      {transform:'translate3d('+(-direction*90)+'%,5%,0) rotate('+(-direction*16)+'deg)',opacity:0}
    ],timing);
    const arrive = incoming.animate([{transform:stacked},{transform:'none'}],timing);
    turn = [exit,arrive];
    exit.onfinish = () => { if (turn?.[0] === exit) finishTurn(); };
  }
  function resetDrag() {
    if (!pointer) return;
    sheets[index].style.removeProperty('transform');
    stack.classList.remove('dragging');
    const id = pointer.id;
    pointer = null;
    if (stack.hasPointerCapture(id)) stack.releasePointerCapture(id);
  }
  // Scrub the same way as the stamp index in the margin. Scrubbing
  // goes straight to the chosen page without queuing a stack of turns.
  ruler.addEventListener('input', () => {
    if (leaving) return;
    resetDrag();
    start?.cancel();
    finishTurn();
    index = ruler.valueAsNumber;
    arrange();
    sheets[index].scrollTop = 0;
    update();
  });
  ruler.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || event.buttons) return;
    const box = ruler.getBoundingClientRect();
    const at = Math.min(entries.length-1, Math.max(0, Math.floor((event.clientX-box.left) * entries.length / box.width)));
    hint.textContent = names[at];
    hint.hidden = false;
  });
  ruler.addEventListener('pointerleave', () => {hint.hidden = true;});
  stack.addEventListener('dragstart', event=>event.preventDefault());
  stack.addEventListener('pointerdown', event => {
    if (leaving || !event.isPrimary || event.button!==0) return;
    finishTurn();
    pointer = {id:event.pointerId,x:event.clientX,y:event.clientY,at:event.timeStamp,dx:0,dragging:false};
  });
  stack.addEventListener('pointermove', event => {
    if (!pointer || pointer.id !== event.pointerId || !event.buttons) return;
    let dx = event.clientX-pointer.x;
    const dy = event.clientY-pointer.y;
    if (!pointer.dragging) {
      if (Math.max(Math.abs(dx),Math.abs(dy))<9) return;
      if (Math.abs(dx)<=Math.abs(dy)) { resetDrag(); return; }
      stack.setPointerCapture(event.pointerId);
      stack.classList.add('dragging');
      pointer.dragging = true;
      start?.cancel();
    }
    if (Math.sign(dx)!==Math.sign(pointer.dx)) arrange(dx<0?1:-1);
    pointer.dx = dx;
    const fraction = Math.max(-.85,Math.min(.85,dx/stack.clientWidth));
    if (!motion.matches) sheets[index].style.transform =
      'translateX('+(fraction*89)+'%) rotate('+(fraction*11)+'deg) rotateY('+(-fraction*12)+'deg)';
  });
  stack.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId) return;
    const {dx,at,dragging} = pointer;
    const from = sheets[index].style.transform || 'none';
    resetDrag();
    if (!dragging) return;
    const travel = Math.abs(dx);
    if (travel > Math.min(92,stack.clientWidth*.2) || (travel>28 && travel/(event.timeStamp-at)>.38)) {
      move(dx<0?1:-1,from);
    } else {
      arrange();
      if (!motion.matches) sheets[index].animate?.([{transform:from},{transform:'none'}],{duration:225,easing:'ease-out'});
    }
  });
  // Implicit touch capture can move from a link to the stack and
  // dispatch a bubbling lostpointercapture on the original link.
  stack.addEventListener('pointercancel', e=>{ if (e.pointerId === pointer?.id) resetDrag(); });
  stack.addEventListener('lostpointercapture', e=>{
    if (e.target === stack && e.pointerId === pointer?.id) resetDrag();
  });
  stack.addEventListener('pointerleave',()=>{ if(pointer && !pointer.dragging) resetDrag(); });
  prev.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  dismiss.addEventListener('click',close);
  deck.addEventListener('click',e=>{ if(e.target===deck) {
    const b=deck.getBoundingClientRect();
    if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) close();
  }});
  deck.addEventListener('keydown',event=>{
    if (!album.hidden || event.target === ruler || event.altKey || event.ctrlKey || event.metaKey || pointer?.dragging) return;
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      move(event.key==='ArrowRight'?1:-1);
    }
  });
  deck.addEventListener('cancel',event=>{ event.preventDefault(); close(); });
  deck.addEventListener('close',()=>{
    if (deck.open) return;
    resetDrag();
    finishTurn();
    start?.cancel();
    start = null;
    stack.replaceChildren();
    sheets.length = 0;
    leaving = false;
    announcement.textContent = '';
  });
  motion.addEventListener('change',()=>{start?.cancel();finishTurn();resetDrag();});
  document.addEventListener('edition:language',localize);
  localize();
})();
