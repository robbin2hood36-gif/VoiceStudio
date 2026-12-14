/* ============ PROFILE KATHPUTLI RIG (side-view, Tholu-style joints, felt craft) ============
   All figures face RIGHT (+x). Mirror with scale(-1 1) to face left.
   Body origin = hip (0,0). Up = -y. Head centre ~ (14,-300). Feet ~ y +250. */
const PJ={thigh:122,shin:124,upper:92,fore:88};
function lenAng(ax,ay,bx,by){return [Math.hypot(bx-ax,by-ay),Math.atan2(by-ay,bx-ax)*180/Math.PI];}
function limb(p,ax,ay,bx,by,r,fill,o={}){const [l,a]=lenAng(ax,ay,bx,by);const g=grp(p,`translate(${ax} ${ay}) rotate(${a})`);P(g,R(-r,-r,l+2*r,2*r,r),fill,{st:o.st,inset:o.inset??3,sh:o.sh});return g;}
function ik(ax,ay,bx,by,l1,l2,bendSign){let [d,a]=lenAng(ax,ay,bx,by);d=Math.min(d,(l1+l2)*.985);d=Math.max(d,Math.abs(l1-l2)+1);
  const c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))))*180/Math.PI;const a1=(a+bendSign*c)*Math.PI/180;return [ax+l1*Math.cos(a1),ay+l1*Math.sin(a1)];}

/* ---------- profile head (facing right) ---------- */
const PFACE='M-62 -64 Q-30 -104 22 -92 Q44 -84 48 -56 L50 -40 Q50 -30 56 -20 L74 2 Q72 11 56 13 Q60 19 58 23 Q53 27 50 29 Q56 35 54 41 Q48 47 50 53 Q50 69 34 77 Q10 87 -20 83 Q-62 75 -76 30 Q-88 -20 -62 -64Z';
const PFACE_SNOUT='M-62 -64 Q-30 -104 22 -92 Q44 -84 50 -56 L56 -38 Q60 -26 74 -16 L92 0 Q96 14 80 20 Q66 22 60 26 Q62 34 58 42 Q50 50 52 58 Q50 72 34 80 Q10 90 -20 86 Q-62 78 -76 30 Q-88 -20 -62 -64Z';
function pEye(g,type,o={}){const e=grp(g,'translate(24 -30)');
  if(type==='closed'){S(e,'M-16 0 Q2 8 20 0',INK,4.5);S(e,'M-16 0 L-26 -4',INK,3);return;}
  if(type==='glow'){el(e,'circle',{cx:4,cy:-2,r:22,fill:'#ff3b1f',opacity:.6,filter:'url(#blur4)'});el(e,'path',{d:'M-16 0 Q2 -14 22 -4 Q4 8 -16 0Z',fill:'#FFD36B'});el(e,'circle',{cx:9,cy:-3,r:5,fill:'#ff3b1f'});S(e,'M-18 0 Q2 -16 24 -5',INK,4.5);S(e,'M-18 0 L-30 -6',INK,3);return;}
  const sur=type==='surprised';const shape=sur?'M-14 0 Q2 -18 20 -4 Q6 12 -14 0Z':(type==='angry'?'M-16 0 Q4 -10 22 -8 Q6 8 -16 0Z':'M-16 0 Q2 -14 22 -4 Q4 8 -16 0Z');
  el(e,'path',{d:shape,fill:type==='angry'?'#F2D06A':'#FFF6E6'});const ix=sur?6:9;el(e,'circle',{cx:ix,cy:-3,r:sur?5:6.5,fill:o.iris||'#2a1a0a'});el(e,'circle',{cx:ix+2,cy:-5,r:2,fill:'#fff'});
  S(e,shape.replace(/Z$/,''),INK,2);S(e,sur?'M-16 -1 Q2 -20 22 -5':(type==='angry'?'M-18 0 Q4 -12 24 -9':'M-18 0 Q2 -16 24 -5'),INK,4.5);S(e,'M-18 0 L-32 -5',INK,3.2);
  if(type==='divine')el(e,'circle',{cx:8,cy:-3,r:20,fill:'#FFD36B',opacity:.55,filter:'url(#blur4)'});}
