{
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${DEFS}</svg>`);
$$('[data-art]').forEach(s=>{s.setAttribute('viewBox','0 0 460 300');s.setAttribute('aria-hidden','true');s.innerHTML=ART[s.dataset.art]()});
$$('.harbour').forEach(s=>s.innerHTML=harbour());
if($('#tide'))$('#tide').innerHTML=tideArt();if($('#scrap'))$('#scrap').innerHTML=scrapArt();
const wideHarbour=()=>$$('.harbour').forEach(s=>s.setAttribute('viewBox',innerWidth<=760?'-120 130 760 380':'-1000 130 1900 380'));wideHarbour();addEventListener('resize',wideHarbour);
if(calm)$$('svg').forEach(s=>s.pauseAnimations?.());
else{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'80px'});$$('main svg').forEach(s=>io.observe(s))}

/* ---- liquid pill: each edge is its own spring, so it stretches ---- */
const nav=$('nav.pill'),links=$$('nav.pill a, nav.pill button'),pill=$('#pill'),shine=$('#shine'),d1=$('#d1'),d2=$('#d2');
const sp=(k,c)=>({v:0,x:0,t:0,k,c}),el=sp(260,27),er=sp(260,27),a1=sp(120,17),a2=sp(80,14);let active=-1,raf=0,then=0,shown=1;
const step=(s,dt)=>{s.v+=((s.t-s.x)*s.k-s.v*s.c)*dt;s.x+=s.v*dt};
function paint(){const w=Math.max(20,er.x-el.x),q=Math.min(1,Math.abs(el.v+er.v)/1400),h=44-q*9;
 pill.setAttribute('x',el.x);pill.setAttribute('width',w);pill.setAttribute('height',h);pill.setAttribute('y',26-h/2);pill.setAttribute('rx',h/2);
 shine.setAttribute('x',el.x+9);shine.setAttribute('width',Math.max(0,w-18));shine.setAttribute('y',26-h/2+3);
 [[d1,a1,8],[d2,a2,5.5]].forEach(([c,s,r])=>{c.setAttribute('cx',s.x);c.setAttribute('r',s.x<el.x||s.x>er.x?r:r*.7)})}
function tick(now){const dt=Math.min(.032,(now-then)/1000||.016);then=now;for(let i=0;i<4;i++)[el,er,a1,a2].forEach(s=>step(s,dt/4));paint();
 if([el,er,a1,a2].some(s=>Math.abs(s.v)>2||Math.abs(s.t-s.x)>.3))raf=requestAnimationFrame(tick);else{[el,er,a1,a2].forEach(s=>{s.x=s.t;s.v=0});paint();raf=0}}
function goTo(i,snap){const a=links[i];if(!a)return;const l=a.offsetLeft,r=l+a.offsetWidth;if(!snap&&i==active)return;const right=i>active;active=i;
 links.forEach((k,j)=>k.classList.toggle('on',j==i));
 [er.k,el.k]=right?[330,130]:[130,330];[er.c,el.c]=right?[29,20]:[20,29];el.t=l;er.t=r;a1.t=a2.t=(l+r)/2;
 if(snap||calm){[el,er,a1,a2].forEach(s=>{s.x=s.t;s.v=0});paint()}else if(!raf){then=performance.now();raf=requestAnimationFrame(tick)}}
let home=0;
const store={get(){try{return +sessionStorage.getItem('pill')}catch{return 0}},set(v){try{sessionStorage.setItem('pill',v)}catch{}}};
function navTo(page,first){home=(window.NAV[page]??4);
 links.forEach(a=>a.getAttribute('href')==page+'.html'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(first){goTo(clamp(store.get()||0,0,links.length-1),true);requestAnimationFrame(()=>requestAnimationFrame(()=>goTo(home)))}else goTo(home);store.set(home)}
if(matchMedia('(hover:hover)').matches){links.forEach((a,i)=>a.addEventListener('pointerenter',()=>goTo(i)));nav.addEventListener('pointerleave',()=>goTo(home))}
links.forEach((a,i)=>a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))goTo(i)}));nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))goTo(home)});
const resnap=()=>goTo(Math.max(0,active),true);addEventListener('resize',resnap);document.fonts?.ready.then(resnap);

/* ---- full menu ---- */
const menu=$('#menu');$('#open').onclick=()=>{menu.showModal();document.documentElement.classList.add('lock')};
menu.addEventListener('close',()=>{document.documentElement.classList.remove('lock');goTo(home)});$('#shut').onclick=()=>menu.close();
menu.addEventListener('click',e=>{if(e.target==menu||e.target.closest('a'))menu.close()});

/* ---- scroll walk through the two buildings ---- */
const tour=$('#tour');let setup=()=>{},draw=()=>{};
if(tour){const world=$('#world');world.innerHTML=worldArt();
 const dims=$$('.dim',world),rooms=$$('.room',world),far=$('#far'),frontEl=$('#front'),tags=$('#tags'),walker=$('#walker'),wbody=$('#wbody'),dots=$$('#stops button');
 // the visitor's route: straight pieces, with the stop for each step marked
 const way=[[-120,GY],[140,GY-4],[446,HG],[526,232],[480,218],[456,218],[480,218],[526,232],[446,HG],[590,GY],[764,GY-2],[960,GY],[1040,GY]],stops=[0,1,5,10,12];
 const len=[0];way.forEach((p,i)=>{if(i)len.push(len[i-1]+Math.hypot(p[0]-way[i-1][0],p[1]-way[i-1][1]))});
 const point=d=>{let i=1;while(i<way.length-1&&len[i]<d)i++;const t=clamp((d-len[i-1])/(len[i]-len[i-1]),0,1);return[lerp(way[i-1][0],way[i][0],t),lerp(way[i-1][1],way[i][1],t),way[i][0]-way[i-1][0]]};
 let cams=[],vw=0,vh=0,last=-9,face=1,lx=-120;
 setup=()=>{const nw=world.clientWidth,nh=world.clientHeight;if(!nw)return;vw=nw;vh=nh;const m=vw<=760&&vh>vw;
  const card=m?Math.max(...$$('.card',tour).map(c=>c.offsetHeight)):0,hero=m?$('.hero div',tour).offsetHeight+70:0;
  const fit=(x,y,w,h,rx,ry,rw,rh)=>{const s=Math.min(rw/w,rh/h);return{s:Math.log(s),x:x+w/2-(rx+rw/2-vw/2)/s,y:y+h/2-(ry+rh/2-vh/2)/s}};
  const room=[[12,232,516,226],[12,2,516,226],[612,-100,470,570],[1050,170,860,400]];
  if(m){const k=Math.min(vw/640,(vh-hero-110)/660);cams=[{s:Math.log(k),x:vw/2/k-70,y:GY+30-(vh-84)/k+vh/2/k}]}
  else{const k=Math.min(vw*.555/1130,vh*.8/690);cams=[{s:Math.log(k),x:1110-vw/2/k,y:GY+46-vh/2/k}]}
  room.forEach(r=>cams.push(m?fit(r[0]-6,r[1]-10,r[2]+12,r[3]+20,0,20,vw,Math.max(120,vh-card-120)):fit(r[0]-20,r[1]-30,r[2]+40,r[3]+60,vw*.44,vh*.13,vw*.53,vh*.8)));last=-9;draw()};
 draw=()=>{if(!vh)return;const p=clamp(-tour.getBoundingClientRect().top/vh,0,4);if(Math.abs(p-last)<.0005)return;last=p;
  const i=Math.min(3,Math.floor(p)),f=p-i,t=calm?+(f>.5):ease(clamp((f-.16)/.68,0,1)),a=cams[i],b=cams[i+1],s=Math.exp(lerp(a.s,b.s,t)),w=vw/s,h=vh/s,x=lerp(a.x,b.x,t),y=lerp(a.y,b.y,t);
  world.setAttribute('viewBox',`${x-w/2} ${y-h/2} ${w} ${h}`);
  far.setAttribute('transform',`translate(${((x-cams[0].x)*.32).toFixed(1)} 0)`);
  const q=i+t,near=Math.round(q)-1;
  dims.forEach(d=>{const j=+d.dataset.i,k=clamp(q,0,1);d.setAttribute('opacity',q>.3?(.62*k*clamp(Math.abs(q-1-j)*1.6-.2,0,1)).toFixed(3):0)});
  const o=ease(clamp((q-2.25)/.6,0,1))*(1-ease(clamp((q-3.3)/.5,0,1)));
  frontEl.setAttribute('transform',`translate(${640*o*.985} 0) scale(${1-o*.985} 1)`);frontEl.style.opacity=o>.97?0:1;
  tags.style.opacity=clamp(1-q*3,0,1);
  const d=lerp(len[stops[i]],len[stops[i+1]],t),[px,py]=point(d);if(Math.abs(px-lx)>.4){face=px>lx?1:-1;lx=px}
  const moving=t>0&&t<1&&!calm;walker.setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)})`);wbody.setAttribute('transform',`translate(0 ${moving?(-Math.abs(Math.sin(d/13))*4).toFixed(1):0}) scale(${face} 1)`);
  dots.forEach((k,j)=>k.classList.toggle('on',j==near));$('#stops').classList.toggle('in',q>.4)};
 const jump=i=>scrollTo({top:tour.getBoundingClientRect().top+scrollY+i*vh,behavior:calm?'instant':'smooth'});
 dots.forEach((b,i)=>b.onclick=()=>jump(i+1));$('#walkin').onclick=()=>jump(1);
 const hot=[...rooms];hot.forEach(r=>r.addEventListener('click',()=>jump(+r.dataset.i+1)));frontEl.addEventListener('click',()=>jump(3));
 let size=innerWidth;addEventListener('resize',()=>{if(innerWidth==size&&matchMedia('(pointer:coarse)').matches)return;size=innerWidth;setup()});document.fonts?.ready.then(setup);setup()}

