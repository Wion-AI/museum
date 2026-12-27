/* Drawings for the Leigh sample site. Everything here is hand coded SVG. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const INK='#14263d',SEA='#7fd0cb',SAIL='#cf4327',SAILD='#a8321c',GREEN='#1f5a4a',PINK='#f8bfae',SAND='#f4dfb4',LAMP='#ffd36b',WOOD='#8a5a3a',WOODD='#6b4329',TAR='#1c2a3a',CREAM='#fff6e4';
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const L=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const T=(x,y,t,size,f=INK,e='')=>`<text x="${x}" y="${y}" font-family="Gabarito" font-weight="800" font-size="${size}" fill="${f}" text-anchor="middle" ${e}>${t}</text>`;
const at=(x,y,s,inner,e='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${e}>${inner}</g>`;
const shadow=(x,y,w,o=.2)=>E(x,y,w,Math.min(6,w/7),INK,`opacity="${o}"`);
const DEFS=`<defs>
<linearGradient id="gBeam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
<linearGradient id="gShade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".3"/><stop offset=".18" stop-color="${INK}" stop-opacity="0"/><stop offset=".85" stop-color="${INK}" stop-opacity="0"/><stop offset="1" stop-color="${INK}" stop-opacity=".16"/></linearGradient>
<linearGradient id="gSide" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${INK}" stop-opacity=".26"/><stop offset=".06" stop-color="${INK}" stop-opacity="0"/><stop offset=".94" stop-color="${INK}" stop-opacity="0"/><stop offset="1" stop-color="${INK}" stop-opacity=".26"/></linearGradient>
<linearGradient id="gSail" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${SAILD}"/><stop offset=".55" stop-color="${SAIL}"/><stop offset="1" stop-color="#e0603c"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#dff5f3"/><stop offset="1" stop-color="#a7dcd8"/></linearGradient>
<radialGradient id="gFire"><stop offset="0" stop-color="#ffb93b" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient>
<pattern id="pBrick" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#8f3c28"/><rect x="1" y="1" width="22" height="6" fill="#b9553a" rx="1"/><rect x="-11" y="9" width="22" height="6" fill="#ad4c33" rx="1"/><rect x="13" y="9" width="22" height="6" fill="#c06246" rx="1"/></pattern>
<pattern id="pBoard" width="60" height="11" patternUnits="userSpaceOnUse"><rect width="60" height="11" fill="${TAR}"/><rect width="60" height="8.500" fill="#26384c"/><rect width="60" height="1.600" fill="#42586f"/></pattern>
<pattern id="pTile" width="16" height="13" patternUnits="userSpaceOnUse"><rect width="16" height="13" fill="#8c3621"/><path d="M0 0h15v9q0 2-2 2H2q-2 0-2-2z" fill="#b34a2e"/><path d="M0 0h15v2H0z" fill="#c9603f"/></pattern>
<pattern id="pSlate" width="22" height="13" patternUnits="userSpaceOnUse"><rect width="22" height="13" fill="#22364a"/><path d="M0 0h21v11H0z" fill="#3b546b"/><path d="M0 0h21v2H0z" fill="#56718a"/></pattern>
<pattern id="pNet" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0l12 12M12 0L0 12" stroke="${GREEN}" stroke-width="1.300"/></pattern>
</defs>`;

/* ---------- people ---------- */
const bust=(x,y,shirt,hair,skin,o={})=>`<g transform="translate(${x} ${y})">${P('M-27 0v-20q0-19 17-24l10-2 10 2q17 5 17 24v20z',shirt)}${P('M9-44q18 5 18 24v20h-12z','#000','opacity=".14"')}${o.apron?P('M-13-34h26v34h-26z',o.apron)+L('M-11-34l5-10M11-34l-5-10',o.apron,3):''}${o.long?P('M-18-70q-4 26 0 34h36q4-8 0-34z',hair):''}${R(-6,-56,12,15,skin,5)}<g class="nod" style="animation-delay:${-(Math.abs(x)%7)*.7}s">${C(-14,-66,3.6,skin)}${C(14,-66,3.6,skin)}${R(-14,-83,28,32,skin,13)}${P('M6-83q8 2 8 14v8q0 8-7 10 3-12-1-32z','#000','opacity=".08"')}${o.beard?P('M-14-66q14 6 28 0v3q0 15-14 15t-14-15z',o.beard):P('M-4-58q4 3.500 8 0','none',`stroke="${INK}" stroke-width="1.600" stroke-linecap="round" opacity=".7"`)}${P('M-16-68q-2-22 16-22 19 0 16 22l-4-9q-14 2-20-3-5 3-8 12z',hair)}${o.cap?P('M-17-74q0-18 17-18t17 18z',o.cap)+P('M-20-76h34q8 0 8 5h-42z',o.cap)+P('M-20-73h42v2h-42z','#000','opacity=".25"'):''}${o.swest?P('M-26-70q4-24 26-24t26 24q-26-8-52 0z',o.swest)+P('M-26-70q26-8 52 0v3q-26-7-52 0z','#000','opacity=".2"'):''}<g class="eye">${C(-5,-68,1.8,INK)}${C(6,-68,1.8,INK)}</g></g></g>`;
const stand=(x,y,shirt,hair,skin,o={})=>shadow(x,y,26)+(o.skirt?P(`M${x-17} ${y-60}h34l7 46h-48z`,o.skirt)+R(x-12,y-14,8,10,skin)+R(x+4,y-14,8,10,skin):R(x-15,y-62,13,60,o.legs||'#33475f',3)+R(x+2,y-62,13,60,o.legs2||'#283a50',3))+R(x-19,y-8,18,9,o.boots||INK,4)+R(x+1,y-8,18,9,o.boots||INK,4)+bust(x,y-52,shirt,hair,skin,o);
const sit=(x,y,shirt,hair,skin,o={})=>R(x-14,y-26,36,13,o.legs||'#33475f',6)+R(x+10,y-24,12,24,o.legs2||'#283a50',4)+R(x+8,y-5,20,7,o.boots||INK,3)+bust(x,y-22,shirt,hair,skin,o);
const dog=(x,y,s=1)=>at(x,y,s,shadow(0,0,24)+R(-20,-16,6,16,'#7a4a2b',2)+R(10,-16,6,16,'#7a4a2b',2)+R(-24,-34,44,20,'#a9683d',10)+P('M-24-28q-16-8-12-20 6 8 16 12z','#a9683d','class="wag"')+R(10,-50,22,20,'#a9683d',8)+R(24,-42,14,10,'#c98a5b',5)+C(37,-40,2.6,INK)+C(24,-42,1.8,INK)+P('M12-50q-8 2-6 16 8 0 10-8z','#7a4a2b')+R(8,-34,16,4,SAIL,2));
const gull=(x,y,s=1,d=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="gull" style="animation-delay:${d}s">${L('M-22 0Q-12-12 0 0Q12-12 22 0','#fff',5)}${L('M-22 0l-4 2M22 0l4 2',INK,3)}</g></g>`;
const bird=(x,y,s=1)=>at(x,y,s,L('M-3 0v-12M3 0v-12',SAIL,2)+P('M-14-14q0-10 14-11l12-1q-2 12-12 14z',INK)+P('M-8-15q8 4 16-2v4q-8 5-16 0z','#fff')+C(12,-27,5,INK)+L('M16-26l14 4',SAIL,2.6));
const steam=(x,y)=>L(`M${x} ${y}q-6-8 0-14t0-13`,'#fff',2.4,'class="steam"');

/* ---------- boats, drawn with the waterline at y 0 ---------- */
const cockler=(hull,trim,name)=>L('M-60-20v-92M-60-108l-34 88M-60-108L20-52',INK,2.6)+R(-63,-114,6,92,WOODD,2)+P('M-60-112l24 7-24 8z',SAIL,'class="flag"')
 +P('M-118-26Q-96 14-70 20H78Q104 6 124-40L70-26z',hull)+P('M-118-26Q-96 14-70 20H78q8-5 15-13H-88Q-102-6-112-27z','#000','opacity=".2"')+L('M-120-28L70-28 126-43',trim,6)+L('M-104-10H88',"#fff",2.5,'opacity=".6"')
 +R(4,-78,54,52,'#fff',4)+R(-2,-84,66,8,trim,3)+R(10,-70,18,20,'url(#gGlass)',2)+R(33,-70,18,20,'url(#gGlass)',2)+R(44,-26,1,0,INK)
 +R(-52,-40,34,14,'#c98a4d',2)+R(-48,-52,28,13,'#b67a40',2)+rep(3,i=>L(`M${-50+i*10}-34h7`,WOODD,1.5))+C(-86,-8,9,INK)+C(-86,-8,4,hull)+C(80,-10,9,INK)+C(80,-10,4,hull)+T(-12,7,name,15,'#fff','letter-spacing=".5"');
const bawley=(hull)=>R(-6,-190,7,170,WOODD,2)+P('M-10-172Q-78-140-96-44L-12-34z','url(#gSail)')+L('M-10-172L-98-44',WOODD,4)+P('M6-178Q46-110 92-36L6-32z','#e8d3a3')+L('M6-178L108-26',INK,1.6)+L('M-34-120l24 6M-60-84l48 8',SAILD,1.6)+P('M-3-190l22 6-22 7z',GREEN,'class="flag"')
 +P('M-104-26Q-92 16-66 18H64Q92 4 106-32z',hull)+L('M-106-28L108-34',"#fff",5)+L('M104-32l34-8',WOODD,5)+R(-50,-40,40,14,CREAM,3);
/* Thames sailing barge: spritsail, topsail, foresail, mizzen, leeboard */
const barge=()=>R(2,-214,7,196,WOODD,2)+L('M5-24L-86-206',WOODD,5)+P('M0-150Q-52-172-84-198L-94-40Q-46-26 0-30z','url(#gSail)')+P('M1-212Q-8-176-1-156-44-170-76-194 -30-196 1-212z','#dd5a38')+P('M12-152Q54-92 88-32L12-28z','#b93a21')+L('M12-152L106-26',INK,1.8)+L('M0-118Q-48-134-88-138M0-78Q-48-88-91-92M-28-160l-6 132M-58-178l-4 142',SAILD,1.800,'opacity=".75"')
 +R(-122,-96,4,72,WOODD,1)+P('M-122-94Q-140-84-150-34l26 2z','url(#gSail)')+P('M5-214l26 6-26 7z',LAMP,'class="flag"')
 +P('M-160-30Q-152 12-134 14H98Q116 2 124-34z',TAR)+L('M-162-32H-20Q60-30 126-38',LAMP,5)+L('M-152-12H108','#fff',2,'opacity=".5"')+P('M-22-26q18-4 26 0l8 38q-18 10-40 2z','#3c546b')+L('M122-36l34-12',WOODD,5);

/* ---------- small props ---------- */
const lampHang=(x,y,h=190,w=80)=>P(`M${x-13} ${y+22}h26l${w-13} ${h}h-${w*2}z`,'url(#gBeam)')+L(`M${x} ${y}v14`,INK,2)+P(`M${x-15} ${y+23}q2-11 15-11t15 11z`,INK)+R(x-9,y+22,18,3,'#fff3c4',1);
const pic=(x,y,w,h,inner,frame=INK)=>R(x,y,w,h,frame,2)+R(x+4,y+4,w-8,h-8,CREAM)+`<svg x="${x+7}" y="${y+7}" width="${w-14}" height="${h-14}" viewBox="0 0 80 50" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
const snapTrain=R(0,0,80,50,'#d8c7a2')+P('M0 34h80v16H0z','#a8946b')+P('M4 34V16l12-9 12 9v18z','#7d6a48')+P('M56 34V18l10-8 10 8v16z','#7d6a48')+R(30,18,22,16,'#4a3d2a',3)+C(41,24,5,'#6d5b3e')+L('M30 38l-14 12M52 38l14 12','#4a3d2a',2);
const snapMen=R(0,0,80,50,'#cdbb95')+rep(6,i=>C(9+i*12.5,17,5,'#8b7650')+P(`M${1+i*12.5} 36q0-13 8-13t8 13z`,'#55472f'))+rep(5,i=>C(15+i*12.5,29,5.5,'#a08a60')+P(`M${6+i*12.5} 50q0-14 9-14t9 14z`,'#3f3422'));
const snapBoat=R(0,0,80,50,'#dccca8')+P('M0 36h80v14H0z','#b19d74')+P('M14 34h50l-8 8H22z','#4a3d2a')+L('M38 34V6','#4a3d2a',2)+P('M36 8L16 32h20zM41 10l18 22H41z','#8b7650');
const cat=(x,y)=>`<g class="cat">${shadow(x,y,24)}${P(`M${x-24} ${y}q-4-22 20-23 26 0 28 23z`,'#3b3230')}${C(x+17,y-13,10,'#3b3230')}${P(`M${x+9} ${y-19}l1-10 7 6zM${x+18} ${y-23}l7-6 2 10z`,'#3b3230')}${L(`M${x+13} ${y-12}q2 2 4 0M${x+20} ${y-12}q2 2 4 0`,LAMP,1.4)}</g>`;
const barrel=(x,y,s=1)=>at(x,y,s,shadow(0,0,20)+P('M-16 0q-6-20 0-42h32q6 22 0 42z',WOOD)+L('M-19-12h38M-19-31h38',INK,3)+L('M-6-42q-3 20 0 42M6-42q3 20 0 42',WOODD,1.5));
const basket=(x,y,s=1)=>at(x,y,s,shadow(0,0,24)+P('M-24-24h48l-6 24h-36z','#c98a4d')+rep(3,i=>L(`M${-22+i}-${18-i*7}h${44-i*2}`,'#8a5a30',2))+rep(8,i=>E(-18+i*5.2,-26-(i%3)*4,5,4,i%2?CREAM:'#ecd3b4',`stroke="#b98f63" stroke-width="1"`)));

/* ---------- the rooms ---------- */
const HG=452; // floor of the ground rooms
function forge(){let s=R(12,232,516,224,'#f3dba6')+R(12,418,516,38,'#6c6f78')+rep(9,i=>L(`M${20+i*60} 456l${(i-4)*5+8}-38`,'#5a5d67',1.5))+R(12,414,516,5,'#d3b271');
 s+=R(12,232,516,16,WOODD)+R(12,245,516,4,INK,0,'opacity=".25"')+R(118,234,12,186,WOOD)+R(300,234,12,186,WOOD);
 s+=R(130,248,170,166,'#fbf3e2');
 // tools hung on nails, as in the museum's own photo
 [[140,270,'M0 0v30M-7 0h14'],[156,266,'M0 0l-7 34M0 0l7 34'],[140,316,'M0 0v28M0 28q-9 4-9 12M0 28q9 4 9 12'],[158,318,'M0 0q-10 14 0 26q10-12 0-26M0 26v14']].forEach(([x,y,d])=>s+=C(x,y-3,2,WOODD)+`<g transform="translate(${x} ${y})">${L(d,INK,4)}</g>`);
 // chimney breast, hood, hearth
 s+=P('M196 248h64v36h-64z',TAR)+P('M196 282h64l28 54H168z',TAR)+L('M168 336h120','#45596e',4)+L('M204 290l-24 42','#45596e',2)
 +`<g class="fire">${C(228,366,64,'url(#gFire)')}</g>`+R(172,376,112,76,'url(#pBrick)',2)+R(166,368,124,11,TAR,2)
 +`<g class="flames">${P('M200 370q-6-16 8-26 0 10 8 12 2-14 14-24 2 14 10 18 6-4 6-10 12 14 4 30z','#ff8a2b')}${P('M210 370q-2-10 6-16 2 6 8 6 2-8 8-12 2 8 8 12 2 6-2 10z',LAMP)}</g>`+rep(9,i=>C(196+i*8,370-(i%2)*3,5,i%3?'#2b2b33':'#ff6a2b'));
 s+=rep(5,i=>calm?'':C(212+i*8,360,1.8,LAMP,`class="spark" style="animation-delay:${i*.55}s"`));
 // anvil on its stump
 s+=shadow(330,HG,26)+P('M314 452l3-30h28l3 30z',WOOD)+L('M320 438q12 4 24 0',WOODD,2)+P('M300 398h56q6 0 8 5-10 8-22 8l3 11h-30l3-11q-14-2-18-13z',TAR)+L('M302 400h54','#5d7389',2.5);
 // rocking chair
 s+=`<g class="rock">${L('M30 456Q58 464 92 452',WOODD,5)}${L('M42 454L38 356M44 420H82M80 452V420',WOODD,5)}${rep(5,i=>L(`M37 ${364+i*10}h22`,WOODD,3))}${L('M58 420L54 360',WOODD,4)}${R(40,414,46,7,'#d8b06a',3)}</g>`;
 s+=pic(36,268,68,50,snapMen);
 // board over the forge and a volunteer
 s+=R(330,254,104,20,CREAM,3,`stroke="${INK}" stroke-width="2.500"`)+T(382,268.500,'The Robson Gallery',10.5);
 s+=stand(388,HG,GREEN,'#8d8f98','#e9b58e',{apron:'#c98a4d',skirt:0,long:0})+L('M404 382q14-10 20-26','#1f5a4a',9)+C(426,354,5,'#e9b58e');
 s+=lampHang(76,248,170,60)+lampHang(420,274,150,56);
 return s}
const stair=()=>{let s='';for(let i=0;i<10;i++)s+=R(446+i*7.6,440-i*21.6,20,5,WOODD,1)+R(446+i*7.6,440-i*21.6,20,2,'#b67a40',1);return L('M448 454L526 232',WOOD,6)+s+L('M444 404L508 214',WOOD,4)+rep(4,i=>L(`M${452+i*18} ${428-i*52}v-46`,WOOD,2.500))};
function upstairs(){let s=R(12,4,516,222,'#f0957b')+R(12,190,516,36,'#c9684e')+rep(12,i=>L(`M${16+i*46} 226l${(i-5)*3}-36`,'#b45a42',1.4))+R(12,186,516,5,'#ffc9b6');
 s+=pic(34,40,76,54,snapTrain)+pic(34,106,76,54,snapMen)+pic(120,40,58,46,snapBoat);
 // the slide show given to visiting schools
 s+=R(206,30,164,112,INK,4)+R(212,36,152,100,'#fffdf5',2)+R(212,96,152,40,'#6cc2bd')+`<g transform="translate(286 104) scale(.36)">${barge()}</g>`+C(338,58,9,LAMP)+P('M212 96h152v4H212z','#4fa7a2')+L('M288 30v-26',INK,3)
 +P('M150 176l62-140v100z','#fff8d8','opacity=".3"')+R(128,172,28,14,INK,3)+C(154,178,4,LAMP)+R(136,186,4,32,INK)+R(122,216,34,4,INK,2);
 // a class on the bench
 s+=stand(398,218,'#2f4f7a','#3a2016','#c98d62',{long:1,skirt:'#23405f'})+L('M382 150q-10-8-14-18','#2f4f7a',9)+C(367,130,5,'#c98d62');
 s+=R(192,196,150,7,WOODD,2)+R(200,203,6,17,WOODD)+R(328,203,6,17,WOODD)+[[214,'#ffd36b','#241a18','#efc09a'],[250,'#7fd0cb','#7a3b1c','#f3caa6'],[286,'#fff','#1a1412','#8d5a3a'],[320,'#cdeeea','#d9a441','#f3caa6']].map(([x,a,b,c])=>at(x,198,.62,bust(0,0,a,b,c))).join('');
 // model boat in a glass case
 s+=R(38,190,78,30,WOOD,2)+R(38,190,78,5,'#b67a40')+R(44,160,66,30,'#cdeeea',2,'opacity=".55" stroke="#fff" stroke-width="2"')+at(77,187,.13,barge());
 return s+lampHang(120,4,180,60)+lampHang(420,4,180,64)}
function kitchen(){let s=R(664,246,272,210,'#31557d')+R(664,418,272,38,'#8a5a3a')+rep(6,i=>L(`M${670+i*50} 456l${(i-3)*4}-38`,WOODD,1.5))+R(664,414,272,5,'#4c759f')+rep(9,i=>L(`M${690+i*30} 246V414`,'#294a6e',1.5));
 // the range
 s+=R(676,326,84,92,'url(#pBrick)')+R(670,318,96,10,WOOD,2)+R(684,344,68,74,TAR,3)+R(690,352,28,30,'#0f1b29',2)+`<g class="flames">${P('M694 382q-2-14 8-20 1 7 6 8 2 6 4 12z','#ff8a2b')}</g>`+R(724,352,22,24,'#2f4358',2)+R(724,384,22,24,'#2f4358',2)+L('M727 364h16M727 396h16',LAMP,2)
 +P('M700 342q-3-16 12-16t12 16z','#5d7389')+L('M702 326q10-14 20 0','#5d7389',3)+L('M724 334l8-6','#5d7389',4)+steam(735,322)+C(684,308,9,CREAM)+C(684,308,9,'none',`stroke="${LAMP}" stroke-width="3"`)+L('M684 308v-5M684 308h4',INK,1.500)+R(700,302,8,16,SAIL,2)+R(744,300,12,18,'#e8d3a3',2);
 // table, loaf, lamp
 s+=shadow(902,HG,30)+R(876,398,54,7,'#c98a4d',2)+R(880,405,6,48,WOOD)+R(916,405,6,48,WOOD)+E(890,393,11,6,'#d9964a')+R(902,376,12,20,'url(#gGlass)',4)+R(900,394,16,4,LAMP,1)+C(908,384,20,'url(#gFire)')+C(908,385,3.5,LAMP);
 // fisherman mending his net
 s+=R(802,424,40,7,WOODD,2)+R(806,430,5,24,WOODD)+R(833,430,5,24,WOODD)+sit(822,HG,'#2a3f58','#d8d3c8','#e2a67c',{beard:'#efe9dc',cap:TAR,legs:'#6b4329',legs2:'#573620',boots:TAR})+P('M830 414q30-4 40 14 8 20-4 28h-54q-4-24 18-42z','url(#pNet)')+C(842,414,4.6,'#e2a67c','class="tap"');
 s+=pic(786,268,60,42,snapBoat,WOODD)+L('M878 262v10M870 272h40',WOODD,3)+P('M872 272l-8 54h34l-6-54z',LAMP)+P('M886 272l6 54h6l-6-54z','#000','opacity=".14"')+C(908,278,12,LAMP); 
 return s}
function bedroom(){let s=R(664,30,272,208,'#cfe5cf')+R(664,200,272,38,'#a8764c')+rep(6,i=>L(`M${670+i*50} 238l${(i-3)*4}-38`,'#8a5a3a',1.5))+R(664,196,272,5,'#eef7ea')+rep(17,i=>C(676+(i%9)*31,54+(i/9|0)*70,3,'#a9cdae'));
 s+=R(772,60,58,76,'#fff',3)+R(778,66,46,64,SEA)+P('M778 104h46v26h-46z','#4fa7a2')+at(802,112,.14,barge())+R(799,66,3,64,'#fff')+R(778,97,46,3,'#fff')+R(766,134,70,6,'#fff',2);
 s+=L('M680 214V150M760 214V176',INK,5)+L('M680 152h0M680 164h0',INK,8)+R(682,184,80,22,CREAM,4)+R(684,176,24,14,'#fff',6)+rep(12,i=>R(708+(i%6)*9,184+(i/6|0)*11,9,11,[SAIL,LAMP,'#31557d',PINK,GREEN][(i*2+(i/6|0))%5]))+`<g transform="translate(738 186) scale(.7)">${cat(0,0)}</g>`;
 s+=R(862,164,58,6,WOOD,2)+R(866,170,50,46,'#b67a40',2)+L('M868 186h46',WOODD,2)+P('M878 164q-4-16 4-22h12q8 8 2 22z','#fff')+L('M896 146q10 2 4 14','#fff',3)+L('M880 154h16','#5f8fc2',2.5)+pic(858,66,60,44,snapMen,WOOD)
 +R(790,190,48,26,WOOD,3)+R(790,190,48,8,'#b67a40',3)+R(811,196,6,8,LAMP,1);
 return s+lampHang(740,30,150,50)}
/* closed front of Plumbs Cottage, after the photos of the rebuilt house */
const sash=(x,y,w=52,h=66)=>R(x-6,y-6,w+12,h+12,'#fff',1)+R(x-9,y+h+4,w+18,6,'#fff',1)+R(x,y,w,h,'#3c6d7c')+P(`M${x} ${y+h}V${y+h*.4}L${x+w*.6} ${y}H${x+w}v${h*.3}L${x+w*.3} ${y+h}z`,'#6fb3b6','opacity=".7"')+R(x+w/2-1.5,y,3,h,'#fff')+R(x,y+h/2-2,w,4,'#fff')+P(`M${x} ${y}h12q0 30-12 40zM${x+w} ${y}h-12q0 30 12 40z`,CREAM,'opacity=".9"');
const front=()=>R(640,26,320,430,'url(#pBoard)')+R(640,26,320,14,INK,0,'opacity=".35"')+sash(676,80)+sash(868,80)+sash(676,300)+sash(868,300)+R(768,296,64,160,'#fff')+R(774,302,52,154,'#f1ece0')+R(780,310,40,56,'none',2,'stroke="#d5cdbb" stroke-width="2.500"')+R(780,376,40,66,'none',2,'stroke="#d5cdbb" stroke-width="2.500"')+C(818,372,3.4,LAMP)+R(764,452,72,6,'#8b98a5')+R(784,268,34,18,CREAM,3,`stroke="${LAMP}" stroke-width="2"`)+T(801,281,'2',13);
const cottageBody=()=>R(640,26,320,430,'url(#pBoard)')+P('M614 32L668-74H932L986 32z','url(#pTile)')+R(612,28,376,7,TAR,2)+L('M668-74H932','#d8795a',7)
 +R(842,-128,40,62,'url(#pBrick)')+R(836,-134,52,10,'#8f3c28',2)+P('M846-134l3-18h10l3 18zM863-134l3-18h10l3 18z','#c06246')+rep(3,i=>calm?'':C(870,-158,8,'#fff',`class="puff" style="animation-delay:${i*1.6}s"`));
const outStair=()=>P('M960 250h54v8h-54z',TAR)+L('M1010 254v200M966 258v196',TAR,6)+L('M1012 256L1084 456',TAR,8)+rep(8,i=>R(1010+i*8.6,268+i*23,22,5,TAR,1))+L('M960 214h54l74 200v42M1014 214v40',TAR,4)+rep(4,i=>L(`M${1030+i*16} ${258+i*44}v44`,TAR,2.5));
const centre=()=>{let s='';
 // roof and chimneys
 s+=R(46,-160,34,70,'url(#pBrick)')+R(86,-154,30,64,'url(#pBrick)')+R(41,-166,80,9,'#8f3c28',2)+P('M50-166l3-18h11l3 18zM92-166l3-18h11l3 18z','#c06246');
 s+=P('M-34 2L26-108H514L574 2z','url(#pSlate)')+L('M26-108H514','#6d89a2',7)+R(-36,-3,612,9,WOODD,2);
 // roof light and a gilded barge for a weather vane
 s+=P('M236-86h64l10 40h-84z',CREAM)+P('M242-81h52l7 30h-66z','url(#gGlass)')+L('M268-81v30',CREAM,3)
 +L('M452-108v-58',INK,4)+`<g transform="translate(452 -166)"><g class="vane">${L('M-34 4H34',INK,3)}${P('M34-3l12 7-12 7z',LAMP)}${at(-4,2,.2,barge())}</g></g>`;
 s+=R(-14,4,28,452,'#fffaf0')+R(-14,4,5,452,'#fff')+R(526,4,34,452,'url(#pBrick)')+R(-14,222,574,12,WOODD)+R(-14,222,574,4,'#8a5a3a');
 return s};
const plaque=()=>L('M560 250h44M572 250v10M598 250v10',INK,4)+R(562,260,48,58,INK,5)+R(565,263,42,52,GREEN,3)+T(586,282,'Leigh',12.5,'#fff')+T(586,296,'Heritage',9,LAMP)+T(586,308,'Centre',9,LAMP);

/* ---------- behind and around ---------- */
const house=(x,y,w,h,c,rf)=>R(x,y-h,w,h,c)+P(`M${x-5} ${y-h}l${w*.2+5}-${h*.45}h${w*.6}l${w*.2+5} ${h*.45}z`,rf)+rep(Math.max(1,w/34|0),i=>R(x+10+i*30,y-h+12,12,16,rf));
const church=(x,y,s,c,d)=>at(x,y,s,R(0,-150,54,150,c)+rep(4,i=>R(i*15,-162,9,14,c))+R(46,-178,10,30,c)+L('M51-178v-30',c,3)+P('M54-70h130l16 0v70H54z',c)+P('M50-70l24-42h110l22 42z',d)+R(20,-120,14,26,d,7)+C(27,-76,8,d)+rep(4,i=>P(`M${74+i*30} -16v-26q7-12 14 0v26z`,d)));
const hills=()=>P('M-2600 300Q-1900 236-1300 262T0 268T1300 250T2600 276V330H-2600z','#9bdcd6')+P('M-2600 306Q-1500 282-600 290T1200 284T2600 298V330H-2600z','#8bd4ce');
const water=()=>R(-2600,300,5200,170,'#5db9b5')+R(-2600,300,5200,5,'#a9e2dc')+rep(46,i=>R(-2500+i*110+(i%3)*30,316+(i*37%104),40+(i%4)*16,3,'#8fd6d0',1.5));
const leighHill=()=>P('M-2600 470V210Q-1700 60-1080 96T-420 260-60 470z','#69c1bb')+church(-980,104,.86,'#4fa9a4','#3f9692')
 +[[-1330,128,60,46],[-1240,116,74,54],[-1140,112,56,44],[-740,166,64,46],[-650,204,58,42],[-560,238,66,48],[-1500,150,70,50]].map(a=>house(...a,'#57b0ab','#439b96')).join('')
 +[[-840,140],[-790,150],[-1070,108],[-1420,140],[-470,262],[-430,276]].map(([x,y])=>C(x,y-18,24,'#4aa49b')+C(x+20,y-8,18,'#55afa5')).join('')
 +[[-420,440,90,80],[-320,440,70,66],[-240,440,84,74],[-560,440,100,78],[-690,440,84,70],[-820,440,96,82]].map(a=>house(...a,'#4fa9a4','#3b918d')).join('');
const train=()=>rep(3,i=>at(-i*168,0,1,R(0,-54,162,48,i==0?'#fff':'#fff',i==0?10:4)+(i==0?P('M128-54h22q12 0 14 20v28h-36z',SAIL):'')+R(0,-20,162,12,SAIL)+rep(4,j=>R(10+j*29,-46,22,18,'#2c5670',3))+C(28,-3,8,INK)+C(52,-3,8,INK)+C(112,-3,8,INK)+C(136,-3,8,INK)));
const rail=(id)=>R(-2600,428,3400,8,'#2f7f7c')+rep(40,i=>R(-2580+i*66,436,8,14,'#2f7f7c'))+`<g id="${id}" class="train"><g transform="translate(0 430) scale(.62)">${train()}</g></g>`;
const shed=(x,y,w,t,c=LAMP)=>R(x,y-96,w,96,'url(#pBoard)')+P(`M${x-10} ${y-92}l${w/2+10}-46 ${w/2+10} 46z`,'#3b546b')+R(x+12,y-62,w*.44,62,'#0f1b29')+R(x+14+w*.48,y-60,w*.34,30,'#fff')+R(x+17+w*.48,y-57,w*.34-6,24,'url(#gGlass)')+R(x+10,y-88,w-20,20,c,3)+T(x+w/2,y-73,t,14);
const bunting=(x1,y1,x2,y2,n)=>L(`M${x1} ${y1}Q${(x1+x2)/2} ${Math.max(y1,y2)+26} ${x2} ${y2}`,INK,1.6)+rep(n,i=>{const t=(i+.5)/n,x=lerp(x1,x2,t),q=(1-t)*(1-t)*y1+2*t*(1-t)*(Math.max(y1,y2)+26)+t*t*y2;return P(`M${x-7} ${q}h14l-7 15z`,[SAIL,'#fff',LAMP,GREEN][i%4])});
const GY=456;
const land=()=>P(`M-2600 ${GY}H1180L1330 ${GY+40}Q1500 ${GY+66} 1700 ${GY+74}V1900H-2600z`,INK)+R(-2600,GY,3780,10,'#2d435c')+rep(60,i=>R(-1500+i*44,GY+3,30,3,'#3f5872',1.5))
 +rep(15,i=>P(`M${-900+i*130} ${GY+70+i%4*44}q18-22 40-6 14 20-10 24-28 4-30-18z`,'#1c3350'))+rep(9,i=>E(-700+i*190,GY+130+(i%3)*60,13,9,'#284560'));
const buried=()=>at(150,GY+170,1,`<g transform="rotate(24)">${C(0,-62,12,'none','stroke="#4a6481" stroke-width="7"')+L('M0-50V44M-26-34H26M-46 12Q-40 46 0 48Q40 46 46 12M-54 22l8-12 10 8M54 22l-8-12-10 8','#4a6481',9)}</g>`)+at(400,GY+150,1,P('M-22 40q-26-34-6-62l-4-16h42l-4 16q20 28-6 62z','#6b4a4a')+L('M-24-8q18 6 40 0M-28 8q24 8 50 0','#8f6a5e',4)+L('M12-20q22 2 16 28','#6b4a4a',6))+at(700,GY+130,1,L('M-70 0Q0 34 80 6','#5a4a3c',11)+rep(6,i=>L(`M${-56+i*24} ${8+Math.sin(i/1.6)*7}q-10-30 ${-4+i*3}-52`,'#5a4a3c',7)))+[[520,96],[560,190],[300,110],[880,170],[40,110],[960,96]].map(([x,y])=>at(x,GY+y,1.2,P('M-13 0Q-13-13 0-13T13 0Q8 9 0 9T-13 0z','#6f8295')+L('M-7-1l3-9M0 0v-11M7-1l-3-9','#3f5872',1.6))).join('');
const shore=()=>P(`M1180 ${GY}l150 40q170 26 370 34h900v600H1180z`,'#cbb083')+P(`M1180 ${GY}l150 40q170 26 370 34h900v14h-900Q1400 ${GY+80} 1180 ${GY+16}z`,'#e6cf9f')+rep(20,i=>E(1230+i*22,GY+34+(i*13%30),5,3,i%2?CREAM:'#a98c5d'))
 +R(1172,GY-10,16,120,WOODD,2)+R(1110,GY-6,80,8,WOOD,2)+L(`M1181 ${GY-10}v-40`,WOODD,8)+C(1181,GY-52,7,WOOD);
const quayBoats=()=>`<g class="bob">${at(1500,GY+36,1.05,cockler('#2f6fa8',CREAM,'LEIGH'))}</g><g class="bob b2">${at(1775,GY+58,1,cockler(SAIL,'#fff','ESSEX'))}</g>`;
function worldArt(){return R(-2600,-2600,5200,3000,SEA)+`<g id="far">${C(1010,-210,62,'#a5e2dc')}${hills()}${water()}${at(-1500,330,.5,barge())}<g class="sail1">${at(1320,322,.62,barge())}</g>${at(1760,316,.36,bawley(INK))}${leighHill()}${gull(560,-190,1.1)}${gull(650,-160,.8,-1)}${gull(1180,-60,1,-.6)}${gull(1500,20,.8,-1.4)}</g>`
 +rail('train1')+land()+buried()+shore()
 +`<g class="bob b3">${at(1960,GY-6,.95,bawley(GREEN))}</g>`+quayBoats()
 +R(1186,GY+42,0,0,INK)+P(`M1330 ${GY+52}Q1600 ${GY+92} 2600 ${GY+76}V1900H1215z`,'#3f9f9c')+P(`M1330 ${GY+52}Q1600 ${GY+92} 2600 ${GY+76}v9Q1600 ${GY+103} 1330 ${GY+52}z`,'#a9e2dc')+rep(12,i=>R(1480+i*90,GY+112+(i*29%70),50,4,'#7fd0cb',2))
 +centre()+`<g class="room" data-i="1" tabindex="-1">${upstairs()}${R(12,4,516,222,'url(#gShade)')}${R(12,4,516,222,'url(#gSide)')}</g><g class="room" data-i="0">${forge()}${stair()}${R(12,232,516,224,'url(#gShade)')}${R(12,232,516,224,'url(#gSide)')}</g>`
 +R(12,222,440,10,WOODD)+R(510,222,18,10,WOODD)+R(12,4,516,222,INK,0,'class="dim" data-i="1" opacity="0"')+R(12,232,516,224,INK,0,'class="dim" data-i="0" opacity="0"')+plaque()
 +cottageBody()+outStair()+`<g class="room" data-i="2">${bedroom()}${kitchen()}${R(664,30,272,208,'url(#gShade)')}${R(664,246,272,210,'url(#gShade)')}${R(664,30,272,426,'url(#gSide)')}${R(640,238,320,10,WOODD)}</g>`+R(664,30,272,426,INK,0,'class="dim" data-i="2" opacity="0"')
 +`<g id="front">${front()}</g>`+barrel(608,GY,.9)+basket(1012,GY,.8)
 +`<g class="room" data-i="3">${barrel(1128,GY-6,.9)}${stand(1092,GY,SAIL,'#1a1412','#8d5a3a',{swest:LAMP,legs:LAMP,legs2:'#e0b54e'})}</g>`
 +`<g id="walker"><g id="wbody">${at(-34,0,.8,dog(0,0,.8))}${at(0,0,.74,stand(0,0,LAMP,'#7a3b1c','#f3caa6',{long:1,legs:'#2f4f7a',legs2:'#26405f',boots:SAIL}))}</g></g>`
 +`<g id="tags">${[['Upstairs',-14,96],['The forge',-14,318]].map(([n,x,y])=>{const w=n.length*11+34;return `<g>${L(`M${x} ${y-22}H${x-w-10}`,INK,5)}${L(`M${x-14} ${y-22}v12M${x-w+2} ${y-22}v12`,INK,2.5)}${R(x-w-8,y-10,w,38,INK,9)}${R(x-w-5,y-7,w-6,32,'#fff',7)}${T(x-w/2-8,y+16,n,20)}</g>`}).join('')}</g>`}

/* ---------- the waterfront at the foot of each page ---------- */
function harbour(){return hills()+water()+`<g class="sail2">${at(-900,350,.8,barge())}</g>${at(980,330,.5,barge())}${gull(-360,60,1.1)}${gull(-280,96,.8,-1)}${gull(520,40,1,-.5)}`
 +R(-2600,392,5200,120,'#4aa9a6')+rep(30,i=>R(-1500+i*110,402+(i*31%50),50,3,'#7fd0cb',1.5))
 +`<g class="bob">${at(-690,420,.9,cockler('#2f6fa8',CREAM,'LEIGH'))}</g><g class="bob b2">${at(-60,424,.94,cockler(SAIL,'#fff','ESSEX'))}</g><g class="bob b3">${at(640,418,.9,bawley(GREEN))}</g>`
 +R(-2600,440,5200,16,WOOD)+R(-2600,440,5200,5,'#b67a40')+rep(40,i=>R(-2580+i*130,436,14,70,WOODD,2))+R(-2600,456,5200,500,INK)
 +shed(210,440,150,'COCKLES')+shed(376,440,120,'SHRIMPS',PINK)+bunting(210,320,496,320,14)
 +stand(166,440,'#fff','#3a2016','#efc09a',{apron:SAIL})+stand(82,440,'#31557d','#d9a441','#f3caa6',{long:1,skirt:SAIL})+dog(28,440,.8)
 +basket(536,440,.9)+basket(580,440,.8)+barrel(-300,440,1)+stand(-360,440,'#26405f','#ddd','#e2a67c',{beard:'#efe9dc',cap:TAR,legs:LAMP,legs2:'#e0b54e'})
 +R(-560,414,110,8,CREAM,2)+R(-560,392,110,7,CREAM,2)+R(-552,414,6,26,INK)+R(-464,414,6,26,INK)+at(-520,418,.8,sit(0,27,GREEN,'#8d8f98','#e9b58e',{}))}

/* ---------- picture for each subject, 460 by 300 ---------- */
const ART={
 cottage:()=>R(-400,248,1260,52,GREEN)+C(400,60,30,LAMP)+at(12,112,.4,'')+`<g transform="translate(-164 80) scale(.44 .42)"><g transform="translate(140 -10)">${cottageBody()}${front()}${outStair()}</g></g>`.replace('translate(-164 80)','translate(-190 62)')+rep(9,i=>L(`M${330+i*14} 250q-3-16 ${i%2?4:-4}-24`,'#7dbf8b',3))+at(384,250,.6,stand(0,0,SAIL,'#241a18','#c98d62',{})),
 forge:()=>R(-400,250,1260,50,'#5b2a1d')+`<g class="fire">${C(170,150,110,'url(#gFire)')}</g>`+P('M130 0h80v40l44 70H86l44-70z',TAR)+L('M86 110h168','#45596e',5)+R(90,164,160,88,'url(#pBrick)',2)+R(82,154,176,14,TAR,2)+`<g class="flames">${P('M126 156q-8-24 12-38 0 14 12 18 2-20 20-34 4 20 16 26 8-6 8-14 18 20 6 42z','#ff8a2b')}${P('M142 156q-4-14 8-24 4 10 12 8 2-12 12-16 4 12 12 16 2 10-2 16z',LAMP)}</g>`+at(322,252,1.5,shadow(0,0,26)+P('M-16 0l3-30h28l3 30z',WOOD)+P('M-30-54h56q6 0 8 5-10 8-22 8l3 11h-30l3-11q-14-2-18-13z',INK)+L('M-28-52h54','#5d7389',2.5))+`<g class="hit">${L('M352 158l46-50',WOOD,9)}${R(330,136,40,24,'#5d7389',4,'transform="rotate(-48 350 148)"')}</g>`,
 paper:()=>R(-400,258,1260,42,WOOD)+[[-9,'#f4dfb4'],[5,'#fff'],[-2,'#fffaf0']].map(([a,c],i)=>`<g transform="rotate(${a} 230 170)">${R(126,44,208,226,INK,4,'opacity=".12" transform="translate(5 6)"')}${R(126,44,208,226,c,3)}${i==2?T(230,86,'Leighway',36,SAIL)+R(142,98,176,4,INK)+R(142,112,84,62,'#7fd0cb')+at(184,164,.24,barge())+rep(6,j=>R(236,114+j*11,j==5?52:82,5,'#9aa7b4',2))+rep(6,j=>R(142,188+j*12,j==5?60:80,5,'#9aa7b4',2)+R(236,188+j*12,j==5?40:82,5,'#9aa7b4',2)):''}</g>`).join('')+L('M352 238l54-64',INK,9)+C(424,152,30,'#cdeeea',`stroke="${INK}" stroke-width="8"`)+L('M410 144q8-10 18-8','#fff',4),
 family:()=>{const n=[[230,62],[130,140],[330,140],[70,222],[180,222],[284,222],[390,222]],e=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]],h=['#ddd','#3a2016','#8d8f98','#d9a441','#1a1412','#7a3b1c','#241a18'],k=['#e2a67c','#efc09a','#e9b58e','#f3caa6','#8d5a3a','#f3caa6','#c98d62'],b=[INK,SAIL,GREEN,LAMP,'#31557d',PINK,'#fff'];return e.map(([a,c])=>L(`M${n[a]}V${(n[a][1]+n[c][1])/2}H${n[c][0]}V${n[c][1]}`,INK,5)).join('')+n.map(([x,y],i)=>`<svg x="${x-38}" y="${y-38}" width="76" height="76" viewBox="-38 -38 76 76"><clipPath id="fa${i}"><circle r="34"/></clipPath>${C(0,0,37,INK)}${C(0,0,34,CREAM)}<g clip-path="url(#fa${i})">${bust(0,46,b[i],h[i],k[i],{long:i%2,beard:i==0?'#efe9dc':0,cap:i==0?TAR:0})}</g></svg>`).join('')},
 rules:()=>R(-400,254,1260,46,INK)+[[34,'#c06246','#8c3621',120],[166,'#f4dfb4','#3b546b',144],[298,'#fff','#b34a2e',112]].map(([x,c,r,h],i)=>R(x,254-h,122,h,c)+P(`M${x-10} ${254-h}l24-46h94l24 46z`,r)+R(x+90,254-h-62,18,34,'url(#pBrick)')+[0,1].map(j=>at(x+18+j*50,254-h+22,.6,sash(0,0))).join('')+R(x+46,206,30,48,[GREEN,SAIL,INK][i],2)).join('')+at(356,132,1,C(0,0,46,'#cdeeea',`stroke="${INK}" stroke-width="10"`)+L('M34 34l44 46',INK,16)+L('M34 34l44 46',WOOD,8)+L('M-18 2l12 14 26-30',GREEN,10)),
 talk:()=>R(-400,254,1260,46,'#a8321c')+R(60,28,210,136,INK,6)+R(70,38,190,116,'#fffdf5',2)+R(70,112,190,42,'#6cc2bd')+at(170,124,.42,barge())+L('M165 28V0',INK,4)+stand(330,254,GREEN,'#8d8f98','#e9b58e',{beard:'#cfcfd4'})+L('M312 176q-22-8-34-26',GREEN,10)+C(277,148,6,'#e9b58e')+[[60,LAMP,'#241a18'],[124,'#fff','#d9a441'],[188,'#31557d','#ddd'],[250,PINK,'#7a3b1c']].map(([x,s,h])=>P(`M${x-34} 300v-26q0-24 34-24t34 24v26z`,s)+R(x-17,204,34,46,h,16)).join(''),
 shop:()=>R(-400,248,1260,52,WOOD)+R(-400,248,1260,8,'#b67a40')+[[60,SAIL,'POSTCARD','MEMORIES',118],[196,GREEN,'OLD','LEIGH',104]].map(([x,c,a,b,w],i)=>`<g transform="rotate(${i?3:-4} ${x+50} 248)">${R(x,96,w,152,c,4)}${R(x,96,12,152,'#000',0,'opacity=".2"')}${R(x+22,112,w-32,66,CREAM,2)}${at(x+22+(w-32)/2,166,.22,i?bawley(INK):barge())}${T(x+w/2+5,202,a,17,'#fff')}${T(x+w/2+5,222,b,17,'#fff')}</g>`).join('')+R(330,130,96,118,TAR,6)+[[344,146,LAMP],[388,146,PINK],[344,190,SEA],[388,190,'#fff']].map(([x,y,c],i)=>R(x,y,30,34,c,5)+(i%2?C(x+15,y+17,7,SAIL):P(`M${x+6} ${y+24}h18l-9-16z`,INK))).join('')+R(330,116,96,20,SAIL,4)+T(378,131,'MAGNETS',13,'#fff'),
 member:()=>R(-400,256,1260,44,GREEN)+`<g transform="rotate(-5 200 150)">${R(56,64,280,168,INK,16,'opacity=".18" transform="translate(6 8)"')}${R(56,64,280,168,'#fff',16)}${P('M56 80q0-16 16-16h248q16 0 16 16v30H56z',SAIL)}${T(196,98,'Household member',23,'#fff')}${R(76,128,76,84,SEA,6)}${at(114,198,.26,barge())}${rep(3,i=>R(172,134+i*22,[130,100,118][i],9,'#ccd5dc',4))}${T(272,214,'£12',30)}</g>`+stand(392,258,LAMP,'#241a18','#c98d62',{}),
 camera:()=>R(-400,254,1260,46,INK)+[[30,52,150,110,-6,snapBoat],[176,30,158,116,3,snapTrain],[300,96,140,104,7,snapMen]].map(([x,y,w,h,a,s])=>`<g transform="rotate(${a} ${x+w/2} ${y+h/2})">${R(x+5,y+6,w,h+18,INK,3,'opacity=".18"')}${R(x,y,w,h+18,'#fff',3)}<svg x="${x+8}" y="${y+8}" width="${w-16}" height="${h-12}" viewBox="0 0 80 50" preserveAspectRatio="xMidYMid slice">${s}</svg></g>`).join('')+shadow(200,256,80)+R(130,176,140,80,TAR,12)+R(162,162,44,18,TAR,5)+R(130,196,140,34,SAIL)+C(200,214,34,'#5d7389')+C(200,214,26,INK)+C(200,214,16,'#31557d')+C(193,207,5,'#fff')+C(252,188,5,LAMP),
 trail:()=>P('M0 200Q120 120 260 178T460 130V300H0z','#4fa990')+P('M0 250Q160 180 300 232T460 210V300H0z',GREEN)+L('M20 300Q120 230 220 262T360 200 430 148','#f4dfb4',14)+L('M20 300Q120 230 220 262T360 200 430 148',WOOD,3,'stroke-dasharray="2 14"')+R(146,70,12,186,WOODD,3)+[[SAIL,'Church Hill',1,84],['#fff','High Street',-1,118],[LAMP,'Strand Wharf',1,152]].map(([c,t,d,y])=>P(d>0?`M136 ${y}h140l18 14-18 14H136z`:`M168 ${y}H34l-18 14 18 14h134z`,c,`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)+T(d>0?204:98,y+20,t,17,c==SAIL?'#fff':INK)).join('')+at(338,226,.86,stand(0,0,SAIL,'#1a1412','#8d5a3a',{}))+dog(386,226,.8),
 domesday:()=>R(-400,262,1260,38,WOODD)+P('M40 92Q140 58 228 92V262Q140 232 40 262z','#f6ead0')+P('M416 92Q320 58 228 92V262Q320 232 416 262z','#fff8e6')+P('M228 92Q214 80 196 78V244q18 4 32 18z','#000','opacity=".08"')+T(92,142,'L',58,SAIL)+rep(6,i=>R(i<3?120:62,112+i*22,i<3?82:140,5,'#8a7550',2))+rep(3,i=>R(250,104+i*18,i==2?80:140,5,'#8a7550',2))+at(328,232,.36,bawley(INK))+L('M384 60l-50 84',CREAM,12)+L('M384 60l-50 84',SAILD,3)+P('M334 144l-8 20 16-14z',INK),
 pint:()=>R(-400,250,1260,50,WOODD)+R(40,30,12,222,WOODD,3)+L('M46 44H190',WOODD,9)+L('M84 46v18M166 46v18',INK,3)+R(66,64,118,96,INK,10)+R(72,70,106,84,GREEN,7)+at(125,140,.3,bawley(SAILD))+at(310,250,1,shadow(0,0,60)+P('M-46-120H46L38 0H-38z','#e9a83a')+P('M-46-120H46L45-104H-45z','#fff6dd')+rep(5,i=>C(-36+i*18,-120,14,'#fff'))+L('M44-96q38 0 34 34t-40 32','#fff',11)+P('M-34-96h12l4 84h-10z','#fff','opacity=".35"')),
 carriage:()=>R(-400,250,1260,50,INK)+R(-400,244,1260,7,'#8b98a5')+rep(14,i=>R(-380+i*70,251,34,9,WOODD))+P('M40 96Q230 58 420 96v14H40z',INK)+R(52,108,356,104,GREEN,4)+R(52,166,356,46,CREAM)+rep(5,i=>R(74+i*66,120,46,36,'url(#gGlass)',4,`stroke="#fff" stroke-width="4"`))+R(44,210,372,12,INK,2)+[110,166,300,356].map(x=>C(x,228,20,INK)+C(x,228,10,'#8b98a5')).join('')+T(230,197,'PIER',24,GREEN),
 dinghy:()=>R(-400,206,1260,94,'#4fa7a2')+rep(9,i=>R(-60+i*70,224+(i*17%50),46,4,'#a9e2dc',2))+[[130,214,1,'#fff'],[320,206,.72,LAMP]].map(([x,y,k,c])=>at(x,y,k,L('M0-6V-176',WOODD,6)+P('M-6-170L-66-22H-6z',c)+P('M6-150L56-22H6z',SAIL)+P('M-70-12H74Q60 22 36 24H-40Q-62 18-70-12z',INK)+L('M-70-12H74','#fff',4))).join(''),
 wharf:()=>R(-400,190,1260,110,'#4fa7a2')+R(-400,186,560,20,WOOD)+R(-400,186,560,6,'#b67a40')+rep(4,i=>R(18+i*44,204,12,96,WOODD))+at(30,186,1,shed(0,0,96,'WHARF'))+at(320,214,.86,cockler('#2f6fa8',CREAM,'LEIGH'))+barrel(142,186,.7),
 school:()=>ART.talk()};
/* the creek in cross section: mud in front, water rising behind it */
function tideArt(){const mud='M0 196H120V232Q200 250 270 272T420 318Q520 350 600 372T760 392Q860 392 930 352T1200 316V470H0z';
 const buried=[[180,290],[250,310],[330,338],[400,352],[480,378],[1010,372],[1090,352],[1150,372]];
 return R(0,0,1200,470,'#a9e0db')+`<svg x="0" y="0" width="1200" height="470" viewBox="0 0 1200 470"><g transform="translate(500 -88)">${P('M-600 306Q-300 262 0 268T700 262V330H-600z','#8fd3cd')}</g>${at(905,214,.24,barge())}${C(1060,70,30,'#fff','opacity=".8"')}</svg>`
 +`<g id="tw">${R(0,0,1200,400,'#3f9f9c')}${R(0,0,1200,5,'#d9f4f1')}${rep(16,i=>R(30+i*76,22+(i*23%66),44,3,'#7fd0cb',1.5))}</g>`
 +[[262,252,-9,.72,cockler('#2f6fa8',CREAM,'LEIGH')],[520,330,8,.78,cockler(SAIL,'#fff','ESSEX')],[800,352,-3,.8,bawley(GREEN)]].map(([x,b,l,s,a])=>`<g class="tb" data-x="${x}" data-bed="${b}" data-lean="${l}" data-s="${s}">${a}</g>`).join('')
 +P(mud,'#9c7f58')+P('M120 232Q200 250 270 272T420 318Q520 350 600 372T760 392Q860 392 930 352T1200 316v12Q1000 330 930 364T760 404Q660 402 600 384T420 330 270 284 120 246z','#c4a677')
 +P('M0 262Q300 330 600 420T1200 400V470H0z','#7c6242')+P('M0 340Q300 400 600 452T1200 440V470H0z','#5f4a31')
 +buried.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*37%60-30})">${P('M-13 0Q-13-13 0-13T13 0Q8 9 0 9T-13 0z',i%2?CREAM:'#ecd3b4',`stroke="#7c6242" stroke-width="2"`)}${L('M-7-1l3-9M0 0v-11M7-1l-3-9','#b98f63',1.6)}</g>`).join('')
 +R(0,176,128,22,WOOD)+R(0,176,128,6,'#b67a40')+rep(4,i=>R(8+i*36,198,12,80,WOODD))+at(18,176,.8,shed(0,0,86,'SHED'))+at(110,176,.7,stand(0,0,LAMP,'#241a18','#c98d62',{legs:'#2f4f7a',legs2:'#26405f'}))
 +`<g id="tlow">${bird(960,340,1.1)}${bird(1040,326,.9)}${bird(1130,321,1)}${bird(640,384,.8)}</g>`+gull(420,60,1)+gull(480,90,.7,-1)}