function pBrow(g,type,c){const d={calm:'M8 -48 Q26 -54 46 -48',angry:'M6 -54 Q26 -50 48 -40',up:'M8 -52 Q26 -62 46 -52',thick:'M2 -56 Q26 -52 50 -40'}[type||'calm'];S(g,d,c||INK,type==='thick'?10:5.5);}
function pMouth(g,type,skin){if(type==='open'||type==='O'){el(g,'path',{d:type==='O'?'M52 28 Q40 30 42 40 Q48 46 54 40Z':'M58 24 Q38 28 40 38 Q48 46 56 40Z',fill:'#3a0a10'});if(type==='open')el(g,'path',{d:'M56 25 L44 28 L46 31 L56 29Z',fill:'#fff6e6'});return;}
  if(type==='grit'){el(g,'path',{d:'M60 23 Q42 24 40 32 Q48 40 58 37Z',fill:'#3a0a10'});for(const x of[44,49,54])el(g,'rect',{x,y:26,width:4,height:9,fill:'#fff6e6'});S(g,'M60 23 Q42 24 40 32',DK(skin,.4),2.4);return;}
  if(type==='smile'){S(g,'M40 30 Q48 34 56 27',DK(skin,.45),3);el(g,'path',{d:'M56 24 Q58 28 52 30Z',fill:'#C23B44'});return;}
  el(g,'path',{d:'M58 23 Q52 26 46 29 Q52 31 56 29Z',fill:'#C23B44'});S(g,'M44 30 L56 28',DK(skin,.45),2.2);}
function pCrown(g,type,o={}){const c=o.c||G;const k=grp(g,'translate(-6 -84) rotate(-10)');
  if(type==='kireet'||type==='asura'){const tiers=type==='asura'?4:5;
    P(k,D('M-70 6 L56 6 L50 -14 L-64 -14Z'),c,{st:DK(c,.45)});trim(k,'M-66 -2 L52 -2',7,LT(c,.25),o.dot||RED);
    for(let i=0;i<tiers;i++){const w=104-i*18,y=-14-i*30;P(k,D(`M${-w/2-4} ${y} L${w/2-4} ${y} L${w/2-10} ${y-30} L${-w/2+2} ${y-30}Z`),i%2?LT(c,.08):c,{st:DK(c,.45),inset:3});gem(k,-4,y-15,i===1?8:5,i%2?TEAL:(o.gem||RED));}
    const top=-14-tiers*30;P(k,D(`M-16 ${top} Q-4 ${top-44} 2 ${top-58} Q10 ${top-44} 14 ${top}Z`),c,{st:DK(c,.45)});gem(k,0,top-20,5,o.gem||RED);
    if(type==='kireet'){const f=grp(k,`translate(-58 -40) rotate(-35)`);for(const [a,col] of[[-20,RED],[0,'#F2A23A'],[20,RED]])P(f,E(0,-30,9,32),col,{tf:`rotate(${a} 0 0)`,st:false});}
    if(type==='asura'&&o.horns!==false)for(const s of[1])P(k,D('M30 -6 Q90 -10 96 -80 Q76 -30 26 -24Z'),'#E9DFC8',{st:'#8a7a5a',inset:2});
    if(o.halo)el(k,'circle',{cx:0,cy:-80,r:130,fill:'#FFD36B',opacity:.3,filter:'url(#glow)'});return;}
  if(type==='jata'){const j=grp(g,'');P(j,E(-24,-110,46,36),'#3a2616');P(j,E(-34,-148,34,28),'#3a2616');beads(j,-24,-96,46,12,0,180,11,4,['#6b3a1e']);crescent(j,8,-150,1.1);return;}}
function pHair(g,type,c){
  if(type==='long')P(g,D('M-62 -70 Q-104 -20 -98 60 Q-96 130 -80 170 Q-60 180 -46 160 Q-62 110 -40 70 Q-20 40 -30 -10Z'),c,{st:false});
  if(type==='wild')P(g,D('M-60 -76 L-110 -60 L-84 -36 L-130 -6 L-94 10 L-126 50 L-88 58 L-110 110 L-70 96 L-74 150 L-44 110 L-30 40 L-30 -10Z'),c,{st:false});
  if(type==='short')P(g,D('M-62 -70 Q-94 -30 -84 30 Q-70 50 -52 40 Q-50 0 -30 -20Z'),c,{st:false});
  // hair cap on skull
  P(g,D('M-66 -60 Q-30 -104 24 -94 Q40 -88 44 -74 Q8 -80 -20 -66 Q-46 -40 -46 0 Q-72 -10 -66 -60Z'),c,{st:false});}
