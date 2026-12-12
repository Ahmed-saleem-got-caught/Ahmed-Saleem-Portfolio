
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

const svgURI=x=>'data:image/svg+xml,'+encodeURIComponent(x);
function vaultArt(){let k='';for(let i=0;i<72;i++){const a=i/72*6.2832,r=i%6?122:134;k+=`<line x1="${(320+Math.cos(a)*108).toFixed(1)}" y1="${(160+Math.sin(a)*108).toFixed(1)}" x2="${(320+Math.cos(a)*r).toFixed(1)}" y2="${(160+Math.sin(a)*r).toFixed(1)}"/>`}
 return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#0b0b0f"/><g fill="none" stroke="#fff" stroke-opacity=".55"><circle cx="320" cy="160" r="148" stroke-opacity=".18"/><circle cx="320" cy="160" r="96"/><circle cx="320" cy="160" r="70" stroke-dasharray="3 7"/><g stroke-opacity=".7">${k}</g><path d="M320 112a48 48 0 0 1 48 48" stroke-width="4" stroke-opacity=".95"/></g><rect x="296" y="150" width="48" height="38" rx="6" fill="#fff"/><path d="M306 150v-12a14 14 0 0 1 28 0v12" fill="none" stroke="#fff" stroke-width="5"/><circle cx="320" cy="166" r="5" fill="#0b0b0f"/><rect x="318" y="168" width="4" height="12" fill="#0b0b0f"/></svg>`)}
function ghostArt(){const M='GHOSTKEYABCDFILMNPQRUVWXZ';let g='';for(let i=0;i<25;i++){const x=60+(i%5)*42,y=50+Math.floor(i/5)*42,hit=i===1||i===7,ring=i===2||i===6;
 g+=`<rect x="${x}" y="${y}" width="36" height="36" rx="4" fill="${hit?'#fff':'none'}" stroke="#fff" stroke-opacity="${hit||ring?.9:.25}"/><text x="${x+18}" y="${y+24}" text-anchor="middle" font-family="monospace" font-size="18" fill="${hit?'#0b0b0f':'#fff'}" fill-opacity="${hit?1:.8}">${M[i]}</text>`}
 return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#0b0b0f"/>${g}<g font-family="monospace" fill="#fff"><text x="340" y="92" font-size="13" fill-opacity=".5">CAESAR +3</text><text x="340" y="126" font-size="26">HELLO</text><text x="340" y="160" font-size="26" fill-opacity=".55">KHOOR</text><text x="340" y="204" font-size="13" fill-opacity=".5">MIRROR · VIGENÈRE · PLAYFAIR</text></g></svg>`)}

/* ====== EDIT YOUR CONTENT HERE ======
   t = title, d = subtitle, h = colour hue (0-360). Add img:'url' to use a real image. */
const DATA={
 landing:[{t:'Digital Inheritance Vault',d:'Zero-knowledge · E2E encryption',h:210,g:['Zero-knowledge','End-to-end encryption','Dead-man’s switch'],img:vaultArt(),x:'A zero-knowledge digital legacy vault. Everything is protected with end-to-end encryption, and an automated dead-man’s-switch check confirms when it is time to pass assets on securely.'},{t:'Ghost Key',d:'Classical ciphers · Browser',h:300,g:['Caesar','Mirror','Vigenère','Playfair','Runs in browser'],img:ghostArt(),x:'A browser-based cipher toolkit. Encrypt and decrypt messages with four classical ciphers—Caesar, Mirror, Vigenère and Playfair—with nothing to install.'}],
 works:[{t:'Linux',d:'Systems & hardening',h:200},{t:'C++',d:'Programming',h:280},{t:'Networking',d:'How systems talk',h:25},{t:'Cyber Forensics',d:'Digging for evidence',h:150},{t:'Penetration Testing',d:'Documented tests',h:330},{t:'Home Labs',d:'Hands-on builds',h:60},{t:'Security Research',d:'Learning in public',h:250}]
};
const cardHTML=p=>`<i class="art" style="--h:${p.h};${p.img?`background-image:url('${p.img}')`:''}"></i><b>${p.t}</b><small>${p.d}</small>`;

/* preloader */
const blob=$('#blob');let pdone=false;
(function pre(now){const t=now/1000;let d='';for(let i=0;i<=96;i++){const a=i/96*Math.PI*2,r=84+9*Math.sin(3*a+t*2.2)+6*Math.sin(5*a-t*3);d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}blob.setAttribute('d',d+'Z');if(!pdone)requestAnimationFrame(pre)})(0);
setTimeout(()=>{$('#pre').classList.add('out');document.body.classList.add('ready');setTimeout(()=>{pdone=true;$('#pre').remove()},1100)},RM?0:3000);


/* experience + marquee + talk */
$('#tk').innerHTML='Have an idea? Let’s build something extraordinary.'.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join('');

/* featured carousel (curved 3D) */
const rail=$('#rail');let tab='landing',pos=2,tgt=2,cards=[];
function build(){rail.innerHTML='';cards=DATA[tab].map((p,i)=>{const c=document.createElement('div');c.className='card';c.innerHTML=cardHTML(p);c.onclick=()=>{tgt=i;cap()};c.onpointermove=e=>{const r=c.getBoundingClientRect();c._ty=((e.clientX-r.left)/r.width-.5)*14;c._tx=-((e.clientY-r.top)/r.height-.5)*14};c.onpointerleave=()=>{c._tx=c._ty=0};rail.append(c);return c});pos=tgt=Math.floor((cards.length-1)/2);cap()}
function cap(){const p=DATA[tab][Math.round(tgt)];$('#cap').innerHTML=`<b>${p.t}</b><span>${p.x||p.d}</span>${p.g?`<div class="ptags">${p.g.map(t=>`<i>${t}</i>`).join('')}</div><a class="plink" href="https://github.com/Ahmed-saleem-got-caught" target="_blank" rel="noopener">More on GitHub ↗</a>`:''}`}
function go(n){tgt=clamp(Math.round(tgt)+n,0,cards.length-1);cap()}
function layCarousel(){pos+=(tgt-pos)*.1;const w=cards[0].offsetWidth;cards.forEach((c,i)=>{const d=i-pos,a=Math.min(Math.abs(d),3);c._x=(c._x||0)+((c._tx||0)-(c._x||0))*.15;c._y=(c._y||0)+((c._ty||0)-(c._y||0))*.15;c.style.transform=`translate3d(${d*w*.8}px,0,${-a*70}px) rotateY(${-clamp(d,-1.4,1.4)*34+c._y}deg) rotateX(${c._x}deg) scale(${1-a*.06})`;c.style.opacity=1-a*.22;c.style.zIndex=10-Math.round(Math.abs(d))})}
$$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));build()});
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
const st=$('#stage');let dx0=null,t0=0;
st.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
st.addEventListener('pointerdown',e=>{dx0=e.clientX;t0=tgt;st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(dx0!==null)tgt=clamp(t0-(e.clientX-dx0)/(cards[0].offsetWidth*.6),0,cards.length-1)});
st.addEventListener('pointerup',()=>{if(dx0!==null){tgt=Math.round(tgt);dx0=null;cap()}});
build();

