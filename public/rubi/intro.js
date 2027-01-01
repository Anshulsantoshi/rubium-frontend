(()=>{
 const root=document.documentElement;
 if(!root.classList.contains('rubiBoot'))return;
 const splash=document.createElement('div');
 splash.id='rubiIntro';splash.setAttribute('role','dialog');splash.setAttribute('aria-label','Welcome to Rubium AI');
 splash.innerHTML=`<div class="splashCore"><div class="character" aria-hidden="true"><i class="spark">✦</i><i class="spark">✦</i><i class="spark">✦</i><div class="halo"></div><div class="halo outerRing"></div><div class="pad"></div><div class="rubiBody"><img src="rubi/rubi.png" alt=""><canvas width="368" height="368"></canvas></div></div><div class="brand" aria-label="Rubium AI">${[...'RUBIUMAI'].map((l,i)=>'<span aria-hidden="true" style="--i:'+i+'">'+l+'</span>').join('')}</div><div class="beam"></div></div><div class="controls"><button id="hearIntro"><span class="voiceIcon" aria-hidden="true"><i></i><i></i><i></i></span><span>Hear Rubi</span></button><button id="skipIntro">Skip <span aria-hidden="true">→</span></button></div>`;
 document.body.append(splash);
 const bot=splash.querySelector('.rubiBody'),canvas=bot.querySelector('canvas'),voice=new Audio('rubi/hi.mp3'),sound=splash.querySelector('#hearIntro');
 const home=document.querySelector('.stageFilm video');
 let done=false,timer=setTimeout(enter,3350);
 function enter(){
  if(done)return;done=true;clearTimeout(timer);
  root.classList.remove('rubiBoot');
  splash.classList.add('leaving');splash.inert=true;
  document.removeEventListener('keydown',key);
  voice.pause();film.pause();cancel();
  if(home){home.currentTime=0;sync(home)}
  setTimeout(()=>splash.remove(),560)
 }
 function key(e){if(e.key==='Escape')enter()}
 document.addEventListener('keydown',key);
 splash.querySelector('#skipIntro').onclick=enter;
 const film=document.createElement('video');
 film.muted=true;film.playsInline=true;film.loop=true;film.src='rubi/wave.mp4';
 const temp=document.createElement('canvas');temp.width=736;temp.height=368;
 const ctx=temp.getContext('2d',{willReadFrequently:true}),out=canvas.getContext('2d');
 function draw(){
  if(film.readyState<2)return;
  ctx.drawImage(film,0,0);
  const a=ctx.getImageData(0,0,368,368),b=ctx.getImageData(368,0,368,368).data;
  for(let i=0;i<b.length;i+=4)a.data[i+3]=b[i];
  out.putImageData(a,0,0);bot.classList.add('ready')
 }
 let raf;
 function render(){draw();if(!film.paused)raf=film.requestVideoFrameCallback?film.requestVideoFrameCallback(render):requestAnimationFrame(render)}
 function cancel(){if(film.cancelVideoFrameCallback)film.cancelVideoFrameCallback(raf);else cancelAnimationFrame(raf)}
 film.onplaying=()=>{if(!done){cancel();render()}};
 film.play().catch(()=>{});
 sound.onclick=()=>{
  if(!voice.paused){enter();return}
  clearTimeout(timer);timer=setTimeout(enter,4900);
  film.currentTime=0;sound.classList.add('talking');sound.lastElementChild.textContent='Stop voice';
  voice.onended=enter;
  voice.play().catch(enter)
 };
 window.addEventListener('pagehide',enter,{once:true});
})();