function pHead(p,o){const g=grp(p,'');const sk=o.skin;
  if(o.pre)o.pre(g); // optional: pieces behind the head (e.g. Brahma's back face)
  if(o.hair!=='none')pHair(g,o.hair||'long',o.hairC||'#1c120c');
  P(g,R(-26,52,50,110,14),DK(sk,.12));
  P(g,D(o.snout?PFACE_SNOUT:PFACE),sk);
  el(g,'ellipse',{cx:24,cy:16,rx:16,ry:9,fill:'#ff6a7e',opacity:o.blush??.22,filter:'url(#blur3)'});
  pHair(g,'cap',o.hairC||'#1c120c');
  // ear + kundal
  P(g,E(-26,-6,11,19),sk,{st:false});S(g,'M-28 -16 Q-20 -6 -28 6',DK(sk,.3),2.4);
  if(o.ear!==false){P(g,C(-28,26,12),G,{st:'#7a4a0c',inset:3});gem(g,-28,26,4,RED);}
  if(o.tilak==='v'){S(g,'M36 -82 L40 -60',LT('#FFF1C9',0),3.5);S(g,'M38 -80 L40 -64','#D9381E',2.5);}
  if(o.tilak==='s')for(const y of[-74,-66,-58])S(g,`M10 ${y} Q30 ${y-3} 46 ${y}`,'#F4EEE2',3.5);
  if(o.tilak==='a')S(g,'M34 -84 L40 -58 L44 -84','#B0122a',3.5);
  if(o.tilak==='r'){S(g,'M40 -82 L42 -60','#D9381E',4);}
  pEye(g,o.eye||'open',o);pBrow(g,o.brow,o.browC);
  S(g,'M74 2 Q70 10 58 12',DK(sk,.35),2.4);
  pMouth(g,o.mouth||'closed',sk);
  if(o.stache)P(g,D('M60 18 Q40 14 26 22 Q14 30 4 22 Q12 36 30 32 Q44 26 60 22Z'),o.stache,{st:false});
  if(o.beard)P(g,D('M54 44 Q54 70 40 90 Q10 110 -14 92 Q-4 80 4 70 Q30 70 46 46Z'),o.beard,{st:false});
  if(o.tusk)P(g,D('M44 30 Q40 6 50 -6 Q50 12 52 30Z'),'#F4EEDC',{st:false});
  if(o.third)S(g,'M36 -74 Q42 -66 36 -58 Q30 -66 36 -74Z',INK,2,{fill:DK(sk,.2)});
  if(o.nath){el(g,'circle',{cx:62,cy:10,r:7,fill:'none',stroke:G,'stroke-width':2.4});}
  if(o.crown)pCrown(g,o.crown,o.crownO||{});
  if(o.top)o.top(g);
  return g;}

