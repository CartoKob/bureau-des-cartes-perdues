window.AtlasFinale=(()=>{
 function art(){
  return '<figure class="reward-figure" id="atlas-spectacle"><div class="atlas-stage"><img class="reward-art" src="./art/atlas-open.webp" alt="L’Atlas de minuit ouvert : une carte gravée, l’itinéraire du messager en pointillés rouges et une loupe en laiton." decoding="async"><div class="atlas-veil" aria-hidden="true"><div class="atlas-shutter"></div><div class="atlas-shutter"></div></div><div class="atlas-seal" aria-hidden="true"><div class="atlas-ten"></div><svg viewBox="0 0 64 64"><path d="m32 4 7 9 11-2 2 11 9 5-6 10 3 10-11 4-6 9-9-6-10 6-5-9-11-4 3-10-6-10 9-5 2-11 11 2z" fill="#852e22" stroke="#ffc482" stroke-width="1.5"/><circle cx="32" cy="32" r="15" fill="none" stroke="#ffc482" stroke-width="1.3"/><path d="m32 20 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#ffda88"/></svg></div><svg class="atlas-fx" viewBox="0 0 1536 1024" aria-hidden="true"><path class="atlas-route" pathLength="100" d="M578 500C665 452 770 491 815 529C856 565 932 523 940 489C951 447 988 440 1010 395C1032 353 1069 381 1112 376C1158 370 1132 317 1156 296C1182 275 1252 291 1271 244C1290 194 1225 203 1247 171L1270 144"/><g class="atlas-end"><circle cx="1270" cy="144" r="23"/><circle cx="1270" cy="144" r="11"/><path d="M1270 109v-18m0 105v-18m35-34h18m-106 0h18m11-25l-14-14m63 63 14 14m-13-63 14-14m-63 63-14 14"/></g></svg><div class="atlas-dust" aria-hidden="true"></div><div class="atlas-title" aria-hidden="true"><span>Les archives du Bureau</span><strong>L’Atlas de minuit</strong><small>La piste est retrouvée</small></div></div><figcaption><span>Pièce classée · Les archives du Bureau</span><button type="button" class="alt atlas-replay">Revoir le spectacle</button><button type="button" class="alt atlas-sound" aria-pressed="false">Activer le son</button></figcaption></figure>';
 }
 function bind(el,playNow){
  if(!el)return;
  const dust=el.querySelector('.atlas-dust');
  for(let i=0;i<34;i++){
   const dot=document.createElement('i');dot.style.setProperty('--x',((i*137.5)%96+2)+'%');dot.style.setProperty('--y',((i*91.7)%78+8)+'%');dot.style.setProperty('--t',(1.18+(i%13)*.17)+'s');dot.style.setProperty('--w',(2+(i%4))+'px');dust.append(dot);
  }
  const seals=el.querySelector('.atlas-ten');
  for(let i=0;i<10;i++){
   const wax=document.createElement('i'),a=i*Math.PI/5-Math.PI/2;
   wax.style.setProperty('--sx',(50+65*Math.cos(a))+'%');
   wax.style.setProperty('--sy',(50+65*Math.sin(a))+'%');
   wax.style.setProperty('--d',(i*.071)+'s');seals.append(wax);
  }
  let ctx,music=false,timer,run=0;
  const sound=el.querySelector('.atlas-sound'),replay=el.querySelector('.atlas-replay'),img=el.querySelector('img');
  function chime(){
   if(!ctx||ctx.state!=='running')return;
   const now=ctx.currentTime;
   [0,.3,.6,1.1,2.1,3.8,4,4.2,4.5].forEach((dt,i)=>{
    const freq=[261.63,329.63,392,523.25,392,523.25,659.25,783.99,1046.5][i],osc=ctx.createOscillator(),gain=ctx.createGain(),t=now+dt;
    osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.065,t+.055);gain.gain.exponentialRampToValueAtTime(.0001,t+1.1);osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+1.15);
   });
  }
  function show(){
   const stamp=++run;
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   el.classList.remove('atlas-playing');clearTimeout(timer);
   if(reduced){replay.textContent='Revoir l’illustration';el.scrollIntoView({block:'nearest'});if(music)chime();return;}
   const roll=()=>{if(run!==stamp)return;void el.offsetWidth;el.classList.add('atlas-playing');if(music)chime();timer=setTimeout(()=>el.classList.remove('atlas-playing'),6100);};
   if(img.complete)roll();else img.addEventListener('load',roll,{once:true});
  }
  replay.onclick=show;
  if(!(window.AudioContext||window.webkitAudioContext))sound.hidden=true;
  sound.onclick=async()=>{
   try{if(music){await ctx.suspend();music=false;}else{ctx??=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();music=true;}
    sound.setAttribute('aria-pressed',String(music));sound.textContent=music?'Couper le son':'Activer le son';
   }catch{sound.textContent='Son indisponible';sound.disabled=true;}
  };
  if(playNow)show();
 }
 return {art,bind};
})();
