(()=>{
 const played=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let done=played;
 function flash(){
  const hero=document.querySelector('#app .hero');
  if(done||!hero||document.querySelector('dialog[open]'))return;
  done=true;
  const light=document.createElement('div');light.className='hero-illumination';light.setAttribute('aria-hidden','true');
  for(let i=0;i<20;i++){const mote=document.createElement('i');mote.style.setProperty('--x',(48+i*59%51)+'%');mote.style.setProperty('--y',(9+i*37%83)+'%');mote.style.setProperty('--t',(i%8*.1)+'s');mote.style.setProperty('--w',(2+i%4)+'px');light.append(mote);}
  hero.append(light);hero.classList.add('entry-magic');setTimeout(()=>{light.remove();hero.classList.remove('entry-magic')},2800);
 }
 const app=document.getElementById('app');if(!app)return;
 new MutationObserver(flash).observe(app,{childList:true});
 document.querySelectorAll('dialog').forEach(x=>x.addEventListener('close',flash));
 flash();
})();
