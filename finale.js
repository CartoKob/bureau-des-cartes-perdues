/* Le Bureau — mouvement continu sur les deux gravures, pas de canevas externe. */
window.AtlasFinale=(()=>{
 const length=7.15;
 const trail='M575 506C619 486 654 471 701 485C747 498 756 523 809 534C856 542 891 526 913 511C952 491 929 453 969 431C999 414 994 387 1026 379C1053 372 1091 387 1120 370C1159 346 1112 320 1150 300C1184 283 1234 300 1266 272C1307 239 1223 224 1241 186L1270 144';
 const icon=(kind)=>({replay:'<path d="M4.6 9.5a7.1 7.1 0 1 1 1 7.5M4.4 4.8v5H9"/>',sound:'<path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2.8-8a7 7 0 0 1 0 10"/>'}[kind]);
 const glyph=kind=>'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon(kind)+'</svg>';
 function art(){
  return '<figure class="reward-figure cinema" id="atlas-spectacle"><div class="cinema-frame"><div class="cinema-map"><img class="cinema-open" src="./art/atlas-open.webp" alt="L’Atlas de minuit ouvert sur une mappemonde d’archives. Une piste fictive chemine jusqu’au symbole de l’observatoire." decoding="async" fetchpriority="high"><svg class="cinema-ink" viewBox="0 0 1536 1024" aria-hidden="true"><defs><radialGradient id="tint-atlas"><stop stop-color="#fff5c3" stop-opacity=".85"/><stop offset=".25" stop-color="#ffd169" stop-opacity=".48"/><stop offset="1" stop-color="#ffbf43" stop-opacity="0"/></radialGradient></defs><path class="ink-shadow" d="'+trail+'"/><path class="ink-route" d="'+trail+'"/><circle class="ink-warmth" r="44" fill="url(#tint-atlas)"/><circle class="ink-point" r="6.3"/><g class="ink-signal" transform="translate(1270 144)"><circle r="19"/><circle r="8"/><path d="M0-29v-8m0 66v8M-29 0h-8m66 0h8M-21-21l-5-5m47 47 5 5m-47-5-5 5m47-47 5-5"/></g></svg></div><div class="cinema-cover" aria-hidden="true"><img src="./art/atlas-closed.webp" alt="" decoding="async"><span class="cinema-clasp"></span></div><div class="cinema-edge" aria-hidden="true"></div><div class="cinema-tone" aria-hidden="true"></div><div class="cinema-caption" aria-hidden="true"><span>Mission accomplie</span><strong>L’Atlas de minuit</strong></div></div><figcaption><span class="cinema-credit">Dossier scellé</span><button type="button" class="alt cinema-replay">'+glyph('replay')+'<span>Rejouer</span></button><button type="button" class="alt cinema-sound" aria-pressed="false">'+glyph('sound')+'<span>Activer le son</span></button></figcaption><audio preload="none" src="./audio/finale.mp3"></audio></figure>';
 }
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const lin=(t,a,b)=>clamp((t-a)/(b-a));
 const ease=(t,a,b)=>smooth(lin(t,a,b));
 const range=(x,a,b)=>a+(b-a)*x;
 function bind(el,playNow){
  if(!el)return;
  const one=c=>el.querySelector(c),frameEl=one('.cinema-frame'),map=one('.cinema-map'),closed=one('.cinema-cover'),cover=closed.querySelector('img'),mapImage=one('.cinema-open'),paper=one('.cinema-edge'),clasp=one('.cinema-clasp'),dark=one('.cinema-tone'),title=one('.cinema-caption');
  const route=one('.ink-route'),shadow=one('.ink-shadow'),glow=one('.ink-warmth'),dot=one('.ink-point'),signal=one('.ink-signal'),replay=one('.cinema-replay'),sound=one('.cinema-sound'),audio=one('audio');
  const distance=route.getTotalLength(),motion=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=false, raf=0, seq=0, last=-1, recording=false;
  const opacity=(el,x)=>{el.style.opacity=clamp(x).toFixed(3)};
  for(const p of [route,shadow])p.style.strokeDasharray=String(distance);
  function frame(t){
   t=Math.max(0,Math.min(length,t));
   if(Math.abs(t-last)<.00001)return;
   last=t;
   const reveal=ease(t,1.04,2.01),focus=ease(t,1.58,4.92),pull=ease(t,5.1,7.15);
   const p=range(reveal,108,-11),q=p+6.6;
   closed.style.clipPath='polygon(0 0,'+p+'% 0,'+q+'% 100%,0 100%)';
   closed.style.visibility=t>2.05?'hidden':'visible';
   const z=ease(t,0,.98);
   cover.style.transform='translate3d('+range(z,1,-2.5)+'%,'+range(z,-1.2,-4)+'%,0) scale('+range(z,1.055,1.205)+')';
   paper.style.left=(p-1.6)+'%';
   opacity(paper,ease(t,1,1.25)*(1-ease(t,1.77,2.10))*.9);
   opacity(clasp,ease(t,.53,.78)*(1-ease(t,.86,1.24))*.74);
   map.style.transform='translate3d('+(-2.9*focus+2.9*pull)+'%,'+(2.1*focus-2.1*pull)+'%,0) scale('+(1+.125*focus-.125*pull)+')';
   opacity(dark,.68*(1-ease(t,0,.47))+.16*ease(t,5.21,6.11));
   const along=lin(t,2.05,5.21),visible=ease(t,2.04,2.16);
   const progress=along<.12?along*along/.12:along>.95?1-(1-along)*(1-along)/.05:along;
   const offset=distance*(1-progress);
   route.style.strokeDashoffset=String(offset);shadow.style.strokeDashoffset=String(offset);
   opacity(route,visible*(1-.35*pull));opacity(shadow,visible*(1-.42*pull));
   const pos=route.getPointAtLength(distance*progress);
   for(const node of [glow,dot]){node.setAttribute('cx',pos.x);node.setAttribute('cy',pos.y);opacity(node,visible*(1-ease(t,5.16,5.58)));}
   opacity(signal,ease(t,4.94,5.34)*(1-.19*pull));
   const emerge=ease(t,5.24,6.05);
   opacity(title,emerge);
   title.style.transform='translateY('+range(emerge,12,0)+'px)';
   frameEl.dataset.phase=t<1.04?'fermoir':t<2.03?'page':t<5.24?'tracé':'observatoire';
  }
  function stop(){
   ++seq;cancelAnimationFrame(raf);raf=0;el.classList.remove('atlas-playing');replay.querySelector('span').textContent='Rejouer';
  }
  const images=()=>Promise.all([cover,mapImage].map(i=>typeof i.decode==='function'?i.decode().catch(()=>{}):Promise.resolve()));
  function soundLabel(){sound.setAttribute('aria-pressed',String(enabled));sound.querySelector('span').textContent=enabled?'Couper le son':'Activer le son';}
  function cue(){if(!enabled)return;audio.currentTime=0;audio.play().catch(()=>{});}
  function show(){
   stop();if(!audio.paused)audio.pause();
   if(motion.matches){frame(length);if(enabled)cue();return;}
   frame(0);el.classList.add('atlas-playing');const mine=seq;replay.querySelector('span').textContent='Passer';
   if(enabled)cue();
   images().then(()=>{
    if(seq!==mine)return;
    const start=performance.now();
    function tick(now){
     if(seq!==mine)return;
     if(!el.isConnected){stop();audio.pause();return;}
     const t=(now-start)/1000;frame(t);
     if(t<length)raf=requestAnimationFrame(tick);else stop();
    }
    raf=requestAnimationFrame(tick);
   });
  }
  replay.onclick=()=>{if(el.classList.contains('atlas-playing')){stop();frame(length);audio.pause();}else show();};
  sound.onclick=()=>{
   enabled=!enabled;soundLabel();
   if(enabled)show();else audio.pause();
  };
  if(!audio.canPlayType('audio/mpeg'))sound.hidden=true;
  const motionChange=()=>{if(motion.matches){stop();frame(length);}};
  motion.addEventListener?.('change',motionChange);
  window.addEventListener('pagehide',()=>{stop();audio.pause();motion.removeEventListener?.('change',motionChange);},{once:true});
  soundLabel();frame(length);
  if(playNow)show();
  // Retours utiles pour les essais et l’aperçu vidéo, sans autre action ni progrès enregistré.
  return {seek(t){stop();last=-1;frame(t);},play:show};
 }
 return {art,bind,length};
})();
