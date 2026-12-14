document.body.insertAdjacentHTML("afterbegin",'<svg width="0" height="0" style="position:absolute">\n  <defs id="defs">\n    <filter id="felt" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">\n      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" result="warp"/>\n      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="shape"/>\n      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="3" result="n"/>\n      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.9 0 0 0 .5" result="dk"/>\n      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .85  0.8 0 0 0 -.48" result="lt"/>\n      <feComposite in="dk" in2="shape" operator="in" result="dkIn"/>\n      <feComposite in="lt" in2="shape" operator="in" result="ltIn"/>\n      <feGaussianBlur in="shape" stdDeviation="5" result="bl"/>\n      <feComposite in="shape" in2="bl" operator="out" result="edgeA"/>\n      <feFlood flood-color="#160a03" flood-opacity=".6"/>\n      <feComposite in2="edgeA" operator="in" result="edge"/>\n      <feMerge><feMergeNode in="shape"/><feMergeNode in="dkIn"/><feMergeNode in="ltIn"/><feMergeNode in="edge"/></feMerge>\n    </filter>\n    <filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#120602" flood-opacity=".55"/></filter>\n    <filter id="cast" x="-30%" y="-30%" width="160%" height="160%"><feColorMatrix type="matrix" values="0 0 0 0 .04  0 0 0 0 .02  0 0 0 0 .01  0 0 0 .5 0"/><feGaussianBlur stdDeviation="9"/></filter>\n    <filter id="sil" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0 0 0 0 .05  0 0 0 0 .03  0 0 0 0 .02  0 0 0 1 0"/></filter>\n    <filter id="blur4"><feGaussianBlur stdDeviation="5"/></filter>\n    <filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>\n    <filter id="haze" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>\n    <filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>\n    <filter id="rim" x="-10%" y="-10%" width="120%" height="120%">\n      <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feGaussianBlur in="d" stdDeviation="7" result="b"/>\n      <feFlood flood-color="#ffd98a" flood-opacity=".6"/><feComposite in2="b" operator="in" result="g"/>\n      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>\n    </filter>\n    <filter id="paper" x="0" y="0" width="100%" height="100%">\n      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4" result="n"/>\n      <feColorMatrix in="n" type="matrix" values="0 0 0 0 .16  0 0 0 0 .10  0 0 0 0 .05  -1.1 0 0 0 .72"/>\n    </filter>\n    <filter id="bgfelt" x="0" y="0" width="100%" height="100%">\n      <feTurbulence type="fractalNoise" baseFrequency="1.0" numOctaves="2" seed="11" result="n"/>\n      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.4 0 0 0 .9" result="dk"/>\n      <feComposite in="dk" in2="SourceGraphic" operator="in" result="d2"/>\n      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d2"/></feMerge>\n    </filter>\n    <radialGradient id="vig" cx=".5" cy=".46" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>\n    <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></linearGradient>\n  </defs>\n</svg>');

