'use strict';
window.isPortfolioAssetPath=value=>typeof value==='string'&&/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.(webp|png|jpe?g|mp4)$/i.test(value);
window.mergePortfolioDraft = (published, saved) => {
 const draft=structuredClone(saved), applied=new Set(draft.appliedUpdates||[]);
 // Earlier releases had only a version marker. Treat their existing batches as applied.
 if(draft.version==='2026-11-30-photos-67')applied.add('photos-4-39');
 const batches=[['photos-4-39',4,39],['photos-40-47',40,47]];
 const present=new Set(draft.gallery.map(item=>item.id));
 const additions=[];
 for(const [key,start,end] of batches){
  if(!applied.has(key))for(const item of published.gallery){
   const number=Number(item.id.replace('new-activity-',''));
   if(item.id.startsWith('new-activity-')&&number>=start&&number<=end&&!present.has(item.id)){additions.push(structuredClone(item));present.add(item.id)}
  }
  applied.add(key);
 }
 draft.gallery=[...additions,...draft.gallery];
 if(!applied.has('interview-2026')){draft.media??=structuredClone(published.media||[]);applied.add('interview-2026')}
 draft.media??=[];
 if(!applied.has('worldskills-videos-2026')){
  draft.videos??=[];
  const ids=new Set(draft.videos.map(item=>item.id));
  draft.videos.push(...(published.videos||[]).filter(item=>!ids.has(item.id)).map(item=>structuredClone(item)));
  applied.add('worldskills-videos-2026');
 }
 draft.videos??=[];
 const aliases=published.assetAliases||{};
 const resolveAsset=value=>{const seen=new Set();while(aliases[value]&&!seen.has(value)){seen.add(value);value=aliases[value]}return value};
 for(const item of draft.gallery)item.image=resolveAsset(item.image);
 for(const item of draft.videos)for(const field of ['src','poster'])item[field]=resolveAsset(item[field]);
 draft.gallerySections=structuredClone(published.gallerySections||[]);
 draft.sectionDescriptions=structuredClone(published.sectionDescriptions||{});
 draft.assetAliases=structuredClone(aliases);
 if(!applied.has('seven-sections-2026')){
  const canonical=new Map(published.gallery.map(item=>[item.id,item]));
  for(const item of draft.gallery){const source=canonical.get(item.id);if(source){item.category=source.category;if(item.id==='photo-22'&&item.title==='Outstanding Delegate certificate'){item.title=source.title;item.description=source.description}}}
  for(const item of draft.videos)if(item.category==='WorldSkills')item.category='WorldSkills Shanghai';
  const upgrade=published.contentUpgrade;
  if(upgrade)for(const key of ['projects','activities']){
   const old=upgrade.previous[key],ids=upgrade[key==='projects'?'projectIds':'activityIds'],used=new Set(),removed=new Set(),mapped=new Map();
   old.forEach((baseline,index)=>{const id=ids[index];let match=draft[key].find(item=>item.id===id||item.title===baseline.title);
    if(!match)match=draft[key].find(item=>!used.has(item)&&(item.description===baseline.description||(key==='projects'&&item.type===baseline.type&&item.link===baseline.link)||(key==='activities'&&item.meta===baseline.meta)));
    if(!match){removed.add(id);return}used.add(match);
    const fresh=structuredClone(published[key].find(item=>item.id===id));if(!fresh)return;
    for(const [field,value] of Object.entries(match))if(field!=='id'&&JSON.stringify(value)!==JSON.stringify(baseline[field]))fresh[field]=value;
    mapped.set(id,fresh);
   });
   draft[key]=[...published[key].filter(item=>!removed.has(item.id)).map(item=>mapped.get(item.id)||structuredClone(item)),...draft[key].filter(item=>!used.has(item))];
  }
  applied.add('seven-sections-2026');
 }
 draft.contentUpgrade=structuredClone(published.contentUpgrade||{});
 for(const update of published.galleryUpdates||[]){
  if(!applied.has(update.key)){
   const ids=new Set(draft.gallery.map(item=>item.id));
   draft.gallery.unshift(...published.gallery.filter(item=>update.ids.includes(item.id)&&!ids.has(item.id)).map(item=>structuredClone(item)));
   applied.add(update.key);
  }
 }
 draft.galleryUpdates=structuredClone(published.galleryUpdates||[]);
 for(const update of published.profileUpdates||[]){
  if(!applied.has(update.key)){
   for(const [field,value] of Object.entries(update.next))if(draft.profile[field]===update.previous[field])draft.profile[field]=value;
   applied.add(update.key);
  }
 }
 draft.profileUpdates=structuredClone(published.profileUpdates||[]);
 for(const update of published.projectLinksUpdates||[]){
  if(!applied.has(update.key)){
   for(const change of update.projects){const project=draft.projects.find(item=>item.id===change.id);if(project){if(project.link===change.previousLink)project.link=change.link;if(!project.linkLabel)project.linkLabel=change.linkLabel}}
   applied.add(update.key);
  }
 }
 draft.projectLinksUpdates=structuredClone(published.projectLinksUpdates||[]);
 for(const update of published.activityUpdates||[]){
  if(!applied.has(update.key)){
   const remove=new Set(update.removeIds);
   draft.activities=draft.activities.filter(item=>!remove.has(item.id));
   applied.add(update.key);
  }
 }
 draft.activityUpdates=structuredClone(published.activityUpdates||[]);
 for(const update of published.draftRecoveryUpdates||[]){
  if(!applied.has(update.key)){
   const baseline=new Map(update.baseGallery.map(item=>[item.id,item]));
   const recovered=new Map(update.recoveredGallery.map(item=>[item.id,item]));
   const fields=['image','title','category','description','fit'];
   const same=(item,old)=>fields.every(field=>(field==='image'?resolveAsset(item[field]):item[field])===(field==='image'?resolveAsset(old[field]):old[field]));
   const defaultOrder=draft.gallery.map(item=>item.id).join('|')===update.baseGallery.map(item=>item.id).join('|');
   draft.gallery=draft.gallery.filter(item=>{const old=baseline.get(item.id);return !old||recovered.has(item.id)||!same(item,old)});
   for(const item of draft.gallery){const old=baseline.get(item.id),replacement=recovered.get(item.id);if(old&&replacement)for(const field of fields){const value=field==='image'?resolveAsset(item[field]):item[field],previous=field==='image'?resolveAsset(old[field]):old[field];if(value===previous){if(field in replacement)item[field]=replacement[field];else delete item[field]}}}
   const ids=new Set(draft.gallery.map(item=>item.id));
   draft.gallery.unshift(...update.recoveredGallery.filter(item=>!baseline.has(item.id)&&!ids.has(item.id)).map(item=>structuredClone(item)));
   if(defaultOrder){const order=new Map(update.recoveredGallery.map((item,index)=>[item.id,index]));draft.gallery.sort((a,b)=>(order.get(a.id)??Infinity)-(order.get(b.id)??Infinity))}
   applied.add(update.key);
  }
 }
 draft.draftRecoveryUpdates=structuredClone(published.draftRecoveryUpdates||[]);
 draft.profile.portrait??=published.profile.portrait||'assets/nafisa-portrait.webp';
 draft.profile.portrait=resolveAsset(draft.profile.portrait);
 draft.appliedUpdates=[...applied];draft.version=published.version;
 return draft;
};
