(()=>{
 const synth=window.speechSynthesis;
 try{synth?.getVoices()}catch{}
 const icon='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2.8-8a7 7 0 0 1 0 10"/></svg>';
 const fit={
  'home-bureau':[
   {anchor:'.hero-actions',target:'.hero-copy h1,.hero-copy p,.kitline',label:'Écouter le briefing',dark:true},
   {anchor:'.in',target:'.in #focus-title,.in .scene,.in .prompt,.in .hint:not([hidden])',label:'Écouter l’indice'}
  ],
  'page-quete':[
   {anchor:'.hero-copy',target:'.hero-copy h1,.hero-copy p,.equip',label:'Écouter le briefing',dark:true},
   {anchor:'#quest',target:'#quest #stage-title,#quest .evidence,#quest >p:not(.feedback):not([hidden])',label:'Écouter le chapitre',
    final:'#atlas-spectacle',finalLine:'Agent, mission accomplie. L’Atlas de minuit est de retour au Bureau. Tu as rassemblé les sceaux avec une bonne dose de jugeote. Cette affaire porte désormais ta signature.'}
  ],
  'page-phare':[{anchor:'.brief >div',target:'.brief h1,.brief p',label:'Écouter le briefing',dark:true}],
  'page-chrono':[{anchor:'.hero >div',target:'.hero h1,.hero p',label:'Écouter la règle',dark:true}],
  'page-formes':[{anchor:'.lesson-meta',target:'#question,#description,#instruction',label:'Écouter le défi'}],
  'page-piano':[{anchor:'.game',target:'#title,#teach,#prompt',label:'Écouter la leçon'}]
 };
 const options=Object.entries(fit).find(([key])=>document.body.classList.contains(key))?.[1]??[];
 let playing=null,current=null,loadTimer=null;
 const speakable=t=>t.replace(/\s+/g,' ').replace(/(\d)\s*\/\s*(\d)/g,'$1 sur $2').trim();
 const fr=/^fr(?:-|_|$)/i;
 function voice(){
  try{return [...synth.getVoices()].filter(v=>v.localService===true&&fr.test(v.lang))
   .sort((a,b)=>(b.lang==='fr-FR')-(a.lang==='fr-FR')+Number(b.default)*.2-Number(a.default)*.2)[0]??null}catch{return null}
 }
 function reset(cancel=true){
  clearTimeout(loadTimer);loadTimer=null;
  const old=playing;playing=null;current=null;
  if(old){old.button.setAttribute('aria-pressed','false');old.text.textContent=old.label;}
  if(cancel && synth)try{synth.cancel()}catch{}
 }
 function listen(config){
  if(playing===config){reset();return;}
  if(playing)reset();
  config.status.textContent='';
  if(!synth||!window.SpeechSynthesisUtterance){config.status.textContent='Ce navigateur ne peut pas lire à voix haute. Le texte reste affiché.';return;}
  const launch=()=>{
   if(playing!==config)return;
   const v=voice();
   if(!v){reset(false);config.status.textContent='Aucune voix française hors ligne n’est disponible dans ce navigateur.';return;}
   const words=config.finalLine||Array.from(document.querySelectorAll(config.target)).filter(el=>el.offsetWidth+el.offsetHeight>0 && !el.hidden)
    .map(el=>speakable(el.textContent)).filter(Boolean).join(' ');
   if(!words){reset(false);return;}
   const speech=new SpeechSynthesisUtterance(words);current=speech;
   speech.lang=v.lang;speech.voice=v;speech.rate=.87;speech.pitch=.94;
   speech.onend=()=>{if(current===speech)reset(false)};
   speech.onerror=e=>{if(current!==speech)return;reset(false);if(!['canceled','interrupted'].includes(e.error))config.status.textContent='La voix ne s’est pas lancée. Réessaie ou lis le texte à l’écran.'};
   try{synth.speak(speech)}catch{reset(false);config.status.textContent='La voix ne s’est pas lancée.'}
  };
  playing=config;config.button.setAttribute('aria-pressed','true');config.text.textContent='Arrêter la lecture';
  if(voice())launch();else if(synth.getVoices().length)launch();else{loadTimer=setTimeout(launch,520);}
 }
 synth?.addEventListener?.('voiceschanged',()=>{try{synth.getVoices()}catch{}});
 function sync(){
  if(playing && !playing.button.isConnected)reset();
  for(const entry of options){
   const anchor=document.querySelector(entry.anchor);
   if(!anchor||!document.querySelector(entry.target))continue;
   if(anchor.querySelector(':scope > .narration'))continue;
   const isFinal=!!(entry.final && anchor.querySelector(entry.final));
   const row=document.createElement('div');row.className='narration'+(entry.dark?' narration-dark':'');
   const button=document.createElement('button');button.type='button';button.className='narration-btn';button.setAttribute('aria-pressed','false');button.innerHTML=icon;
   const text=document.createElement('span');text.textContent=isFinal?'Écouter le mot du Bureau':entry.label;button.append(text);
   const status=document.createElement('span');status.className='narration-status';status.setAttribute('role','status');
   row.append(button,status);
   if(isFinal){const spectacle=anchor.querySelector(entry.final);spectacle.before(row)}
   else if(entry.anchor==='.in'){const pt=anchor.querySelector('.prompt,.scene,#focus-title');pt?.after(row)}
   else if(entry.anchor==='#quest'){const pt=anchor.querySelector('.evidence,#stage-title');pt?.after(row)}
   else if(entry.anchor==='.game')anchor.querySelector('#teach')?.after(row);
   else anchor.append(row);
   const line=isFinal?entry.finalLine:null;
   const config={...entry,finalLine:line,button,text,status,label:text.textContent};
   button.addEventListener('click',()=>listen(config));
  }
 }
 if(!options.length)return;
 sync();
 new MutationObserver(sync).observe(document.querySelector('main')??document.body,{childList:true,subtree:true});
 window.addEventListener('hashchange',()=>{if(playing)reset()});
 window.addEventListener('pagehide',()=>{if(playing)reset()});
 for(const name of ['#lessons','#controls','#quest'])document.querySelector(name)?.addEventListener('click',e=>{if(playing && e.target.closest('button:not(.narration-btn)'))reset()});
})();