/* the smithy as the volunteers found it, and seven tons of metal */
function scrapArt(){const bits=(s)=>{seed=s;return rep(9,i=>{const x=-46+rnd()*92,y=-8-rnd()*54,c=['#7d8a96','#a4552f','#4c5c6c','#8f6a4a','#b7c1c9'][rnd()*5|0],r=rnd()*180;return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})">${[()=>R(-30,-5,60,10,c,2),()=>C(0,0,17,'none',`stroke="${c}" stroke-width="8"`),()=>R(-17,-12,34,24,c,2)+C(0,0,6,INK,'opacity=".5"'),()=>L('M-26 0q13-22 26 0t26 0',c,7),()=>P('M-14-14h28v9H-5v19h-9z',c)][i%5]()}</g>`})+P('M-60 2Q-44-22-8-20T60 2z','#6b4a38')};
 const spots=[[120,372,5],[236,374,21],[352,372,33],[470,374,48],[178,304,61],[296,302,72],[412,306,95]];
 return R(0,0,600,420,PINK)+R(0,374,600,46,INK)+P('M20 118L84 34H516L580 118z','url(#pSlate)')+R(34,116,532,260,'#efe3cc')+R(34,116,532,14,WOODD)+R(26,116,18,260,'#fffaf0')+R(552,116,24,260,'url(#pBrick)')
 +`<g class="hid"><svg x="60" y="150" width="460" height="226" viewBox="24 232 500 224">${forge()}</svg></g>`
 +[[92,0],[300,0],[508,0]].map(([x])=>R(x-4,130,8,246,SAIL)+R(x-7,240,14,12,INK)+R(x-16,128,32,6,INK)+R(x-16,370,32,6,INK)).join('')
 +[4,5,6,0,1,2,3].map(i=>{const[x,y,s]=spots[i];return `<g class="heap" tabindex="0" role="button" aria-label="Scrap pile ${i+1}">${at(x,y,1.12,bits(s))}</g>`}).join('')}
