(function () {
  'use strict';
  const root=document.documentElement;
  if(root.lang!=='zh') root.lang='en';
  const theme=document.getElementById('theme');
  const toggle=document.getElementById('language');
  const zh=()=>root.lang==='zh';
  const dark=()=>root.dataset.theme==='dark';
  function save(key,value) {
    try { localStorage.setItem(key,value) } catch {}
  }
  function themeLabels() {
    const label=dark() ? (zh()?'切换到浅色模式':'Use light mode') : (zh()?'切换到深色模式':'Use dark mode');
    theme.setAttribute('aria-label',label);
    theme.title=label;
    theme.querySelector('use').setAttribute('href',dark()?'#sun':'#moon');
  }
  function setCopyLabel(btn) {
    btn.querySelector('.copy-text').textContent=zh()?'复制':'Copy';
  }
  function localize() {
    document.title=zh()?'成麒（Qi Cheng）· 发育智能与类脑智能':'Qi Cheng (成麒) · Developmental Intelligence and Brain-Inspired AI';
    for(const el of document.querySelectorAll('[data-en][data-zh]')) {
      el.setAttribute('aria-label',el.dataset[root.lang]);
    }
    document.querySelectorAll('img[data-alt-zh]').forEach(img=>{
      if(!img.dataset.altEn) img.dataset.altEn=img.alt;
      img.alt=zh()?img.dataset.altZh:img.dataset.altEn;
    });
    document.querySelectorAll('.copy').forEach(setCopyLabel);
    themeLabels();
    selectSection();
  }
  theme.addEventListener('click',()=>{
    root.dataset.theme=dark()?'light':'dark';
    save('qc-theme',root.dataset.theme);
    themeLabels();
  });
  toggle.addEventListener('click',()=>{
    root.lang=zh()?'en':'zh';
    save('qc-lang',root.lang);
    localize();
  });
  for(const button of document.querySelectorAll('.paper-links [aria-controls]')) {
    button.addEventListener('click',()=>{
      const panel=document.getElementById(button.getAttribute('aria-controls'));
      const show=panel.hidden;
      for(const other of button.closest('article').querySelectorAll('[aria-controls]')) {
        const open=show && other===button;
        document.getElementById(other.getAttribute('aria-controls')).hidden=!open;
        other.setAttribute('aria-expanded',String(open));
      }
      if(show) {
        const box=panel.getBoundingClientRect();
        if(box.bottom>innerHeight) panel.scrollIntoView({block:'nearest'});
      }
    });
  }
  for(const btn of document.querySelectorAll('.copy')) {
    let timeout;
    btn.addEventListener('click',async()=>{
      const code=btn.closest('.citation').querySelector('code');
      const feedback=btn.querySelector('.copy-text');
      clearTimeout(timeout);
      try {
        await navigator.clipboard.writeText(code.textContent);
        feedback.textContent=zh()?'已复制':'Copied';
      } catch {
        const selection=window.getSelection();
        const range=document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges(); selection.addRange(range);
        let copied=false;
        try {copied=document.execCommand('copy')} catch {}
        feedback.textContent=copied ? (zh()?'已复制':'Copied') : (zh()?'已选中，请手动复制':'Selected · copy manually');
        if(copied) selection.removeAllRanges();
      }
      timeout=setTimeout(()=>setCopyLabel(btn),3000);
    });
  }
  // Native modal preserves focus and keyboard dismissal. Without JS each
  // thumbnail links to the exact page of its source paper.
  const viewer=document.getElementById('viewer');
  const stage=document.getElementById('figure-stage');
  const enlarged=document.getElementById('zoom-image');
  const zoom=document.getElementById('zoom');
  const fit=document.getElementById('fit');
  function sizeFigure(large,fx=.5,fy=.5) {
    const natural=Number(enlarged.dataset.pixels);
    const width=Math.max(Math.min(natural,2600),Math.round(innerWidth*1.46));
    stage.style.setProperty('--zoom-width',width+'px');
    stage.classList.toggle('zoomed',large);
    zoom.setAttribute('aria-pressed',String(large));
    fit.setAttribute('aria-pressed',String(!large));
    stage.scrollLeft=large ? fx*stage.scrollWidth-stage.clientWidth/2 : 0;
    stage.scrollTop=large ? fy*stage.scrollHeight-stage.clientHeight/2 : 0;
  }
  if(typeof viewer.showModal==='function') {
    document.querySelectorAll('.thumbnail').forEach(link=>{
      link.setAttribute('aria-haspopup','dialog');
      link.addEventListener('click',e=>{
        if(e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        e.preventDefault();
        const img=link.querySelector('img');
        const {figure,num}=link.dataset;
        document.getElementById('figure-title').textContent=figure+(zh()?' · 图 ':' · Fig. ')+num;
        document.getElementById('figure-source').href=link.href;
        enlarged.dataset.pixels=img.width ? img.getAttribute('width') : '1800';
        enlarged.alt=img.alt;
        enlarged.src=img.src;
        sizeFigure(false);
        viewer.showModal();
        stage.scrollTop=stage.scrollLeft=0;
      });
    });
    document.getElementById('figure-close').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('click',e=>{
      if(e.target!==viewer) return;
      const b=viewer.getBoundingClientRect();
      if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) viewer.close();
    });
    fit.addEventListener('click',()=>sizeFigure(false));
    zoom.addEventListener('click',()=>{
      sizeFigure(true);
      stage.focus({preventScroll:true});
    });
    enlarged.addEventListener('click',e=>{
      const b=enlarged.getBoundingClientRect();
      sizeFigure(!stage.classList.contains('zoomed'),(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height);
    });
    viewer.addEventListener('close',()=>{enlarged.removeAttribute('src')});
  }
  const links=[...document.querySelectorAll('nav a')];
  const sections=links.map(a=>document.querySelector(a.hash));
  // Both columns can start at the same height. Keep deliberate navigation
  // on the selected section, then follow the visible headings on scroll.
  function selectSection() {
    const target=document.getElementById(location.hash.slice(1));
    const requested=sections.findIndex(s=>s.contains(target));
    const limit=Math.min(148,innerHeight*.26);
    const nearEnd=scrollY+innerHeight>=root.scrollHeight-3;
    const rects=sections.map(s=>s.getBoundingClientRect());
    let active=0;
    let nearest=-Infinity;
    for(let i=0;i<sections.length;i++) {
      const {top,bottom}=rects[i];
      if(top<=limit && top>nearest+1 && bottom>0) {
        active=i;
        nearest=top;
      }
    }
    if(scrollY<4) active=0;
    if(nearEnd && scrollY>0) {
      active=rects.reduce((winner,r,i)=>r.bottom>rects[winner].bottom?i:winner,0);
    }
    if(requested>=0) {
      const box=target.getBoundingClientRect();
      if((box.top>=-36 && box.top<=limit) ||
          (nearEnd && box.top<innerHeight && box.bottom>0)) active=requested;
    }
    links.forEach((a,i)=>{
      if(i===active) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  // Open the research note before the browser navigates to its fragment.
  function showTopic(hash) {
    const target=document.getElementById(hash.slice(1));
    if(!target || !target.classList.contains('topic-text')) return;
    target.closest('details').open=true;
  }
  document.querySelectorAll('.intro a, #signal-questions a').forEach(a=>{
    a.addEventListener('click',e=>{
      if(!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) showTopic(a.hash);
    });
  });
  showTopic(location.hash);
  window.addEventListener('hashchange',()=>showTopic(location.hash));
  document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',selectSection));
  document.getElementById('year').textContent=new Date().getFullYear();
  window.addEventListener('scroll',selectSection,{passive:true});
  window.addEventListener('hashchange',selectSection);
  window.addEventListener('resize',selectSection);
  localize();

  // The drawing is a visual metaphor. All coordinates follow the original
  // 1536 × 1024 illustration, so paths scale with it at any screen size.
  function wireIllustration() {
    const plate=document.querySelector('.plate');
    const field=plate.querySelector('.signal-field');
    const choices=[...plate.querySelectorAll('.signal-choice')];
    const caption=plate.querySelector('figcaption');
    const sensing=plate.querySelector('.sensing');
    const rows=[
      [[368.6,548.1],[470,547.9],[593.6,544.8],[724.7,541.1],[852.1,535.7],[939.3,528.7]],
      [[329.6,446.5],[433.6,427.3],[539.7,413.3],[656.7,407.1],[780.3,406.6],[881.7,411.3],[990.9,416.4],[1088,426.7]],
      [[374.4,312.1],[483.1,290.4],[597,280],[721.2,278.1],[843.8,284.7],[974.5,296.1]]
    ];
    const linksToNext=[
      [[0,1],[1,2],[1,2,3],[3,4,5],[4,5,6],[5,6]],
      [[0],[0,1,2],[1,2],[2,3],[3,4],[4,5],[5],[5]]
    ];
    const edges=linksToNext.flatMap((row,r)=>row.flatMap((next,i)=>
      next.map(j=>[rows[r][i],rows[r+1][j]])));
    const nodes=rows.flat();
    function shape(parent,tag,attrs) {
      const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [name,value] of Object.entries(attrs)) el.setAttribute(name,value);
      parent.append(el);
      return el;
    }
    let hover=null;
    // Trace only the edges directly adjacent to a hovered neuron.
    function highlight(node) {
      if(node===hover) return;
      hover=node;
      sensing.replaceChildren();
      if(!node) return;
      const others=edges.filter(pair=>pair.includes(node)).map(pair=>pair.find(n=>n!==node));
      shape(sensing,'path',{d:others.map(end=>'M'+node+'L'+end).join(' ')});
      for(const [cx,cy] of [...others,node]) {
        shape(sensing,'circle',{cx,cy,r:cx===node[0]?35:22});
      }
    }
    field.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch') return;
      const box=field.getBoundingClientRect();
      const x=(e.clientX-box.left)*1536/box.width;
      const y=(e.clientY-box.top)*1024/box.height;
      let closest=null, best=87;
      for(const point of nodes) {
        const d=Math.hypot(x-point[0],y-point[1]);
        if(d<best) { closest=point; best=d }
      }
      highlight(closest);
    });
    for(const name of ['pointerleave','pointercancel','blur']) {
      field.addEventListener(name,()=>highlight(null));
    }

    // Selection and animation are native HTML and CSS. Scroll only if the
    // new question sits below the viewport. Arrow keys work natively.
    for (const [i, choice] of choices.entries()) {
      choice.addEventListener('change',()=>{
        highlight(null);
        if(caption.getBoundingClientRect().bottom>innerHeight-12) {
          caption.scrollIntoView({block:'nearest',behavior:'instant'});
        }
      });
      choice.addEventListener('keydown',e=>{
        if(e.key!=='Enter' && !(e.key===' ' && choice.checked)) return;
        e.preventDefault();
        if(e.repeat) return;
        const next=choice.checked ? choices[(i+1)%choices.length] : choice;
        next.focus({preventScroll:true});
        next.click();
      });
    }
  }
  wireIllustration();
})();
