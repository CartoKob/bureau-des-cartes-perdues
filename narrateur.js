(()=>{
 const synth=window.speechSynthesis;
 try{synth?.getVoices()}catch{}
 const icon='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2.8-8a7 7 0 0 1 0 10"/></svg>';
 const fit={
  'home-bureau':[
   {anchor:'.hero-actions',target:'.hero-copy h1,.hero-copy p:not(.studio-greeting),.kitline',label:'Écouter le briefing',dark:true},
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
 let playing=null,current=null,startTimer=null,clip=null;
 const phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||matchMedia('(pointer:coarse) and (max-width:900px)').matches;
 const tracks={'home-bureau':{'.hero-actions':'accueil'},'page-quete':{'.hero-copy':'quete'},'page-phare':{'.brief >div':'phare'},'page-chrono':{'.hero >div':'chrono'}};
 const page=Object.keys(fit).find(key=>document.body.classList.contains(key));
 const speakable=t=>t.replace(/\s+/g,' ').replace(/(\d)\s*\/\s*(\d)/g,'$1 sur $2').trim();
 const fr=/^fr(?:-|_|$)/i, voiceKey='bureau-voix-fr-v1';
 const voiceId=v=>v.voiceURI||v.name+'|'+v.lang;
 const pref=()=>{try{return localStorage.getItem(voiceKey)||''}catch{return ''}};
 function available(){
  try{return [...synth.getVoices()].filter(v=>v.localService===true&&fr.test(v.lang))}catch{return []}
 }
 function voice(){
  const list=available();
  return list.find(v=>voiceId(v)===pref())||list.find(v=>v.default)||list.find(v=>/^fr[-_]fr$/i.test(v.lang))||list[0]||null;
 }
 window.BureauVoix={fr:voice};
 function addVoiceChoice(anchor){
  if(anchor.querySelector(':scope > .bureau-voice-choice'))return;
  const panel=document.createElement('details');panel.className='bureau-voice-choice';
  panel.innerHTML='<summary>Choisir la voix</summary><div class="bureau-voice-fields"><label>Voix du Bureau<select aria-label="Voix du Bureau"></select></label><button type="button">Essayer la voix</button></div><p role="status" class="bureau-voice-note"></p>';
  const list=panel.querySelector('select'),play=panel.querySelector('button'),note=panel.querySelector('p');
  function fill(){
   if(phone){
    panel.querySelector('label').hidden=true;play.disabled=false;
    note.textContent='Sur mobile, le briefing utilise une voix enregistrée.';
    return;
   }
   const choices=available().sort((a,b)=>a.name.localeCompare(b.name,'fr'));
   list.replaceChildren(new Option('Automatique', ''));
   for(const v of choices)list.add(new Option(v.name+' · '+v.lang,voiceId(v)));
   const selected=pref(),found=choices.some(v=>voiceId(v)===selected);
   list.value=found?selected:'';
   list.disabled=!choices.length;play.disabled=!(synth&&window.SpeechSynthesisUtterance);
   note.textContent=choices.length?(selected&&!found?'La voix enregistrée n’est pas disponible dans ce navigateur.':''):'Aucune voix française installée n’est proposée par ce navigateur.';
  }
  list.onchange=()=>{try{localStorage.setItem(voiceKey,list.value)}catch{}reset();note.textContent='';};
  play.classList.add('narration-btn');
  play.onclick=()=>{
   reset();
   if(phone){playClip('essai',()=>{},()=>{note.textContent='L’extrait n’a pas pu démarrer.'});return;}
   const v=voice();
   const speech=new SpeechSynthesisUtterance('Bienvenue au Bureau des cartes perdues. Prêt pour ta première enquête ?');
   speech.lang=v?.lang||'fr-FR';if(v)speech.voice=v;speech.rate=.87;speech.pitch=.94;
   note.textContent=v?'À l’écoute : '+v.name+'.':'À l’écoute : voix automatique.';
   speech.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))note.textContent='Le navigateur ne peut pas jouer cette voix.';};
   try{synth.speak(speech)}catch{note.textContent='Le navigateur ne peut pas jouer cette voix.';}
  };
  panel.addEventListener('toggle',()=>{if(panel.open)fill();});
  synth?.addEventListener?.('voiceschanged',()=>{if(panel.isConnected&&panel.open)fill();});
  fill();anchor.append(panel);
  if(!document.getElementById('bureau-voice-css')){
   const css=document.createElement('style');css.id='bureau-voice-css';
   css.textContent=`
    .home-bureau.field-page .studio-cover .hero-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:.55rem;max-width:29rem}
    .home-bureau.field-page .studio-cover .hero-actions>.quest-call{grid-column:1/-1;justify-self:start;margin:0}
    .home-bureau .hero-actions>.narration{grid-column:1;grid-row:2;display:grid;grid-template-columns:minmax(0,1fr);min-width:0;margin:0}
    .home-bureau .hero-actions>.bureau-voice-choice{grid-column:2;grid-row:2;min-width:0;margin:0;color:#254740}
    .home-bureau.field-page .studio-cover .hero-actions .narration-btn,.home-bureau .hero-actions .bureau-voice-choice summary{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:.4rem;width:100%;min-width:0;white-space:normal;min-height:48px;padding:.42rem .45rem;border:1px solid #9fa894;border-radius:.58rem;background:#fff9e9;color:#294a3f;font:750 .82rem/1.2 system-ui,sans-serif;cursor:pointer}
    .bureau-voice-choice summary::-webkit-details-marker{display:none}.bureau-voice-choice summary::marker{content:''}
    .bureau-voice-choice summary::before{content:'▸';font-size:.92em}.bureau-voice-choice[open] summary::before{content:'▾'}
    .bureau-voice-fields{display:grid;gap:.4rem;margin-top:.42rem}.bureau-voice-fields label{min-width:0;display:grid;gap:.2rem;font-size:.81rem}.bureau-voice-fields label[hidden]{display:none}
    .bureau-voice-fields select,.bureau-voice-fields button{max-width:100%;min-height:44px;padding:.32rem .48rem;border:1px solid #a48b5d;border-radius:.48rem;background:#fff8e6;color:#173c35;font:inherit;font-size:.81rem}
    .bureau-voice-fields button{cursor:pointer}.bureau-voice-choice .bureau-voice-note{font-size:.77rem;line-height:1.35;margin:.35rem 0 0}.bureau-voice-note:empty{display:none}
    .home-bureau .hero-actions .narration-status:empty{display:none}
    @media(max-width:360px){.home-bureau.field-page .studio-cover .hero-actions{grid-template-columns:1fr}.home-bureau .hero-actions>.bureau-voice-choice{grid-column:1;grid-row:3}.home-bureau.field-page .studio-cover .hero-actions>.quest-call{justify-self:stretch}}
   `;
   document.head.append(css);
  }
 }
 function notifyClip(active){try{if(parent!==window)parent.dispatchEvent(new parent.CustomEvent('bureau-recording',{detail:active}));}catch{}}
 function playClip(name,ended,failed){
  const audio=new Audio('./audio/voix-'+name+'.mp3');
  clip=audio;audio.preload='auto';notifyClip(true);
  const finish=cb=>{if(clip!==audio)return;clip=null;notifyClip(false);cb()};
  audio.onended=()=>finish(ended);audio.onerror=()=>finish(failed);
  try{const req=audio.play();if(req)req.catch(()=>finish(failed));}catch{finish(failed);}
 }
 function reset(cancel=true){
  clearTimeout(startTimer);startTimer=null;
  if(clip){const audio=clip;clip=null;audio.pause();notifyClip(false);}
  const old=playing;playing=null;current=null;
  if(old){old.button.setAttribute('aria-pressed','false');old.text.textContent=old.label;}
  if(cancel && synth)try{synth.cancel()}catch{}
 }
 function listen(config){
  if(playing===config){reset();return;}
  if(playing||clip)reset();else if(synth?.speaking)reset();
  config.status.textContent='';
  const track=(config.finalLine?'finale':tracks[page]?.[config.anchor]);
  if(track&&(phone||!synth||!window.SpeechSynthesisUtterance)){
   reset();playing=config;config.button.setAttribute('aria-pressed','true');config.text.textContent='Arrêter la lecture';
   playClip(track,()=>reset(false),()=>{reset(false);config.status.textContent='L’enregistrement ne se lance pas. Réessaie ou lis le briefing.';});return;
  }
  if(!synth||!window.SpeechSynthesisUtterance){config.status.textContent='Ce navigateur ne peut pas lire à voix haute. Le texte reste affiché.';return;}
  // iOS requires the first utterance directly in the trusted click.
  const v=voice();
  const words=config.finalLine||Array.from(document.querySelectorAll(config.target)).filter(el=>el.offsetWidth+el.offsetHeight>0 && !el.hidden)
   .map(el=>speakable(el.textContent)).filter(Boolean).join(' ');
  if(!words)return;
  const speech=new SpeechSynthesisUtterance(words);current=speech;
  speech.lang=v?.lang||'fr-FR';if(v)speech.voice=v;
  speech.rate=.87;speech.pitch=.94;
  playing=config;config.button.setAttribute('aria-pressed','true');config.text.textContent='Arrêter la lecture';
  const unavailable=()=>{if(current!==speech)return;reset();config.status.textContent='La voix ne démarre pas. Sur iPhone, essaie d’ouvrir cette page dans Safari. Le texte reste disponible.';};
  speech.onstart=()=>{clearTimeout(startTimer);startTimer=null;};
  speech.onend=()=>{if(current===speech)reset(false)};
  speech.onerror=e=>{if(current!==speech)return;if(['canceled','interrupted'].includes(e.error))reset(false);else unavailable();};
  startTimer=setTimeout(unavailable,3500);
  try{synth.speak(speech)}catch{unavailable();}
 }
 synth?.addEventListener?.('voiceschanged',()=>{try{synth.getVoices()}catch{}});
 function sync(){
  const launch=document.querySelector('.home-bureau .hero-actions');
  if(launch)addVoiceChoice(launch);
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
 window.addEventListener('hashchange',()=>{if(playing||clip)reset()});
 window.addEventListener('pagehide',()=>{if(playing||clip)reset()});
 for(const name of ['#lessons','#controls','#quest'])document.querySelector(name)?.addEventListener('click',e=>{if(playing && e.target.closest('button:not(.narration-btn)'))reset()});
})();