const NS='http://www.w3.org/2000/svg';
let UID=0;
const DEFS=document.getElementById('defs');
function el(p,t,a={}){const e=document.createElementNS(NS,t);for(const k in a){if(a[k]===undefined||a[k]===null)continue;if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}
function cellIn(box){const c=box.appendChild(document.createElement('div'));c.className='cell';return c;}
function hx(c){c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.substr(i,2),16));}
function mix(c,t,a){const x=hx(c),y=hx(t);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*a).toString(16).padStart(2,'0')).join('');}
const LT=(c,a)=>mix(c,'#ffffff',a), DK=(c,a)=>mix(c,'#000000',a);
function lum(c){const [r,g,b]=hx(c);return (0.299*r+0.587*g+0.114*b)/255;}
const GC={};
function grad(c){if(GC[c])return GC[c];const id='g'+(UID++);const g=el(DEFS,'linearGradient',{id,x1:0,y1:0,x2:.25,y2:1});el(g,'stop',{offset:0,'stop-color':LT(c,.16)});el(g,'stop',{offset:.55,'stop-color':c});el(g,'stop',{offset:1,'stop-color':DK(c,.2)});return GC[c]=`url(#${id})`;}
const E=(cx,cy,rx,ry)=>({t:'ellipse',a:{cx,cy,rx,ry}});
const C=(cx,cy,r)=>({t:'circle',a:{cx,cy,r}});
const R=(x,y,width,height,rx=0)=>({t:'rect',a:{x,y,width,height,rx}});
const D=d=>({t:'path',a:{d}});
function P(parent,s,fill,o={}){
  const g=el(parent,'g',{filter:o.sh===false?null:'url(#sh)',transform:o.tf,opacity:o.op});
  const base=el(g,s.t,{...s.a,fill:o.nograd?fill:grad(fill),filter:o.flat?null:'url(#felt)'});
  const st=o.st===undefined?(lum(fill)<.55?'#fff1d6':DK(fill,.5)):o.st;
  if(st){const bb=base.getBBox();const ins=o.inset??Math.min(6,Math.min(bb.width,bb.height)*.13);
    if(bb.width>2*ins+6&&bb.height>2*ins+6){const sx=(bb.width-2*ins)/bb.width,sy=(bb.height-2*ins)/bb.height,cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;
      el(g,s.t,{...s.a,fill:'none',stroke:st,'stroke-width':o.sw||2.2,'stroke-dasharray':o.da||'7 5','stroke-linecap':'round',opacity:o.so??.8,transform:`translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`});}}
  return g;
}
function S(p,d,stroke,w,o={}){return el(p,'path',{d,fill:'none',stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o});}
function gem(p,x,y,r,c){const g=el(p,'g',{filter:'url(#sh)'});el(g,'circle',{cx:x,cy:y,r:r*1.38,fill:grad('#E8B530')});el(g,'circle',{cx:x,cy:y,r:r*1.38,fill:'none',stroke:'#7a4a0c','stroke-width':Math.max(1,r*.16)});el(g,'circle',{cx:x,cy:y,r,fill:grad(c)});el(g,'ellipse',{cx:x-r*.33,cy:y-r*.38,rx:r*.36,ry:r*.24,fill:'#fff',opacity:.9});return g;}
function bead(p,x,y,r,c){const g=el(p,'g',{filter:'url(#sh)'});el(g,'circle',{cx:x,cy:y,r,fill:grad(c)});el(g,'circle',{cx:x-r*.3,cy:y-r*.35,r:r*.32,fill:'#fff',opacity:.75});}
function beads(p,cx,cy,rx,ry,a0,a1,n,r,cols){for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180;bead(p,cx+rx*Math.cos(a),cy+ry*Math.sin(a),r,cols[i%cols.length]);}}
function trim(p,d,w=12,c='#F2C230',dot='#C0392B'){const g=el(p,'g',{filter:'url(#sh)'});el(g,'path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round',filter:'url(#felt)'});el(g,'path',{d,fill:'none',stroke:DK(c,.45),'stroke-width':1.5,'stroke-dasharray':'5 4',opacity:.8});el(g,'path',{d,fill:'none',stroke:dot,'stroke-width':w*.42,'stroke-dasharray':`0 ${w*1.25}`,'stroke-linecap':'round'});return g;}
function pin(p,x,y,r,skin){P(p,C(x,y,r),LT(skin,.22),{st:DK(skin,.35),inset:r*.25,sw:1.6,da:'4 3'});el(p,'circle',{cx:x,cy:y,r:r*.34,fill:grad('#E8B530'),stroke:'#7a4a0c','stroke-width':1.2});el(p,'circle',{cx:x-r*.1,cy:y-r*.12,r:r*.1,fill:'#fff',opacity:.9});}
const INK='#1a0c05';
function sky(sv,w,h,top,bot){const id='sk'+(UID++);const g=el(DEFS,'linearGradient',{id,x1:0,y1:0,x2:0,y2:1});el(g,'stop',{offset:0,'stop-color':top});el(g,'stop',{offset:1,'stop-color':bot});el(sv,'rect',{width:w,height:h,fill:`url(#${id})`,filter:'url(#bgfelt)'});}
function finish(sv,w,h,dust=true){if(dust)for(let i=0;i<Math.round(w*h/9000);i++){const x=(i*397.3)%w,y=(i*233.7)%h,r=.8+(i%4)*.7;el(sv,'circle',{cx:x,cy:y,r,fill:'#ffe2a8',opacity:.18+(i%5)*.08});}
  el(sv,'rect',{width:w,height:h,fill:'url(#vig)'});el(sv,'rect',{width:w,height:h,filter:'url(#paper)',opacity:.35});}
