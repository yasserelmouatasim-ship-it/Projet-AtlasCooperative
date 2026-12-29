/* ---------- SYSTÈME DE SONS (Web Audio, léger et discret) ---------- */
const SoundFX = (function(){
  let ctx=null;
  function getCtx(){
    if(!SETTINGS.soundOn) return null;
    try{
      if(!ctx) ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='suspended') ctx.resume();
      return ctx;
    }catch(e){ return null; }
  }
  function beep(freq, dur, type, gainMax){
    const c=getCtx(); if(!c) return;
    try{
      const osc=c.createOscillator(); const gain=c.createGain();
      osc.type=type||'sine'; osc.frequency.value=freq;
      const vol=(gainMax||0.18) * (Math.max(0,Math.min(100,SETTINGS.volume))/100);
      gain.gain.setValueAtTime(0.0001, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(vol,0.0001), c.currentTime+0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+dur);
      osc.connect(gain); gain.connect(c.destination);
      osc.start(); osc.stop(c.currentTime+dur+0.02);
    }catch(e){ /* fallback silencieux si audio bloqué par le navigateur */ }
  }
  return {
    click(){ beep(720,0.06,'sine',0.10); },
    success(){ beep(660,0.09,'sine',0.14); setTimeout(()=>beep(990,0.12,'sine',0.14),80); },
    error(){ beep(220,0.18,'square',0.10); },
    notify(){ beep(880,0.07,'triangle',0.12); setTimeout(()=>beep(1180,0.09,'triangle',0.12),90); },
  };
})();
document.addEventListener('click',(e)=>{
  if(e.target.closest('button') && !e.target.closest('.no-sound')) SoundFX.click();
},true);