/* ---------- profile body ---------- */
/* pose: {hip:[x,y] (relative to feet anchor), lean (deg), feet:[[fx,fy] front,[bx,by] back], hands:[[x,y] front,[x,y] back] (world in body-anchor space), head:{...}, headTilt} */
function pFig(p,o,pose){const sk=o.skin,dsk=DK(sk,.16),cloth=o.cloth||'#B8312F',W=o.wide||1;
  const g=grp(p,'');const [hx,hy]=pose.hip;const lean=pose.lean||0,a=lean*Math.PI/180;
  const T=(x,y)=>[hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)]; // torso-local -> anchor space
  const sh=T(4,-196),shB=T(-6,-200),neck=T(10,-214);
  const [fF,fB]=pose.feet;const reach=(S,H)=>{const [d,an]=lenAng(S[0],S[1],H[0],H[1]);const m=Math.min(d,(PJ.upper+PJ.fore)*.97);return [S[0]+m*Math.cos(an*Math.PI/180),S[1]+m*Math.sin(an*Math.PI/180)];};
  const hF=reach(sh,pose.hands[0]),hB=reach(shB,pose.hands[1]);
  const hipF=T(10,4),hipB=T(-10,0);
  // back arm
  const eB=ik(shB[0],shB[1],hB[0],hB[1],PJ.upper,PJ.fore,1);limb(g,shB[0],shB[1],eB[0],eB[1],17,DK(sk,.28));limb(g,eB[0],eB[1],hB[0],hB[1],15,DK(sk,.28));
  for(let i=0;i<2;i++){const t=.72+i*.1;P(g,C(eB[0]+(hB[0]-eB[0])*t,eB[1]+(hB[1]-eB[1])*t,16),i?G:RED,{st:false,sh:false});}
  // back leg
  const kB=ik(hipB[0],hipB[1],fB[0],fB[1],PJ.thigh,PJ.shin,-1);limb(g,hipB[0],hipB[1],kB[0],kB[1],24,dsk);limb(g,kB[0],kB[1],fB[0],fB[1],19,dsk);P(g,E(fB[0]+16,fB[1]+6,30,12),DK(sk,.24));beads(g,fB[0],fB[1]-12,20,5,0,180,6,3,['#F5C542']);
  // front leg
  const kF=ik(hipF[0],hipF[1],fF[0],fF[1],PJ.thigh,PJ.shin,-1);limb(g,hipF[0],hipF[1],kF[0],kF[1],25,sk);limb(g,kF[0],kF[1],fF[0],fF[1],20,sk);P(g,E(fF[0]+16,fF[1]+6,31,12),sk);beads(g,fF[0],fF[1]-12,21,5,0,180,6,3,['#F5C542']);
  pin(g,kB[0],kB[1],12,dsk);pin(g,kF[0],kF[1],13,sk);
  // torso
  const tg=grp(g,`translate(${hx} ${hy}) rotate(${lean})`);
  P(tg,D(`M${-44*W} -206 Q${10} -224 ${48*W} -196 Q${70*W} -150 ${56*W} -96 Q${46*W} -60 ${40*W} -20 L${-38*W} -20 Q${-56*W} -110 ${-44*W} -206Z`),o.top||sk);
  if(o.belly)P(tg,E(26*W,-60,34*W,40),sk,{st:false});
  // dhoti (follows legs)
  const dG=grp(g,'');const wl=T(-44*W,-30),wr=T(46*W,-30);
  P(dG,D(`M${wl[0]} ${wl[1]} L${wr[0]} ${wr[1]} Q${(kF[0]+wr[0])/2+40} ${(kF[1]+wr[1])/2} ${kF[0]+34} ${kF[1]+18} L${(kF[0]+kB[0])/2+6} ${Math.max(kF[1],kB[1])-10} L${kB[0]-30} ${kB[1]+22} Q${(kB[0]+wl[0])/2-30} ${(kB[1]+wl[1])/2} ${wl[0]} ${wl[1]}Z`),cloth,{st:DK(cloth,.5)});
  trim(dG,`M${kB[0]-28} ${kB[1]+18} L${(kF[0]+kB[0])/2+6} ${Math.max(kF[1],kB[1])-12} L${kF[0]+32} ${kF[1]+14}`,10,o.border||G,o.dot||TEAL);
  const bl=T(-46*W,-42),br=T(48*W,-42);limb(g,bl[0],bl[1],br[0],br[1],12,o.belt||'#7A1E1E',{st:'#ffd6a0'});
  // chest jewellery / sash
  if(o.sash!==false){const s1=T(-36*W,-196),s2=T(46*W,-60);limb(g,s1[0],s1[1],s2[0],s2[1],11,o.sash||'#7A1E1E',{st:'#ffd6a0'});}
  const hg=grp(g,`translate(${neck[0]} ${neck[1]}) rotate(${lean*.6+(pose.headTilt||0)})`);
  beads(hg,8,2,46,24,20,160,11,5,o.beadC||[RED,G,'#FFF6E6']);
  const hs=grp(hg,`translate(4 -86) scale(.95)`);pHead(hs,o.head);
  // front arm
  const eF=ik(sh[0],sh[1],hF[0],hF[1],PJ.upper,PJ.fore,1);limb(g,sh[0],sh[1],eF[0],eF[1],18,sk);P(g,C((sh[0]+eF[0])/2,(sh[1]+eF[1])/2,19),G,{st:false,sh:false});
  limb(g,eF[0],eF[1],hF[0],hF[1],16,sk);for(let i=0;i<3;i++){const t=.66+i*.09;P(g,C(eF[0]+(hF[0]-eF[0])*t,eF[1]+(hF[1]-eF[1])*t,17),i%2?G:RED,{st:false,sh:false});}
  pin(g,eF[0],eF[1],12,sk);pin(g,sh[0],sh[1],14,sk);
  return {g,hands:[hF,hB],fist:(pp)=>{P(pp,E(hF[0],hF[1],17,19),sk,{st:false});P(pp,E(hB[0],hB[1],16,18),DK(sk,.2),{st:false});
    S(pp,`M${hF[0]-6} ${hF[1]-14} L${hF[0]-6} ${hF[1]+14} M${hF[0]+3} ${hF[1]-15} L${hF[0]+3} ${hF[1]+15}`,DK(sk,.35),2);}};}

/* ---------- curly felt waves (crest + spiral foam) ---------- */
function curlWave(p,x,y,s,c='#1E5E7C',foam='#F1E6C8'){const g=grp(p,`translate(${x} ${y}) scale(${s})`);
  P(g,D('M-160 60 Q-120 -10 -40 -30 Q30 -44 70 -10 Q90 10 70 30 Q50 44 34 30 Q24 18 40 8 Q20 -4 -10 6 Q-60 24 -80 60Z'),c,{st:'#cfefff',inset:4});
  S(g,'M-150 50 Q-110 -6 -40 -24 Q28 -38 64 -8 Q84 12 66 26 Q50 36 38 26 Q30 16 42 8',foam,7);
  for(let i=0;i<3;i++)S(g,`M${-130+i*30} ${54-i*6} Q${-90+i*24} ${14-i*8} ${-40+i*20} ${-2-i*6}`,LT(c,.3),2.4,{'stroke-dasharray':'6 6'});}

function pShoulder(pose){const a=(pose.lean||0)*Math.PI/180;const [hx,hy]=pose.hip;return [hx+4*Math.cos(a)+196*Math.sin(a),hy+4*Math.sin(a)-196*Math.cos(a)];}
