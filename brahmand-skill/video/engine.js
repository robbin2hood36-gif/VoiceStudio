/* BRAMHAND KATHA · ENGINE (dark 3D diorama + leather kathputli craft)
   Load after ../lib.js ../kit.js ../profile.js. A story file defines its shots and captions, then calls film({...}).
   Contract: window.renderFrame(t) draws time t (seconds); window.READY / window.DURATION are set by film(). */
const VW=1920,VH=1080;
/* SW/SH = output frame. 16:9 keeps SW=VW. film({vertical:true}) gives 1080x1920: each shot then frames the 1920x1080 design world with
   shot.vf={cx,cy,w} (or vf(t,lt)); VIEW = the visible design rect, OVER = a screen-space group for titles/flashes. */
let SW=VW,SH=VH,VERT=false,VIEW={x:0,y:0,w:VW,h:VH},OVER=null;
const stage=document.createElementNS('http://www.w3.org/2000/svg','svg');stage.setAttribute('width',VW);stage.setAttribute('height',VH);stage.setAttribute('viewBox',`0 0 ${VW} ${VH}`);document.body.appendChild(stage);
stage.style.filter='saturate(.84) contrast(1.06) brightness(.96)';
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x), lerp=(a,b,x)=>a+(b-a)*x, seg=(t,a,b)=>ease((t-a)/(b-a));
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
let AMP=1;const PER=2.4;const pull=(t,ph=0)=>AMP*Math.sin(2*Math.PI*(t+ph)/PER);
const ropeOff=t=>-140*Math.cos(2*Math.PI*t/PER);

/* ---------- leather craft: ink outline + light-holes (overrides the felt look) ---------- */
document.getElementById('felt').innerHTML=`<feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="d"/><feFlood flood-color="#120904"/><feComposite in2="d" operator="in" result="ink"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="ea"/><feFlood flood-color="#160a03" flood-opacity=".5"/><feComposite in2="ea" operator="in" result="edge"/>
<feMerge><feMergeNode in="ink"/><feMergeNode in="SourceGraphic"/><feMergeNode in="edge"/></feMerge>`;
function P(parent,s,fill,o={}){
  const g=el(parent,'g',{filter:o.sh===false?null:'url(#sh)',transform:o.tf,opacity:o.op});
  const base=el(g,s.t,{...s.a,fill:o.nograd?fill:grad(fill),filter:o.flat?null:'url(#felt)'});
  const st=o.st===undefined?(lum(fill)<.6?'#ffe6b0':DK(fill,.55)):o.st;
  if(st){const bb=base.getBBox();const ins=o.inset??Math.min(7,Math.min(bb.width,bb.height)*.14);
    if(bb.width>2*ins+8&&bb.height>2*ins+8){const sx=(bb.width-2*ins)/bb.width,sy=(bb.height-2*ins)/bb.height,cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;
      const w=Math.max(1.6,Math.min(3.2,(o.sw||2.2)*1.15));
      el(g,s.t,{...s.a,fill:'none',stroke:st,'stroke-width':w,'stroke-dasharray':`0 ${w*3.6}`,'stroke-linecap':'round',opacity:(o.so??.8)*.85,transform:`translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`});}}
  return g;}
function gradV(stops){const id='sk'+(UID++);const g=el(DEFS,'linearGradient',{id,x1:0,y1:0,x2:0,y2:1});for(const [o,c,op] of stops)el(g,'stop',{offset:o,'stop-color':c,'stop-opacity':op??1});return `url(#${id})`;}
function gradH(stops){const id='sk'+(UID++);const g=el(DEFS,'linearGradient',{id,x1:0,y1:0,x2:1,y2:0});for(const [o,c,op] of stops)el(g,'stop',{offset:o,'stop-color':c,'stop-opacity':op??1});return `url(#${id})`;}

/* ---------- cast (muted, night palette) ---------- */
const DG='#B08A3A';
const AS={
 daitya:{skin:'#4f3c7e',cloth:'#6a1c22',border:DG,wide:1.15,belly:true,sash:'#2a1030',beadC:['#EFE6D2','#2a1a10'],belt:'#2a1a30',head:{skin:'#4f3c7e',hair:'wild',hairC:'#0e0812',eye:'glow',brow:'thick',mouth:'grit',stache:'#0e0812',beard:'#0e0812',tusk:true,tilak:'a',crown:'asura',crownO:{c:DG}}},
 rakshas:{skin:'#3c5a48',cloth:'#5a1a1a',border:DG,wide:1.1,sash:'#1a1410',beadC:['#EFE6D2','#2a1a10'],belt:'#2a1a10',head:{skin:'#3c5a48',hair:'wild',hairC:'#140e0a',eye:'angry',brow:'thick',mouth:'grit',tusk:true,beard:'#140e0a',crown:'asura',crownO:{c:'#9a7a3a'}}},
 mahish:{skin:'#34303e',cloth:'#4a1818',border:DG,wide:1.2,belly:true,sash:'#3a1010',beadC:['#EFE6D2'],belt:'#1a1418',head:{skin:'#34303e',snout:true,hair:'wild',hairC:'#0c080c',eye:'glow',brow:'thick',mouth:'grit',crown:'asura',crownO:{c:'#8a7a5a'},blush:0}},
 kaal:{skin:'#5c3a5e',cloth:'#7a2a1a',border:DG,wide:1.1,sash:'#1a0a0a',beadC:['#EFE6D2','#2a1a10'],head:{skin:'#5c3a5e',hair:'wild',hairC:'#120812',eye:'angry',brow:'thick',mouth:'grit',stache:'#120812',crown:'asura',crownO:{c:DG}}},
 maya:{skin:'#2c4c60',cloth:'#5a2430',border:DG,wide:1.05,sash:'#0a1414',beadC:['#EFE6D2'],head:{skin:'#2c4c60',hair:'wild',hairC:'#08121a',eye:'glow',brow:'angry',mouth:'grit',tusk:true,crown:'asura',crownO:{c:'#8a8a6a'}}},
};
const DV={
 indra:{skin:'#E2C6A0',cloth:'#D4A032',border:RED,sash:'#6A1E1E',head:{skin:'#E2C6A0',hair:'long',eye:'angry',brow:'angry',mouth:'grit',stache:'#1c120c',tilak:'r',crown:'kireet'}},
 agni:{skin:'#CF8458',cloth:'#B8502A',border:G,sash:'#5A1E1E',head:{skin:'#CF8458',hair:'long',hairC:'#2a140a',eye:'angry',brow:'angry',mouth:'grit',tilak:'v',crown:'kireet',crownO:{gem:'#F2A23A'}}},
 varun:{skin:'#8FB2BE',cloth:'#2A6878',border:G,sash:'#1a3a4a',head:{skin:'#8FB2BE',hair:'long',hairC:'#0e2030',eye:'angry',brow:'angry',mouth:'grit',tilak:'v',crown:'kireet',crownO:{gem:TEAL}}},
 vayu:{skin:'#C6CED4',cloth:'#7E86AE',border:RED,sash:'#3a4a7a',head:{skin:'#C6CED4',hair:'long',hairC:'#22222e',eye:'angry',brow:'angry',mouth:'grit',tilak:'r',crown:'kireet',crownO:{gem:'#8fd3e8'}}},
 chandra:{skin:'#E6E2E8',cloth:'#CFC4B0',border:'#7f98c0',sash:'#3a4a7a',head:{skin:'#E6E2E8',hair:'long',hairC:'#16162e',eye:'angry',brow:'angry',mouth:'grit',tilak:'v',crown:'kireet',crownO:{gem:'#cfe0ff',c:'#c8c8d8'}}},
};
const VISHNU={skin:'#3F6FCB',eyes:'divine',mouth:'smile',tilak:'vaishnav',ear:'kundal',back:g=>hairKrishnaBack(g,'#1d1f3a'),front:g=>hairKrishnaFront(g,'#1d1f3a'),crown:g=>kireet2(g,{gem:RED,halo:true})};

