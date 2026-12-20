(()=>{
  function init(cover){
    const video=cover.querySelector('.im-cover-video__video');
    const duration=Math.max(3000,1000*parseFloat(cover.dataset.duration||'6'));
    let started=false, closing=false, timers=[];
    const later=(fn,ms)=>timers.push(window.setTimeout(fn,ms));
    const clearTimers=()=>{timers.forEach(window.clearTimeout);timers=[]};
    const close=()=>{if(closing)return;closing=true;document.dispatchEvent(new CustomEvent('iw:cover-ending-soon'));if(video){try{video.pause()}catch(e){}}cover.classList.add('is-closing');document.dispatchEvent(new CustomEvent('iw:cover-closing'));later(()=>{cover.style.display='none';document.dispatchEvent(new CustomEvent('iw:unlock-scroll'));document.dispatchEvent(new CustomEvent('iw:cover-opened'))},1300)};
    const beginTimer=()=>{clearTimers();later(()=>document.dispatchEvent(new CustomEvent('iw:cover-ending-soon')),Math.max(0,duration-1000));later(close,duration)};
    document.dispatchEvent(new CustomEvent('iw:lock-scroll'));
    if(!video){cover.addEventListener('click',()=>{if(started)return;started=true;beginTimer()});return}
    video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');video.preload='auto';
    video.addEventListener('playing',()=>cover.classList.add('is-video-ready'),{once:true});video.addEventListener('ended',close,{once:true});
    cover.addEventListener('click',async()=>{if(started||closing)return;started=true;document.dispatchEvent(new CustomEvent('iw:cover-started'));beginTimer();try{const result=video.play();if(result&&typeof result.then==='function')await result;cover.classList.add('is-playing')}catch(err){try{video.muted=true;video.setAttribute('muted','');video.currentTime=0;await video.play();cover.classList.add('is-playing')}catch(err2){cover.classList.add('is-playing','is-video-fallback')}}},{passive:true});
    video.addEventListener('error',()=>{if(started&&!closing){cover.classList.add('is-video-fallback');beginTimer()}});
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.im-cover-video').forEach(init));
})();
