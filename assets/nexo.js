
(()=>{
const pdf="assets/Hisham_Alkathiri_CV.pdf";
const box=$('assistant'),stage=$('stage'),go=$('go'),q=$('query'),topics=$('topics');
function download(a){a.href=pdf;a.download='Hisham_Alkathiri_CV.pdf'}
group('.download').forEach(download);
const items=[
['Who is Hisham?','من هو هشام؟',/hisham|about|introduce|who|هشام|عرف|نبذ|مين/,'Hisham Mousa Alkathiri studies Applied Computer Science at King Saud University in Riyadh. He expects to graduate in January 2027.','هشام موسى الكثيري طالب علوم الحاسب التطبيقي بجامعة الملك سعود في الرياض. يتوقع تخرجه في يناير 2027.','#profile','Recruiter overview','ملخص التوظيف'],
['Experience','الخبرة',/intern|experience|diriyah|training|\bwork\b|job|خبر|درعي|تدريب|عمل|وظيف/,'At Diriyah Company, Hisham surveyed Wi-Fi across five buildings, supported a data center move and investigated connectivity and firewall issues.','في شركة الدرعية، أجرى هشام مسحًا لاسلكيًا لخمسة مبانٍ وشارك في نقل مركز بيانات وتشخيص مشكلات الاتصال وجدار الحماية.','#field','Explore fieldwork','استعرض الخبرات'],
['Projects','المشاريع',/nmpas|project|capstone|مشروع|مشاريع|pingy|بينقي/,'Hisham co-developed NMPAS with his capstone team. It monitors network health, displays trends and generates alerts. He also evaluated machine learning models.','شارك هشام فريق تخرجه في بناء NMPAS لمتابعة أداء الشبكة وعرض المؤشرات والتنبيهات، وقيّم نماذج تعلّم الآلة.','#work','Explore NMPAS','استكشف المشروع'],
['Credentials','الشهادات',/cert|ccna|junos|jncia|شهاد|سيسكو|جونيب/,'Hisham holds Cisco CCNA and Juniper JNCIA-Junos. Each credential has its own verification link.','يحمل هشام شهادتَي CCNA من سيسكو وJNCIA-Junos من جونيبر. لكل شهادة رابط تحقق مستقل.','#certs','Verify credentials','تحقّق من الشهادات'],
['Skills','المهارات',/skill|python|network|secur|data|software|برمج|مهار|امن|شبك|بيان/,'His fieldwork covers networking, infrastructure and firewall troubleshooting. He used Python, SQLite and machine learning in his capstone.','تشمل خبرته الميدانية الشبكات والبنية التحتية وتشخيص مشكلات جدران الحماية. استخدم بايثون وSQLite وتعلّم الآلة في مشروع التخرج.','#skills','View skills','خريطة المهارات'],
['Contact','التواصل',/contact|linkedin|mail|reach|connect|تواصل|بريد|ايميل|لينكد/,'Reach Hisham at hishamalkathiri1@gmail.com or use the LinkedIn link in the footer.','تقدر تراسل هشام على hishamalkathiri1@gmail.com أو عبر رابط لينكدإن أسفل الصفحة.','mailto:hishamalkathiri1@gmail.com','Email Hisham','راسل هشام'],
['CV','السيرة',/\bcv\b|resume|résumé|سير|سي في/,'Download Hisham’s one-page English CV as a PDF.','حمّل سيرة هشام باللغة الإنجليزية بصيغة PDF في صفحة واحدة.','cv','Download CV','تحميل السيرة'],
['Education','التعليم',/university|college|ksu|major|المؤهل|بكالوريوس|graduat|education|studied|تخرج|تخصص|جامع|دراس|تعليم|يدرس|درس/,'King Saud University · Applied Computer Science · Expected graduation January 2027.','جامعة الملك سعود · علوم الحاسب التطبيقي · التخرج المتوقع في يناير 2027.','#education','View education','استعرض التعليم']
];
let opening=null;let pick=-1,bot,reactAt=0;
function answer(i){
 pick=i;reactAt=performance.now();bot?.joy();
 const item=items[i];go.hidden=!item;go.removeAttribute('download');go.removeAttribute('href');
 $('answer').textContent=item?item[ar?4:3]:i===-1?(ar?'هلا، أنا NEXO. وش تحب تعرف عن هشام؟':'Hi, I’m NEXO. What would you like to know about Hisham?'):(ar?'ما عندي إجابة مؤكدة. اختر موضوعًا أو تواصل مع هشام مباشرة.':'I don’t have that information. Choose a topic or contact Hisham directly.');
 if(item){if(item[5]==='cv')download(go);else go.href=item[5];go.textContent=item[ar?7:6]+(ar?' ←':' →')}
}
function localize(){
 $('nlang').textContent=ar?'English':'العربية';q.placeholder=ar?'مثلاً، وش تخصصه؟':'What did he study?';topics.replaceChildren();
 items.forEach((it,i)=>{let b=document.createElement('button');b.textContent=it[+ar];b.onclick=()=>answer(i);topics.append(b)});answer(pick)
}
$('question').onsubmit=e=>{e.preventDefault();const term=q.value.toLowerCase().replace(/[إأآ]/g,'ا');answer([6,5,3,2,7,1,4,0].find(i=>items[i][2].test(term)||i===7&&/study|studies|degree/.test(term))??-2);q.value=''};
$('nlang').onclick=()=>lang.click();lang.addEventListener('click',localize);
$('nclose').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box&&(e.clientX<box.offsetLeft||e.clientX>box.offsetLeft+box.offsetWidth||e.clientY<box.offsetTop||e.clientY>box.offsetTop+box.offsetHeight))box.close()};
go.onclick=()=>box.close();
group('.ask').forEach(el=>el.onclick=()=>{pick=-1;localize();box.showModal();box.scrollTop=0;

bot?.start()});
box.onclose=()=>{bot?.start();q.value='';go.removeAttribute('href')};
function createBot(){
// Compact parametric meshes for the original NEXO model. Each vertex stores its joint index.
function makeRenderer(view){
let px=0,py=0,waveAt=0,hand=1,last=0,paused=false,small=false,dialog=false,wideView=true,ar=false,opening=null,reactAt=0,timer,active=false;
const gl=view.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
if(!gl)throw Error('WebGL unavailable');
const program=gl.createProgram();
function shader(kind,code){
 const s=gl.createShader(kind);gl.shaderSource(s,code);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
 gl.attachShader(program,s)
}
shader(gl.VERTEX_SHADER,`
attribute vec3 p,n;attribute float mat,joint;
uniform mat4 model[7];
varying vec3 N,P;varying float M;
void main(){
 mat4 m=model[int(joint)];
 P=(m*vec4(p,1.)).xyz;N=mat3(m)*n;M=mat;
 float d=6.6-P.z;
 gl_Position=vec4(P.x*2.657,P.y*3.172,d*1.01-.3,d);
}`);
shader(gl.FRAGMENT_SHADER,`
precision mediump float;
varying vec3 N,P;varying float M;
void main(){
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,6.6)-P);
 vec3 L=normalize(vec3(-.55,.86,.70));
 float key=max(0.,dot(n,L));
 float edge=pow(1.-max(0.,dot(n,v)),2.);
 float rimL=max(0.,dot(n,normalize(vec3(-1.,.32,-.6))));
 float rimR=max(0.,dot(n,normalize(vec3(1.,0.,-.58))));
 vec3 spec=vec3(.54,.64,.84)*pow(max(0.,dot(n,normalize(v+L))),54.);
 vec3 blue=vec3(.18,.89,1.),purple=vec3(.58,.32,1.);
 vec3 rim=blue*rimL+purple*rimR;
 vec3 color;
 if(M<.5){
 color=vec3(.47,.54,.73)*(.87+.22*n.y+.91*key)+spec+rim*.85+edge*.18;
 }else if(M<2.5){
 color=(M<1.5?vec3(.05,.085,.16):vec3(.011,.024,.068))*(.75+key)+spec*.32+edge*vec3(.24,.29,.52)+rim*.62;
 }else color=M<3.5?vec3(.49,.98,1.):vec3(.69,.59,1.);
 gl_FragColor=vec4(color,1.);
}`);
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);
const vertices=[],ids=[],tau=Math.PI*2, shell=0,ink=1,glass=2,cyan=3,iris=4;
function joint(id,x=0,y=0,z=0){return {id,position:{x,y,z},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1}}}
const body=joint(0),head=joint(1,0,.57),arms=[],eyes=[],smileMesh=joint(6);
function grid(parent,material,u,v,at){
 const start=vertices.length/8;
 for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
  vertices.push(...at(i/u,j/v),material,parent.id);
  if(i<u&&j<v){const a=start+i*(v+1)+j,b=a+v+1;ids.push(a,b,a+1,a+1,b,b+1)}
 }
}
function block(parent,material,x,y,z,w,h,d,r){
 const half=[w/2,h/2,d/2],o=[x,y,z],seg=r>.25?9:5;
 r=Math.min(...half,r);
 for(let axis=0;axis<3;axis++)for(const sign of [-1,1])grid(parent,material,seg,seg,(u,v)=>{
  const i=(axis+1)%3,j=(axis+2)%3,p=[0,0,0];
  p[axis]=half[axis]*sign;
  function axisPos(k,a){return Math.sign(a-.5)*(half[k]-r+r*(Math.abs(2*a-1)*seg-1)/(seg-1))}
  p[i]=axisPos(i,u);p[j]=axisPos(j,v);
  const core=p.map((a,k)=>Math.sign(a)*Math.min(Math.abs(a),half[k]-r)),n=p.map((a,k)=>a-core[k]),len=Math.hypot(...n);
  return [...core.map((a,k)=>o[k]+a+r*n[k]/len),...n.map(a=>a/len)]
 })
}
function tube(parent,mat,path,width,steps,baseZ){
 grid(parent,mat,steps,6,(u,v)=>{
  const [x,y]=path(u),a=path(u-.001),b=path(u+.001),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),cx=Math.sin(ang)*Math.cos(v*tau),cy=-Math.cos(ang)*Math.cos(v*tau),cz=Math.sin(v*tau);
  return [x+width*cx,y+width*cy,baseZ+width*cz,cx,cy,cz]
 })
}
block(head,shell,0,0,0,2.32,1.53,1.45,.63);
block(head,ink,0,0,.39,2.14,1.34,.84,.41);
block(head,glass,0,0,.54,1.99,1.19,.62,.305);

