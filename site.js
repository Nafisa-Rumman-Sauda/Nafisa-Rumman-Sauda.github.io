'use strict';
(async()=>{
let data=window.PORTFOLIO_DATA;
if(new URLSearchParams(location.search).get('preview')==='1'){
 try{const saved=await new Promise((resolve,reject)=>{const request=indexedDB.open('nafisa-portfolio-editor',1);request.onupgradeneeded=()=>request.result.createObjectStore('content');request.onerror=()=>reject(request.error);request.onsuccess=()=>{const db=request.result;const get=db.transaction('content').objectStore('content').get('portfolio');get.onsuccess=()=>{db.close();resolve(get.result)};get.onerror=()=>{db.close();reject(get.error)}}});if(saved)data=window.mergePortfolioDraft(data,saved)}catch(error){console.warn('Local draft could not be opened.',error)}
}
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
const safeLink=value=>{try{const url=new URL(value,location.href);return ['http:','https:','mailto:'].includes(url.protocol)?url.href:'#'}catch{return '#'}};
function external(text,url,cls){const a=el('a',cls,text);a.href=safeLink(url);if(!a.href.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
function renderResearch(target){data.research.forEach((item,i)=>{const row=el('article','research-entry');row.append(el('span','research-number',String(i+1).padStart(2,'0')));const body=el('div');body.append(el('p','research-meta',item.meta),el('h3','',item.title),el('p','description',item.description));const tags=el('div','tags');item.tags.forEach(t=>tags.append(el('span','tag',t)));body.append(tags);if(item.link)body.append(external('Project & code ↗',item.link,'text-link'));const note=el('aside','research-note');note.append(el('strong','',item.highlight),el('p','',item.note));row.append(body,note);target.append(row)})}
function renderEducation(target){data.education.forEach(item=>{const row=el('article','education-item');row.append(el('span','dates',item.dates),el('h3','',item.degree),el('p','',item.institution),el('p','',item.detail));target.append(row)})}
if(document.body.dataset.page==='cv'){
 document.querySelector('#cv-name').textContent=data.profile.name;document.querySelector('#cv-summary').textContent=data.profile.about;
 const links=document.querySelector('#cv-links');links.append(external(data.profile.email,'mailto:'+data.profile.email),document.createTextNode(' · '),external('GitHub',data.profile.github),document.createTextNode(' · '),external('ORCID',data.profile.orcid));
 renderEducation(document.querySelector('#cv-education'));renderResearch(document.querySelector('#cv-research'));
 data.activities.forEach(item=>{const p=el('p');p.append(el('strong','',item.title+' — '),document.createTextNode(item.description));document.querySelector('#cv-service').append(p)});
 document.querySelector('#print-cv').addEventListener('click',()=>window.print());
}else{
 const nameParts=data.profile.name.split(' '),heroTitle=document.querySelector('#hero-title');heroTitle.replaceChildren(document.createTextNode(nameParts.shift()),el('br'),document.createTextNode(nameParts.join(' ')),el('span','accent','.'));
 if(new URLSearchParams(location.search).get('preview')==='1')document.querySelector('a[href="cv.html"]').href='cv.html?preview=1';
 document.querySelector('#hero-tagline').textContent=data.profile.tagline;document.querySelector('#hero-bio').textContent=data.profile.about;
 const portrait=document.querySelector('.portrait-frame img');portrait.src=data.profile.portrait||'assets/nafisa-portrait.webp';portrait.alt='Portrait of '+data.profile.name;
 document.querySelector('#all-code-link').href=safeLink(data.profile.github);document.querySelector('#footer-name').textContent=data.profile.name;
 const media=document.querySelector('#media-list');(data.media||[]).forEach(item=>{const card=el('article','media-card'),mark=el('span','media-symbol','↗');mark.setAttribute('aria-hidden','true');const body=el('div');body.append(el('p','eyebrow',item.credit),el('h3','',item.title),el('p','description',item.description));if(item.link)body.append(external('Watch interview on Facebook ↗',item.link,'text-link'));card.append(mark,body);media.append(card)});document.querySelector('#media').hidden=!(data.media||[]).length;
 const profileLinks=document.querySelector('#profile-links');profileLinks.append(external('GitHub ↗',data.profile.github),external('ORCID ↗',data.profile.orcid),external('Email ↗','mailto:'+data.profile.email));document.querySelector('#contact-email').href='mailto:'+data.profile.email;
 renderResearch(document.querySelector('#research-list'));
 data.projects.forEach(item=>{const card=el('article','project-card');card.append(el('span','project-type',item.type),el('h3','',item.title),el('p','',item.description));if(item.link)card.append(external(item.linkLabel||'View project ↗',item.link));document.querySelector('#project-grid').append(card)});
 function activityCard(item,featured=false){const row=el('article',featured?'activity featured-activity':'activity');row.dataset.activityId=item.id||'';row.append(el('span','activity-meta',item.meta),el(featured?'h3':'h4','',item.title),el('p','',item.description));const section=(data.gallerySections||[]).find(section=>section.name===item.category);if(section){const link=el('a','text-link',item.id==='activity-worldskills'?'WorldSkills photographs & videos ↓':'Explore '+section.name+' ↓');link.href='#'+section.slug;row.append(link)}return row}
 const featured=document.querySelector('#featured-activities');data.activities.filter(item=>item.featured).forEach(item=>featured.append(activityCard(item,true)));
 const activityList=document.querySelector('#activity-list');for(const name of [...new Set([...(data.gallerySections||[]).map(section=>section.name),...data.activities.map(item=>item.category||'Other activities')])]){const items=data.activities.filter(item=>!item.featured&&(item.category||'Other activities')===name);if(!items.length)continue;const group=el('section','activity-category');group.append(el('h3','activity-category-title',name));items.forEach(item=>group.append(activityCard(item)));activityList.append(group)}
 renderEducation(document.querySelector('#education-list'));document.querySelector('#year').textContent=new Date().getFullYear();
 const sections=data.gallerySections||[];
 const categoryNames=sections.map(item=>item.name);
 const hashSection=sections.find(item=>'#'+item.slug===location.hash);
 let category=hashSection?hashSection.name:'All',query='',limit=8,currentIndex=0,filtered=[];
 const categories=['All',...new Set([...categoryNames,...data.gallery.map(x=>x.category),...(data.videos||[]).map(x=>x.category)])],filters=document.querySelector('#gallery-filters');
 const filterButtons=new Map();
 function setCategory(name){category=name;limit=8;filterButtons.forEach((button,key)=>button.setAttribute('aria-pressed',String(key===name)));renderGallery()}
 categories.forEach(name=>{const button=el('button','',name);button.type='button';button.setAttribute('aria-pressed',String(name===category));button.addEventListener('click',()=>setCategory(name));filters.append(button);filterButtons.set(name,button)});
 document.querySelectorAll('#activity-list a,#featured-activities a').forEach(link=>link.addEventListener('click',()=>{const section=sections.find(item=>'#'+item.slug===link.getAttribute('href'));if(section){query='';document.querySelector('#gallery-search').value='';setCategory(section.name)}}));
 const sectionNav=document.querySelector('#gallery-section-nav');sections.forEach(section=>{const a=el('a','gallery-section-link');a.href='#'+section.slug;const count=data.gallery.filter(item=>item.category===section.name).length,videos=(data.videos||[]).filter(item=>item.category===section.name).length;a.append(el('strong','',section.name),el('span','',count+' photographs'+(videos?' · '+videos+' videos':'')));a.addEventListener('click',()=>{query='';document.querySelector('#gallery-search').value='';setCategory(section.name)});sectionNav.append(a)});
 function renderVideo(item,target){const card=el('article','video-card'),video=el('video');video.controls=true;video.preload='none';video.playsInline=true;video.src=item.src;if(item.poster)video.poster=item.poster;video.setAttribute('aria-label',item.title);video.append(document.createTextNode('Your browser does not support embedded video.'));const body=el('div','video-caption');body.append(el('p','eyebrow',item.category),el('h4','',item.title),el('p','',item.description));const link=el('a','text-link','Open video ↗');link.href=item.src;link.target='_blank';link.rel='noopener';body.append(link);video.addEventListener('play',()=>document.querySelectorAll('#gallery-grid video').forEach(other=>{if(other!==video)other.pause()}));card.append(video,body);target.append(card)}
 function renderGallery(){
  const matches=item=>[item.title,item.description,item.category].join(' ').toLowerCase().includes(query);
  filtered=data.gallery.filter(item=>(category==='All'||item.category===category)&&matches(item));
  const videos=(data.videos||[]).filter(item=>(category==='All'||item.category===category)&&matches(item));
  const grid=document.querySelector('#gallery-grid');grid.querySelectorAll('video').forEach(video=>video.pause());grid.replaceChildren();let hasMore=false;
  const names=category==='All'?categories.slice(1):[category];
  for(const name of names){const photos=filtered.filter(item=>item.category===name),clips=videos.filter(item=>item.category===name),section=sections.find(item=>item.name===name);if(query&&!photos.length&&!clips.length)continue;
   const group=el('section','gallery-section-group');group.id=section?section.slug:'gallery-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
   const heading=el('h3','gallery-group-title',name);heading.id=group.id+'-title';group.setAttribute('aria-labelledby',heading.id);group.append(heading,el('p','gallery-group-description',section?.description||''),el('p','gallery-count',photos.length+' photographs'+(clips.length?' · '+clips.length+' videos':'')));
   if(clips.length){const videoGrid=el('div','video-grid');if(name==='WorldSkills Shanghai')videoGrid.id='video-grid';clips.forEach(item=>renderVideo(item,videoGrid));group.append(videoGrid)}
   const photoGrid=el('div','gallery-grid');photos.slice(0,limit).forEach(item=>{const card=el('figure','gallery-card');card.dataset.certificate=String(item.fit==='contain'||(!item.fit&&item.image.includes('achievement-05-')));const button=el('button');button.type='button';button.setAttribute('aria-label','Open photograph: '+item.title);const image=el('img');image.src=item.image;image.alt=item.title;image.loading='lazy';image.width=480;image.height=360;button.append(image);button.addEventListener('click',()=>openLightbox(filtered.indexOf(item)));const caption=el('figcaption');caption.append(el('h4','',item.title),el('p','',item.category));card.append(button,caption);photoGrid.append(card)});group.append(photoGrid);
   if(!photos.length&&!clips.length)group.append(el('p','empty-gallery','Photographs can be added to this section.'));
   if(photos.length>limit){hasMore=true;const more=el('button','button outline','More in '+name+' ↓');more.type='button';more.addEventListener('click',()=>{limit+=12;renderGallery()});group.append(more)}
   grid.append(group);
  }
  if(!filtered.length&&!videos.length&&query)grid.append(el('p','empty-gallery','No photographs or videos match your search.'));
  document.querySelector('#gallery-count').textContent=filtered.length+' photographs'+(videos.length?' · '+videos.length+' videos':'')+(category==='All'?' · 7 sections':' · '+category);document.querySelector('#load-more').hidden=!hasMore;
 }
 window.addEventListener('hashchange',()=>{const section=sections.find(item=>'#'+item.slug===location.hash);if(section){query='';document.querySelector('#gallery-search').value='';setCategory(section.name);document.getElementById(section.slug)?.scrollIntoView({block:'start'})}});
 document.querySelector('#gallery-search').addEventListener('input',event=>{query=event.target.value.trim().toLowerCase();limit=12;renderGallery()});document.querySelector('#load-more').addEventListener('click',()=>{limit+=12;renderGallery()});
 const dialog=document.querySelector('#lightbox');
 function updateLightbox(){const item=filtered[currentIndex];const image=document.querySelector('#lightbox-image');image.src=item.image;image.alt=item.title;document.querySelector('#lightbox-title').textContent=item.title;document.querySelector('#lightbox-category').textContent=item.category;document.querySelector('#lightbox-description').textContent=item.description}
 function openLightbox(index){currentIndex=index;updateLightbox();dialog.showModal()}
 const close=()=>dialog.close();dialog.querySelector('.lightbox-close').addEventListener('click',close);dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()}});
 const step=delta=>{currentIndex=(currentIndex+delta+filtered.length)%filtered.length;updateLightbox()};dialog.querySelector('.lightbox-prev').addEventListener('click',()=>step(-1));dialog.querySelector('.lightbox-next').addEventListener('click',()=>step(1));dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight')step(1);if(event.key==='ArrowLeft')step(-1)});renderGallery();
}
})();
