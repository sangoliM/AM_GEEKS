(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Loader
const hideLoader=()=>$('#loader')?.classList.add('done');
addEventListener('load',()=>setTimeout(hideLoader,reduce?0:1100));
setTimeout(hideLoader,3500);

// Hero video fallback: remove if file missing or fails
const v=$('#heroVideo');
if(v){const kill=()=>v.remove();v.addEventListener('error',kill,true);v.querySelector('source').addEventListener('error',kill);
 if(reduce)kill();else v.play?.().catch(()=>{});}

// Nav: solid on scroll + mobile menu
const nav=$('#nav'),menu=$('#menu'),burger=$('#burger');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>e.key==='Escape'&&setMenu(false));
addEventListener('resize',()=>innerWidth>860&&setMenu(false));

// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.reveal,.rv').forEach(el=>io.observe(el));

// Scroll-driven: nav state, parallax, process line
const steps=$('#steps'),items=$$('li',steps),orbs=$$('.hero .orb'),heroIn=$('.hero-in');
let tick=false;
const update=()=>{
 const y=scrollY;nav.classList.toggle('solid',y>40);
 if(!reduce&&y<innerHeight*1.2){orbs.forEach((o,i)=>o.style.transform=`translateY(${y*(.12+i*.08)}px)`);heroIn.style.transform=`translateY(${y*.15}px)`;heroIn.style.opacity=Math.max(0,1-y/(innerHeight*.9))}
 const r=steps.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/r.height));
 steps.style.setProperty('--p',p.toFixed(3));
 items.forEach((li,i)=>li.classList.toggle('on',p>=i/(items.length-1)-.02&&p>0));
 tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
update();

// Back to top
$('#top').addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