/* ---- the tide ---- */
const tide=$('#tide');
if(tide){const water=$('#tw'),glint=$('#tg'),boats=$$('.tb',tide),low=$('#tlow'),range=$('#range'),say=$('#say'),play=$('#play');let v=.9,auto=!calm,prev=0,on=false;
 const beds=boats.map(b=>[+b.dataset.x,+b.dataset.bed,+b.dataset.lean,+b.dataset.s]);
 const words=[[.16,'Low water','The creek is down to a ribbon. Boats lean on the mud, and the wading birds come out to feed.'],[.45,'Half tide','Water is finding its way up the creek. The nearest boats are still aground.'],[.75,'Rising well','The first boats lift off the mud and swing to their moorings.'],[2,'High water','Everything floats, right up to the wharf.']];let said='';
 const show=now=>{const y=lerp(346,206,v);water.setAttribute('transform',`translate(0 ${y})`);
  boats.forEach((b,i)=>{const[x,bed,lean,s]=beds[i],up=bed-y,fl=clamp(up/16,0,1),yy=up>0?y+Math.sin(now/900+i*2)*1.8*fl:bed;b.setAttribute('transform',`translate(${x} ${yy.toFixed(1)}) rotate(${(lean*(1-fl)+Math.sin(now/1100+i)*1.1*fl).toFixed(2)}) scale(${s})`)});
  low.style.opacity=clamp((.34-v)*6,0,1);
  const w=words.find(k=>v<=k[0]);if(w[1]!=said){said=w[1];say.innerHTML=`<b>${w[1]}</b> ${w[2]}`}
  if(document.activeElement!=range||auto)range.value=Math.round(v*100);range.style.setProperty('--v',v*100+'%')};
 let ph=.9;const roll=now=>{if(!on)return;const dt=Math.min(.05,(now-prev)/1000);prev=now;if(auto){ph+=dt*.32;v=.5+.5*Math.cos(ph-.9)}show(now);requestAnimationFrame(roll)};
 const label=()=>{play.textContent=auto?'Hold the tide':'Let it run';play.setAttribute('aria-pressed',auto)};
 range.addEventListener('input',()=>{auto=false;v=range.value/100;label();show(performance.now())});play.onclick=()=>{auto=!auto;if(auto)ph=.9+Math.acos(clamp(v*2-1,-1,1));label()};label();show(0);
 if(!calm)new IntersectionObserver(([e])=>{if(e.isIntersecting&&!on){on=true;prev=performance.now();requestAnimationFrame(roll)}on=e.isIntersecting}).observe(tide);else play.hidden=true}