function hazeBand(sv,y,h,w,c='#f0b07a',op=.22){el(sv,'rect',{x:-40,y,width:w+80,height:h,fill:c,opacity:op,filter:'url(#glow)'});}

/* ---------- FEATURES ---------- */
function eye(p,x,y,type,m,o={}){
  if(typeof EYEX!=='undefined'&&EYEX[type])return EYEX[type](p,x,y,m,o);
  const g=el(p,'g',{transform:`translate(${x} ${y}) scale(${m?-1:1} 1)`});
  if(type==='happy'){S(g,'M-20 7 Q0 -13 20 5',INK,5);S(g,'M18 3 l8 -5 M20 6 l9 -1',INK,2.4);return g;}
  if(type==='serene'){S(g,'M-20 -2 Q0 12 20 -2',INK,5);S(g,'M-9 5 l-2 6 M1 7 l0 7 M11 5 l2 6',INK,2.2);return g;}
  if(type==='closed3'){S(g,'M0 -16 Q7 0 0 16 Q-7 0 0 -16Z',INK,2.5,{fill:DK(o.skin||'#7FA6C9',.2)});return g;}
  let shape='M-22 3 Q-4 -16 22 -2 Q4 14 -22 3Z',lid='M-25 4 Q-4 -19 24 -2',wing='M22 -2 l9 -7';
  if(type==='surprised'){shape='M-19 0 A19 19 0 1 0 19 0 A19 19 0 1 0 -19 0Z';lid='M-21 -6 Q0 -24 21 -6';wing='M19 -8 l7 -6';}
  if(type==='angry'||type==='slit'){shape='M-22 4 Q0 -6 22 -9 Q8 12 -22 4Z';lid='M-24 5 Q0 -7 24 -10';wing='M22 -10 l9 -4';}
  if(type==='sad'){shape='M-22 0 Q-2 -14 22 4 Q2 14 -22 0Z';lid='M-24 1 Q-2 -15 24 5';wing='M22 5 l7 3';}
  const scl=(type==='angry'||type==='slit')?'#F2B632':'#FFF6E6';
  const cid='c'+(UID++);const cp=el(DEFS,'clipPath',{id:cid});el(cp,'path',{d:shape});
  if(type==='divine') el(g,'circle',{cx:0,cy:0,r:30,fill:'#FFD36b',opacity:.75,filter:'url(#blur4)'});
  el(g,'path',{d:shape,fill:scl});
  const ig=el(g,'g',{'clip-path':`url(#${cid})`});
  el(ig,'path',{d:'M-30 -20 H30 V-4 Q0 -10 -30 -4Z',fill:'#000',opacity:.12});
  if(type==='slit'){el(ig,'ellipse',{cx:2,cy:0,rx:3,ry:12,fill:'#120804'});}
  else{const ir=type==='surprised'?7:(type==='angry'?7.5:10.5);const ic=type==='divine'?'#D9901A':(type==='angry'?'#6a1a08':(o.iris||'#3a2210'));
    const ix=o.look==='side'?9:(o.look==='sideM'?-5:(type==='surprised'?0:2)),iy=o.look==='up'?-4:1;
    el(ig,'circle',{cx:ix,cy:iy,r:ir,fill:ic});el(ig,'circle',{cx:ix,cy:iy,r:ir*.5,fill:'#120804'});}
  el(g,'circle',{cx:type==='surprised'?3:6,cy:-3,r:3.2,fill:'#fff'});
  el(g,'circle',{cx:-2,cy:5,r:1.4,fill:'#fff',opacity:.9});
  S(g,lid,INK,5);S(g,wing,INK,3);
  if(type!=='surprised')S(g,'M-16 8 Q2 13 18 4',INK,1.6,{opacity:.5});
  if(type==='sad'){el(g,'path',{d:'M10 16 Q4 26 10 30 Q16 26 10 16Z',fill:'#8fd3ff',stroke:'#4aa3d6','stroke-width':1});el(g,'circle',{cx:8.5,cy:25,r:1.6,fill:'#fff'});}
  return g;
}
function brow(p,x,y,type,m,c){const g=el(p,'g',{transform:`translate(${x} ${y}) scale(${m?-1:1} 1)`});
  const d={calm:'M-24 2 Q0 -10 26 -2',angry:'M-28 9 Q-2 -1 26 -11',sad:'M-24 -9 Q0 -5 24 4',up:'M-24 -6 Q0 -20 26 -8',thick:'M-30 10 Q-2 -4 28 -13'}[type];
  S(g,d,c,type==='thick'?11:(type==='up'?9:5.5));return g;}
