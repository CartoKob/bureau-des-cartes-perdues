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
 const mark=(p,more='')=>'<span class="power-mark '+more+'" aria-hidden="true">'+({physique:'01',clavier:'02',monde:'03',anglais:'04',chrono:'05',piano:'06',formes:'07'}[p.id])+'</span>';
 function shelf(){
  const n=all.filter(earned).length;
  const header='<section id="ateliers-competences" class="skills-panel" aria-labelledby="ateliers-heading"><div class="skills-intro"><div><p class="eyebrow">Objets de terrain</p><h2 id="ateliers-heading">Ateliers de compétences</h2><p>Chaque atelier peut te donner un pouvoir. Ressors-le devant la dernière serrure : il éclairera un détail du code.</p></div><b class="skills-count">'+n+' / 7 pouvoirs</b></div>';
  const card=p=>'<article class="panel side skill-card"><img class="tool-art" src="./art/'+p.art+'.svg" alt="" decoding="async" loading="lazy"><div class="skill-meta">'+mark(p)+'<span class="tool-status'+(earned(p)?' earned':'')+'">'+(earned(p)?'Pouvoir acquis':'À gagner')+'</span></div><h3>'+p.title+'</h3><p class="muted">'+p.copy+'</p><p class="skill-reward"><b>'+p.power+'</b><br>'+p.goal+'</p><a class="alt" href="./'+p.id+'.html">Ouvrir l’atelier<span class="visually-hidden"> : '+p.title+'</span></a></article>';
  const groups=[[all.slice(0,4),'Missions de terrain'],[all.slice(4),'Entraînement']];
  return header+groups.map(([group,label])=>'<h3 class="skill-group-title">'+label+'</h3><div class="toolshelf skills-grid '+(group.length===3?'skills-three':'')+'">'+group.map(card).join('')+'</div>').join('')+'</section>';
 }
 function cabinet(){
  const owned=all.filter(earned);
  return '<section class="atlas-tools" aria-labelledby="atlas-tools-title"><div class="atlas-tools-head"><h3 id="atlas-tools-title">Tes pouvoirs</h3><span>'+owned.length+' / 7</span></div>'+
   (owned.length?'<p>Utilise un objet pour éclairer la combinaison.</p><div class="atlas-powers">'+owned.map(p=>'<button type="button" class="alt atlas-power" data-power="'+p.id+'" aria-pressed="false">'+mark(p)+p.power+'</button>').join('')+'</div><p class="power-reveal" id="power-reveal" aria-live="polite"></p>':'<p>Tu peux ouvrir l’Atlas avec ton carnet seul, ou gagner une aide dans un atelier.</p>')+
   '<a class="btn alt" href="./#ateliers-competences">Voir les ateliers</a></section>';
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
  badge.innerHTML='<strong></strong><span></span>';
  document.querySelector('main').prepend(badge);
  const draw=()=>{badge.classList.toggle('earned',earned(p));badge.firstElementChild.textContent=earned(p)?'Pouvoir obtenu : '+p.power:'À gagner : '+p.power;badge.lastElementChild.textContent=earned(p)?'Disponible devant la dernière serrure de l’Atlas.':p.goal;};
  draw();document.addEventListener('bureau-power-earned',draw);return draw;
 }
 return {shelf,cabinet,bindCabinet,paintAtelier};
})();
