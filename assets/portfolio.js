
let side,radius;let c=document.querySelector('canvas'),waveWorker,g,waiting=false,queued=false,cy,density;const lang=document.querySelector('#lang'),play=document.querySelector('#play'),root=document.documentElement;
let ar=false,w,h,m,t=0,x=0,y=0,u=0,v=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0;
function paint(g,w,h,m,t,x,y,cy){
g.clearRect(0,0,w,h);g.save();g.translate(w/2+x*(m?19:24),h/2+y*(m?15:20));let r=cy;g.rotate(-.48+x*.135);
let glow=g.createRadialGradient(0,0,0,0,0,r*1.6);glow.addColorStop(0,'#0c102300');glow.addColorStop(.59,'#4635dd45');glow.addColorStop(1,'#254ad000');g.fillStyle=glow;g.fillRect(-2*r,-2*r,4*r,4*r);
g.globalCompositeOperation='lighter';
for(let j=0;j<83;j+=m?2:1){
let a=j/82*6.283,off=.32*Math.cos(a+t*.33);g.beginPath();
for(let k=0;k<=220;k+=m?2:1){let b=k/220*2*Math.PI,z=2*b+t*.49+a,R=r*(.86+off*Math.cos(3*b+t*.32)+.22*Math.sin(z)+.065*Math.cos(5*b-t*.21)),X=R*Math.cos(b),Y=R*Math.sin(b)*.82+r*.19*Math.sin(a+3*b+t*.36+y*.65);g.lineTo(X,Y)}
g.lineWidth=j%9===0?1.2:(m?.95:.65);g.strokeStyle='hsla('+(217+46*Math.sin(a+t*.21))+',95%,62%,'+(j%9===0?.57:.24)+')';g.stroke()}
for(let i=1;i<235;i++){let b=i*3.88+t*.045,R=r*(.43+((i*67)%233)/155);g.fillStyle=i%3?'#839cfc73':'#9dfaffbb';g.fillRect(Math.cos(b)*R,Math.sin(b)*R*.81,i%5===0?2:1,1.4)}g.restore()}