function mouth(p,x,y,type){if(typeof MOUTHX!=='undefined'&&MOUTHX[type])return MOUTHX[type](p,x,y);const g=el(p,'g',{transform:`translate(${x} ${y})`});const lip='#C23B44',lipD='#8E1F2C',dark='#3a0a10';
  const hl=(cx,cy)=>el(g,'ellipse',{cx,cy,rx:5,ry:2,fill:'#fff',opacity:.38});
  switch(type){
  case'smile':el(g,'path',{d:'M-20 -3 Q0 4 20 -3 Q12 14 0 15 Q-12 14 -20 -3Z',fill:grad(lip)});S(g,'M-20 -3 Q0 6 20 -3',lipD,2.4);S(g,'M-23 -6 q-2 3 0 5 M23 -6 q2 3 0 5',lipD,2);hl(-3,8);break;
  case'calm':el(g,'path',{d:'M-14 0 Q-7 -6 0 -2 Q7 -6 14 0 Q0 3 -14 0Z',fill:lipD});el(g,'path',{d:'M-14 0 Q0 3 14 0 Q0 11 -14 0Z',fill:grad(lip)});hl(-2,5);break;
  case'speak':el(g,'ellipse',{cx:0,cy:3,rx:14,ry:9,fill:dark});el(g,'path',{d:'M-11 -2 H11 V2 H-11Z',fill:'#fff6e6'});el(g,'ellipse',{cx:0,cy:9,rx:8,ry:4,fill:'#e8707a'});el(g,'ellipse',{cx:0,cy:3,rx:14,ry:9,fill:'none',stroke:lip,'stroke-width':4});break;
  case'laugh':el(g,'path',{d:'M-24 -4 Q0 2 24 -4 Q20 22 0 24 Q-20 22 -24 -4Z',fill:dark});el(g,'path',{d:'M-20 -2 Q0 3 20 -2 L18 4 Q0 8 -18 4Z',fill:'#fff6e6'});el(g,'ellipse',{cx:0,cy:17,rx:10,ry:5.5,fill:'#e8707a'});S(g,'M-24 -4 Q0 2 24 -4 Q20 22 0 24 Q-20 22 -24 -4Z',lip,3.5);break;
  case'O':el(g,'ellipse',{cx:0,cy:4,rx:9,ry:12,fill:dark});el(g,'ellipse',{cx:0,cy:4,rx:9,ry:12,fill:'none',stroke:lip,'stroke-width':4.5});hl(-3,13);break;
  case'snarl':el(g,'path',{d:'M-28 -6 Q0 -12 28 -6 Q24 14 0 14 Q-24 14 -28 -6Z',fill:dark});el(g,'path',{d:'M-20 -8 L-12 -8 L-16 7Z M12 -8 L20 -8 L16 7Z',fill:'#fff6e6'});el(g,'path',{d:'M-8 13 L-2 13 L-5 4Z M2 13 L8 13 L5 4Z',fill:'#fff6e6'});S(g,'M-28 -6 Q0 -12 28 -6 Q24 14 0 14 Q-24 14 -28 -6Z','#5a0f1a',3);break;
  case'sad':el(g,'path',{d:'M-15 5 Q0 -6 15 5 Q0 1 -15 5Z',fill:lipD});el(g,'path',{d:'M-15 5 Q0 1 15 5 Q0 12 -15 5Z',fill:grad(lip)});hl(-2,7);break;
  }return g;}