/* ---------- pulling rows ---------- */
function solveRow(row,t,ropeY,blinkSeed=0){return row.map((r,i)=>{const p=pull(t,r.ph||0)*(r.side==='A'?1:-1);
  const lean=-13-9*p+Math.sin(t*1.1+i)*1.2,hip=[-18*p-10,-226+5*p];const pose={hip,lean,feet:[[122,0],[-132,0]],headTilt:3+2*p};
  const sh=pShoulder(pose);const loc=x=>(ropeY(r.X+r.s*r.mir*x)-r.Y)/r.s;
  pose.hands=[[sh[0]+138,loc(sh[0]+138)],[sh[0]+86,loc(sh[0]+86)]];
  const hd={...r.F.head};const fr=Math.floor(t*24)+i*31+blinkSeed;if(fr%(24*4+i*5)<3&&hd.eye!=='glow')hd.eye='closed';
  if(p<-.6&&r.side==='D')hd.mouth='open';
  return {...r,pose,F:{...r.F,head:hd},hw:pose.hands.map(([x,y])=>[r.X+r.s*r.mir*x,r.Y+r.s*y])};});}
function drawRow(p,solved,filt){for(const r of solved){const g=grp(p,`translate(${r.X} ${r.Y}) scale(${r.s*r.mir} ${r.s})`,{filter:filt||'url(#rim)',opacity:r.op??1});r.res=pFig(g,r.F,r.pose);}}
function drawFists(p,solved){for(const r of solved){const g=grp(p,`translate(${r.X} ${r.Y}) scale(${r.s*r.mir} ${r.s})`,{opacity:r.op??1});r.res.fist(g);}}
function catmull(pts){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`;}return d;}
function closedCat(pts){const n=pts.length;let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
  d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`;}return d+'Z';}