function localCanvas(){
 if(waveWorker){waveWorker.terminate();waveWorker=null;requestAnimationFrame(loop)}
 const clone=c.cloneNode(false);c.replaceWith(clone);c=clone;g=c.getContext('2d');size()
}
function startWave(){
 if(!c.transferControlToOffscreen||!window.Worker){g=c.getContext('2d');return}
 try{
 const program=paint.toString()+`
 let surface,ctx,conf,playing=false,handle,prior=0,t=0,x=0,y=0,u=0,v=0;
 function frame(){
  const [w,h,m,r]=conf,now=performance.now();
  const dt=Math.min(.08,(now-prior)/1000);prior=now;
  if(playing){t+=.70*dt;x+=(u-x)*(1-Math.exp(-7.5*dt));y+=(v-y)*(1-Math.exp(-7.5*dt))}
  paint(ctx,w,h,m,t,x,y,r);
  if(playing)handle=setTimeout(frame,Math.max(5,(m?42:33)-(performance.now()-now)))
 }
 onmessage=({data})=>{
 if(data.surface){surface=data.surface;ctx=surface.getContext('2d');return}
 if('u' in data){u=data.u;v=data.v;return}
 if('active' in data){playing=data.active;clearTimeout(handle);if(playing&&conf)frame();return}
 const [w,h,m,r,d]=data;conf=data;clearTimeout(handle);
 if(surface.width!==Math.floor(w*d)||surface.height!==Math.floor(h*d)){surface.width=w*d;surface.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
 frame()
 }`;
 const url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}));
 waveWorker=new Worker(url);URL.revokeObjectURL(url);
 waveWorker.onerror=localCanvas;
 
 const surface=c.transferControlToOffscreen();waveWorker.postMessage({surface},[surface])
 }catch{localCanvas()}
}
function size(){
 w=window.innerWidth;h=c.parentElement.clientHeight;m=w<=800;density=Math.min(devicePixelRatio,m?1.25:1.5);
 const act=document.querySelector('article .actions');cy=Math.min(h-205,act.offsetTop+act.offsetHeight+175);
 radius=m?Math.min(w*.32,124):Math.min(w*.194,h*.34);side=Math.ceil(radius*3.28+44);
 c.style.width=c.style.height=side+'px';
 c.style.top=((m?cy:h*.497)-side/2)+'px';
 c.style.insetInlineEnd='auto';
 c.style.insetInlineStart='calc('+(m?'52%':'76.5%')+' - '+side/2+'px)';
 if(!waveWorker){c.width=side*density;c.height=side*density;g.setTransform(density,0,0,density,0,0)}
 draw()
}
function draw(){
 if(!waveWorker){paint(g,side,side,m,t,x,y,radius);return}
 waveWorker.postMessage([side,side,m,radius,density])
}
startWave();
function waveActive(){
 if(waveWorker)waveWorker.postMessage({active:!paused&&!document.hidden&&!root.matches('.preflight')&&!document.querySelector('dialog[open]')&&scrollY<h})
}
let pointerFrame;
function moveWave(){if(waveWorker&&!pointerFrame)pointerFrame=requestAnimationFrame(()=>{pointerFrame=null;waveWorker?.postMessage({u,v})})}
new IntersectionObserver(waveActive).observe(c.parentElement);
new MutationObserver(waveActive).observe(root,{attributes:true,attributeFilter:['class']});
const waveDialogs=new MutationObserver(waveActive);
document.querySelectorAll('dialog').forEach(el=>waveDialogs.observe(el,{attributes:true,attributeFilter:['open']}));
document.addEventListener('visibilitychange',waveActive);
function loop(now){if(waveWorker)return;if(!paused&&!document.documentElement.classList.contains('preflight')&&!document.querySelector('dialog[open]')&&!document.getElementById("assistant").open&&scrollY<h&&now-last>(m?38:30)){const dt=Math.min(.06,(now-last)/1000),follow=1-Math.exp(-7.5*dt);t+=dt*.70;last=now;x+=(u-x)*follow;y+=(v-y)*follow;draw()}requestAnimationFrame(loop)}
onpointermove=e=>{u=(e.clientX/w-.5)*(ar?-2:2);v=Math.min(1,(e.clientY+scrollY)/h*2-1);moveWave()};
window.addEventListener("pointerout",e=>{if(!e.relatedTarget){u=v=0;moveWave()}});window.addEventListener("blur",()=>{u=v=0;moveWave()});
function sync(){play.textContent=paused?'▷':'Ⅱ';play.setAttribute('aria-label',ar?(paused?'تشغيل الحركة':'إيقاف الحركة'):(paused?'Play animation':'Pause animation'))}
play.onclick=()=>{paused=!paused;sync();waveActive()};lang.onclick=()=>{ar=!ar;x=-x;u=-u;root.dir=ar?'rtl':'ltr';root.lang=ar?'ar':'en';lang.textContent=ar?'English':'العربية';document.querySelectorAll('[data-ar]').forEach(e=>{e.dataset.en??=e.innerHTML;e.innerHTML=ar?e.dataset.ar:e.dataset.en});sync();size()};sync();new ResizeObserver(size).observe(c.parentElement);size();requestAnimationFrame(loop)
const $=id=>document.getElementById(id),menu=$('menu'),links=$('links');
function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'}
menu.onclick=()=>{const open=!links.classList.contains('open');toggle(open);if(open)links.firstElementChild.focus()};
links.addEventListener('focusout',e=>{if(e.relatedTarget&&!links.contains(e.relatedTarget)&&e.relatedTarget!==menu)toggle(false)});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggle(false);menu.focus()}});
function plot(){
const ms=Number($('latency').value),peak=162-ms*.75;
const path='M0 146 L20 144 40 149 60 140 80 146 100 143 120 140 140 147 160 141 180 145 200 140 220 144 240 '+peak+' 260 141 280 147 300 144 320 148 340 141 360 143 380 146 400 141';
$('ms').textContent=ms+' ms';$('trace').setAttribute('d',path);$('shade').setAttribute('d',path+' V162 H0Z');$('dot').setAttribute('cy',peak)}
$('latency').oninput=plot;plot();
const anchors=[...links.children];
function highlight(){const current=scrollY+innerHeight>=document.documentElement.scrollHeight-2?anchors.at(-1):anchors.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<innerHeight*.42).pop()||anchors[0];for(const a of anchors){if(current===a)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
addEventListener('scroll',highlight,{passive:true});highlight();
const reveal=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){if(!paused)entry.target.classList.add('incoming');reveal.unobserve(entry.target)}});
document.querySelectorAll('.panel,section h2').forEach(el=>{reveal.observe(el);el.onanimationend=()=>el.classList.remove('incoming')});