function nose(p,skin,x=0,y=24){S(p,`M${x-3} ${y-4} Q${x-7} ${y+10} ${x} ${y+14} Q${x+6} ${y+16} ${x+8} ${y+11}`,DK(skin,.32),3);}
function tilak(p,type){
  if(type==='vaishnav'){S(p,'M-9 -80 L-7 -52 Q0 -45 7 -52 L9 -80','#FFF1C9',4.5);S(p,'M0 -76 L0 -54','#D9381E',3.5);}
  if(type==='shaiva'){for(const y of[-74,-65,-56])S(p,`M-36 ${y} Q0 ${y-5} 36 ${y}`,'#F4EEE2',4);el(p,'circle',{cx:0,cy:-65,r:4.5,fill:'#D9381E'});}
  if(type==='bindi'){el(p,'circle',{cx:0,cy:-50,r:6.5,fill:'#C8102E'});el(p,'circle',{cx:-1.8,cy:-52,r:1.8,fill:'#fff',opacity:.7});S(p,'M0 -110 L0 -84','#D9381E',4);}
  if(type==='raja'){S(p,'M0 -78 L0 -50','#D9381E',5);el(p,'circle',{cx:0,cy:-46,r:3.5,fill:'#F5C542'});}
  if(type==='chandan'){S(p,'M-30 -66 Q0 -72 30 -66','#F2C96B',5);el(p,'circle',{cx:0,cy:-55,r:5,fill:'#D9381E'});}
  if(type==='asura'){S(p,'M-6 -82 L0 -50 L6 -82','#B0122a',4);}
}
function kundal(p,x,y,s=1){const g=el(p,'g',{transform:`translate(${x} ${y}) scale(${s})`});P(g,C(0,0,13),'#E8B530',{st:'#7a4a0c',inset:3,sw:1.5,da:'4 3'});gem(g,0,0,4.5,'#C8102E');S(g,'M0 13 L0 22','#E8B530',2.5);bead(g,0,26,4.5,'#FFF6E6');return g;}
function jhumka(p,x,y){const g=el(p,'g',{transform:`translate(${x} ${y})`});gem(g,0,-6,4,'#1E8C82');P(g,D('M-12 14 Q-12 -2 0 -2 Q12 -2 12 14Z'),'#E8B530',{st:'#7a4a0c',inset:2,sw:1.3,da:'3 3'});for(let i=-9;i<=9;i+=4.5)bead(g,i,17,2.6,'#FFF6E6');}

/* ---------- HAIR / CROWNS ---------- */
function mukutKrishna(g){
  P(g,D('M-64 -96 Q-58 -170 0 -186 Q58 -170 64 -96 Q0 -114 -64 -96Z'),'#E8B530',{st:'#8a5a12'});
  P(g,D('M-44 -112 Q-38 -156 0 -168 Q38 -156 44 -112 Q0 -124 -44 -112Z'),'#D9381E',{st:'#ffd6a0'});
  P(g,D('M-92 -64 Q0 -98 92 -64 L94 -88 Q0 -124 -94 -88Z'),'#E8B530',{st:'#8a5a12'});
  trim(g,'M-90 -70 Q0 -104 90 -70',7,'#F7D15C','#B8312F');
  gem(g,0,-108,9,'#C8102E');gem(g,-54,-96,6,'#1E8C82');gem(g,54,-96,6,'#1E8C82');gem(g,0,-150,7,'#1E8C82');
  beads(g,0,-60,92,36,200,340,13,3.6,['#FFF6E6']);
  const f=el(g,'g',{transform:'translate(46 -168) rotate(24)'});
  S(f,'M0 40 Q2 0 0 -70','#8a6a2a',3);
  P(f,E(0,-48,24,48),'#2f8f5b',{st:'#bff0c9'});P(f,E(0,-56,17,34),'#1E8C82',{st:false});
  P(f,E(0,-62,12,17),'#E8B530',{st:false});P(f,E(0,-63,8,11),'#2245b0',{st:false});el(f,'ellipse',{cx:0,cy:-64,rx:3.5,ry:5,fill:'#0d1b52'});
}
function hairKrishnaBack(g,c){P(g,E(0,-10,106,118),c);for(const s of[-1,1])for(const [y,r] of [[40,20],[72,18],[100,15]])P(g,C(s*(98-y*.12),y,r),c,{st:false});}
function hairKrishnaFront(g,c){P(g,D('M-96 -6 Q-100 -112 0 -116 Q100 -112 96 -6 Q86 -56 42 -66 Q0 -50 -42 -66 Q-86 -56 -96 -6Z'),c);for(const x of[-30,0,30])P(g,C(x,-70+Math.abs(x)*.12,13),c,{st:false});}
function jataShiva(g){const c='#3a2616';
  P(g,E(0,-128,54,40),c);P(g,E(0,-172,42,34),c);P(g,E(0,-206,28,24),c);
  beads(g,0,-118,54,14,0,180,13,4.6,['#6b3a1e','#8a4a22']);
  P(g,D('M-58 -178 Q-74 -150 -52 -128 Q-58 -150 -40 -168Z'),'#F4EEDC',{st:'#a89a7a',inset:2});
  const sn=el(g,'g',{});S(sn,'M40 -150 Q70 -170 56 -196 Q48 -214 30 -206','#2f8f5b',9);el(sn,'circle',{cx:30,cy:-206,r:7,fill:'#2f8f5b'});el(sn,'circle',{cx:28,cy:-208,r:1.6,fill:'#F5C542'});
  P(g,D('M-96 -10 Q-100 -108 0 -110 Q100 -108 96 -10 Q84 -64 0 -78 Q-84 -64 -96 -10Z'),c);
}
function jataShivaBack(g){P(g,D('M-104 -20 Q-110 -110 0 -116 Q110 -110 104 -20 L120 160 L-120 160Z'),'#3a2616');}
function hairDeviBack(g){P(g,E(0,-12,104,114),'#1f1712');}
function hairDeviFront(g){P(g,D('M-96 -4 Q-96 -112 0 -112 Q96 -112 96 -4 Q82 -78 5 -86 L0 -74 L-5 -86 Q-82 -78 -96 -4Z'),'#1f1712');
  P(g,D('M-124 70 Q-132 -156 0 -158 Q132 -156 124 70 L104 70 Q108 -126 0 -128 Q-108 -126 -104 70Z'),'#B8312F',{st:'#ffd6a0'});
  trim(g,'M-110 66 Q-114 -132 0 -134 Q114 -132 110 66',9,'#F2C230','#1E8C82');
  S(g,'M0 -110 L0 -84','#D9381E',4);gem(g,0,-80,5,'#C8102E');}
