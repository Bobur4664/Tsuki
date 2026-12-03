const openButton=document.getElementById('openLetter');
const intro=document.getElementById('intro');
const scene=document.getElementById('letterScene');
const replay=document.getElementById('replay');
let opened=false,petalTimer=null,sparkTimer=null;
function fit(){const s=Math.min(innerWidth/1456,innerHeight/819);document.documentElement.style.setProperty('--s',s.toFixed(4))}
fit();addEventListener('resize',fit);
function makePetal(){
 const el=document.createElement('span');el.className='petal-fall';
 el.style.left=`${Math.random()*100}vw`;el.style.width=`${9+Math.random()*13}px`;el.style.height=`${14+Math.random()*17}px`;
 el.style.opacity=`${.35+Math.random()*.55}`;if(Math.random()<.35)el.style.filter=`blur(${1+Math.random()*2}px)`;
 el.style.setProperty('--drift',`${-130+Math.random()*260}px`);
 const duration=9+Math.random()*10;el.style.animationDuration=`${duration}s`;document.body.appendChild(el);setTimeout(()=>el.remove(),duration*1000);
}
function makeSpark(){
 const el=document.createElement('span');el.className='spark-fall';el.style.left=`${Math.random()*100}vw`;el.style.opacity=`${.3+Math.random()*.7}`;el.style.setProperty('--drift',`${-50+Math.random()*100}px`);
 const duration=5+Math.random()*7;el.style.animationDuration=`${duration}s`;document.body.appendChild(el);setTimeout(()=>el.remove(),duration*1000);
}
function startAtmosphere(){if(petalTimer)return;for(let i=0;i<10;i++)setTimeout(makePetal,i*260);for(let i=0;i<18;i++)setTimeout(makeSpark,i*160);petalTimer=setInterval(makePetal,1100);sparkTimer=setInterval(makeSpark,520)}
function stopAtmosphere(){clearInterval(petalTimer);clearInterval(sparkTimer);petalTimer=sparkTimer=null;document.querySelectorAll('.petal-fall,.spark-fall').forEach(el=>el.remove())}
function openLetter(){
 if(opened)return;opened=true;
 openButton.setAttribute('aria-label','Your letter is opening');
 openButton.classList.add('cracking');                       // seal glows, envelope trembles
 setTimeout(()=>openButton.classList.add('opened'),750);      // envelope sinks, letter rises out
 setTimeout(()=>intro.classList.add('hide'),2050);            // intro fades away
 setTimeout(()=>{intro.hidden=true;document.body.classList.add('opened');scene.classList.add('show');scene.setAttribute('aria-hidden','false');startAtmosphere();window.scrollTo(0,0)},3100);
}
openButton.addEventListener('click',openLetter);
replay.addEventListener('click',()=>{
 document.body.classList.remove('opened');scene.classList.remove('show');scene.setAttribute('aria-hidden','true');stopAtmosphere();
 setTimeout(()=>{intro.hidden=false;intro.classList.remove('hide');openButton.classList.remove('cracking','opened');opened=false;window.scrollTo(0,0)},600);
});

/* ===== MUSIC =====
   1) Put your song next to index.html and name it  song.mp3
   2) (optional fallback) paste a YouTube video id below. Note: YouTube refuses to play
      when the page is opened as a local file; it works once the site is hosted online.
   START_AT = second of the song to start from (e.g. 118 = 1:58, the "Я тебя люблю" part). */
const YOUTUBE_ID='';
const START_AT=115; // 1:55
const VOLUME=.65;
const song=document.getElementById('song');
const musicBtn=document.getElementById('musicBtn');
let musicOn=true,ytPlayer=null,usingYT=false,fadeTimer=null;
function fadeTo(setVol,to,ms){clearInterval(fadeTimer);const steps=24;let i=0;const from=song.volume;fadeTimer=setInterval(()=>{i++;setVol(from+(to-from)*(i/steps));if(i>=steps)clearInterval(fadeTimer)},ms/steps)}
function startYT(){
 if(!YOUTUBE_ID||usingYT)return;usingYT=true;
 const make=()=>{ytPlayer=new YT.Player('ytHolder',{width:'1',height:'1',videoId:YOUTUBE_ID,
  playerVars:{autoplay:1,controls:0,loop:1,playlist:YOUTUBE_ID,start:START_AT,playsinline:1},
  events:{onReady:e=>{e.target.setVolume(Math.round(VOLUME*100));if(musicOn)e.target.playVideo()}}})};
 if(window.YT&&YT.Player)make();else{window.onYouTubeIframeAPIReady=make;const t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
}
function startMusic(){
 if(!musicOn)return;
 song.volume=0;
 const go=()=>{try{song.currentTime=START_AT}catch(e){}
  const p=song.play();
  if(p&&p.then)p.then(()=>fadeTo(v=>song.volume=Math.max(0,Math.min(1,v)),VOLUME,3000)).catch(()=>startYT())};
 if(song.readyState>=1)go();else{song.addEventListener('loadedmetadata',go,{once:true});song.load()}
}
song.addEventListener('error',()=>{musicBtn.classList.toggle('off',!YOUTUBE_ID);startYT()});
musicBtn.addEventListener('click',()=>{
 musicOn=!musicOn;musicBtn.classList.toggle('off',!musicOn);
 if(usingYT&&ytPlayer&&ytPlayer.playVideo){musicOn?ytPlayer.playVideo():ytPlayer.pauseVideo();return}
 if(musicOn){song.play().then(()=>fadeTo(v=>song.volume=Math.max(0,Math.min(1,v)),VOLUME,800)).catch(()=>startYT())}
 else{fadeTo(v=>song.volume=Math.max(0,Math.min(1,v)),0,600);setTimeout(()=>{if(!musicOn)song.pause()},650)}
});
/* the envelope click is the user gesture that allows sound */
openButton.addEventListener('click',startMusic);

/* when the song ends, start again from START_AT (not from 0:00) */
song.addEventListener('ended',()=>{if(!musicOn)return;try{song.currentTime=START_AT}catch(e){}song.play().catch(()=>{})});
