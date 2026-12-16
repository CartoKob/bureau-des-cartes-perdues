/* Le Bureau — portrait original vectoriel, aucun fichier ni service distant. */
(function(G){
'use strict';
const key='bureau-cartes-detective-avatar-v1';
const conf=[
 ['skin','Carnation',[['Clair','#f1c59e'],['Doré','#dba16d'],['Cuivré','#b97650'],['Brun','#935b43'],['Foncé','#693f36']]],
 ['hair','Coiffure',[['Mèche'],['Boucles'],['Carré'],['Court'],['Rasé']]],
 ['hairColor','Couleur des cheveux',[['Noir','#272623'],['Châtain','#63412e'],['Blond','#a8733c'],['Roux','#9a4d36']]],
 ['face','Expression',[['Sourire'],['Curieux'],['Rieur']]],
 ['glasses','Lunettes',[['Sans'],['Rondes'],['Carrées']]],
 ['coat','Tenue',[['Trench'],['Sweat'],['Gilet']]],
 ['coatColor','Couleur de la tenue',[['Vert','#286156'],['Bleu','#396181'],['Brique','#a34e43'],['Prune','#7e5475'],['Ocre','#a1713b']]]
];
const base={skin:1,hair:0,hairColor:0,face:0,glasses:0,coat:0,coatColor:0};
function normalize(o){o=o||{};return Object.fromEntries(conf.map(([k,,opts])=>[k,Number.isInteger(o[k])&&o[k]>=0&&o[k]<opts.length?o[k]:base[k]]))}
function read(){try{return normalize(JSON.parse(G.localStorage.getItem(key)))}catch{return normalize(null)}}
function put(o){const out=normalize(o);try{G.localStorage.setItem(key,JSON.stringify(out))}catch{}return out}
const hue=(key,i)=>conf.find(x=>x[0]===key)[2][i][1];
function svg(raw){
 const s=normalize(raw),skin=hue('skin',s.skin),hair=hue('hairColor',s.hairColor),coat=hue('coatColor',s.coatColor),line='#274846';
 const detail=s.skin>=3?'#3d2927':'#795344';
 const hairs=[
 '<path d="M37 71C34 55 41 35 56 33q-3-7 6-7l10 4q23-10 38 7 11 11 11 35l-11-8-7-11q-15 17-44 13l-9-3-8 15Z"/>',
 '<path d="M38 73q-7-9-1-18-5-11 5-16-2-10 8-12 3-9 13-7 7-6 15 0 12-5 17 2 10-1 13 6 13 2 11 13 9 10 2 20 2 9-5 13l-9-11-5-7q-10 7-21 0-12 10-22 0l-7 5-8 16Z"/>',
 '<path d="M34 84Q26 57 42 39 55 26 81 27q34 0 44 31 5 15 0 30l-9-6-4-18Q88 60 75 47 64 66 44 71l3 15-11 5Z"/>',
 '<path d="M37 70q-3-23 13-34 7-6 18-7l-4 5 16-6-4 5 16-5 10 5q21 6 21 38l-8-6-5-11q-28 9-60 2l-7 15Z"/>',
 '<path d="M46 51q9-22 34-22t35 22q-9-15-35-16-24 0-34 16Z" opacity=".34"/>'
 ];
 const coats=[
 '<path d="M50 132l16-10 14 12 14-12 17 10-9 21-10-6-12 15-12-15-10 6Z" fill="#ffffff" opacity=".25"/><path d="M58 139l12 12 10 15m22-27-12 12-10 15" fill="none" stroke="#1b3533" stroke-width="2"/><circle cx="87" cy="155" r="2" fill="#f2d89a"/>',
 '<path d="M50 134q7-16 17-12l13 11 13-11q12-2 17 11l-14 17-16-8-15 8Z" fill="#ffffff" opacity=".2"/><path d="M73 144l-1 14m16-14 1 14" stroke="#fff4dd" stroke-width="2" stroke-linecap="round"/>',
 '<path d="M52 133l13-10 15 12 15-12 13 9-13 12-15 20-15-20Z" fill="#fffdf1"/><path d="M75 143l5-3 5 3-4 4 5 12-6 6-6-6 5-12Z" fill="#e1a653"/>'
 ];
 const lips=['M72 99q8 7 16 0','M76 101q5-4 10-1','M72 98q8 6 16 0-3 11-8 11t-8-11'];
 const eyes=s.face===2?'<path d="M60 81q3-5 6 0m28 0q3-5 6 0" fill="none" stroke="#273332" stroke-width="2.6" stroke-linecap="round"/>':'<g fill="#283736"><circle cx="63" cy="80" r="2.8"/><circle cx="97" cy="80" r="2.8"/></g>';
 const eyewear=['','<g fill="none" stroke="#223e3d" stroke-width="2.4"><circle cx="63" cy="81" r="10.5"/><circle cx="97" cy="81" r="10.5"/><path d="M73.5 81q6.5-5 13 0m-34-.5-9-2m64 2 9-2"/></g>','<g fill="none" stroke="#223e3d" stroke-width="2.4"><rect x="52.5" y="73" width="21" height="15" rx="3"/><rect x="86.5" y="73" width="21" height="15" rx="3"/><path d="M73.5 80q6.5-4 13 0m-34 0-9-2m64 2 9-2"/></g>'];
 return '<svg class="agent-vector" viewBox="0 0 160 160" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="160" rx="26" fill="#deebe0"/><circle cx="80" cy="79" r="64" fill="#c6dfd0"/><path d="M13 57h18m-9-9v18m102-23h15m-7.5-7.5v15" fill="none" stroke="#fdf9dd" stroke-width="2.3" stroke-linecap="round"/><path d="M26 160q2-28 33-37l21-2 21 2q30 10 33 37Z" fill="'+coat+'" stroke="'+line+'" stroke-width="2.5"/><path d="M68 110h24v17l-12 8-12-8Z" fill="'+skin+'" stroke="'+line+'" stroke-width="2"/>'+coats[s.coat]+'<g stroke="'+line+'" stroke-width="2.4" fill="'+skin+'"><ellipse cx="43" cy="85" rx="8" ry="11"/><ellipse cx="117" cy="85" rx="8" ry="11"/><path d="M43 69q0-34 37-34t37 34l-2 21q-4 28-35 33-30-5-35-33Z"/></g><g fill="'+hair+'" stroke="'+line+'" stroke-width="2" stroke-linejoin="round">'+hairs[s.hair]+'</g><path d="M57 71q7-5 13 0m20 0q7-5 13 0" fill="none" stroke="'+hair+'" stroke-width="2.1" stroke-linecap="round"/>'+eyes+eyewear[s.glasses]+'<path d="M80 82l-3 9 5 1" fill="none" stroke="'+detail+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="'+lips[s.face]+'" fill="'+(s.face===2?detail:'none')+'" stroke="'+detail+'" stroke-width="2" stroke-linecap="round"/><circle cx="116" cy="142" r="6" fill="#ffce72" stroke="'+line+'" stroke-width="1.3"/><path d="M114 142l1.5 1.5 3-3" stroke="'+line+'" fill="none" stroke-linecap="round"/></svg>';
}
function paint(el,style){el.innerHTML=svg(style)}
function mount(el,initial,onChange){
 const doc=el.ownerDocument;
 const d=(tag,cls)=>{const a=doc.createElement(tag);if(cls)a.className=cls;return a};
 let state=normalize(initial),groups=new Map();
 el.classList.add('agent-editor');el.replaceChildren();el.setAttribute('aria-label','Créer ton portrait d’agent');
 const left=d('div','agent-stage'),preview=d('div','agent-preview'),title=d('strong');title.textContent='Ton portrait';
 const random=d('button','agent-random');random.type='button';random.textContent='Me surprendre';left.append(preview,title,random);
 const pickers=d('div','agent-pickers'),tabs=d('div','agent-tabs'),panels=d('div','agent-panels');
 tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Parties du portrait');pickers.append(tabs,panels);el.append(left,pickers);
 const modes=[['Visage',['skin','face','glasses']],['Cheveux',['hair','hairColor']],['Tenue',['coat','coatColor']]];
 const mapped=new Map(),modeButtons=[],modePanels=[];
 function choose(i,focus){
  modeButtons.forEach((b,k)=>{b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1;modePanels[k].hidden=k!==i;});
  if(focus)modeButtons[i].focus();
 }
 modes.forEach(([name,keys],i)=>{
  const tab=d('button','agent-tab'),panel=d('div','agent-mode');
  tab.type='button';tab.id='agent-tab-'+i;tab.textContent=name;tab.setAttribute('role','tab');
  tab.setAttribute('aria-controls','agent-mode-'+i);
  panel.id='agent-mode-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
  tabs.append(tab);panels.append(panel);modeButtons.push(tab);modePanels.push(panel);
  for(const key of keys)mapped.set(key,panel);
  tab.onclick=()=>choose(i,false);
  tab.onkeydown=e=>{
   let next=i;
   if(e.key==='ArrowRight')next=(i+1)%modes.length;
   else if(e.key==='ArrowLeft')next=(i+modes.length-1)%modes.length;
   else if(e.key==='Home')next=0;
   else if(e.key==='End')next=modes.length-1;
   else return;
   e.preventDefault();choose(next,true);
  };
 });
 for(const [k,name,opts] of conf){
  const field=d('fieldset'),legend=d('legend'),options=d('div','agent-options');legend.textContent=name;field.append(legend,options);mapped.get(k).append(field);
  const items=opts.map(([text,color],i)=>{
   const b=d('button','agent-option');b.type='button';
   if(color){const c=d('span','agent-swatch');c.style.backgroundColor=color;c.setAttribute('aria-hidden','true');b.append(c)}
   const caption=d('span',color?'agent-vh':null);caption.textContent=text;b.append(caption);b.title=text;options.append(b);
   b.onclick=()=>change({...state,[k]:i});return b
  });
  groups.set(k,items);
 }
 function redraw(){paint(preview,state);for(const [k,buttons] of groups)buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state[k])))}
 function change(values){state=normalize(values);redraw();onChange({...state})}
 random.onclick=()=>change(Object.fromEntries(conf.map(([k,,opts])=>[k,Math.floor(Math.random()*opts.length)])));
 choose(0,false);redraw();
}
G.BureauDetectiveAvatar={read,put,paint,mount,normalize,svg,key};
})(window);