function hornsAsura(g){for(const s of[-1,1])P(g,D(`M${s*58} -82 Q${s*120} -110 ${s*112} -190 Q${s*96} -130 ${s*40} -104Z`),'#E9DFC8',{st:'#8a7a5a',inset:3});
  P(g,D('M-98 -8 Q-104 -96 -70 -106 L-60 -132 L-40 -108 L-20 -140 L0 -110 L20 -140 L40 -108 L60 -132 L70 -106 Q104 -96 98 -8 Q86 -60 0 -72 Q-86 -60 -98 -8Z'),'#1a1020');
  P(g,D('M-80 -86 L80 -86 L72 -64 Q0 -76 -72 -64Z'),'#3b2a4a',{st:'#c7b2dc'});gem(g,0,-76,6,'#C8102E');gem(g,-40,-74,4,'#C8102E');gem(g,40,-74,4,'#C8102E');}
function hairAsuraBack(g){P(g,D('M-110 -20 L-130 60 L-100 40 L-118 120 L-80 80 L-60 140 L0 100 L60 140 L80 80 L118 120 L100 40 L130 60 L110 -20 Q100 -120 0 -124 Q-100 -120 -110 -20Z'),'#1a1020');}
function rishiBun(g){P(g,E(0,-128,42,34),'#EDE6D8');beads(g,0,-110,44,10,0,180,11,4.2,['#6b3a1e']);P(g,D('M-96 -6 Q-98 -110 0 -112 Q98 -110 96 -6 Q80 -84 0 -88 Q-80 -84 -96 -6Z'),'#EDE6D8',{st:'#a89a7a'});}
function rishiBeard(g){P(g,D('M-86 12 Q-104 120 -46 176 Q0 206 46 176 Q104 120 86 12 Q66 66 0 62 Q-66 66 -86 12Z'),'#F1EBDD',{st:'#a89a7a'});
  for(const s of[-1,1])P(g,D(`M0 44 Q${s*30} 30 ${s*48} 50 Q${s*56} 60 ${s*44} 62 Q${s*30} 46 0 52Z`),'#F7F2E8',{st:false});}