for(let k of [-1,1]){
 block(head,ink,k*1.11,.01,-.05,.35,.74,.7,.17);
 block(head,k<0?cyan:iris,k*1.26,.01,-.05,.09,.42,.34,.04);
 const eye=joint(4+eyes.length,k*.405,.035,.86);eyes.push(eye);block(eye,cyan,0,0,0,.17,.375,.06,.03);
 const arm=joint(2+arms.length,k*.695,-.6,0);
 block(arm,ink,0,-.04,0,.32,.32,.36,.15);
 block(arm,shell,0,-.36,0,.36,.75,.5,.18);
 block(arm,cyan,0,-.49,.247,.18,.035,.022,.01);
 arms.push(arm)
}
tube(smileMesh,cyan,u=>[.26*u-.13,-.17-.24*u*(1-u)],.021,14,.86);
block(body,ink,0,-.36,0,.65,.54,.68,.2);
block(body,shell,0,-.9,0,1.27,1.12,1.02,.45);
block(body,ink,0,-.9,.405,.78,.76,.32,.16);
for(let j=0;j<3;j++)tube(body,j===1?iris:cyan,u=>{
 const a=u*tau,r=.234+.055*Math.cos(3*a+j*tau/3)+.02*Math.sin(2*a-j*tau/3);
 return [r*Math.cos(a-.48),r*Math.sin(a-.48)-.9]
},.015,48,.571);
block(body,cyan,0,-.9,.58,.128,.128,.128,.064);
grid(body,cyan,32,6,(u,v)=>{
 const r=.33+.028*Math.cos(v*tau),a=tau*u;
 return [r*Math.cos(a),-1.46+.028*Math.sin(v*tau),r*Math.sin(a),0,1,0]
});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
for(const [name,count,offset] of [['p',3,0],['n',3,12],['mat',1,24],['joint',1,28]]){
 const id=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,count,gl.FLOAT,false,32,offset)
}
const indexCount=ids.length;
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ids),gl.STATIC_DRAW);ids.length=vertices.length=0;
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
const models=new Float32Array(112),uniform=gl.getUniformLocation(program,'model[0]');
function pose(part,parent){
 const {x,y,z}=part.rotation,a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z),s=part.scale,p=part.position;
 const l=[c*e*s.x,(a*f+b*d*e)*s.x,(b*f-a*d*e)*s.x,0,-c*f*s.y,(a*e-b*d*f)*s.y,(b*e+a*d*f)*s.y,0,d*s.z,-b*c*s.z,a*c*s.z,0,p.x,p.y,p.z,1];
 const to=part.id*16;
 if(!parent){models.set(l,to);return}
 const from=parent.id*16;
 for(let col=0;col<16;col+=4)for(let row=0;row<4;row++){
  let val=0;for(let k=0;k<4;k++)val+=models[from+4*k+row]*l[col+k];
  models[to+col+row]=val
 }
}
function renderBot(){
 const mini=small,wide=wideView;
 const width=mini?144:wide?408:300;
 if(view.width!==width){view.width=width;view.height=Math.round(width*352/420);gl.viewport(0,0,width,view.height)}
 pose(body);pose(head,body);pose(smileMesh,head);
 for(const arm of arms)pose(arm,body);
 for(const eye of eyes)pose(eye,head);
 gl.uniformMatrix4fv(uniform,false,models);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,indexCount,gl.UNSIGNED_SHORT,0)
}
function tick(now){
 {
 const t=paused?0:now*.001;
 if(!paused&&!small&&now-waveAt>24000&&!dialog){waveAt=now;hand=ar?0:1}
 const elapsed=(now-waveAt)/1000;
 const greet=paused||elapsed<0||elapsed>2.15?0:Math.min(1,elapsed/.42,(2.15-elapsed)/.42);
 const lean=opening?.lean||0;const lift=opening?0:.5-.5*Math.cos(greet*Math.PI);
 const joy=paused?0:Math.max(0,1-(now-reactAt)/1100);smileMesh.scale.y=1+joy*.32;smileMesh.scale.x=1+joy*.28;smileMesh.position.y=joy*.052;const blink=paused?1:1-.94*Math.pow(Math.max(0,Math.cos(t*1.77)),90);
 const follow=paused?1:1-Math.exp(-6*Math.min(.07,(now-last)/1000));
 const dx=paused?0:opening?-opening.dir*lean:px,dy=paused?0:opening?lean*.33:py;
 head.position.y=.57-.055*joy*Math.sin(joy*Math.PI*2);body.position.y=.035+.125*(1-lean)*Math.sin(t*1.62);body.rotation.y+=(dx*.09-body.rotation.y)*follow;
 head.rotation.y+=(dx*.37-head.rotation.y)*follow;head.rotation.x+=(dy*.245-head.rotation.x)*follow;
 head.rotation.z=paused?0:.033*Math.sin(t)+.12*Math.exp(-Math.max(0,now-reactAt)/420)+(hand?1:-1)*lift*.10;
 eyes.forEach((o,i)=>{o.scale.y=blink;o.position.x+=(.405*(i?1:-1)+dx*.085-o.position.x)*follow;o.position.y+=(.035-dy*.065-o.position.y)*follow});
 arms.forEach((o,i)=>{
  const k=i?1:-1,f=i===hand?lift:0,press=(k===-opening?.dir)?lean:0;
  o.position.z=f*.43+press*.22;o.position.x=k*(.695+f*.18+press*.14);
  o.rotation.z=k*(.35+.07*Math.sin(t*1.6)+f*(1.72+.27*Math.sin(elapsed*11))+press*1.26);
 });
 renderBot();last=now}
 if(active&&!paused)timer=setTimeout(()=>tick(performance.now()),Math.max(4,(small?66:wideView?30:33)-(performance.now()-now)))
}
return function update(data){
 if(data.mouse){[px,py]=data.mouse;return}
 if(data.lean){opening=data.lean;return}
 if(data.wave){waveAt=performance.now()+data.delay;hand=data.ar?0:1;return}
 if(data.joy){reactAt=performance.now();return}
 if(data.dim){small=data.small;wideView=data.wide;return}
 clearTimeout(timer);active=data.active;
 if(!active)return;
 small=data.small;dialog=data.dialog;ar=data.ar;wideView=data.wide;paused=data.paused;opening=data.opening;
 last=0;tick(performance.now());
}
}

