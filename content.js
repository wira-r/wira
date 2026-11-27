// CMS content loader. All editable copy is inserted as text, never executable HTML.
async function loadContent() {
  const $=(q,root=document)=>root.querySelector(q);
  const txt=(q,v,root=document)=>{const e=$(q,root);if(e&&typeof v==='string')e.textContent=v;};
  const node=(tag,content,cls)=>{const e=document.createElement(tag);if(content!=null)e.textContent=content;if(cls)e.className=cls;return e;};
  const lines=(el,s)=>{el.replaceChildren();String(s??'').split('\n').forEach((l,i)=>{if(i)el.append(node('br'));el.append(document.createTextNode(l));});};
  const withAccent=(el,a,b)=>{lines(el,a);el.append(node('br'),document.createTextNode(' '),node('em',b));};
  const imagePath=s=>{const p=String(s??'').replace(/^\/+/, '');return /^assets\/(?!.*(?:\.\.|[?#\\]))[^\s].*\.(?:jpe?g|png|webp|gif)$/i.test(p)?p:'';};
  const get=async p=>{const r=await fetch(p,{cache:'no-cache'});if(!r.ok)throw Error(p+' '+r.status);return r.json();};
  if(location.protocol==='file:')return; // The original HTML is the offline fallback.
  try {
    const [h,a,c,raw]=await Promise.all(['home.json','about.json','contact.json','projects.json'].map(get));
    if(!Array.isArray(raw))throw Error('Invalid projects');
    const ids=new Set(); const projects=raw.filter(p=>p&&typeof p.title==='string'&&/^[a-z0-9-]+$/.test(p.id)&&!ids.has(p.id)&&ids.add(p.id));
    const cardTemplate=$('.project-card').cloneNode(true),caseTemplate=$('.case').cloneNode(true);
    const hero=$('.hero');
    const label=$('.hero-top .eyebrow',hero);label.replaceChildren(node('span',null,'dot'),document.createTextNode(' '+h.label));
    txt('.hero-top .eyebrow:last-child',h.location);withAccent($('.hero h1'),h.headline,h.accent);
    txt('.hero-description .name',h.name);txt('.hero-description p:nth-child(2)',h.intro);txt('.hero-bottom span:first-child',h.disciplines);txt('.hero-bottom span:last-child',h.note);
    function sectionTitle(q,t){const el=$(q);el.replaceChildren(document.createTextNode(t),node('span','.'));}
    sectionTitle('#work .section-head h2',h.work_title);txt('#work .muted',h.work_intro);sectionTitle('#about .section-head h2',a.title);txt('#about .section-head > .eyebrow',a.tagline);txt('.big-type',a.statement);
    const bio=$('.bio'),profile=$('.profile-info');bio.replaceChildren(...(Array.isArray(a.bio)?a.bio:[]).map(p=>node('p',p)),profile);
    [...profile.querySelectorAll('p')].forEach((el,i)=>lines(el,[a.background,a.practice,a.affiliations][i]));
    withAccent($('#contact h2'),c.headline,c.accent);txt('#contact > p:not(.eyebrow)',c.intro);
    const email=$('.email');const icon=$('span',email);email.replaceChildren(document.createTextNode(c.email),icon);email.href='mailto:'+String(c.email).replace(/[\r\n]/g,'');
    txt('.site-footer p',h.name+' · '+h.location);
    const grid=$('.project-grid'),main=$('#main');const newCards=[],newCases=[];
    function setImage(el,path,alt){const url=imagePath(path);if(url){el.src=url;el.hidden=false;}else{el.removeAttribute('src');el.hidden=true;}el.alt=alt??'';}
    for(const [i,p] of projects.entries()) {
      const card=cardTemplate.cloneNode(true),detail=caseTemplate.cloneNode(true),num=String(i+1).padStart(2,'0'),cat=[p.cat,p.year].filter(Boolean).join(' · '),slug='project-'+p.id;
      card.dataset.tags=(Array.isArray(p.tags)?p.tags:[]).join(' ');const link=$('a',card);link.href='#'+slug;link.setAttribute('aria-label','View '+p.title+' case study');$('.thumb',card).classList.toggle('contain',!!p.contain);setImage($('img',card),p.cover,p.title+' project documentation');if(i>1)$('img',card).loading='lazy';txt('.card-number',num,card);txt('.project-label .eyebrow',cat,card);txt('h3',p.title,card);txt('.card-intro',p.intro,card);newCards.push(card);
      detail.id=slug;detail.classList.remove('active');txt('.case-top > .eyebrow','CASE STUDY / '+num,detail);txt('.case-heading .eyebrow',cat,detail);txt('h1',p.title,detail);txt('.thai',p.subtitle||'',detail);$('.thai',detail).hidden=!p.subtitle;txt('.case-lead',p.intro,detail);const role=$('.role',detail);role.replaceChildren(node('span','Role / context'),document.createTextNode(p.role||''));$('.case-hero',detail).classList.toggle('contain',!!p.contain);setImage($('.case-hero img',detail),p.cover,p.title+' project documentation');
      [...detail.querySelectorAll('.case-copy p:not(.eyebrow)')].forEach((e,j)=>e.textContent=[p.desc,p.approach,p.contribution,p.impact][j]||'');
      if(Array.isArray(p.metrics)&&p.metrics.length){const metrics=node('div',null,'metrics');for(const m of p.metrics){const d=node('div');d.append(node('strong',m.value),node('span',m.label));metrics.append(d);}$('.case-gallery',detail).before(metrics);}
      const gallery=$('.gallery-grid',detail);gallery.replaceChildren();txt('.case-gallery .eyebrow',p.source?'Original portfolio / pp. '+p.source:'',detail);
      for(const g of (Array.isArray(p.gallery)?p.gallery:[])){const path=imagePath(g.image);if(!path)continue;const figure=node('figure'),anchor=node('a'),img=node('img');anchor.href=path;anchor.dataset.lightbox='';anchor.setAttribute('aria-label','Enlarge '+(g.caption||p.title));setImage(img,path,g.caption||p.title);img.loading='lazy';img.decoding='async';anchor.append(img);figure.append(anchor,node('figcaption',g.caption||''));gallery.append(figure);}
      $('.case-gallery',detail).hidden=!gallery.children.length;
      const next=projects[(i+1)%projects.length];$('.next',detail).href='#project-'+next.id;txt('.next h2',next.title,detail);$('.next',detail).hidden=projects.length<2;newCases.push(detail);
    }
    grid.replaceChildren(...newCards);main.querySelectorAll('.case').forEach(e=>e.remove());main.append(...newCases);txt('[data-filter="all"] span',String(projects.length).padStart(2,'0'));
  } catch(e) {console.warn('CMS content could not be loaded. Using the original portfolio where available.',e);}
}