const choices=[...document.querySelectorAll('.map button')],rays=document.querySelectorAll('.rays path');
function selectSkill(index){
 choices.forEach((btn,i)=>{btn.setAttribute('aria-pressed',String(index===i));rays[i].classList.toggle('chosen',index===i);$(btn.getAttribute('aria-controls')).hidden=index!==i});
 if(!paused&&document.querySelector('.evidence').animate)document.querySelector('.evidence>div:not([hidden])').animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:370,easing:'ease-out'});
}
choices.forEach((btn,i)=>btn.onclick=()=>selectSkill(i));selectSkill(0);
const group=(q)=>Array.from(document.querySelectorAll(q)),shots=group('#scene img'),labels=group('.switches button'),notes=group('#caption p'),caseBtns=group('.cases button'),zoom=$('zoom'),large=zoom.querySelector('img');
let slide=0;
function appear(el){if(!paused)el.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})}
function showShot(n){
slide=(n+shots.length)%shots.length;
shots.forEach((el,i)=>{notes[i].hidden=el.hidden=i!==slide;labels[i].setAttribute('aria-pressed',String(i===slide))});
$('count').textContent='0'+(slide+1)+' / 05';appear(shots[slide]);
if(zoom.open){zoom.classList.remove('big');large.src=shots[slide].src;large.alt=shots[slide].alt;zoom.scrollTo(0,0)}
}
labels.forEach((el,i)=>el.onclick=()=>showShot(i));
$('next').onclick=()=>showShot(slide+1);$('prev').onclick=()=>showShot(slide-1);
$('scene').onclick=()=>{zoom.showModal();showShot(slide)};
large.onclick=()=>zoom.classList.toggle('big');
$('dismiss').onclick=()=>zoom.close();zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
document.addEventListener('keydown',e=>{if(zoom.open||e.target.closest('.show')){if(e.key==='ArrowRight')showShot(slide+1);if(e.key==='ArrowLeft')showShot(slide-1)}});
let startTouch;
$('scene').addEventListener('touchstart',e=>startTouch=e.touches[0].clientX,{passive:true});
$('scene').addEventListener('touchend',e=>{let dx=startTouch-e.changedTouches[0].clientX;if(Math.abs(dx)>50)showShot(slide+(ar?-1:1)*Math.sign(dx))},{passive:true});
caseBtns.forEach((el,i)=>el.onclick=()=>{caseBtns.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));$('case'+j).hidden=i!==j});appear($('case'+i))});
const line=document.querySelector('#journey ol'),glows=group('#about,#field,#certs');
let pending=false;
function paintProgress(){
pending=false;const box=line.getBoundingClientRect(),clamp=n=>Math.max(0,Math.min(1,n));
$('progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight))+')';
line.style.setProperty('--fill',paused?1:clamp((innerHeight*.87-box.top)/(box.height*.75)));
glows.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.style.setProperty('--glow',paused?'75%':(30+50*(innerHeight-r.top)/(innerHeight+r.height))+'%')})
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(paintProgress)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);new ResizeObserver(schedule).observe(document.body);play.addEventListener('click',schedule);schedule();