// ---- v2: generated visuals ----
let uid=0;
const site=(n,c,t,s)=>`<div class="site" style="--c:${c}"><div class="sn"><i>${n}</i><u></u><u></u><u></u></div><div class="sh0"><h4>${t}</h4><p>${s}</p><em></em></div><div class="sg"><s></s><s></s><s></s></div></div>`;
const lap=h=>`<div class="lap"><div class="scr">${h}</div></div>`,ph=h=>`<div class="ph"><div class="scr">${h}</div></div>`,tab=h=>`<div class="tab"><div class="scr">${h}</div></div>`;
const T={p:['Aarav.dev','#c8ff5a','Designing calm, useful interfaces','Portfolio concept'],c:['Brew & Bloom','#ffb35a','Fresh coffee, slow mornings','Café website concept'],k:['Northwind','#5ad7ff','Strategy built for growth','Corporate concept'],r:['Studio Lumen','#ff6b8b','Light, form and motion','Creative concept']};
const S=k=>site(...T[k]);
const img=(n,c='')=>`<img class="${c}" loading="lazy" src="${(window.AMDATA||{})[n]||'assets/images/'+n+'.jpg'}" alt="" onerror="this.remove()">`;const VO='<div class="vo"><b class="pl"></b><i class="tl"></i></div>';
const prod=k=>{const i=++uid,c=['#ffb35a','#ff6b8b','#5ad7ff'][k];return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="r${i}" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="#08080a"/></radialGradient><linearGradient id="g${i}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient></defs><rect width="400" height="300" fill="url(#r${i})"/><ellipse cx="200" cy="248" rx="120" ry="20" fill="#000" opacity=".6"/><ellipse cx="200" cy="236" rx="100" ry="16" fill="#1a1a1f" stroke="${c}" stroke-opacity=".6"/>${k==1?`<circle cx="200" cy="140" r="62" fill="url(#g${i})"/><circle cx="178" cy="118" r="14" fill="#fff" opacity=".5"/>`:k==2?`<path d="M0 220 L90 130 L160 200 L250 90 L330 190 L400 140 V300 H0Z" fill="#0b0b10"/><circle cx="290" cy="70" r="26" fill="${c}" opacity=".85"/>`:`<rect x="168" y="90" width="64" height="138" rx="14" fill="url(#g${i})"/><rect x="186" y="62" width="28" height="30" rx="4" fill="#d9d2c2"/><rect x="176" y="110" width="12" height="100" rx="6" fill="#fff" opacity=".35"/>`}</svg>`};
const vid=()=>{const i=++uid;return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="v${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150a2b"/><stop offset=".6" stop-color="#ff7a4a"/><stop offset="1" stop-color="#ffd08a"/></linearGradient></defs><rect width="640" height="360" fill="url(#v${i})"/><circle cx="430" cy="215" r="48" fill="#fff3d0" opacity=".9"/><path d="M0 250 L120 170 L220 240 L340 150 L460 245 L560 190 L640 235 V360 H0Z" fill="#0a0710"/><rect width="640" height="38" fill="#000"/><rect y="322" width="640" height="38" fill="#000"/><circle cx="320" cy="180" r="30" fill="rgba(0,0,0,.45)" stroke="#fff" stroke-width="2"/><path d="M311 165 L335 180 L311 195Z" fill="#fff"/><rect x="30" y="336" width="580" height="4" rx="2" fill="#555"/><rect x="30" y="336" width="210" height="4" rx="2" fill="#c8ff5a"/></svg>`};
const V={portfolio:()=>lap(S('p'))+ph(S('p'))+img('service-portfolio'),cafe:()=>lap(S('c'))+ph(S('c'))+img('service-starter'),corporate:()=>lap(S('k'))+tab(S('k'))+ph(S('k'))+img('service-standard'),aiimg:()=>prod(0)+img('ai-product'),aivid:()=>vid()+img('ai-video','cin')+VO,creative:()=>lap(S('r')),mobile:()=>ph(S('p')),aiimg2:()=>prod(1)+img('ai-product','crop'),aivid2:()=>vid()+img('ai-video','cin')+VO,biz:()=>lap(S('k'))+ph(S('c'))};
$$('[data-v]').forEach(e=>e.innerHTML=V[e.dataset.v]());

// ---- v3: word reveal, parallax, tilt ----
const split=el=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))return f.append(' ');const w=document.createElement('span'),s=document.createElement('span');w.className='w';s.style.setProperty('--i',i++);s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)});walk(el);el.classList.add('sp')};
$$('h1,h2,h3,.copy p,.lead,.about-grid p').forEach(split);
const vis=$$('.vis');const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelector('.vis').classList.add('in');pio.unobserve(e.target)}}),{threshold:.2});vis.forEach(v=>pio.observe(v.parentElement));
const par=()=>{if(reduce)return;vis.forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;v.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)*-.06).toFixed(1)+'px')})};
addEventListener('scroll',par,{passive:true});par();
if(!reduce&&matchMedia('(hover:hover)').matches)vis.forEach(v=>{v.addEventListener('pointermove',e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;v.style.transform=`perspective(1000px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`;v.style.setProperty('--sx',(x+.5)*100+'%')});v.addEventListener('pointerleave',()=>v.style.transform='')});

// ---- v2: silk wave hero canvas ----
const cv=$('#silk');
if(cv){const x=cv.getContext('2d'),hero=$('.hero'),mob=innerWidth<860,dpr=Math.min(devicePixelRatio||1,mob?1:1.5),L=mob?7:12,N=mob?25:50;
 let W,H,mx=0,my=0,tx=0,ty=0,run=true;const P=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.4+.4,s:Math.random()*.00006+.00002,a:Math.random()*.4+.1}));
 const size=()=>{W=cv.width=hero.clientWidth*dpr;H=cv.height=hero.clientHeight*dpr};size();addEventListener('resize',size);
 if(!mob)hero.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
 new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run)requestAnimationFrame(draw)}).observe(hero);
 function draw(t){if(!run)return;x.clearRect(0,0,W,H);mx+=(tx-mx)*.04;my+=(ty-my)*.04;x.save();x.translate(-mx*40*dpr,-my*24*dpr);
  for(let i=0;i<L;i++){x.beginPath();for(let px=-40;px<=W+40;px+=mob?24:12){const k=i/L,y=H*(.3+.55*k)+Math.sin(px*.0035/dpr+t*.00035+i*.55)*H*.09+Math.sin(px*.008/dpr-t*.00028+i)*H*.035;px<=-40?x.moveTo(px,y):x.lineTo(px,y)}
   const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(241,237,228,0)');g.addColorStop(.5,`rgba(${i%3?230:200},${i%3?200:255},${i%3?150:90},${.1+.12*Math.sin(i+t*.0004)**2})`);g.addColorStop(1,'rgba(241,237,228,0)');x.strokeStyle=g;x.lineWidth=dpr;x.stroke()}
  x.restore();x.fillStyle='#f1ede4';
  P.forEach(p=>{p.y-=p.s*16;if(p.y<0)p.y=1;const px=p.x*W-mx*60*p.r*dpr,py=p.y*H;x.globalAlpha=p.a*(.5+.5*Math.sin(t*.001+p.x*9));x.beginPath();x.arc(px,py,p.r*dpr,0,7);x.fill()});x.globalAlpha=1;
  reduce?0:requestAnimationFrame(draw)}
 requestAnimationFrame(draw)}
})();



history.scrollRestoration = "manual";

window.addEventListener("load", () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
});