function mukutRaja(g){
  P(g,D('M-84 -66 L84 -66 L74 -110 L54 -110 L44 -156 L24 -156 L14 -200 L0 -228 L-14 -200 L-24 -156 L-44 -156 L-54 -110 L-74 -110Z'),'#E8B530',{st:'#8a5a12'});
  trim(g,'M-84 -70 L84 -70',8,'#F7D15C','#B8312F');trim(g,'M-62 -112 L62 -112',6,'#F7D15C','#1E8C82');
  gem(g,0,-134,10,'#C8102E');gem(g,-38,-92,6,'#1E8C82');gem(g,38,-92,6,'#1E8C82');gem(g,0,-180,6,'#1E8C82');gem(g,0,-90,6,'#C8102E');
  P(g,D('M-96 -6 Q-98 -66 -84 -66 L84 -66 Q98 -66 96 -6 Q80 -44 0 -48 Q-80 -44 -96 -6Z'),'#1c120c');}
function hairRajaBack(g){P(g,D('M-104 -30 Q-104 -80 0 -84 Q104 -80 104 -30 L112 110 Q60 90 0 96 Q-60 90 -112 110Z'),'#1c120c');}

/* ---------- HEAD ---------- */
function head(p,x,y,s,o){
  const g=el(p,'g',{transform:`translate(${x} ${y}) scale(${s})`});
  const skin=o.skin;
  if(o.pre)o.pre(g);
  if(o.back)o.back(g);
  if(o.neck!==false)P(g,R(-28,70,56,80,12),DK(skin,.14));
  for(const sx of[-1,1]){P(g,E(sx*94,8,16,24),skin,{st:false});S(g,`M${sx*91} -3 Q${sx*101} 8 ${sx*91} 19`,DK(skin,.3),3);}
  if(o.faceFn)o.faceFn(g);else P(g,E(0,0,o.rx||94,o.ry||108),skin);
  for(const sx of[-1,1])el(g,'ellipse',{cx:sx*54,cy:36,rx:19,ry:10,fill:'#ff6a7e',opacity:o.blush??.3,filter:'url(#blur4)'});
  if(o.front)o.front(g);
  if(o.tilak)tilak(g,o.tilak);
  if(o.lines)for(const yy of[-40,-32])S(g,`M-26 ${yy-6} Q0 ${yy-12} 26 ${yy-6}`,DK(skin,.25),2);
  eye(g,40,2,o.eyes,false,{skin,look:o.look});eye(g,-40,2,o.eyes,true,{skin,look:o.look==='side'?'sideM':o.look});
  brow(g,40,-30,o.brows||'calm',false,o.browC||INK);brow(g,-40,-30,o.brows||'calm',true,o.browC||INK);
  if(o.third)eye(g,0,-34,'closed3',false,{skin});
  if(o.nose!==false)nose(g,skin);
  if(o.beard)o.beard(g);
  if(o.stache)o.stache(g);
  mouth(g,0,o.mouthY||60,o.mouth||'smile');
  if(o.nath){el(g,'circle',{cx:14,cy:36,r:9,fill:'none',stroke:'#E8B530','stroke-width':2.6});bead(g,18,44,2.6,'#FFF6E6');S(g,'M22 36 Q60 10 90 -20','#E8B530',1.2,{opacity:.8});}
  if(o.ear==='kundal'){kundal(g,96,34);kundal(g,-96,34);}
  if(o.ear==='jhumka'){jhumka(g,96,36);jhumka(g,-96,36);}
  if(o.ear==='rudraksha'){for(const sx of[-1,1]){el(g,'circle',{cx:sx*96,cy:34,r:9,fill:'none',stroke:'#6b3a1e','stroke-width':4});bead(g,sx*96,44,5,'#6b3a1e');}}
  if(o.post)o.post(g);
  if(o.crown)o.crown(g);
  if(o.top)o.top(g);
  return g;
}
const CH={
 krishna:{skin:'#4D7FDB',eyes:'open',mouth:'smile',tilak:'vaishnav',ear:'kundal',back:g=>hairKrishnaBack(g,'#1d1f3a'),front:g=>hairKrishnaFront(g,'#1d1f3a'),crown:mukutKrishna},
 shiva:{skin:'#86A9C8',eyes:'serene',mouth:'calm',tilak:'shaiva',third:true,ear:'rudraksha',back:jataShivaBack,front:jataShiva},
 devi:{skin:'#B97B4C',eyes:'happy',mouth:'smile',tilak:'bindi',ear:'jhumka',nath:true,back:hairDeviBack,front:hairDeviFront},
 asura:{skin:'#7A4A9A',eyes:'angry',brows:'thick',mouth:'snarl',mouthY:64,tilak:'asura',blush:0,back:hairAsuraBack,front:hornsAsura,
   stache:g=>{for(const s of[-1,1])P(g,D(`M0 44 Q${s*26} 34 ${s*46} 46 Q${s*58} 54 ${s*54} 40 Q${s*62} 62 ${s*40} 58 Q${s*20} 50 0 52Z`),'#1a1020',{st:false});}},
 rishi:{skin:'#E2B88A',eyes:'surprised',brows:'up',browC:'#F4EEE2',mouth:'O',mouthY:66,tilak:'chandan',lines:true,blush:.15,front:rishiBun,beard:rishiBeard},
 raja:{skin:'#A86F45',eyes:'sad',brows:'sad',mouth:'sad',tilak:'raja',ear:'kundal',back:hairRajaBack,crown:mukutRaja,
   stache:g=>{S(g,'M-24 50 Q-10 42 0 48 Q10 42 24 50','#1c120c',5);}},
};

