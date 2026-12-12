// A first view of the actual issue. Keep an explicitly dated example available
// in offline previews. The remote HTML is parsed only inside an inert template.
function createMorningPaper(reduced) {
  const link = document.querySelector('a.cover-ks');
  if(!link) return;
  const url='https://ks.aldrich.fyi/editions/latest.html';
  const words = {
    en:['Open issue','Close','Excerpt','Partial data','Prelaunch','Archive'],
    'zh-CN':['翻开日报','合上','本期摘录','数据未完整更新','即将上线','存档'],
    'zh-TW':['翻開日報','闔上','本期摘錄','資料未完整更新','即將上線','存檔'],
    fr:['Feuilleter','Refermer','Extrait','Données partielles','À venir','Archives']
  };
  let issue = {
    date:'2026-12-11', number:'231', partial:true, archive:true,
    detail:'Mobile Phone and Gaming Handheld in One', short:'安卓掌机 + 手机二合一（侧滑实体按键）',
    projects:['AYANEO Pocket Play','TaroTag','UGREEN HomeAgent']
  };
  const cover=document.createElement('button');
  cover.type='button';
  cover.className='project-cover journal';
  cover.setAttribute('aria-expanded','false');
  cover.innerHTML=`
    <span class="issue-page" aria-hidden="true">
      <span class="issue-line"><time></time><span class="issue-number"></span></span>
      <span class="issue-title">KS <i>Daily</i></span>
      <span class="issue-projects"></span>
      <span class="issue-note"></span>
      <span class="wb-hint"></span>
    </span>
    <span class="issue-leaf" aria-hidden="true"></span>`;
  const face=cover.querySelector('.issue-leaf');
  face.append(...link.childNodes);
  const prompt=document.createElement('span');
  prompt.className='wb-hint';
  face.append(prompt);
  link.replaceWith(cover);
  const page=cover.querySelector('.issue-page');
  const projectList=page.querySelector('.issue-projects');
  let open=false;
  function paint() {
    const [read,close,excerpt,partial,upcoming,archive] = words[document.documentElement.lang] || words.en;
    const date=page.querySelector('time');
    date.textContent=issue.date.replaceAll('-','.');
    date.dateTime=issue.date;
    const section=issue.archive ? archive : excerpt;
    page.querySelector('.issue-number').textContent=section+'  /  Nº '+issue.number;
    projectList.replaceChildren(...issue.projects.map(title=>{
      const row=document.createElement('span');
      row.textContent=title;
      return row;
    }));
    const subtitle=document.documentElement.lang==='zh-CN' && issue.short || issue.detail;
    if(subtitle) {
      const detail=document.createElement('span');
      detail.className='issue-detail';
      detail.textContent=subtitle;
      projectList.firstElementChild.after(detail);
    }
    const note=issue.partial ? partial : upcoming;
    page.querySelector('.issue-note').textContent=note;
    page.querySelector('.wb-hint').textContent=close;
    prompt.textContent=read;
    cover.setAttribute('aria-label',open
      ? [close,section,issue.date,...issue.projects,note].join(' · ')
      : read+' · Kickstarter China Tracker');
  }
  function parse(html) {
    const inert=document.createElement('template');
    inert.innerHTML=html;
    const doc=inert.content;
    const title=doc.querySelector('title')?.textContent || '';
    const date=title.match(/\d{4}-\d{2}-\d{2}/)?.[0];
    const number=title.match(/No\.\s*(\d+)/i)?.[1];
    const anchors=[...doc.querySelectorAll('a[href^="https://www.kickstarter.com/projects/"]')].filter(a=>a.textContent.trim());
    const headlines=anchors.map(a=>a.textContent.trim().replace(/^✦\s*/, '').split(/[:：]|\s+[–—|]\s+/));
    const projects=headlines.map(parts=>parts[0].trim()).filter(Boolean);
    const names=[...new Set(projects)].slice(0,3);
    if(!date || !number || names.length<3 || date<issue.date) return;
    const sub=anchors[0].nextElementSibling;
    const short=sub?.matches('div') && /[\u4e00-\u9fff]/.test(sub.textContent) && sub.textContent.trim().length<=40
      ? sub.textContent.trim() : '';
    issue={date,number,projects:names,short,detail:headlines[0][1]?.trim(),partial:/未完整更新|部分未更新|未更新/.test(title)};
    paint();
  }
  let loading=false, refreshed=0;
  async function refresh() {
    if(loading || Date.now()-refreshed<600000) return;
    loading=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),5000);
    try {
      const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      if(response.ok) parse(await response.text());
    } catch {
      // Keep the dated excerpt. No error banner or retry loop on a slow connection.
    } finally {
      clearTimeout(timeout);
      loading=false;
      refreshed=Date.now();
    }
  }
  function turn(next) {
    if(next===open) return;
    open=next;
    cover.setAttribute('aria-expanded',String(open));
    if(open) refresh();
    paint();
  }
  let swiped=false;
  cover.addEventListener('click',e=>{
    if(!swiped || !e.detail) turn(!open);
    swiped=false;
  });
  cover.addEventListener('keydown',e=>{ if(e.key==='Escape') turn(false); });
  let start;
  cover.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return;
    swiped=false;
    start=e.clientX;
    cover.setPointerCapture(e.pointerId);
  });
  cover.addEventListener('pointermove',e=>{
    if(start==null || reduced.matches) return;
    const delta=(start-e.clientX)/cover.clientWidth;
    if(Math.abs(delta)<.025) return;
    const fold=Math.max(0,Math.min(1,Number(open)+delta));
    cover.classList.add('leaf-drag');
    face.style.transform='rotateY('+(-106*fold)+'deg)';
  });
  function finish(e) {
    if(start==null) return;
    const dx=e.clientX-start;
    start=null;
    cover.classList.remove('leaf-drag');
    face.style.removeProperty('transform');
    if(e.type==='pointerup' && Math.abs(dx)>24) {
      swiped=true;
      turn(dx<0);
    }
  }
  cover.addEventListener('pointerup',finish);
  cover.addEventListener('pointercancel',finish);
  cover.addEventListener('lostpointercapture',finish);

  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  paint();
  if('IntersectionObserver' in window) {
    const reader=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)) refresh();
    },{rootMargin:'360px'});
    reader.observe(cover);
  }
}