/* ---- clear the smithy ---- */
const scrap=$('#scrap');
if(scrap){const heap=$$('.heap',scrap),count=$('#tons'),again=$('#again');let left=7;
 const upd=()=>{count.innerHTML=left?`<b>${left} ${left==1?'ton':'tons'}</b> of scrap to go. Tap a pile.`:'<b>All clear.</b> In real life it took a working party, and then years of restoration.';again.hidden=left==7;scrap.classList.toggle('clear',!left)};
 const haul=h=>{if(h.classList.contains('gone'))return;h.classList.add('gone');h.setAttribute('tabindex','-1');left--;upd()};
 heap.forEach(h=>{h.addEventListener('click',()=>haul(h));h.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();haul(h)}})});
 again.onclick=()=>{heap.forEach(h=>{h.classList.remove('gone');h.setAttribute('tabindex','0')});left=7;upd()};upd()}

/* ---- one group of buttons, one visible answer ---- */
$$('[data-tabs]').forEach(g=>{const bs=$$('.pick',g),ps=$$('.pane',g);const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',i==j));ps.forEach((p,j)=>p.hidden=i!=j)};bs.forEach((b,i)=>b.onclick=()=>set(i));set(+g.dataset.tabs||0)});

/* ---- boat sails down the history line ---- */
const line=$('#line');let sail=()=>{};
if(line){const boat=$('#lineboat');boat.innerHTML=`<g transform="translate(60 74) scale(.3)">${barge()}</g>`;sail=()=>{const r=line.getBoundingClientRect();if(r.height)boat.style.transform=`translate(-50%,${clamp(innerHeight*.5-r.top,0,r.height-60)}px)`}}

/* ---- picture viewer ---- */
const view=$('#view');
if(view){const items=$$('.shot'),img=$('img',view),cap=$('p',view);let k=0;const show=i=>{k=(i+items.length)%items.length;const s=$('img',items[k]);img.src=s.src;img.alt=s.alt;cap.textContent=items[k].dataset.t};
 items.forEach((b,i)=>b.onclick=()=>{show(i);view.showModal()});$('.prev',view).onclick=()=>show(k-1);$('.next',view).onclick=()=>show(k+1);$('.x',view).onclick=()=>view.close();
 view.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(k-1);if(e.key=='ArrowRight')show(k+1)});view.addEventListener('click',e=>{if(e.target==view)view.close()});
 let sx=0;view.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});view.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(k+(d<0?1:-1))})}