/* ---------- FULL FELT PUPPET (Maya-style joints) ---------- */
function fig(g,o){
  const skin=o.skin, cloth=o.cloth||'#E9B92E', dsk=DK(skin,.1);
  const ba=el(g,'g',{transform:`rotate(${o.backA??14} -70 -250)`});P(ba,R(-88,-262,36,124,18),dsk);
  const bf=el(ba,'g',{transform:`rotate(${o.backF??-10} -70 -146)`});P(bf,R(-86,-150,32,112,16),dsk);for(let i=0;i<3;i++)P(bf,R(-88,-66+i*9,36,8,4),i%2?'#F2C230':'#C8102E',{st:false});P(bf,E(-70,-28,20,24),dsk);
  pin(bf,-70,-146,13,dsk);pin(ba,-70,-250,15,dsk);
  P(g,R(-52,170,40,110,18),dsk);P(g,R(12,170,40,110,18),skin);
  P(g,E(-34,284,30,13),DK(skin,.12));P(g,E(34,284,30,13),skin);
  for(const x of[-32,32])beads(g,x,262,20,5,0,180,7,3.2,['#F5C542']);
  P(g,R(-20,-300,40,50,10),DK(skin,.14));
  P(g,D('M-74 -262 Q0 -282 74 -262 L60 -40 Q0 -28 -60 -40Z'),o.top||skin);
  P(g,D('M-66 -52 L66 -52 L88 200 L14 200 L0 84 L-14 200 L-88 200Z'),cloth,{st:DK(cloth,.5)});
  for(const x of[-6,6])S(g,`M${x} -40 L${x*2} 70`,DK(cloth,.35),2.2,{'stroke-dasharray':'6 5'});
  trim(g,'M-84 192 L-16 192',10,'#D9381E','#F7D15C');trim(g,'M16 192 L84 192',10,'#D9381E','#F7D15C');
  P(g,R(-68,-66,136,26,8),'#B8312F',{st:'#ffd6a0'});gem(g,0,-53,7,'#1E8C82');
  pin(g,-32,176,12,dsk);pin(g,32,176,12,skin);
  if(o.sash!==false){P(g,D('M-72 -258 L-42 -266 L68 -64 L40 -56Z'),o.sash||'#7A1E1E',{st:'#ffd6a0'});}
  beads(g,0,-262,58,70,20,160,13,5,['#C8102E','#F5C542','#FFF6E6']);
  head(g,0,o.hy??-366,o.hs??.6,o.head);
  const fa=el(g,'g',{transform:`rotate(${o.frontA??-34} 70 -250)`});P(fa,R(52,-262,36,120,18),skin);P(fa,R(50,-200,40,18,6),'#E8B530',{st:false});
  const fo=el(fa,'g',{transform:`rotate(${o.frontF??-150} 70 -146)`});P(fo,R(54,-150,32,110,16),skin);
  for(let i=0;i<3;i++)P(fo,R(52,-66+i*9,36,8,4),i%2?'#F2C230':'#C8102E',{st:false});
  P(fo,E(70,-30,22,27),skin);
  pin(fo,70,-146,13,skin);pin(fa,70,-250,15,skin);
}

