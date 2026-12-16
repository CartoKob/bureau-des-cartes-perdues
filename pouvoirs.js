window.BureauPowers=(()=>{
 const all=[
  {id:'physique',title:'Le cabinet des physiciens',power:'Lentille de l’inventrice',emoji:'✧',art:'lab',goal:'Fais les expériences et résous les énigmes.',copy:'Des histoires vraies, des expériences et des questions qui font cogiter.',tip:'Le numéro du pont se place entre les deux mots de ton code.'},
  {id:'clavier',title:'Le défi des touches',power:'Plume-éclair',emoji:'ϟ',art:'keys',goal:'Décroche ton premier badge de frappe.',copy:'Commence par les lettres, puis bats tes records sur des mots.',tip:'Ne colle pas les trois éléments : un espace entre chacun suffit.'},
  {id:'monde',title:'L’agence des cartes du monde',power:'Compas des explorateurs',emoji:'✥',art:'world',goal:'Trouve les lieux sur le planisphère.',copy:'Pars de New York, traverse les océans et retrouve ton chemin.',tip:'Le nom de la salle se place au début du code.'},
  {id:'anglais',title:'Les premiers mots d’anglais',power:'Oreille du messager',emoji:'◖',art:'voice',goal:'Termine les leçons, au micro ou sans micro.',copy:'Des phrases courtes à comprendre, écouter et répéter.',tip:'Le mot trouvé dans le dictionnaire vient tout à la fin.'},
  {id:'chrono',title:'Épreuves et records',power:'Sablier du quai',emoji:'⌛',art:'clock',goal:'Réussis au moins 5 calculs sur une partie terminée.',copy:'Révise tes tables et essaie les épreuves chronométrées.',tip:'L’heure du bateau t’a permis d’arriver au bon endroit, mais elle ne fait pas partie du code.'},
  {id:'piano',title:'L’atelier de piano',power:'Diapason du phare',emoji:'♪',art:'piano',goal:'Réussis les deux premières leçons.',copy:'Joue tes premières notes à l’écran ou sur le MiniLab.',tip:'Imagine trois notes : d’abord un mot, puis un nombre, puis un mot.'},
  {id:'formes',title:'Le labo des formes',power:'Grille des géomètres',emoji:'◇',art:'geometry',goal:'Réussis quatre défis de formes ou de fractions.',copy:'Manipule les fractions et calcule les aires.',tip:'Pour retrouver le numéro du pont, pense à partager les pierres en quatre groupes égaux avant d’ajouter.'}
 ];
 const raw=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const json=k=>{try{return JSON.parse(raw(k)||'null')}catch{return null}};
 function earned(p){
  if(raw('bureau-power-'+p.id+'-v1')==='1')return true;
  if(p.id==='piano')return Number(raw('bureau.piano.progress.v1'))>=2;
  if(p.id==='formes')return (json('bureau-formes-v1')?.solved?.length||0)>=4;
  if(p.id==='chrono')return Object.values(json('bureau.mathchrono.records.v1')||{}).some(r=>r?.score>=5);
  return false;
 }
 const badges={
  physique:['#a77342','#f1dbab','<circle cx="19" cy="19" r="10.6" fill="#dbe8ca"/><path d="m27.9 27.1 12 12a2.8 2.8 0 0 1-4 4l-12-12Z" fill="#a96c3d"/><path d="M14 20a5.7 5.7 0 0 1 5.7-5.7m-1 10.1 3.2-2.7" fill="none"/>'],
  clavier:['#9e604c','#f0d7bc','<path d="M40 8C28 8 18 14 14 23l-2 12 13-3c7-4 13-14 15-24Z" fill="#d68968"/><path d="M8 40 33 16m-12 15 7 1m-4-10 8-2" fill="none"/><path d="m31 8-4 7 6-2-4 7" fill="none"/>'],
  monde:['#648670','#dbe7ca','<circle cx="24" cy="24" r="15" fill="#e9dcc0"/><circle cx="24" cy="24" r="11.4" fill="none" stroke-dasharray="1 2"/><path d="m29.8 15.6-2.4 11.6-10.8 5 4-11Z" fill="#bb7951"/><path d="M24 7v4m0 26v4M7 24h4m26 0h4" fill="none"/>'],
  anglais:['#776a91','#e8ddec','<path d="M13 25a10 10 0 1 1 20 0c0 4.2-4.2 6.1-6.2 8.6-1.6 2-.8 4.8-4.8 4.8-3 0-5.5-2.7-5.5-5" fill="#bc9dbd"/><path d="M17 25a6 6 0 1 1 12 0c0 2.4-2.3 3.5-4.4 4.9m-3 4.3 1 .3M9 10l-2-2m4 8H7" fill="none"/>'],
  chrono:['#9e7844','#f3e2aa','<path d="M14 10h20M14 38h20M16 10v5c0 4 4 6 8 9-4 3-8 5-8 9v5m16-28v5c0 4-4 6-8 9 4 3 8 5 8 9v5" fill="none"/><path d="M17.5 16h13c-1.4 3-4.3 4.3-6.5 6-2.6-1.7-5.8-3.1-6.5-6ZM17 35l7-7 7 7Z" fill="#daa657"/>'],
  piano:['#5c797c','#dce7df','<path d="M17 9v13a7 7 0 0 0 14 0V9m-7 20v12m-5 0h10" fill="none" stroke-width="2.6"/><path d="M10 15l4 4m24-4-4 4M8 25h5m22 0h5" fill="none"/>'],
  formes:['#a06950','#ecdcc6','<path d="m11 10 25 2 2 25-26 1Z" fill="#dcc29b"/><path d="m19 11 1 27m8-26 2 26m-18-19h24m-23 9h24m-24 8 23-22" fill="none"/><path d="m24 24 13 14-13 1Z" fill="#a9b497"/>']
 };
 function mark(p,more=''){
  const [ink,paper,paths]=badges[p.id]||badges.monde;
  return '<span class="artifact-medal '+more+'" style="--artifact-ink:'+ink+';--artifact-paper:'+paper+'" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" focusable="false"><path class="artifact-rim" d="M24 2C34.5 2 45 12 46 23c1 12-9 22-21 23C13 47 4 37 2 26 0 13 11 2 24 2Z" fill="var(--artifact-paper)" stroke="var(--artifact-ink)" stroke-width="1.15"/><circle cx="24" cy="24" r="19" stroke="var(--artifact-ink)" stroke-dasharray="1 2.7" opacity=".66"/><g stroke="#3b5140" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+paths+'</g></svg></span>';
 }
 function shelf(){
  const n=all.filter(earned).length;
  const header='<section id="ateliers-competences" class="skills-panel" aria-labelledby="ateliers-heading"><div class="skills-intro"><div><p class="eyebrow">Objets de terrain</p><h2 id="ateliers-heading">Ateliers de compétences</h2><p>Chaque atelier peut te donner un pouvoir. Ressors-le devant la dernière serrure : il éclairera un détail du code.</p></div><b class="skills-count">'+n+' / 7 pouvoirs</b></div>';
  const card=p=>'<article class="panel side skill-card"><img class="tool-art" src="./art/'+p.art+'.svg" alt="" decoding="async" loading="lazy"><div class="skill-meta"><span class="tool-status'+(earned(p)?' earned':'')+'">'+(earned(p)?'Pouvoir acquis':'À gagner')+'</span></div><h3>'+p.title+'</h3><p class="muted">'+p.copy+'</p><div class="skill-reward artifact-label">'+mark(p)+'<div><b>'+p.power+'</b><span>'+p.goal+'</span></div></div><a class="alt" href="./'+p.id+'.html">Ouvrir l’atelier<span class="visually-hidden"> : '+p.title+'</span></a></article>';
  const groups=[[all.slice(0,4),'Missions de terrain'],[all.slice(4),'Entraînement']];
  return header+groups.map(([group,label])=>'<h3 class="skill-group-title">'+label+'</h3><div class="toolshelf skills-grid '+(group.length===3?'skills-three':'')+'">'+group.map(card).join('')+'</div>').join('')+'</section>';
 }
 function cabinet(){
  const n=all.filter(earned).length;
  const items=all.map(p=>{
   const ok=earned(p);
   const inner=mark(p)+'<span class="artifact-name"><b>'+p.power+'</b><small>'+(ok?'Utiliser le pouvoir':'À gagner')+'</small></span>';
   return ok?'<button class="artifact-action" type="button" data-power="'+p.id+'" aria-pressed="false" aria-label="'+p.power+' : utiliser">'+inner+'</button>':'<a class="artifact-action artifact-locked" href="./'+p.id+'.html" aria-label="'+p.power+' : à gagner dans '+p.title+'">'+inner+'</a>';
  }).join('');
  return '<section class="atlas-tools artifact-cabinet" aria-labelledby="atlas-tools-title"><div class="atlas-tools-head"><h3 id="atlas-tools-title">Tes objets de terrain</h3><span>'+n+' / 7 acquis</span></div><p>'+(n?'Choisis un objet acquis pour lire son indice.':'Les objets t’aident à la serrure, sans être nécessaires pour terminer.')+'</p><div class="atlas-artifacts">'+items+'</div><p class="power-reveal" id="power-reveal" aria-live="polite"></p></section>';
 }
 function bindCabinet(root){
  const readout=root.querySelector('#power-reveal');if(!readout)return;
  root.querySelectorAll('[data-power]').forEach(btn=>btn.onclick=()=>{const p=all.find(p=>p.id===btn.dataset.power);if(!p||!earned(p))return;
   root.querySelectorAll('[data-power]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
   readout.textContent=p.tip;
   readout.classList.remove('spark-power');void readout.offsetWidth;readout.classList.add('spark-power');
  });
 }
 function paintAtelier(id){
  const p=all.find(x=>x.id===id);if(!p||!document.querySelector('main'))return;
  const badge=document.createElement('p');badge.className='power-banner';badge.setAttribute('role','status');
  badge.innerHTML=mark(p)+'<span class="power-banner-copy"><strong></strong><span></span></span>';
  document.querySelector('main').prepend(badge);
  const draw=()=>{badge.classList.toggle('earned',earned(p));badge.querySelector('strong').textContent=earned(p)?'Pouvoir obtenu : '+p.power:'À gagner : '+p.power;badge.querySelector('.power-banner-copy > span').textContent=earned(p)?'Disponible devant la dernière serrure de l’Atlas.':p.goal;};
  draw();document.addEventListener('bureau-power-earned',draw);return draw;
 }
 return {shelf,cabinet,bindCabinet,paintAtelier,status:()=>all.map(p=>({id:p.id,title:p.title,power:p.power,earned:earned(p)})),object:id=>{const p=all.find(p=>p.id===id);return p?mark(p):'';}};
})();
