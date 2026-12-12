// Two self-contained cover illustrations. The project titles and links stay intact.
function createWorkbench(reducedMotion) {
  const copy = {
    'zh-CN': {
      names:['陈思琪','陈思蕲'], lines:['*来了吗？','*在线上。','请*先讲。'],
      fix:'改为陈思蕲', again:'已改 3 处 · 重来', drag:'拖动记忆节点', keys:'用方向键移动，按回车重新排列',
      nodes:['联系人','聊天','日程','邮件','待办','笔记']
    },
    'zh-TW': {
      names:['陳思琪','陳思蘄'], lines:['*來了嗎？','*在線上。','請*先講。'],
      fix:'改為陳思蘄', again:'已改 3 處 · 重來', drag:'拖曳記憶節點', keys:'用方向鍵移動，按 Enter 重新排列',
      nodes:['聯絡人','對話','行事曆','郵件','待辦','筆記']
    },
    en: {
      names:['Aldridge','Aldrich'], lines:['Is * here?', '* just joined.', 'Over to you, *.'],
      fix:'Change to Aldrich', again:'3 fixed · Replay', drag:'Drag a memory', keys:'Use arrow keys to move or Enter to rearrange',
      nodes:['Contact','Chat','Calendar','Email','Task','Note']
    },
    fr: {
      names:['Aldric','Aldrich'], lines:['* est là ?', 'Je vois *.', 'À toi, *.'],
      fix:'Corriger en Aldrich', again:'3 corrigés · Rejouer', drag:'Déplacer un point', keys:'Flèches pour déplacer, Entrée pour réorganiser',
      nodes:['Contact','Message','Agenda','E-mail','Tâche','Note']
    }
  };
  function cover(type) {
    const old = document.querySelector('a.cover-' + type);
    const panel = document.createElement('div');
    panel.className = old.className + ' workbench';
    panel.setAttribute('role','group');
    panel.setAttribute('aria-labelledby',old.getAttribute('aria-labelledby'));
    panel.append(old.querySelector('b'),old.querySelector('span'));
    old.replaceWith(panel);
    return panel;
  }
  if (!document.querySelector('a.cover-cs') || !document.querySelector('a.cover-op')) return;
  const cs = cover('cs'), op = cover('op');
  cs.insertAdjacentHTML('beforeend', `
    <button type="button" class="wb-proof">
      <svg class="wb-sound" aria-hidden="true" viewBox="0 0 150 34">
        <path d="M0 17H12L16 11 20 25 25 5 30 30 35 12 39 23 44 17H59L65 9 70 27 75 2 80 32 85 14 90 21 94 17H110L115 9 119 26 124 13 129 17H150"/>
      </svg>
      <span class="wb-lines"></span><span class="wb-hint"></span>
    </button>
    <div class="wb-status" role="status"></div>`);
  const proof = cs.querySelector('button'), lines = cs.querySelector('.wb-lines');
  const hint = cs.querySelector('.wb-hint'), status = cs.querySelector('.wb-status');
  let words, timers = [], count = 0;
  function resetProof() {
    timers.forEach(clearTimeout);
    timers = [];
    count = 0;
    proof.classList.remove('correcting');
    status.textContent = '';
    hint.textContent = words.fix;
    lines.innerHTML = words.lines.map(line =>
      '<span>' + line.replace('*','<mark>' + words.names[0] + '</mark>') + '</span>').join('');
  }
  function correct(mark) {
    mark.textContent = words.names[1];
    mark.classList.add('fixed');
    if (++count === 3) status.textContent = hint.textContent = words.again;
  }
  function finishProof() {
    if (count === 0) return;
    timers.forEach(clearTimeout);
    lines.querySelectorAll('mark:not(.fixed)').forEach(correct);
  }
  proof.addEventListener('click', e => {
    if (count === 3) { resetProof(); return; }
    if (count) { finishProof(); return; }
    const marks = Array.from(lines.querySelectorAll('mark'));
    const first = e.target.closest('.wb-lines > span')?.querySelector('mark') || marks[0];
    proof.classList.add('correcting');
    correct(first);
    if (reducedMotion.matches) { finishProof(); return; }
    timers = marks.filter(m => m !== first).map((m,i) => setTimeout(() => correct(m),320*(i+1)));
  });

  // The nodes use the same 200 × 160 coordinates as their connecting lines.
  const icons = [
    'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 6 0 0 1 16 0',
    'M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM8 11h8',
    'M4 6h16v15H4zM8 3v5m8-5v5M4 11h16m-12 5h3',
    'M2 5h20v14H2zM2 5l10 8L22 5',
    'M19 12v8H4V5h10M8 11l4 4L22 4',
    'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3'
  ];
  op.insertAdjacentHTML('beforeend', `
    <div class="wb-map">
      <svg aria-hidden="true" viewBox="0 0 200 160">
        <circle cx="98" cy="80" r="53"/><circle cx="98" cy="80" r="76"/>
        <path/><path/>
      </svg>
    </div><div class="wb-hint" id="wb-drag"></div><div class="wb-status" id="wb-keys"></div>`);
  const map = op.querySelector('.wb-map'), [rim,spokes] = map.querySelectorAll('path');
  const nodes = [[98,80],[27,44],[115,19],[174,66],[145,137],[40,130]].map(([x,y],i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-describedby','wb-drag wb-keys');
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[i] + '"/></svg>';
    map.append(button);
    return { x,y, homeX:x, homeY:y, tx:x, ty:y, vx:0, vy:0, button };
  });
  const clamp = (x,max) => Math.max(15,Math.min(max-15,x));
  let drag, frame, previous, chosen;
  function draw() {
    for (const n of nodes) {
      n.button.style.left = n.x/2 + '%';
      n.button.style.top = n.y/1.6 + '%';
    }
    const [center,...others] = nodes.map(n => n.x.toFixed(2) + ' ' + n.y.toFixed(2));
    rim.setAttribute('d','M' + others.join('L') + 'Z');
    spokes.setAttribute('d',others.map(pt => 'M' + center + 'L' + pt).join(''));
  }
  function step(time) {
    const dt = Math.min(1.5,(time-previous)/16.67 || 1);
    previous = time;
    frame = 0;
    let moving = false;
    for (const n of nodes) {
      const dx=n.tx-n.x, dy=n.ty-n.y;
      if (reducedMotion.matches || n === drag?.node || Math.abs(dx)+Math.abs(dy)+Math.abs(n.vx)+Math.abs(n.vy)<.08) {
        n.x=n.tx; n.y=n.ty; n.vx=n.vy=0;
      } else {
        n.vx=(n.vx+.16*dx*dt)*Math.pow(.58,dt);
        n.vy=(n.vy+.16*dy*dt)*Math.pow(.58,dt);
        n.x=clamp(n.x+n.vx*dt,200); n.y=clamp(n.y+n.vy*dt,160);
        moving=true;
      }
    }
    draw();
    if (moving) frame=requestAnimationFrame(step);
  }
  function arrange(pin,x,y) {
    if (chosen !== pin) {
      chosen?.button.classList.remove('selected');
      chosen=pin;
      pin.button.classList.add('selected');
    }
    x=clamp(x,200); y=clamp(y,160);
    // Neighbours follow the hand more closely than distant memories.
    for (const n of nodes) {
      const weight=n===pin ? 1 : 30/Math.hypot(pin.homeX-n.homeX,pin.homeY-n.homeY);
      n.tx=clamp(n.homeX+(x-pin.homeX)*weight,200);
      n.ty=clamp(n.homeY+(y-pin.homeY)*weight,160);
    }
    // Keep glyphs apart, even when a point is pulled through the centre.
    for (let pass=0;pass<5;pass++) for(const [i,a] of nodes.entries()) for (const b of nodes.slice(i+1)) {
      const dx=b.tx-a.tx, dy=b.ty-a.ty, d=Math.hypot(dx,dy);
      if(d>=51) continue;
      const push=(51-d)*(a===pin || b===pin ? 1 : .5);
      const px=push*(d ? dx/d : 1), py=push*(d ? dy/d : 0);
      if (a!==pin) { a.tx=clamp(a.tx-px,200); a.ty=clamp(a.ty-py,160); }
      if (b!==pin) { b.tx=clamp(b.tx+px,200); b.ty=clamp(b.ty+py,160); }
    }
    // In a corner a neighbour may be pinned against both boundaries. Let it
    // slide around the dragged node to the nearest free space.
    for (const n of nodes) {
      if (n===pin || Math.hypot(n.tx-x,n.ty-y)>=44) continue;
      let best=Infinity, tx=n.tx, ty=n.ty;
      for (let i=0;i<24;i++) {
        const a=i*Math.PI/12, u=clamp(x+51*Math.cos(a),200), v=clamp(y+51*Math.sin(a),160);
        if (nodes.some(m=>m!==n && Math.hypot(u-m.tx,v-m.ty)<44)) continue;
        const cost=Math.hypot(u-n.tx,v-n.ty);
        if (cost<best) { best=cost; tx=u; ty=v; }
      }
      n.tx=tx; n.ty=ty;
    }
    if(!frame) frame=requestAnimationFrame(step);
  }
  const arrows={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]};
  nodes.forEach(n => {
    const btn=n.button;
    let moved=false;
    btn.addEventListener('pointerdown',e=>{
      if(drag || e.button!==0 || !e.isPrimary) return;
      const box=map.getBoundingClientRect();
      drag={node:n,id:e.pointerId,x:e.clientX,y:e.clientY,ox:n.x,oy:n.y,scale:200/box.width};
      moved=false;
      btn.setPointerCapture(e.pointerId);
    });
    btn.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId || drag.node!==n) return;
      const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if (Math.hypot(dx,dy)<3 && !moved) return;
      moved=true;
      arrange(n,drag.ox+dx*drag.scale,drag.oy+dy*drag.scale);
    });
    btn.addEventListener('lostpointercapture',e=>{ if (drag?.id===e.pointerId) drag=null; });
    btn.addEventListener('click',e=>{
      if (e.detail && moved) return;
      const home=chosen===n && Math.hypot(n.tx-n.homeX,n.ty-n.homeY)>7;
      arrange(n,n.homeX+(home ? 0 : n.homeX>100 ? -40 : 40),n.homeY+(home ? 0 : n.homeY>80 ? -30 : 30));
    });
    btn.addEventListener('keydown',e=>{
      const delta=arrows[e.key];
      if(!delta) return;
      e.preventDefault();
      arrange(n,n.tx+delta[0],n.ty+delta[1]);
    });
  });
  function localize() {
    words=copy[document.documentElement.lang] || copy.en;
    resetProof();
    op.querySelector('#wb-drag').textContent=words.drag;
    op.querySelector('#wb-keys').textContent=words.keys;
    nodes.forEach((n,i)=>n.button.setAttribute('aria-label',words.nodes[i]));
  }
  localize();
  draw();
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  reducedMotion.addEventListener('change',()=>{ if(reducedMotion.matches) finishProof(); });
}
