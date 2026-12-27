{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* liquid menu: each edge of the pill is its own spring, so it stretches as it moves */
const nav=$('nav'),links=$$('nav a,nav button'),pill=$('#pill'),svg=$('nav svg');
const sp=()=>({v:0,x:0,t:0,k:260,c:27}),el=sp(),er=sp();let page='',active=-1,home=-1,raf=0,then=0;
const step=(s,dt)=>{s.v+=((s.t-s.x)*s.k-s.v*s.c)*dt;s.x+=s.v*dt};
const paint=()=>{const w=Math.max(20,er.x-el.x),h=44-Math.min(1,Math.abs(el.v+er.v)/1500)*8;for(const[k,v]of[['x',el.x],['width',w],['height',h],['y',26-h/2],['rx',h/2]])pill.setAttribute(k,v)};
const tick=now=>{const dt=Math.min(.032,(now-then)/1000||.016);then=now;for(let i=0;i<4;i++){step(el,dt/4);step(er,dt/4)}paint();if([el,er].some(s=>Math.abs(s.v)>2||Math.abs(s.t-s.x)>.3))raf=requestAnimationFrame(tick);else{for(const s of[el,er]){s.x=s.t;s.v=0}paint();raf=0}};
function goTo(i,snap){links.forEach((a,j)=>a.classList.toggle('on',j==i));svg.style.opacity=i<0?0:1;if(i<0){active=-1;return}
 const a=links[i],right=i>active,cold=active<0;active=i;el.t=a.offsetLeft;er.t=el.t+a.offsetWidth;[er.k,el.k]=right?[330,130]:[130,330];[er.c,el.c]=right?[29,20]:[20,29];
 if(snap||cold||calm){for(const s of[el,er]){s.x=s.t;s.v=0}paint()}else if(!raf){then=performance.now();raf=requestAnimationFrame(tick)}}
function mark(p){home=links.findIndex(a=>a.getAttribute('href')==p+'.html'&&a.offsetParent);if(home<0&&p!='index'&&$('#open').offsetParent)home=links.length-1;page=p;$$('nav a,#menu li a').forEach(a=>a.getAttribute('href')==p+'.html'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));goTo(home,true)}
if(matchMedia('(hover:hover)').matches){links.forEach((a,i)=>a.addEventListener('pointerenter',()=>goTo(i)));nav.addEventListener('pointerleave',()=>goTo(home))}
const snap=()=>mark(page);addEventListener('resize',snap);document.fonts?.ready.then(snap);

const menu=$('#menu');$('#open').onclick=()=>menu.showModal();$('#shut').onclick=()=>menu.close();menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});menu.addEventListener('close',()=>goTo(home));

const view=$('#view');
if(view){const items=$$('.shot'),img=$('img',view),cap=$('p',view);let k=0;const show=i=>{k=(i+items.length)%items.length;const s=$('img',items[k]);img.src=s.src;img.alt=s.alt;cap.textContent=s.alt};
 items.forEach((b,i)=>b.onclick=()=>{show(i);view.showModal()});$('.prev',view).onclick=()=>show(k-1);$('.next',view).onclick=()=>show(k+1);$('.x',view).onclick=()=>view.close();
 view.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(k-1);if(e.key=='ArrowRight')show(k+1)});view.addEventListener('click',e=>{if(e.target==view)view.close()});
 let x=0;view.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});view.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(k+(d<0?1:-1))})}

const list=$('#issues');let search=()=>{};
if(list){const q=$('#q'),stat=$('#stat'),dec=$('#decade'),I=window.ISSUES,W=window.WORDS,A='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_.!~*()+=:;',keys=Object.keys(W);let from='all',full=false;const all=$('#all');all.onclick=()=>{full=true;run()};
 const hits=w=>{if(w.length<3)return null;const o=new Set;(W[w]&&w.length<4?[w]:keys.filter(k=>k.startsWith(w))).forEach(k=>[...W[k]].forEach(c=>o.add(A.indexOf(c))));return o};
 const run=()=>{const ws=(q.value.toLowerCase().match(/[a-z0-9]+/g)||[]).map(w=>[w,hits(w)]),rows=I.filter(x=>(from=='all'||x.y>=+from&&x.y<+from+(from=='1999'?11:10))&&ws.every(([w,s])=>`${x.t} ${x.y} ${x.n}`.toLowerCase().includes(w)||s&&x.i!=null&&s.has(x.i)));
  stat.textContent=ws.length?`${rows.length} ${rows.length==1?'issue mentions':'issues mention'} “${q.value.trim()}”`:`${rows.length} issues`;
  const cut=!full&&!ws.length&&from=='all'&&rows.length>12;all.hidden=!cut;
  list.innerHTML=rows.slice(0,cut?12:999).map((x,i)=>{const n=/^\d/.test(x.n),t=n?x.t:x.n=='Great War'?'Great War open day':'Open day';return `<li><a href="${x.u}" target="_blank" rel="noopener">${x.c?`<img src="${x.c}" alt="" width="300" height="408" loading="lazy">`:'<i class="none">Leighway</i>'}<b>${n?'No. '+x.n:'Special'}</b><span>${t} ${x.y}</span></a></li>`}).join('')||'<li>Nothing found. Try a family name, a street or a boat.</li>'};
 q.addEventListener('input',run);$$('button',dec).forEach(b=>b.onclick=()=>{from=b.dataset.d;$$('button',dec).forEach(k=>k.setAttribute('aria-pressed',k==b));run()});
 search=t=>{q.value=t;run()};search(new URLSearchParams(location.search).get('q')||'')}

mark(document.body.dataset.page);
if(window.BUNDLE){const go=(p,t)=>{const[n,h]=p.split('#');$$('.page').forEach(s=>s.hidden=s.dataset.page!=n);mark(n);if(t!=null)search(t);scrollTo({top:0,behavior:'instant'});if(h)$('#'+h)?.scrollIntoView()};
 document.addEventListener('click',e=>{const a=e.target.closest('a'),m=a&&(a.getAttribute('href')||'').match(/^([a-z]+)\.html(#.*)?$/);if(m){e.preventDefault();go(m[1]+(m[2]||''))}});
 $('#ask')?.addEventListener('submit',e=>{e.preventDefault();go('archive',$('input',e.target).value)})}
}