/* ---- newsletter archive: titles, years, and the words inside ---- */
const arch=$('#archive');
if(arch){const q=$('#q'),list=$('#issues'),stat=$('#stat'),dec=$('#decade');const I=window.ISSUES,W=window.WORDS||{};const A='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_.!~*()+=:;';
 const keys=Object.keys(W);let from='all';
 const hits=w=>{const out=new Set;if(w.length<3)return null;const exact=W[w];(exact&&w.length<4?[w]:keys.filter(k=>k.startsWith(w))).forEach(k=>[...W[k]].forEach(c=>out.add(A.indexOf(c))));return out};
 const run=()=>{const ws=q.value.toLowerCase().match(/[a-z0-9]+/g)||[];const sets=ws.map(w=>[w,hits(w)]);
  const rows=I.filter((x,i)=>(from=='all'||x.y>=+from&&x.y<+from+(from=='1999'?11:10))&&sets.every(([w,s])=>(`${x.t} ${x.y} ${x.n}`).toLowerCase().includes(w)||s&&x.i!=null&&s.has(x.i)));
  stat.textContent=ws.length?`${rows.length} ${rows.length==1?'issue mentions':'issues mention'} “${q.value.trim()}”`:`${rows.length} issues`;
  list.innerHTML=rows.map((x,i)=>`<li><a href="${x.u}" target="_blank" rel="noopener"><span class="no">${x.n}</span><b>${x.t}</b><span>${x.y}</span></a></li>`).join('')||'<li class="none">Nothing found. Try a family name, a street or a boat.</li>'};
 q.addEventListener('input',run);$$('button',dec).forEach(b=>b.onclick=()=>{from=b.dataset.d;$$('button',dec).forEach(k=>k.setAttribute('aria-pressed',k==b));run()});
 $$('#tries button').forEach(b=>b.onclick=()=>{q.value=b.textContent;run();list.scrollIntoView({block:'nearest'})});run()}

let queued=0;addEventListener('scroll',()=>{if(!queued)queued=requestAnimationFrame(()=>{queued=0;draw();sail()})},{passive:true});sail();

/* ---- pages: separate files online, one file in the preview ---- */
const first=document.body.dataset.page;navTo(first,true);
if(window.BUNDLE){const go=(p,push=true)=>{const [n,h]=p.split('#');$$('.page').forEach(s=>s.hidden=s.dataset.page!=n);navTo(n);scrollTo({top:0,behavior:'instant'});if(n=='index')setup();sail();if(h)$('#'+h)?.scrollIntoView();document.title=$(`.page[data-page="${n}"]`).dataset.title};
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const m=(a.getAttribute('href')||'').match(/^([a-z]+)\.html(#.*)?$/);if(m){e.preventDefault();go(m[1]+(m[2]||''))}})}
}