let view=document.createElement('canvas');view.setAttribute('aria-hidden','true');
let send,worker,waveAt=0,active=false;
function dimensions(){return {small:buddy.classList.contains('docked')&&!box.open,wide:innerWidth>800}}
function start(){
 active=true;
 (box.open?stage:host).replaceChildren(view);
 send({active,dialog:box.open,ar,paused,opening:opening?{lean:opening.lean,dir:opening.dir}:null,...dimensions()})
}
function fallback(){
 opening?.finish();if(worker)worker.terminate();worker=null;
 const next=view.cloneNode(false);view.replaceWith(next);view=next;
 try{send=makeRenderer(view);if(active)start()}catch{send=()=>{};view.replaceWith(backup);view=backup}
}
const backup=host.firstElementChild.cloneNode(true);
if(view.transferControlToOffscreen&&window.Worker){
 try{
 const code=makeRenderer.toString()+';let update;self.onmessage=({data})=>{if(data.view){update=makeRenderer(data.view)}else update(data)}';
 const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));worker=new Worker(url);URL.revokeObjectURL(url);
 worker.onerror=ev=>{ev.preventDefault();fallback()};
 const transfer=view.transferControlToOffscreen();worker.postMessage({view:transfer},[transfer]);send=data=>worker.postMessage(data);
 }catch{fallback()}
}else send=makeRenderer(view);
function look(e){
 if(paused||!active||opening)return;
 const rect=view.getBoundingClientRect();if(!rect.width)return;
 send({mouse:[Math.tanh((e.clientX-rect.left-rect.width/2)/(box.open?135:260)),Math.tanh((e.clientY-rect.top-rect.height*.34)/(box.open?140:220))]})
}
function wave(){const now=performance.now();if(now-waveAt>2300){waveAt=now;send({wave:true,delay:0,ar})}}
window.addEventListener('pointermove',look,{passive:true});
window.addEventListener('pointerout',e=>{if(!e.relatedTarget)send({mouse:[0,0]})});
buddy.addEventListener('pointerenter',wave);buddy.addEventListener('focus',wave);stage.addEventListener('pointerenter',wave);
return {welcome(){send({active:true,ar,paused,dialog:false,opening:null,...dimensions()});waveAt=performance.now();send({wave:true,delay:160,ar})},start,stop(){active=false;send({active:false})},push(lean,dir){send({lean:{lean,dir}})},joy(){send({joy:true})},resize(){send({dim:true,...dimensions()})}}
}
const buddy=$('buddy'),host=$('orbitBot');
function locate(){
 const actions=document.querySelector('article .actions');
 const yy=Math.min($('home').clientHeight-205,actions.offsetTop+actions.offsetHeight+175);
 if(buddy.style.getPropertyValue('--botY')!==yy+'px')buddy.style.setProperty('--botY',yy+'px');
 const mid=innerWidth<=800?yy:$('home').clientHeight*.497;
 const dock=scrollY>mid+Math.min(130,innerWidth*.09)-72;
 if(dock!==buddy.classList.contains('docked')){buddy.classList.toggle('docked',dock);bot?.resize()}
}
locate();addEventListener('scroll',locate,{passive:true});addEventListener('resize',()=>{locate();bot?.resize()});
new ResizeObserver(()=>{locate();size()}).observe(document.querySelector('article'));
lang.addEventListener('click',locate);
try{bot=createBot();bot.start()}catch(err){console.info('NEXO static mode',err.message)}
play.addEventListener('click',()=>bot?.start());
const resume=$('resume');
function brief(){resume.showModal();resume.scrollTop=0;bot?.stop()}
group('.brief').forEach(el=>el.onclick=brief);
links.querySelector('[href="#profile"]').addEventListener('click',e=>{e.preventDefault();if(links.classList.contains('open')){toggle(false);menu.focus()}brief()});
$('rlang').onclick=()=>lang.click();lang.addEventListener('click',()=>{$('rlang').textContent=ar?'English':'العربية'});
$('rclose').onclick=()=>resume.close();
resume.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]:not(.download)'))resume.close();if(e.target===resume){const r=resume.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)resume.close()}});
resume.onclose=()=>bot?.start();
zoom.addEventListener('close',()=>bot?.start());$('scene').addEventListener('click',()=>bot?.stop());
document.addEventListener('visibilitychange',()=>{if(document.hidden)bot?.stop();else if(!resume.open&&!zoom.open)bot?.start()});