/* ---------- VASUKI: scaled body (plates + diamonds + dots) ---------- */
function vbody(p,d,w,off,dim,mode){const c=x=>dim?DK(x,.5):x;const pl=w*.95,gp=w*.34,PP=pl+gp,dl=pl*.34;
  if(mode!=='pat'){if(!dim)el(p,'path',{d,fill:'none',stroke:'#000','stroke-width':w,'stroke-linecap':'round',opacity:.4,transform:'translate(6 12)',filter:'url(#blur3)'});
  el(p,'path',{d,fill:'none',stroke:'#07110e','stroke-width':w+7,'stroke-linecap':'round','stroke-linejoin':'round'});
  el(p,'path',{d,fill:'none',stroke:c('#2b6e62'),'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});}
  if(mode==='base')return;
  el(p,'path',{d,fill:'none',stroke:c('#e2d3a6'),'stroke-width':w*.64,'stroke-dasharray':`${pl} ${gp}`,'stroke-dashoffset':off});
  el(p,'path',{d,fill:'none',stroke:c('#2b6e62'),'stroke-width':w*.24,'stroke-dasharray':`${dl} ${PP-dl}`,'stroke-dashoffset':off-pl/2+dl/2});
  el(p,'path',{d,fill:'none',stroke:'#0b1a15','stroke-width':w*.3,'stroke-dasharray':`0.1 ${PP-.1}`,'stroke-linecap':'round','stroke-dashoffset':off-pl-gp/2});
  if(!dim){el(p,'path',{d,fill:'none',stroke:'#a8e8d0','stroke-width':Math.max(1.5,w*.07),opacity:.35,transform:`translate(0 ${-w*.36})`});}}
function vHood(p,x,y,s,t,o={}){const br=1+.03*Math.sin(t*2.2),hiss=o.hiss||0;const g=grp(p,`translate(${x} ${y}) rotate(${o.rot||0}) scale(${s*br} ${s})`,{filter:o.filt||'url(#rim)'});
  P(g,D('M0 -178 C96 -178 158 -112 158 -8 C158 72 104 124 42 156 L-42 156 C-104 124 -158 72 -158 -8 C-158 -112 -96 -178 0 -178Z'),'#22554c',{st:false});
  for(let k=0;k<5;k++){const sc=.92-k*.15,n=Math.round(15*sc)+5;for(let j=0;j<n;j++){const a=(160+220*j/(n-1))*Math.PI/180;const ex=142*sc*Math.cos(a),ey=-14+150*sc*Math.sin(a);if(ey>130)continue;
    const r=6+9*sc;el(g,'ellipse',{cx:ex,cy:ey,rx:r,ry:r*.8,fill:(j+k)%2?'#3a8a78':'#e2d3a6',stroke:'#07110e','stroke-width':2,transform:`rotate(${a*180/Math.PI+90} ${ex} ${ey})`});el(g,'circle',{cx:ex,cy:ey,r:r*.28,fill:'#0b1a15'});}}
  P(g,D('M0 -70 C28 -70 34 0 32 50 C30 105 16 140 0 152 C-16 140 -30 105 -32 50 C-34 0 -28 -70 0 -70Z'),'#d6c494',{st:'#7a6a40'});
  for(let i=0;i<6;i++)S(g,`M${-28+i} ${-30+i*30} Q0 ${-21+i*30} ${28-i} ${-30+i*30}`,'#7a6a3a',3);
  gem(g,0,-46,9,'#C8102E');
  const hg=grp(g,'translate(0 -150) scale(1.4) translate(0 150)');{const g=hg;const h=hiss,ink='#07110e';
  // regal cobra head, front view: broad crown of the skull tapering to the snout
  el(g,'ellipse',{cx:0,cy:-160,rx:70,ry:62,fill:'#000',opacity:.35,filter:'url(#blur4)'});
  if(h>.2){el(g,'path',{d:`M-32 -132 Q0 -112 32 -132 Q24 ${-112+30*h} 0 ${-102+36*h} Q-24 ${-112+30*h} -32 -132Z`,fill:'#1e0408',stroke:ink,'stroke-width':2.5});
    el(g,'path',{d:`M-18 ${-112+14*h} Q0 ${-104+28*h} 18 ${-112+14*h} Q0 ${-108+20*h} -18 ${-112+14*h}Z`,fill:'#6a1420'});
    for(const sx of[-1,1])el(g,'path',{d:`M${sx*20} -124 L${sx*16} ${-120+26*h} L${sx*10} -121Z`,fill:'#fff6e6',stroke:ink,'stroke-width':1.4});}
  P(g,D('M-58 -176 Q-62 -214 0 -220 Q62 -214 58 -176 Q56 -150 38 -128 Q22 -108 0 -104 Q-22 -108 -38 -128 Q-56 -150 -58 -176Z'),'#2b6e62',{st:false});
  // head shields (scales)
  P(g,D('M-16 -214 Q0 -219 16 -214 L13 -188 Q0 -184 -13 -188Z'),'#3f8f80',{st:false,sh:false});
  for(const sx of[-1,1]){P(g,D(`M${sx*18} -213 Q${sx*40} -208 ${sx*50} -192 L${sx*36} -186 L${sx*15} -188Z`),'#357f71',{st:false,sh:false});
    P(g,D(`M${sx*14} -184 L${sx*32} -183 L${sx*24} -164 L${sx*10} -160Z`),'#357f71',{st:false,sh:false});}
  // eyes: slanted almond, amber, slit pupil, heavy brow plate
  for(const sx of[-1,1]){el(g,'ellipse',{cx:sx*30,cy:-170,rx:20,ry:13,fill:'#ff8a1a',opacity:.6,filter:'url(#blur4)'});
    const eye=`M${sx*12} -166 Q${sx*24} -182 ${sx*46} -178 Q${sx*38} -160 ${sx*12} -166Z`;el(g,'path',{d:eye,fill:'#ffbe2a',stroke:ink,'stroke-width':2.6});
    el(g,'ellipse',{cx:sx*30,cy:-171,rx:2.6,ry:7.5,fill:ink,transform:`rotate(${sx*8} ${sx*30} ${-171})`});el(g,'circle',{cx:sx*27,cy:-175,r:1.8,fill:'#fff'});
    el(g,'path',{d:`M${sx*6} -172 Q${sx*26} -196 ${sx*54} -188 L${sx*52} -180 Q${sx*28} -188 ${sx*10} -164Z`,fill:'#163f37',stroke:ink,'stroke-width':2});}
  // snout: nostrils + mouth line
  for(const sx of[-1,1])el(g,'ellipse',{cx:sx*8,cy:-118,rx:2.6,ry:4.2,fill:ink,transform:`rotate(${sx*-25} ${sx*8} -118)`});
  if(h<=.2)S(g,'M-36 -127 Q-20 -110 0 -107 Q20 -110 36 -127','#163f37',2.2,{opacity:.8});
  S(g,'M-58 -176 Q-62 -214 0 -220 Q62 -214 58 -176 Q56 -150 38 -128 Q22 -108 0 -104 Q-22 -108 -38 -128 Q-56 -150 -58 -176Z',ink,3.4);
  const tf=Math.max(0,Math.sin(t*6.5));if(tf>.3){const ty=h>.2?-102+36*h:-106;S(g,`M0 ${ty} L0 ${ty+30*tf} M0 ${ty+30*tf} l-7 ${11*tf} M0 ${ty+30*tf} l7 ${11*tf}`,'#d2283a',3.6);}
  // tall crown (mukut); o.crown===false leaves it off (e.g. the side heads of Sheshnag)
  if(o.crown!==false){const k=grp(g,'translate(0 -212)');el(k,'ellipse',{cx:0,cy:-40,rx:70,ry:60,fill:'#ffd36b',opacity:.25,filter:'url(#glow)'});
  P(k,D('M-44 6 L-50 -30 L-32 -18 L-22 -58 L-8 -30 L0 -74 L8 -30 L22 -58 L32 -18 L50 -30 L44 6Z'),'#c8982e',{st:'#5a3a0c',inset:4});
  P(k,D('M-46 8 L46 8 L44 -6 L-44 -6Z'),'#d8aa3e',{st:false,sh:false});for(let i=-3;i<=3;i++)el(k,'circle',{cx:i*12,cy:1,r:2.6,fill:'#fff3c8'});
  gem(k,0,-28,7,'#C8102E');gem(k,-22,-18,4,TEAL);gem(k,22,-18,4,TEAL);gem(k,0,-58,3.5,TEAL);}}
  return g;}

/* ---------- MANDARACHAL in 3D: rotating cone, helix coils with occlusion ---------- */
const MF3=[];for(let i=0;i<46;i++){const r=rnd(i+80);MF3.push({phi:rnd(i)*6.283,y:.05+.9*rnd(i+40),k:r<.2?'cave':r<.72?'tree':'rock',s:.75+rnd(i+5)*.55});}
function mRr(m){return y=>{const k=Math.max(0,Math.min(1,(y-m.top)/(m.base-m.top)));return 28+m.hw*Math.pow(k,.7);};}
function tree3(g,c='#3d6a3c'){el(g,'rect',{x:-3,y:-26,width:6,height:28,fill:'#3a2410'});P(g,D('M0 -72 Q24 -54 20 -36 Q30 -26 16 -18 L-16 -18 Q-30 -26 -20 -36 Q-24 -54 0 -72Z'),c,{inset:4,sh:false});}
function mountain3(p,m,spin,o={}){const {cx,base,top,hw}=m,tilt=m.tilt??.16,Rr=mRr(m),fs=o.fs||1;const g=grp(p,'');
  el(g,'ellipse',{cx,cy:(base+top)/2+80,rx:hw*1.4,ry:(base-top)*.62,fill:'#ffae45',opacity:o.glow??.2,filter:'url(#glow)'});
  const Lp=[],Rp=[];const n=22;for(let i=0;i<=n;i++){const y=lerp(top+10,base,i/n);const jg=(i%3===1?26:12)*(.5+rnd(i+990));Lp.push([cx-Rr(y)-(rnd(i+900)-.5)*jg,y]);Rp.push([cx+Rr(y)+(rnd(i+950)-.5)*jg,y]);}
  const out=catmull([...Lp.reverse(),[cx-10,top-4],[cx+10,top-4],...Rp])+` L${cx+Rr(base)} ${base+500} L${cx-Rr(base)} ${base+500}Z`;
  el(g,'path',{d:out,fill:gradH(o.sil?[[0,'#0a0608'],[1,'#0a0608']]:[[0,'#2e1c0a'],[.22,'#a8783a'],[.4,'#d6a650'],[.6,'#a06e2c'],[.84,'#4e3212'],[1,'#22140a']]),filter:'url(#felt)'});
  const pw=Math.max(1,fs*.6);el(g,'path',{d:out,fill:'none',stroke:'#ffe2a0','stroke-width':2.8*pw,'stroke-dasharray':`0 ${15*pw}`,'stroke-linecap':'round',opacity:.6,transform:`translate(${cx} ${(top+base)/2}) scale(.965 .985) translate(${-cx} ${-(top+base)/2})`});
  if(o.sil)return {Rr,g};
  for(let j=0;j<5;j++){const y=lerp(top+140,base-40,j/4.5);const R=Rr(y)*.99;S(g,`M${cx-R} ${y} Q${cx} ${y+2*R*tilt} ${cx+R} ${y}`,'#3e240a',2.4*Math.sqrt(fs),{opacity:.22});
    S(g,`M${cx-R*.95} ${y+7*pw} Q${cx} ${y+7*pw+2*R*tilt*.95} ${cx+R*.95} ${y+7*pw}`,'#ffd890',2.2*pw,{opacity:.35,'stroke-dasharray':`0 ${14*pw}`});}
  for(let mi=0;mi<9;mi++){const a=mi/9*6.283+spin+rnd(mi+77)*.4;const c=Math.cos(a);if(c<.05)continue;let d='';for(let k=0;k<=14;k++){const y=lerp(top+30,base,k/14);const R=Rr(y);d+=(k?' L':'M')+(cx+R*Math.sin(a)+(rnd(mi*40+k)-.5)*26*c).toFixed(1)+' '+(y+R*tilt*c).toFixed(1);}
    S(g,d,'#3a2208',2.6*Math.sqrt(fs),{opacity:.38*c});}
  for(let li=0;li<26;li++){const a=rnd(li+1200)*6.283+spin,c=Math.cos(a);if(c<.15)continue;const y=lerp(top+60,base-30,rnd(li+1210));const R=Rr(y);const x=cx+R*.9*Math.sin(a),ys=y+R*tilt*c,lw=(30+rnd(li+1220)*50)*fs*c;S(g,`M${x-lw} ${ys} q${lw*.5} ${-8*fs} ${lw} ${-2*fs} q${lw*.4} ${6*fs} ${lw*.9} ${2*fs}`,'#2e1a06',3*Math.sqrt(fs),{opacity:.5*c});S(g,`M${x-lw} ${ys+5*fs} q${lw} ${4*fs} ${lw*1.9} 0`,'#ffd890',2,{opacity:.25*c});}
  const F=MF3.map(f=>{const a=f.phi+spin;return {...f,a,c:Math.cos(a)};}).filter(f=>f.c>.12).sort((a,b)=>a.c-b.c);
  for(const f of F){const yy=lerp(top+70,base-50,f.y);const R=Rr(yy);const x=cx+R*.93*Math.sin(f.a),ys=yy+R*tilt*f.c;const sc=f.s*fs;const fg=grp(g,`translate(${x} ${ys}) scale(${f.c*sc} ${sc})`,{opacity:.55+.45*f.c});
    if(f.k==='cave')P(fg,D('M-24 0 L-24 -18 Q-24 -42 0 -42 Q24 -42 24 -18 L24 0Z'),'#1a0e05',{st:'#ffd890',inset:4,sh:false});
    else if(f.k==='tree')tree3(fg);
    else P(fg,D('M-22 0 Q-24 -16 -8 -22 Q8 -30 20 -14 Q26 0 22 0Z'),'#c89a4a',{inset:4,sh:false});}
  for(const [dx,s] of[[-18,1],[16,.85]])tree3(grp(g,`translate(${cx+dx} ${top}) scale(${s*fs})`));
  const pa=spin*1.0+.6,pc=Math.cos(pa);if(pc>-.2){const fx=cx+22*Math.sin(pa)*fs;const pg=grp(g,`translate(${fx} ${top-10*fs}) scale(${Math.max(.15,Math.abs(pc))*fs} ${fs})`);S(pg,'M0 0 L0 -90','#2a1a0c',3);P(pg,D(`M0 -90 L46 ${-80+Math.sin(spin*6)*4} L0 -66Z`),'#d0702a',{inset:3,sh:false});}
  return {Rr,g};}
function helix(cx,Rr,yTop,yBot,turns,w,tilt){const N=280,pts=[];let Lc=0;
  for(let i=0;i<=N;i++){const s=i/N,th=-Math.PI/2+s*turns*2*Math.PI,y=lerp(yTop,yBot,s),R=Rr(y)+w*.45;const x=cx+R*Math.sin(th),ys=y+R*tilt*Math.cos(th);
    if(i)Lc+=Math.hypot(x-pts[i-1].x,ys-pts[i-1].y);pts.push({x,y:ys,d:Math.cos(th),L:Lc});}
  const runs=[];let cur=null;for(let i=0;i<pts.length;i++){const f=pts[i].d>0;if(!cur||cur.front!==f){if(cur)cur.pts.push(pts[i]);cur={front:f,pts:cur?[pts[i-1],pts[i]]:[pts[i]]};runs.push(cur);}else cur.pts.push(pts[i]);}
  return {runs,pts,start:[pts[0].x,pts[0].y],end:[pts[N].x,pts[N].y]};}
const pth=a=>'M'+a.map(q=>q.x.toFixed(1)+' '+q.y.toFixed(1)).join(' L');
function drawHelix(p,HX,front,w,off){for(const r of HX.runs){if(r.front!==front||r.pts.length<2)continue;
  if(!front){vbody(p,pth(r.pts),w,off+r.pts[0].L,true,'base');continue;}
  vbody(p,pth(r.pts),w,0,false,'base');const core=r.pts.filter(q=>q.d>.42);if(core.length>1)vbody(p,pth(core),w,off+core[0].L,false,'pat');}}
function sparks(p,HX,t,n,sz=1){for(let i=0;i<n;i++){const q=HX.pts[Math.floor(rnd(i+500)*HX.pts.length)];if(q.d<.75)continue;const k=((t*1.6+rnd(i+520))%1);
  el(p,'circle',{cx:q.x+(rnd(i+540)-.5)*60*sz+k*40*sz*(rnd(i)<.5?-1:1),cy:q.y-k*90*sz,r:(1.5+rnd(i+560)*2.5)*sz,fill:'#ffd36b',opacity:(1-k)*.9});}}

/* ---------- world pieces ---------- */
function lay(p,cs,k,a={}){const s=1+(cs.z-1)*k;return grp(p,`translate(960 540) scale(${s}) translate(${-960-cs.x*k} ${-540-cs.y*k})`,a);}
function stars(p,t,n,y0,y1){for(let i=0;i<n;i++)el(p,'circle',{cx:rnd(i)*3200-640,cy:y0+rnd(i+9)*(y1-y0),r:.8+rnd(i+3)*1.8,fill:'#ffeccc',opacity:.2+.5*Math.abs(Math.sin(t*1.3+i*1.7))});}
function nightSky(p,top,mid,bot){el(p,'rect',{x:-900,y:-1700,width:3700,height:3400,fill:gradV([[0,top],[.62,mid],[1,bot]])});}
function moonProp(p,x,y,s,t,po=0){const g=grp(p,`rotate(${Math.sin(t*.8)*2.2} ${x} ${y-900}) translate(${x} ${y}) scale(${s})`);
  for(const sx of[-70,70])S(g,`M${sx} -120 L${sx*1.3} -1600`,'#8a8070',1.8,{opacity:.55});
  el(g,'circle',{r:320,fill:mix('#ffe7b0','#9aff7a',po),opacity:.22,filter:'url(#glow)'});
  for(let i=0;i<16;i++)P(grp(g,`rotate(${i*22.5})`),D('M-15 -150 L0 -196 L15 -150Z'),'#b8903a',{st:false,sh:false});
  P(g,C(0,0,154),'#16233e',{inset:10});
  for(let i=0;i<28;i++){const a=i/28*2*Math.PI;el(g,'circle',{cx:128*Math.cos(a),cy:128*Math.sin(a),r:3.4,fill:'#ffe6b0',opacity:.85});}
  P(g,D('M34 -98 A104 104 0 1 0 34 98 A84 84 0 1 1 34 -98Z'),mix('#f0deae','#b8ff9a',po),{st:'#8a6a2a',inset:6});
  for(const [sx,sy,r] of[[60,-30,5],[80,20,3.5],[48,52,3]])el(g,'circle',{cx:sx,cy:sy,r,fill:'#ffe6b0'});}
function cloud3(p,x,y,s,c){const g=grp(p,`translate(${x} ${y}) scale(${s})`);P(g,D('M-150 30 Q-162 -10 -112 -14 Q-102 -60 -52 -50 Q-20 -98 30 -70 Q72 -92 102 -50 Q152 -50 150 -6 Q170 30 130 30Z'),c,{inset:9,sh:false});S(g,'M-90 10 Q-40 0 10 12 Q60 2 100 14',DK(c,.35),3,{opacity:.7});}
function farShore(p,y,col='#122030'){const g=grp(p,'',{filter:'url(#haze)'});
  el(g,'path',{d:`M-900 ${y+12} L-900 ${y-70} Q-600 ${y-150} -300 ${y-80} Q-100 ${y-40} 150 ${y-120} Q400 ${y-200} 620 ${y-90} Q760 ${y-50} 980 ${y-60} Q1250 ${y-150} 1500 ${y-70} Q1750 ${y-20} 2000 ${y-110} Q2300 ${y-170} 2800 ${y-60} L2800 ${y+12}Z`,fill:col});
  for(const x of[-220,60,240,1660,1840,2120]){const by=y-30;S(g,`M${x} ${by} Q${x+10} ${by-70} ${x+4} ${by-130}`,col,7);for(let i=0;i<6;i++){const a=-160+i*28;S(g,`M${x+4} ${by-130} q${Math.cos(a*Math.PI/180)*40} ${Math.sin(a*Math.PI/180)*30-10} ${Math.cos(a*Math.PI/180)*70} ${Math.sin(a*Math.PI/180)*40+20}`,col,6);}}
  for(const [x,h] of[[430,120],[1380,150]])el(g,'path',{d:`M${x-46} ${y-40} L${x+46} ${y-40} L${x+40} ${y-40-h*.45} L${x+18} ${y-40-h*.8} L${x} ${y-40-h} L${x-18} ${y-40-h*.8} L${x-40} ${y-40-h*.45}Z`,fill:col});
  el(p,'rect',{x:-900,y:y-80,width:3700,height:110,fill:'#6a8a96',opacity:.13,filter:'url(#glow)'});}
function sea3(p,y,t,o={}){el(p,'rect',{x:-900,y,width:3700,height:1800,fill:gradV([[0,o.c1||'#1a3440'],[.35,o.c2||'#0c1e26'],[1,'#03090c']])});
  el(p,'rect',{x:-900,y:y-5,width:3700,height:12,fill:'#a8d0d0',opacity:.16,filter:'url(#blur3)'});
  for(let i=0;i<54;i++){const d=Math.pow(rnd(i+3),1.5);const yy=y+12+d*520;const len=40+d*240;const sp=(8+d*46)*(rnd(i+7)<.5?1:-1);const x=((rnd(i)*3400+t*sp)%3400+3400)%3400-740;
    S(p,`M${x} ${yy} q${len/2} ${-3-d*6} ${len} 0`,'#d8ece4',1+d*2.6,{opacity:.1+d*.26});}
  if(o.moonX!=null)for(let i=0;i<24;i++){const x=o.moonX+(rnd(i+70)-.5)*(30+i*7)+Math.sin(t*2+i)*8,yy=y+8+i*13;S(p,`M${x-18-i*1.4} ${yy} L${x+18+i*1.4} ${yy}`,o.mc||'#ffe9b0',2.2,{opacity:.55-i*.02});}}
function churn(p,cx,y,R,spin,t,s=1){for(let i=0;i<4;i++){const rx=R+30*s+i*48*s,ry=(14+i*9)*s;el(p,'path',{d:`M${cx-rx} ${y} A${rx} ${ry} 0 0 0 ${cx+rx} ${y}`,fill:'none',stroke:'#dcefe6','stroke-width':(4-i*.6)*s,'stroke-dasharray':`${50*s} ${34*s}`,'stroke-dashoffset':spin*260*s*(i%2?1:-1),opacity:.55-i*.1});}
  for(let i=0;i<18;i++){const k=((t*1.3+rnd(i+600))%1);const a=rnd(i+610)*Math.PI;const x=cx+Math.cos(a)*(R+20*s)*(1+k*.3);el(p,'circle',{cx:x,cy:y+Math.sin(a)*10*s-Math.sin(k*Math.PI)*60*s,r:(3+rnd(i)*4)*s,fill:'#e8f6f0',opacity:(1-k)*.7});}}
function blob(cx,cy,rx,ry,seed){const pts=[];for(let i=0;i<9;i++){const a=i/9*2*Math.PI;const r=.84+.26*rnd(seed*13+i);pts.push([cx+rx*r*Math.cos(a),cy+ry*r*Math.sin(a)]);}return closedCat(pts);}
function rocks(p,list,c){for(const [x,y,rx,ry,sd] of list){P(p,D(blob(x,y,rx,ry,sd)),sd%2?c:DK(c,.12),{inset:11});S(p,`M${x-rx*.4} ${y-ry*.5} q${rx*.2} ${ry*.3} ${rx*.1} ${ry*.6}`,DK(c,.45),3,{opacity:.6});}}
function fire(p,x,y,s,t,sd){const g=grp(p,`translate(${x} ${y}) scale(${s})`);const f=1+.13*Math.sin(t*13+sd)+.08*Math.sin(t*21+sd*2);
  el(g,'circle',{cx:0,cy:-60,r:190*f,fill:'#ff8a2a',opacity:.28,filter:'url(#glow)'});
  S(g,'M-34 100 L0 6 M34 100 L0 6 M0 104 L0 6','#1a0f08',7);P(g,D('M-44 -8 L44 -8 L30 18 L-30 18Z'),'#5a3a1a',{inset:4});
  const sw=Math.sin(t*9+sd)*8;for(const [sc,c] of[[1,'#d4461a'],[.68,'#ff9a2a'],[.36,'#fff0b0']])el(g,'path',{d:`M${-32*sc} -8 Q${-40*sc} ${-56*sc} ${sw*sc} ${-110*sc*f} Q${40*sc} ${-56*sc} ${32*sc} -8Z`,fill:c});
  for(let i=0;i<6;i++){const k=((t*.9+rnd(i+sd*10))%1);el(g,'circle',{cx:(rnd(i+3)-.5)*40+Math.sin(t*3+i)*12,cy:-30-k*200,r:2+rnd(i)*2,fill:'#ffc860',opacity:1-k});}}
function flag(p,x,y,h,t,col,kind,pen){const g=grp(p,`translate(${x} ${y})`);S(g,`M0 0 L0 ${-h}`,'#1a0f08',8);S(g,`M0 0 L0 ${-h}`,'#a8823a',3.4);P(g,D(`M-8 ${-h} L0 ${-h-26} L8 ${-h}Z`),'#c8a04a',{st:false});
  const fw=pen?180:150,fh=pen?96:112,top=[],bot=[];for(let i=0;i<=10;i++){const u=i/10,wv=Math.sin(t*3.2-u*4+x*.01)*11*u;top.push([u*fw,-h+6+wv]);bot.push([u*fw,-h+6+(pen?fh*(1-u*.92):fh)+wv]);}
  P(g,D('M'+top.map(q=>q.join(' ')).join(' L')+' L'+bot.reverse().map(q=>q.join(' ')).join(' L')+'Z'),col,{inset:7});
  const wv=Math.sin(t*3.2-1.6+x*.01)*4,cy=-h+6+(pen?fh*.36:fh*.5)+wv,cx=fw*.34;
  if(kind==='asura'){el(g,'circle',{cx,cy,r:22,fill:'#140a0c'});S(g,`M${cx-30} ${cy-6} Q${cx-30} ${cy-34} ${cx-12} ${cy-38} M${cx+30} ${cy-6} Q${cx+30} ${cy-34} ${cx+12} ${cy-38}`,'#e8dcc0',5);}
  else{el(g,'circle',{cx,cy,r:17,fill:'#f2c84a',stroke:'#5a3a0c','stroke-width':2.5});for(let i=0;i<8;i++){const a=i*Math.PI/4;el(g,'circle',{cx:cx+27*Math.cos(a),cy:cy+27*Math.sin(a),r:3,fill:'#f2c84a'});}}}
function reeds(p,x0,x1,t,n=16,col='#060a08'){const g=grp(p,'',{filter:'url(#blur3)'});for(let i=0;i<n;i++){const bx=x0+(x1-x0)*rnd(i+300+x0);const h=280+rnd(i+310+x0)*440;const lean=(rnd(i+320+x0)-.5)*140+Math.sin(t*1.1+i*.8)*22;const w=7+rnd(i+330)*7;
  el(g,'path',{d:`M${bx-w} 1140 Q${bx+lean*.3-w*.4} ${1110-h*.55} ${bx+lean} ${1110-h} Q${bx+lean*.3+w*.4} ${1110-h*.55} ${bx+w} 1140Z`,fill:col});
  if(rnd(i+340+x0)<.35){const cx=bx+lean*.78,cy=1110-h*.82;el(g,'ellipse',{cx,cy,rx:8,ry:28,fill:'#140c06',transform:`rotate(${lean*.18} ${cx} ${cy})`});}}}
function fog(p,y,op,t,col='#7a96a0'){for(let i=0;i<3;i++)el(p,'ellipse',{cx:((i*900+t*18)%3600)-600,cy:y+i*30,rx:900,ry:60,fill:col,opacity:op,filter:'url(#glow)'});}
function emb(p,t,n,col='#FFD36B'){for(let i=0;i<n;i++){const k=((t*.1+rnd(i))%1);el(p,'circle',{cx:VIEW.x+rnd(i+3)*VIEW.w+Math.sin(t+i)*20,cy:VIEW.y+VIEW.h-k*VIEW.h,r:1+rnd(i+5)*2.2,fill:col,opacity:(1-k)*.55});}}
function plume(p,cx,base,po,t){el(p,'ellipse',{cx,cy:base,rx:560,ry:180,fill:'#5aff4a',opacity:.3*po,filter:'url(#glow)'});
  for(let i=0;i<44;i++){const k=((t*.22+rnd(i))%1)*po;const x=cx+(rnd(i+11)-.5)*320*(.4+k*1.6)+Math.sin(t*1.3+i)*40,y=base-k*1000;
    el(p,'circle',{cx:x,cy:y,r:40+k*180,fill:i%4?'#10260f':'#3fae30',opacity:(1-k)*.6*po,filter:'url(#blur4)'});}}
function finish3(p,t,grade){const V=VIEW;for(let i=0;i<50;i++){const x=V.x+(rnd(i)*V.w+t*10*(1+rnd(i+3)))%V.w,y=V.y+(rnd(i+20)*V.h+Math.sin(t+i)*16);el(p,'circle',{cx:x,cy:y,r:.8+rnd(i+5)*1.8,fill:'#ffe2a8',opacity:.08+rnd(i+8)*.18});}
  const r={x:V.x,y:V.y,width:V.w,height:V.h};if(grade)el(p,'rect',{...r,fill:grade[0],opacity:grade[1],style:'mix-blend-mode:soft-light'});
  el(p,'rect',{...r,fill:'url(#vig)'});el(p,'rect',{...r,fill:'url(#vig)',opacity:.55});el(p,'rect',{...r,filter:'url(#paper)',opacity:.3});}


/* ---------- standing / talking figure (any profile character) ---------- */
/* gesture: rest | raise | point | bless | fold ;  o: {seed, lean, tilt, talk, eye, mouth, filt, op} */
function poseStand(t,o={}){const i=o.seed||0;const pose={hip:[0,-232+Math.sin(t*1.6+i)*2],lean:(o.lean||0)+Math.sin(t*1.6+i)*1.5,feet:[[58,0],[-62,0]],headTilt:o.tilt||0};
  const sh=pShoulder(pose);const G={rest:[[sh[0]+30,sh[1]+170],[sh[0]-20,sh[1]+170]],raise:[[sh[0]+100,sh[1]-90],[sh[0]-20,sh[1]+170]],point:[[sh[0]+178,sh[1]+6],[sh[0]-20,sh[1]+170]],
    bless:[[sh[0]+96,sh[1]+30],[sh[0]+40,sh[1]+150]],fold:[[sh[0]+70,sh[1]+70],[sh[0]+64,sh[1]+74]]};pose.hands=G[o.gesture||'rest'];return pose;}
function figure(p,F,X,Y,s,mir,t,o={}){const pose=poseStand(t,o);const hd={...F.head};const sd=o.seed||0;
  if(o.talk&&Math.sin(t*14+sd)>0)hd.mouth='open';if(Math.floor(t*24+sd*31)%101<3&&hd.eye!=='glow')hd.eye='closed';if(o.eye)hd.eye=o.eye;if(o.mouth)hd.mouth=o.mouth;
  const g=grp(p,`translate(${X} ${Y}) scale(${s*mir} ${s})`,{filter:o.filt||'url(#rim)',opacity:o.op});const r=pFig(g,{...F,head:hd},pose);if(o.gesture&&o.gesture!=='rest')r.fist(g);return r;}
/* big profile face close-up (reaction shots). mir -1 faces left */
function faceClose(p,head,X,Y,s,mir,t,o={}){const g=grp(p,`translate(${X} ${Y}) rotate(${(o.rot||0)+Math.sin(t*1.2)*1.5}) scale(${s*mir} ${s})`,{filter:o.filt||'url(#rim)'});pHead(g,head);return g;}

/* ---------- text + captions (short phrase, one keyword coloured with a leading *) ---------- */
const TQ='#7fe0d0',GD='#E8C35A',RD='#ff6a5a',PZ='#8af05a';
function txt(p,x,y,s,o){const e=el(p,'text',{x,y,'text-anchor':'middle',...o});e.textContent=s;return e;}
function captionsV(p,t,CAP){for(const [a,b,parts,kc] of CAP){if(t<a||t>b)continue;const o=Math.min(1,(t-a)/.2,(b-t)/.2);
  const words=[];parts.forEach(s=>{const k=s.startsWith('*');const tx=k?s.slice(1):s;tx.split(/(\s+)/).forEach(w=>{if(w)words.push([w,k]);});});
  const lines=[[]];let n=0;for(const w of words){if(/^\s+$/.test(w[0])){if(n)lines[lines.length-1].push(w);continue;}if(n+w[0].length>20&&n>0){lines.push([]);n=0;}lines[lines.length-1].push(w);n+=w[0].length+1;}
  lines.forEach((ln,i)=>{const e=el(p,'text',{x:SW/2,y:SH-200-(lines.length-1-i)*68,'text-anchor':'middle','font-family':'Cinzel','font-weight':700,'font-size':54,fill:'#f2e8d4',opacity:o,stroke:'#050302','stroke-width':7,style:'paint-order:stroke','letter-spacing':2});
    ln.forEach(([w,k])=>{const ts=el(e,'tspan',{});ts.textContent=w;if(k)ts.setAttribute('fill',kc||GD);});});}}
function captions(p,t,CAP){if(VERT)return captionsV(p,t,CAP);for(const [a,b,parts,kc] of CAP){if(t<a||t>b)continue;const o=Math.min(1,(t-a)/.2,(b-t)/.2);
  const e=el(p,'text',{x:VW/2,y:VH-72,'text-anchor':'middle','font-family':'Cinzel','font-weight':700,'font-size':48,fill:'#f2e8d4',opacity:o,stroke:'#050302','stroke-width':6,style:'paint-order:stroke','letter-spacing':2});
  parts.forEach(s=>{const k=s.startsWith('*');const ts=el(e,'tspan',{});ts.textContent=k?s.slice(1):s;if(k)ts.setAttribute('fill',kc||GD);});}}
function titleCard(p,x,y,en,hi,o,size=84){if(o<=0)return;const g=grp(p,`translate(${x} ${y})`,{opacity:o});
  el(g,'ellipse',{cx:0,cy:20,rx:size*5.6,ry:size*1.7,fill:'#000',opacity:.35,filter:'url(#blur4)'});
  txt(g,0,0,en,{'font-family':'Cinzel','font-weight':800,'font-size':size,fill:GD,stroke:'#140804','stroke-width':7,style:'paint-order:stroke','letter-spacing':6});
  if(hi)txt(g,0,size*1.1,hi,{'font-family':'Noto Sans Devanagari','font-weight':800,'font-size':size*.74,fill:'#f0e4c8',stroke:'#140804','stroke-width':6,style:'paint-order:stroke'});}

/* ---------- film: shots [{a,b,draw(p,t,lt)}], cross-dissolve, captions, watermark, fade ---------- */
function cleanDefs(){for(const n of [...DEFS.children]){if(/^(sk|c|sea)\d+$/.test(n.id))n.remove();}}
function shotGroups(s,t,op){if(!VERT){const g=grp(stage,'',op==null?{}:{opacity:op});OVER=g;return g;}
  const f=(typeof s.vf==='function'?s.vf(t,t-s.a):s.vf)||{cx:960,cy:540,w:1500};const sc=SW/f.w,h=f.w*SH/SW;VIEW={x:f.cx-f.w/2,y:f.cy-h/2,w:f.w,h};
  const g=grp(stage,`translate(${SW/2} ${SH/2}) scale(${sc}) translate(${-f.cx} ${-f.cy})`,op==null?{}:{opacity:op});OVER=grp(stage,'',op==null?{}:{opacity:op});return g;}
function film({shots,captions:CAP=[],duration=30,xf=.35,watermark='BRAMHAND KATHA',vertical=false}){
  window.DURATION=duration;
  if(vertical){VERT=true;SW=1080;SH=1920;stage.setAttribute('width',SW);stage.setAttribute('height',SH);stage.setAttribute('viewBox',`0 0 ${SW} ${SH}`);}
  window.FRAME_W=SW;window.FRAME_H=SH;
  window.renderFrame=function(t){cleanDefs();while(stage.firstChild)stage.firstChild.remove();AMP=1;
    const i=shots.findIndex(s=>t>=s.a&&t<s.b);const ci=i<0?shots.length-1:i;const cur=shots[ci];
    cur.draw(shotGroups(cur,t),t,t-cur.a);
    const nx=shots[ci+1];if(nx&&t>nx.a-xf){nx.draw(shotGroups(nx,t,ease((t-(nx.a-xf))/xf)),t,t-nx.a);}
    captions(stage,t,CAP);
    if(watermark)txt(stage,VERT?SW-150:1760,VERT?SH-40:1046,watermark,{'font-family':'Cinzel','font-weight':800,'font-size':VERT?26:20,fill:'#f2e8d4',opacity:.45,'letter-spacing':3,stroke:'#000','stroke-width':3,style:'paint-order:stroke'});
    let dip=0;if(t<.35)dip=1-t/.35;if(t>duration-.5)dip=(t-(duration-.5))/.5;if(dip>0)el(stage,'rect',{width:SW,height:SH,fill:'#000',opacity:Math.min(1,dip)});};
  window.READY=true;}