/* works ring */
const wk=DATA.works,n=wk.length,step=360/n,R=110/Math.tan(Math.PI/n)+60,spin=$('#spin'),list=$('#list');
let ang=0,tg=0,act=0,hold=false;
wk.forEach((p,i)=>{const c=document.createElement('div');c.className='card';c.innerHTML=cardHTML(p);c.style.transform=`rotateY(${i*step}deg) translateZ(${R}px)`;c.onclick=()=>sel(i);spin.append(c);
 const li=document.createElement('li');li.innerHTML=`<button>${p.t}</button>`;li.firstChild.onclick=()=>sel(i);list.append(li)});
list.insertAdjacentHTML('afterbegin','<h3>Index</h3>');
function sel(i){act=i;tg+=((i*step-tg)%360+540)%360-180;$$('button',list).forEach((b,j)=>b.toggleAttribute('aria-current',j===i))}
sel(0);list.onmouseenter=()=>hold=true;list.onmouseleave=()=>hold=false;
if(!RM)setInterval(()=>{if(!hold&&document.visibilityState==='visible')sel((act+1)%n)},3200);
const rw=$('#ringw'),fit=()=>rw.style.scale=Math.min(1,innerWidth/820);fit();addEventListener('resize',fit);

/* graphics: network (intro) + procedural mountains (beyond) */
const nc=$('#net'),ng=nc.getContext('2d');let NW,NH,nodes=[],nvis=false,px=-999,py=-999;
function nrs(){NW=nc.width=nc.offsetWidth;NH=nc.height=nc.offsetHeight;nodes=Array.from({length:Math.min(90,NW*NH/14000|0)},()=>({x:Math.random()*NW,y:Math.random()*NH,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
nrs();addEventListener('resize',nrs);new IntersectionObserver(e=>nvis=e[0].isIntersecting).observe(nc);
nc.parentNode.addEventListener('pointermove',e=>{const r=nc.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top});
function net(){ng.clearRect(0,0,NW,NH);for(const a of nodes){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>NW)a.vx*=-1;if(a.y<0||a.y>NH)a.vy*=-1;const dx=a.x-px,dy=a.y-py,d=Math.hypot(dx,dy);if(d<140&&d>0){a.x+=dx/d*1.2;a.y+=dy/d*1.2}}
 ng.lineWidth=1;for(let i=0;i<nodes.length;i++){const a=nodes[i];ng.fillStyle='#17171a';ng.fillRect(a.x-1.5,a.y-1.5,3,3);
  for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<150){ng.strokeStyle=`rgba(23,23,26,${(1-d/150)*.35})`;ng.beginPath();ng.moveTo(a.x,a.y);ng.lineTo(b.x,b.y);ng.stroke()}}
  const m=Math.hypot(a.x-px,a.y-py);if(m<190){ng.strokeStyle=`rgba(23,23,26,${(1-m/190)*.7})`;ng.beginPath();ng.moveTo(a.x,a.y);ng.lineTo(px,py);ng.stroke()}}}
const mc=$('#mtn'),mg=mc.getContext('2d');let MW,MH,stars=[],mvis=false,sp=0,mx=0;
function mrs(){MW=mc.width=mc.offsetWidth;MH=mc.height=mc.offsetHeight;stars=Array.from({length:170},()=>({x:Math.random()*MW,y:Math.random()*MH*.6,r:Math.random()*1.3+.3,p:Math.random()*9}))}
mrs();addEventListener('resize',mrs);new IntersectionObserver(e=>mvis=e[0].isIntersecting).observe(mc);
const LY=[{b:.5,a:.2,f:.0042,s:1,c:'#3d3d42',v:.02},{b:.62,a:.17,f:.0058,s:2.3,c:'#2a2a2e',v:.04},{b:.75,a:.15,f:.0075,s:4.1,c:'#18181b',v:.07},{b:.9,a:.12,f:.01,s:6.2,c:'#060608',v:.11}];
const ridge=(x,l,o)=>{const u=(x+o)*l.f+l.s;return MH*(l.b-l.a*(.55*(1-Math.abs(Math.sin(u)))+.3*(1-Math.abs(Math.sin(u*2.3+1)))+.15*Math.sin(u*5.1)))};
function mtn(){const t=RM?0:performance.now()/1000;mg.clearRect(0,0,MW,MH);
 mg.fillStyle='#fff';for(const s of stars){mg.globalAlpha=.3+.7*Math.abs(Math.sin(t*.8+s.p));mg.fillRect(s.x+mx*12,s.y,s.r*1.3,s.r*1.3)}mg.globalAlpha=1;
 LY.forEach((l,k)=>{const o=t*8*(k+1)+sp*MW*l.v*4+mx*MW*l.v*.5;mg.beginPath();mg.moveTo(0,MH);const pts=[];for(let x=0;x<=MW+6;x+=6){const y=ridge(x,l,o);pts.push([x,y]);mg.lineTo(x,y)}mg.lineTo(MW,MH);mg.closePath();mg.fillStyle=l.c;mg.fill();
  mg.strokeStyle=`rgba(255,255,255,${.24-k*.05})`;mg.beginPath();pts.forEach((q,i)=>i?mg.lineTo(q[0],q[1]):mg.moveTo(q[0],q[1]));mg.stroke();
  const f0=MH*(l.b-.14),fg=mg.createLinearGradient(0,f0,0,f0+MH*.2);fg.addColorStop(0,'rgba(190,190,205,0)');fg.addColorStop(.6,`rgba(190,190,205,${.09+Math.sin(t*.4+k)*.03})`);fg.addColorStop(1,'rgba(190,190,205,0)');mg.fillStyle=fg;mg.fillRect(0,f0,MW,MH*.2)});
 mg.fillStyle='#030304';[[.03,.55],[.09,.38],[.15,.27],[.995,.4],[.95,.3]].forEach(([q,ph],i)=>{const x=MW*q+Math.sin(t*.9+i)*3,h=MH*ph*.8,w=h*.26;for(let j=0;j<5;j++){const ty=MH-h+j*h*.16,hw=w*(.3+j*.18);mg.beginPath();mg.moveTo(x,ty);mg.lineTo(x-hw,ty+h*.34);mg.lineTo(x+hw,ty+h*.34);mg.fill()}mg.fillRect(x-3,MH-h*.1,6,h*.1)})}
/* smoke (WebGL fbm) */
const sm=$('#smoke'),gl=sm.getContext('webgl',{antialias:false}),SU={};
if(gl){const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision mediump float;uniform vec2 r,m;uniform float t,k;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
 vec2 q=vec2(fbm(p*1.7+vec2(0.,t*.04)),fbm(p*1.7+vec2(5.2,1.3)-t*.03));
 float s=fbm(p*1.5+2.2*q+m*.3);
 vec2 d=p-vec2(.62,.75);float ang=atan(d.y,d.x);
 float cone=smoothstep(.95,.0,abs(ang+2.1));
 float rays=pow(.5+.5*sin(ang*34.+q.x*5.+t*.15),2.)*cone*smoothstep(1.7,.0,length(d));
 float glow=smoothstep(1.2,.0,length(d))*.3;
 float c=s*s*1.2*(.55+.45*q.y)+rays*.45+glow*(.6+.4*s);
 c*=1.-dot(u-.5,u-.5)*1.4;c+=(h(gl_FragCoord.xy+t)-.5)*.035;
 gl_FragColor=vec4(vec3(clamp(c*k,0.,1.)),1.);}`;
 const mk=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o},pg=gl.createProgram();
 gl.attachShader(pg,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pg,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pg,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 ['r','t','m','k'].forEach(n=>SU[n]=gl.getUniformLocation(pg,n))}
function ssz(){if(!gl)return;const f=innerWidth<700?.5:.45;sm.width=innerWidth*f|0;sm.height=innerHeight*f|0;gl.viewport(0,0,sm.width,sm.height)}
ssz();addEventListener('resize',ssz);let sk=1;
function smoke(){if(!gl)return;sk+=((scrollY<innerHeight*.6?1:.5)-sk)*.05;gl.uniform2f(SU.r,sm.width,sm.height);gl.uniform1f(SU.t,RM?20:performance.now()/1000);gl.uniform2f(SU.m,mx,0);gl.uniform1f(SU.k,sk);gl.drawArrays(gl.TRIANGLES,0,3)}
/* floating shards over the hero */
const sc=$('#shards'),sg=sc.getContext('2d');let SW,SH,shs=[],hvis=true;
function srs(){SW=sc.width=sc.offsetWidth;SH=sc.height=sc.offsetHeight;const R0=Math.max(SW*.22,SH*.3);shs=Array.from({length:SW<700?11:22},()=>{const a=Math.random()*6.283,rad=R0*(1+Math.random()*.9),nn=Math.random()<.5?3:4;return{x:SW/2+Math.cos(a)*rad*1.2,y:SH*.48+Math.sin(a)*rad*.75,s:8+Math.random()*Math.random()*66,r:Math.random()*6,vr:(Math.random()-.5)*.012,f:Math.random()*6.28,z:.3+Math.random()*.9,v:Array.from({length:nn},()=>.6+Math.random()*.5)}})}
srs();addEventListener('resize',srs);new IntersectionObserver(e=>hvis=e[0].isIntersecting).observe($('#hero'));
function shards(){const t=performance.now()/1000;sg.clearRect(0,0,SW,SH);for(const o of shs){sg.save();sg.translate(o.x+Math.sin(t*.3+o.f)*14+mx*70*o.z,o.y+Math.cos(t*.25+o.f)*18-scrollY*.12*o.z);sg.rotate(o.r+t*o.vr*30);sg.scale(.35+.65*Math.abs(Math.cos(t*.4+o.f)),1);
 const g=sg.createLinearGradient(-o.s,-o.s,o.s,o.s);g.addColorStop(0,'#f4f4f4');g.addColorStop(1,'#2b2b2e');sg.globalAlpha=.4+.45*o.z;sg.fillStyle=g;sg.beginPath();
 o.v.forEach((q,i)=>{const a=i/o.v.length*6.283,x=Math.cos(a)*o.s*q,y=Math.sin(a)*o.s*q;i?sg.lineTo(x,y):sg.moveTo(x,y)});sg.closePath();sg.fill();sg.strokeStyle='rgba(255,255,255,.55)';sg.stroke();sg.restore()}}
/* cursor ring + portal figure */
const cu=$('#cur');let cx2=0,cy2=0,tx=0,ty=0,big=false;
if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});document.addEventListener('pointerover',e=>big=!!e.target.closest('a,button,.card'))}else{cu.remove();$('#glow').remove()}
const cg=$('#glow');function cursor(){if(!cu.isConnected)return;cx2+=(tx-cx2)*.18;cy2+=(ty-cy2)*.18;if(cg)cg.style.transform=`translate(${cx2}px,${cy2}px)`;cu.style.transform=`translate(${cx2}px,${cy2}px) scale(${big?2.2:1})`}
/* counters, clock, timeline, progress, form, toast, magnetic */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const to=+e.target.dataset.to,suf=e.target.dataset.suf||'',t0=performance.now(),dur=RM?1:1600;(function f(now){const k=clamp((now-t0)/dur);e.target.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('.cnt').forEach(e=>cio.observe(e));
const clk=$('#clk'),tf=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Karachi'});
const tick2=()=>clk.textContent=tf.format(new Date())+' PKT';tick2();setInterval(tick2,30000);
const tlw=$('.tlw'),tis=$$('.ti'),spw=$('.sp'),fsec=$('#featured');
const pgl=$$('.pg a'),pgs=pgl.map(a=>$(a.getAttribute('href')));
function extra(){const vh=innerHeight;
 let k=-1;pgs.forEach((e,i)=>{if(e.getBoundingClientRect().top<vh*.5)k=i});pgl.forEach((a,i)=>a.classList.toggle('on',i===k));
 const r=tlw.getBoundingClientRect();tlw.style.setProperty('--p',clamp((vh*.62-r.top)/r.height).toFixed(4));
 tis.forEach(t=>t.classList.toggle('on',$('.dot',t).getBoundingClientRect().top<vh*.62));
 const f=fsec.getBoundingClientRect();spw.style.setProperty('--p',clamp((vh*.85-f.top)/(f.height*.9)).toFixed(4))}
const toast=$('#toast');let tt;
function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),3200)}
const MAIL='ahmed.saleem.2781@gmail.com';
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(MAIL)}catch(_){const t=document.createElement('textarea');t.value=MAIL;document.body.append(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}say('Email copied: '+MAIL)};
$('#cf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,n=f.n.value.trim(),em=f.e.value.trim(),m=f.m.value.trim();
 if(!n||!/^\S+@\S+\.\S+$/.test(em)||!m){say('Add your name, a valid email and a message first.');return}
 location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\n— '+n+' ('+em+')');
 say('Message ready. Opening your email app…');f.reset()});
if(matchMedia('(pointer:fine)').matches&&!RM)$$('.mag').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.28}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.25});$$('.rvs').forEach(e=>io.observe(e));
/* main loop */
const sil=$('.sil'),bw=$('.bw'),bd=$('#beyond');
addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5);
(function tick(){const vh=innerHeight;
 sil.style.transform=`perspective(900px) translate(calc(-50% + ${mx*22}px),${scrollY*.1}px) rotateY(${mx*8}deg)`;
 const r=bd.getBoundingClientRect();sp=clamp((vh-r.top)/(vh+r.height))-.5;bw.style.transform=`translateY(${-sp*140}px)`;
 if(nvis&&!RM)net();if(mvis)mtn();if(hvis&&!RM)shards();smoke();cursor();
extra();layCarousel();ang+=(tg-ang)*.07;spin.style.transform=`rotateY(${-ang}deg)`;
 requestAnimationFrame(tick)})();

/* v5 */
(()=>{const bar=$('#bar'),tp=$('#top'),links=$$('nav a'),secs=links.map(a=>$(a.getAttribute('href')));
function f(){const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?clamp(scrollY/h):0})`;tp.classList.toggle('show',scrollY>innerHeight*.9);let k=-1;secs.forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight*.5)k=i});links.forEach((a,i)=>a.classList.toggle('on',i===k))}
addEventListener('scroll',f,{passive:true});f();tp.onclick=()=>scrollTo({top:0});
$$('.bc').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}))})();