function runEntry(manual=false){
 const doc=document.documentElement;
 const clearCover=()=>{doc.classList.remove('preflight');clearTimeout(window.coverLimit)};
 if(opening||paused||!bot||(!manual&&(!doc.classList.contains('preflight')||scrollY>4||location.hash))){clearCover();return}
 if(manual){window.scrollTo({top:0,behavior:'instant'});locate()}
 const art=host.querySelector('canvas');
 if(!art){clearCover();return}
 const brand=document.querySelector('#brand svg'),sign=brand.cloneNode(true),screen=document.createElement('div');
 screen.id='entry';screen.innerHTML='<div id="curtain"></div><div id="introMark"></div><div id="flight"></div><button id="skipIntro" type="button"></button>';
 const [back,mark,flight,skip]=screen.children;
 sign.querySelector('linearGradient').id='entryColors';
 sign.querySelectorAll('[stroke],[fill]').forEach(el=>['stroke','fill'].forEach(attr=>{if(el.getAttribute(attr)==='url(#orbit)')el.setAttribute(attr,'url(#entryColors)')}));
 skip.textContent=ar?'تخطّي المقدمة':'Skip intro';
 mark.append(sign);flight.append(art);document.body.append(screen);
 doc.classList.add('performing');clearCover();
 const screenW=innerWidth,screenH=innerHeight,dir=ar?-1:1;
 const scale=Math.min(screenW/750,screenH/560,1),L=Math.max(83,148*scale),R=Math.max(158,284*scale);
 const originX=screenW/2-dir*.167*R,originY=screenH*.475;
 const animations=[],events=new AbortController(),opt={signal:events.signal};
 let id,limit,done=false;
 function finish(){
  if(done)return;done=true;opening=null;cancelAnimationFrame(id);clearTimeout(limit);events.abort();
  animations.forEach(a=>a.cancel());host.replaceChildren(art);screen.remove();bot?.welcome();doc.classList.add('arrived');doc.classList.remove('performing');
  try{sessionStorage.setItem('hisham-entry-rc4','1')}catch{}
  if(manual)document.querySelector('#brand').focus({preventScroll:true});
 }
 opening={lean:0,dir,finish};limit=setTimeout(finish,3300);
 skip.onclick=finish;
 window.addEventListener('keydown',e=>{if(['Escape','Tab','PageDown','ArrowDown',' '].includes(e.key))finish()},opt);
 for(const ev of ['wheel','touchmove','pagehide','resize'])window.addEventListener(ev,finish,{signal:events.signal,passive:true});
 window.addEventListener('scroll',()=>{if(scrollY>5)finish()},opt);document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()},opt);
 const rise=(selector,delay,dist=22,duration=580)=>{if(screenW<=800&&(selector.startsWith('article')||selector==='h1')){delay+=195;duration=Math.min(duration,490)}
  const el=document.querySelector(selector);
  animations.push(el.animate([{opacity:0,translate:'0 '+dist+'px'},{opacity:1,translate:'0 0'}],{delay:delay/1.1,duration:duration/1.1,fill:'both',easing:'cubic-bezier(.16,.76,.24,1)'}))
 };
 rise('#brand b',1440,0);rise('nav',1510,-14);rise('.tools',1550,-14);rise('#home>canvas',1430,0,900);
 rise('article small',1550);rise('h1',1640,32,670);rise('article p',1770);rise('article .actions',1890);rise('aside',1980,15);rise('#invite',2280,8,380);
 const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n)},mix=(a,b,u)=>a+(b-a)*u;
 const move=(el,x,y,width,base,angle=0)=>{el.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scale('+width/base+') translate(-50%,-50%)'};
 const dst=brand.getBoundingClientRect(),end=host.getBoundingClientRect();const start=performance.now();
 function render(now){
  if(done)return;
  const t=(now-start)*1.1;
  if(t>=2680){finish();return}
  
  const appear=ease(t/320),arrive=ease((t-60)/530),push=ease((t-600)/920),release=ease((t-1070)/(screenW<=800?980:1260));
  const squeeze=ease((t-320)/245)*(1-ease((t-1030)/440));
  opening.lean=squeeze;bot?.push(squeeze,dir);
  const startSize=L*(.7+.3*appear),size=mix(startSize,dst.width,push);
  const x=mix(originX,dst.left+dst.width/2,push),y=mix(originY,dst.top+dst.height/2,push)+Math.sin(push*Math.PI)*screenH*.042;
  move(mark,x,y,size,144,dir*(-32*(1-appear)-360*push));
  mark.style.opacity=appear;
  const preW=R*(.79+.21*arrive)*(1-.33*push),rw=mix(preW,end.width,release);
  const rx=x+dir*(size*.43+preW*.31+(1-arrive)*Math.min(175,screenW*.27));
  const ry=y-preW*.103+Math.max(0,120-y)*push;
  const bx=mix(rx,end.left+end.width/2,release)+dir*Math.sin(Math.PI*release)*screenW*.08;
  const by=mix(ry,end.top+end.height/2,release)-Math.sin(Math.PI*release)*Math.min(45,screenH*.055);
  move(flight,bx,by,rw,300,dir*(-7*squeeze+7*Math.sin(release*Math.PI*2)));
  flight.style.opacity=ease((t-70)/260);
  back.style.opacity=1-ease((t-1260)/670);
  skip.style.opacity=1-ease((t-1680)/340);
  if(t>=2000)skip.hidden=true;
  id=requestAnimationFrame(render)
 }
 render(start)
}
$('replayIntro').onclick=()=>{if(paused){play.click()}runEntry(true)};
try{runEntry()}catch(e){opening?.finish();document.documentElement.classList.remove('preflight');console.warn(e)}
})();