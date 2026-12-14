/* ============ BRAMHAND KATHA KIT: items, creatures, rigs, sheet builder ============ */
const EYEX={}, MOUTHX={};
const G='#E8B530', RED='#C8102E', TEAL='#1E8C82';
function grp(p,tf,a={}){return el(p,'g',{transform:tf,...a});}

/* ---------- extra eyes (asura / creatures) ---------- */
EYEX.glow=(p,x,y,m)=>{const g=grp(p,`translate(${x} ${y}) scale(${m?-1:1} 1)`);el(g,'circle',{r:26,fill:'#ff3b1f',opacity:.6,filter:'url(#blur4)'});
  el(g,'path',{d:'M-22 4 Q0 -8 22 -8 Q8 12 -22 4Z',fill:'#FFD36B'});el(g,'circle',{cx:4,cy:0,r:6,fill:'#ff3b1f'});el(g,'circle',{cx:4,cy:0,r:2.5,fill:'#fff6c0'});S(g,'M-24 5 Q0 -9 24 -10',INK,5);return g;};
EYEX.hollow=(p,x,y,m)=>{const g=grp(p,`translate(${x} ${y}) scale(${m?-1:1} 1)`);el(g,'ellipse',{rx:20,ry:14,fill:'#120806'});el(g,'circle',{cx:2,cy:0,r:4,fill:'#ff5a2a'});el(g,'circle',{cx:2,cy:0,r:10,fill:'#ff5a2a',opacity:.4,filter:'url(#blur3)'});S(g,'M-22 -6 Q0 -18 22 -6',INK,4);return g;};
EYEX.bulge=(p,x,y,m)=>{const g=grp(p,`translate(${x} ${y}) scale(${m?-1:1} 1)`);el(g,'circle',{r:20,fill:'#F2D45A'});for(const a of[20,140,250])S(g,`M${17*Math.cos(a*.0174)} ${17*Math.sin(a*.0174)} l${-6*Math.cos(a*.0174)} ${-6*Math.sin(a*.0174)}`,'#c0392b',1.4);
  el(g,'circle',{cx:2,cy:1,r:8,fill:'#8a0f08'});el(g,'circle',{cx:2,cy:1,r:4,fill:'#120804'});el(g,'circle',{cx:6,cy:-4,r:2.6,fill:'#fff'});el(g,'circle',{r:20,fill:'none',stroke:INK,'stroke-width':3.5});S(g,'M-22 -10 Q0 -26 22 -12',INK,5);return g;};
EYEX.beast=(p,x,y,m,o)=>{const g=grp(p,`translate(${x} ${y}) scale(${m?-1:1} 1)`);el(g,'ellipse',{rx:18,ry:16,fill:o.iris||'#E8A317'});el(g,'ellipse',{cx:2,rx:3.5,ry:12,fill:'#120804'});el(g,'circle',{cx:7,cy:-5,r:3,fill:'#fff'});el(g,'ellipse',{rx:18,ry:16,fill:'none',stroke:INK,'stroke-width':3});return g;};
EYEX.dot=(p,x,y,m)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'circle',{r:9,fill:'#120804'});el(g,'circle',{cx:3,cy:-3,r:3,fill:'#fff'});return g;};
EYEX.fire3=(p,x,y,m)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'ellipse',{rx:16,ry:26,fill:'#ff7a1f',opacity:.8,filter:'url(#blur4)'});el(g,'path',{d:'M0 -16 Q8 0 0 16 Q-8 0 0 -16Z',fill:'#FFD36B',stroke:INK,'stroke-width':2});el(g,'ellipse',{rx:2.5,ry:7,fill:'#c0392b'});return g;};

/* ---------- extra mouths ---------- */
MOUTHX.tusks=(p,x,y)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'path',{d:'M-22 -2 Q0 8 22 -2 Q16 12 0 13 Q-16 12 -22 -2Z',fill:'#3a0a10'});for(const s of[-1,1])P(g,D(`M${s*16} 4 Q${s*30} -14 ${s*24} -36 Q${s*20} -14 ${s*8} 4Z`),'#F4EEDC',{st:false});S(g,'M-22 -2 Q0 8 22 -2',INK,2.5);return g;};
MOUTHX.grin=(p,x,y)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'path',{d:'M-30 -6 Q0 6 30 -6 Q24 18 0 20 Q-24 18 -30 -6Z',fill:'#3a0a10'});el(g,'path',{d:'M-26 -3 Q0 7 26 -3 L24 4 Q0 12 -24 4Z',fill:'#F4EEDC'});for(let i=-20;i<=20;i+=8)S(g,`M${i} 0 L${i} 8`,'#8a7a6a',1.2);for(const s of[-1,1])el(g,'path',{d:`M${s*18} 2 L${s*12} 2 L${s*15} 14Z`,fill:'#fff'});S(g,'M-30 -6 Q0 6 30 -6 Q24 18 0 20 Q-24 18 -30 -6Z','#5a0f1a',3);return g;};
MOUTHX.roar=(p,x,y)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'path',{d:'M-26 -8 Q0 -16 26 -8 Q22 26 0 30 Q-22 26 -26 -8Z',fill:'#3a0a10'});el(g,'ellipse',{cx:0,cy:20,rx:12,ry:6,fill:'#c0505a'});for(const s of[-1,1]){el(g,'path',{d:`M${s*20} -9 L${s*12} -9 L${s*16} 8Z`,fill:'#fff'});el(g,'path',{d:`M${s*18} 26 L${s*10} 26 L${s*14} 12Z`,fill:'#fff'});}S(g,'M-26 -8 Q0 -16 26 -8 Q22 26 0 30 Q-22 26 -26 -8Z','#5a0f1a',3);return g;};
MOUTHX.sly=(p,x,y)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'path',{d:'M-20 0 Q4 6 22 -8 Q14 10 0 10 Q-12 8 -20 0Z',fill:'#7a1a2a'});el(g,'path',{d:'M12 -2 L18 -4 L16 10Z',fill:'#fff'});S(g,'M-20 0 Q4 6 22 -8',INK,2.4);return g;};
MOUTHX.tongue=(p,x,y)=>{const g=grp(p,`translate(${x} ${y})`);el(g,'path',{d:'M-22 -4 Q0 6 22 -4 Q16 12 0 12 Q-16 12 -22 -4Z',fill:'#3a0a10'});P(g,D('M-12 2 Q-14 46 0 54 Q14 46 12 2Z'),'#D9384a',{st:'#ffd0d6',inset:3});S(g,'M0 8 L0 40','#9a1a2a',2);for(const s of[-1,1])el(g,'path',{d:`M${s*16} -3 L${s*10} -3 L${s*13} 8Z`,fill:'#fff'});return g;};
MOUTHX.beak=(p,x,y)=>{const g=grp(p,`translate(${x} ${y-50}) scale(1.4)`);P(g,D('M-24 14 Q0 -4 24 14 Q28 52 8 86 Q4 70 -4 54 Q-22 40 -24 14Z'),'#F2C230',{st:'#8a5a12'});P(g,D('M8 86 Q4 70 -4 54 Q8 60 14 66Z'),'#a8701a',{st:false});el(g,'ellipse',{cx:-8,cy:22,rx:3,ry:5,fill:'#5a3a0a'});return g;};
MOUTHX.muzzle=(p,x,y)=>{const g=grp(p,`translate(${x} ${y-14})`);P(g,E(0,0,44,28),'#E8B4A0',{st:'#a86a5a'});el(g,'ellipse',{cx:-14,cy:0,rx:5,ry:8,fill:'#5a2a2a'});el(g,'ellipse',{cx:14,cy:0,rx:5,ry:8,fill:'#5a2a2a'});S(g,'M-14 18 Q0 26 14 18','#7a3a3a',2.5);return g;};

/* ---------- ornaments for heads ---------- */
function skullMala(p,cx,cy,rx,ry,a0,a1,n,r){for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);const g=grp(p,'',{filter:'url(#sh)'});el(g,'circle',{cx:x,cy:y,r,fill:grad('#EFE6D2')});el(g,'rect',{x:x-r*.55,y:y+r*.4,width:r*1.1,height:r*.7,rx:r*.2,fill:'#e2d6bc'});el(g,'circle',{cx:x-r*.38,cy:y-r*.05,r:r*.26,fill:'#2a1a12'});el(g,'circle',{cx:x+r*.38,cy:y-r*.05,r:r*.26,fill:'#2a1a12'});}}
function horns(g,type,c='#E9DFC8'){
  if(type==='buffalo')for(const s of[-1,1])P(g,D(`M${s*70} -70 Q${s*170} -60 ${s*190} -150 Q${s*200} -190 ${s*170} -200 Q${s*176} -110 ${s*60} -100Z`),'#3a3030',{st:'#a89a8a',inset:3});
  if(type==='ram')for(const s of[-1,1]){P(g,C(s*104,-60,40),c,{st:'#8a7a5a'});S(g,`M${s*104} -60 m${-s*20} 0 a${20} 20 0 1 ${s>0?1:0} ${s*20} 20`,'#8a7a5a',3);}
  if(type==='curve')for(const s of[-1,1])P(g,D(`M${s*58} -82 Q${s*120} -110 ${s*112} -190 Q${s*96} -130 ${s*40} -104Z`),c,{st:'#8a7a5a',inset:3});
  if(type==='spikes')for(const [x,h] of[[-60,60],[-30,80],[0,96],[30,80],[60,60]])P(g,D(`M${x-14} -96 L${x} ${-96-h} L${x+14} -96Z`),'#5a4a5a',{st:false});
  if(type==='single')P(g,D('M-14 -100 L0 -200 L14 -100Z'),c,{st:'#8a7a5a',inset:2});
}
function kireet2(g,o={}){const c=o.c||G,s=o.s||1,ty=o.ty||0;const k=grp(g,`translate(0 ${ty}) scale(${s})`);
  P(k,D('M-80 -66 L80 -66 L70 -108 L52 -108 L42 -152 L24 -152 L14 -196 L0 -224 L-14 -196 L-24 -152 L-42 -152 L-52 -108 L-70 -108Z'),c,{st:DK(c,.45)});
  trim(k,'M-80 -70 L80 -70',8,LT(c,.25),o.dot||'#B8312F');trim(k,'M-60 -110 L60 -110',6,LT(c,.25),TEAL);
  gem(k,0,-132,10,o.gem||RED);gem(k,-36,-90,6,TEAL);gem(k,36,-90,6,TEAL);gem(k,0,-178,6,TEAL);gem(k,0,-88,6,o.gem||RED);
  if(o.plume){const f=grp(k,'translate(44 -170) rotate(22)');S(f,'M0 30 L0 -50','#8a6a2a',3);P(f,E(0,-44,20,40),'#2f8f5b',{st:'#bff0c9'});P(f,E(0,-50,12,20),G,{st:false});P(f,E(0,-51,7,10),'#2245b0',{st:false});}
  if(o.halo){el(k,'circle',{cx:0,cy:-120,r:150,fill:'#FFD36B',opacity:.25,filter:'url(#glow)'});}
}
function crescent(g,x,y,s=1){P(g,D(`M${x} ${y} Q${x-28*s} ${y+22*s} ${x-8*s} ${y+48*s} Q${x+2*s} ${y+24*s} ${x+18*s} ${y+10*s}Z`),'#F4EEDC',{st:'#a89a7a',inset:2});}
function gangaStream(g){const w=grp(g,'');P(w,D('M-6 -230 Q20 -250 10 -280 Q-4 -300 14 -320 L24 -316 Q8 -298 22 -280 Q34 -250 6 -226Z'),'#8fd3e8',{st:'#e8fbff',inset:2});el(w,'circle',{cx:14,cy:-326,r:12,fill:'#cfefff',opacity:.6,filter:'url(#blur3)'});}

/* ---------- Vasuki around neck (head-local) ---------- */
function cobra(h,c='#2a7a62',belly='#a8dcb4'){P(h,D('M0 -90 Q74 -84 82 -6 Q78 62 0 92 Q-78 62 -82 -6 Q-74 -84 0 -90Z'),c,{st:'#c8f0d8'});P(h,E(0,20,30,62),belly,{st:false});
  S(h,'M-22 -20 q-14 16 0 28 q14 -12 22 -2 q8 -10 22 2 q14 -12 0 -28',DK(c,.35),3);P(h,E(0,-78,36,30),LT(c,.08),{st:'#c8f0d8',inset:3});
  for(const s of[-1,1]){el(h,'ellipse',{cx:s*15,cy:-84,rx:7,ry:8,fill:'#F5C542',stroke:INK,'stroke-width':2});el(h,'ellipse',{cx:s*15,cy:-84,rx:2,ry:6,fill:INK});el(h,'circle',{cx:s*15+2,cy:-87,r:1.6,fill:'#fff'});}
  el(h,'circle',{cx:-5,cy:-62,r:2,fill:INK});el(h,'circle',{cx:5,cy:-62,r:2,fill:INK});S(h,'M-14 -56 Q0 -50 14 -56',INK,2);S(h,'M0 -50 L0 -34 M0 -34 l-6 8 M0 -34 l6 8',RED,2.6);}
function vasukiBack(g){el(g,'path',{d:'M70 128 Q150 110 150 30',fill:'none',stroke:'#2E8C6E','stroke-width':22,'stroke-linecap':'round',filter:'url(#felt)'});const h=grp(g,'translate(150 -20) rotate(10) scale(.62)');cobra(h,'#2E8C6E');}
function vasukiFront(g){const b='#2E8C6E';el(g,'path',{d:'M-74 124 Q0 168 74 124',fill:'none',stroke:b,'stroke-width':22,'stroke-linecap':'round',filter:'url(#felt)'});
  el(g,'path',{d:'M-74 124 Q0 168 74 124',fill:'none',stroke:'#bff0c9','stroke-width':2,'stroke-dasharray':'6 5'});for(let i=0;i<9;i++){const t=i/8,x=-66+t*132,y=126+Math.sin(t*Math.PI)*36;el(g,'circle',{cx:x,cy:y-4,r:2.6,fill:'#F5C542'});}
  el(g,'path',{d:'M-74 124 Q-96 110 -92 90',fill:'none',stroke:b,'stroke-width':14,'stroke-linecap':'round',filter:'url(#felt)'});}
function neelkanth(g){el(g,'ellipse',{cx:0,cy:118,rx:26,ry:14,fill:'#2b4fa8',opacity:.85,filter:'url(#blur3)'});}

/* ---------- held items (drawn at grip point, upright) ---------- */
const ITEM={
 shankh(g){const c=grp(g,'translate(0 -40) rotate(-12)');P(c,D('M-24 30 Q-34 -10 -14 -44 Q0 -64 16 -50 Q34 -30 26 4 Q20 30 0 40 Q-14 40 -24 30Z'),'#F4EEE2',{st:'#b0a48a'});S(c,'M-10 -36 Q8 -30 4 -14 Q0 0 -12 -4 Q-20 -10 -12 -20','#c9b48a',3);P(c,R(-26,12,52,11,4),G,{st:false});gem(c,0,17,4,RED);P(c,D('M-8 38 L8 38 L0 56Z'),'#F4EEE2',{st:false});},
 chakra(g){const c=grp(g,'translate(0 -66)');el(c,'circle',{r:64,fill:'#FFB84D',opacity:.6,filter:'url(#glow)'});for(let i=0;i<16;i++)P(c,D('M-7 -46 L0 -62 L7 -46Z'),'#F5C542',{st:false,tf:`rotate(${i*22.5})`,sh:false});P(c,C(0,0,48),G,{st:'#8a5a12'});P(c,C(0,0,33),'#D9381E',{st:'#ffd6a0'});for(let i=0;i<8;i++){const a=i*Math.PI/4;S(c,`M0 0 L${33*Math.cos(a)} ${33*Math.sin(a)}`,'#F5C542',3);}gem(c,0,0,8,TEAL);},
 gada(g){P(g,R(-7,-120,14,180,6),'#8a5a2a',{st:false});for(const y of[-110,-40,40])P(g,R(-9,y,18,10,3),G,{st:false});const h=grp(g,'translate(0 -150)');P(h,C(0,0,38),G,{st:'#8a5a12'});for(const x of[-18,0,18])S(h,`M${x} -34 Q${x*1.6} 0 ${x} 34`,'#b08a2a',2.5);gem(h,0,0,8,RED);gem(h,-24,-10,4,TEAL);gem(h,24,-10,4,TEAL);P(h,C(0,-42,9),G,{st:false});},
 padma(g){S(g,'M0 40 Q-8 0 0 -40','#2f7a4f',6);P(g,E(-18,-24,16,7),'#2f8f5b',{st:false,tf:'rotate(-30 -18 -24)'});const f=grp(g,'translate(0 -62)');for(const a of[-70,-35,35,70])P(f,E(0,-24,13,30),'#F28FA8',{tf:`rotate(${a} 0 6)`,st:'#fff0f4',inset:3});P(f,E(0,-24,14,32),'#F7B6C6',{st:'#fff0f4',inset:3});el(f,'circle',{cx:0,cy:4,r:7,fill:'#F5C542'});},
 trishul(g){P(g,R(-6,-250,12,470,5),'#7a5a3a',{st:false});const t=grp(g,'translate(0 -250)');P(t,R(-44,-10,88,14,6),'#cfd6dc',{st:'#6a737a',inset:2});P(t,D('M-9 -8 L9 -8 L0 -86Z'),'#dfe6ea',{st:'#6a737a',inset:2});for(const s of[-1,1])P(t,D(`M${s*30} -6 Q${s*58} -16 ${s*52} -70 Q${s*44} -36 ${s*16} -28Z`),'#dfe6ea',{st:false});const d=grp(t,'translate(18 40)');ITEM.damru(d,.6);S(t,'M0 20 Q30 30 20 60','#C8102E',3);},
 damru(g,s=1){const d=grp(g,`translate(0 -30) scale(${s})`);P(d,D('M-22 -30 L22 -30 L4 0 L-4 0Z'),'#F1E3C6',{st:'#8a6a3a'});P(d,D('M-22 30 L22 30 L4 0 L-4 0Z'),'#F1E3C6',{st:'#8a6a3a'});P(d,R(-24,-34,48,8,3),'#B8312F',{st:false});P(d,R(-24,26,48,8,3),'#B8312F',{st:false});P(d,R(-6,-4,12,8,2),G,{st:false});for(const x of[-1,1]){S(d,`M${x*4} 0 Q${x*30} 8 ${x*36} 20`,'#8a6a3a',1.6);bead(d,x*36,22,5,'#6b3a1e');}},
 kamandal(g){const k=grp(g,'translate(0 -10)');S(k,'M-26 -46 Q0 -96 26 -46','#7a3a12',5);P(k,E(0,-30,32,28),'#B8642A',{st:'#ffd9b0'});P(k,R(-10,-66,20,14,3),'#B8642A',{st:false});P(k,R(-32,-36,64,8,3),G,{st:false});S(k,'M28 -34 Q52 -40 54 -60','#B8642A',7);},
 pustak(g){const k=grp(g,'translate(0 -26)');P(k,R(-56,-20,112,32,6),'#E8C98a',{st:'#8a6a3a'});P(k,R(-60,-24,26,40,5),'#B8312F',{st:'#ffd6a0',inset:3});P(k,R(34,-24,26,40,5),'#B8312F',{st:'#ffd6a0',inset:3});S(k,'M-30 -4 L30 -4 M-30 4 L30 4','#8a6a3a',1.6);},
 mala(g){beads(g,0,46,26,44,-80,260,16,4.6,['#6b3a1e']);P(g,D('M-5 90 L5 90 L8 112 L-8 112Z'),'#C8102E',{st:false});},
 veena(g){const v=grp(g,'rotate(-38)');P(v,R(-8,-170,16,310,6),'#8a4a1e',{st:false});P(v,C(0,-178,34),'#c98a4a',{st:'#ffe2b0'});P(v,C(0,150,46),'#c98a4a',{st:'#ffe2b0'});for(const x of[-3,1,5])S(v,`M${x} -150 L${x} 130`,'#f6e7c8',1);for(let i=0;i<8;i++)P(v,R(-10,-130+i*30,20,5,2),G,{st:false,sh:false});},
 khadga(g){P(g,D('M-7 -4 L7 -4 L12 -170 Q2 -204 -6 -182Z'),'#dfe6ea',{st:'#6a737a',inset:2});P(g,R(-26,-8,52,10,4),G,{st:false});P(g,R(-5,0,10,36,3),G,{st:false});P(g,C(0,40,7),G,{st:false});},
 dhanush(g){S(g,'M0 -170 Q70 0 0 170','#7a4a1e',10);S(g,'M0 -170 L0 170','#f1e3c6',2);P(g,C(0,-170,7),G,{st:false});P(g,C(0,170,7),G,{st:false});},
 kalash(g){const k=grp(g,'translate(0 -40)');for(const a of[-40,-15,15,40])P(k,E(0,-44,8,22),'#2f8f5b',{tf:`rotate(${a} 0 -24)`,st:false});P(k,C(0,-38,14),'#c98a4a',{st:false});P(k,E(0,4,36,32),G,{st:'#8a5a12'});P(k,R(-14,-30,28,12,3),G,{st:false});gem(k,0,6,6,RED);for(const [x,y] of[[-30,60],[0,80],[26,64],[-12,108],[18,112]]){el(k,'circle',{cx:x,cy:y,r:9,fill:grad('#F5C542'),stroke:'#8a5a12','stroke-width':1.5});}},
 bansuri(g){const b=grp(g,'rotate(-70)');P(b,R(-90,-6,180,12,6),'#8a5a2a',{st:false});for(let i=0;i<6;i++)el(b,'circle',{cx:-20+i*14,cy:0,r:2.2,fill:'#2a1a0a'});S(b,'M80 0 Q90 24 80 40','#C8102E',3);},
 paash(g){S(g,'M0 0 Q-30 40 0 70 Q40 90 50 50 Q56 20 20 30','#b0a090',5,{'stroke-dasharray':'8 3'});},
 fire(g){const f=grp(g,'translate(0 -40)');el(f,'circle',{r:46,fill:'#ff7a1f',opacity:.6,filter:'url(#glow)'});P(f,D('M0 30 Q-30 0 -10 -40 Q-4 -10 6 -50 Q30 -10 18 30Z'),'#FF8A1F',{st:false});P(f,D('M0 26 Q-14 6 -2 -18 Q8 4 10 26Z'),'#FFD36B',{st:false});},
};

/* ---------- jointed arm (Maya pin) ---------- */
function arm(p,a,skin){
  const g=grp(p,`translate(${a.x} ${a.y}) rotate(${a.a1})`);
  P(g,R(-18,-12,36,124,18),skin);P(g,R(-20,40,40,16,6),G,{st:false});gem(g,0,48,4,RED);
  const f=grp(g,`translate(0 104) rotate(${a.a2})`);P(f,R(-16,-4,32,114,16),skin);
  for(let i=0;i<3;i++)P(f,R(-18,78+i*9,36,8,4),i%2?'#F2C230':RED,{st:false});
  const h=grp(f,'translate(0 120)');const up=grp(h,`rotate(${-(a.a1+a.a2)+(a.hr||0)})`);
  if(a.mudra==='abhaya'){P(up,R(-20,-42,40,52,16),skin);for(let i=0;i<4;i++)P(up,R(-20+i*10.5,-72,9.5,36,4.5),skin,{st:false});P(up,R(16,-34,10,30,5),skin,{st:false,tf:'rotate(-30 20 -20)'});el(up,'circle',{cx:0,cy:-16,r:6,fill:RED});}
  else{if(a.hold)ITEM[a.hold](grp(up,`scale(${a.hs||1})`));P(up,E(0,0,20,24),skin);}
  pin(f,0,0,13,skin);pin(g,0,0,15,skin);
}
/* full puppet v2 */
function fig2(g,o){
  const sk=o.skin,dsk=DK(sk,.1),cloth=o.cloth||'#E9B92E';
  if(o.behind)o.behind(g);
  const arms=o.arms||[{x:-70,y:-250,a1:14,a2:-10,back:true},{x:70,y:-250,a1:-30,a2:-140}];
  for(const a of arms.filter(a=>a.back))arm(g,a,dsk);
  if(o.lower!=='saree'){P(g,R(-52,170,40,110,18),dsk);P(g,R(12,170,40,110,18),sk);}
  P(g,E(-34,284,30,13),DK(sk,.12));P(g,E(34,284,30,13),sk);
  for(const x of[-32,32])beads(g,x,262,20,5,0,180,7,3.2,['#F5C542']);
  P(g,R(-20,-300,40,50,10),DK(sk,.14));
  const tw=o.wide||1;
  P(g,D(`M${-74*tw} -262 Q0 -282 ${74*tw} -262 L${60*tw} -40 Q0 -28 ${-60*tw} -40Z`),o.top||sk);
  if(o.blouse)P(g,D(`M-74 -262 Q0 -282 74 -262 L66 -170 Q0 -150 -66 -170Z`),o.blouse);
  if(o.lower==='saree'){P(g,D('M-66 -52 L66 -52 L112 286 L-112 286Z'),cloth,{st:DK(cloth,.5)});for(const x of[-10,6,22])S(g,`M${x} -30 L${x*2.2} 270`,DK(cloth,.3),2.2,{'stroke-dasharray':'6 5'});trim(g,'M-108 276 L108 276',14,o.border||G,TEAL);}
  else if(o.lower==='tiger'){P(g,D('M-66 -52 L66 -52 L96 150 L60 130 L30 160 L0 130 L-30 160 L-60 130 L-96 150Z'),'#E39A2B',{st:'#7a4a0c'});for(const [x,y,r] of[[-40,10,12],[20,0,-8],[50,60,10],[-20,70,-6],[-60,100,8],[30,110,-12]])P(g,D(`M${x-18} ${y} Q${x} ${y-10} ${x+20} ${y+3} Q${x} ${y-3} ${x-18} ${y}Z`),'#2a1808',{st:false,tf:`rotate(${r} ${x} ${y})`,sh:false});}
  else{P(g,D('M-66 -52 L66 -52 L88 200 L14 200 L0 84 L-14 200 L-88 200Z'),cloth,{st:DK(cloth,.5)});for(const x of[-6,6])S(g,`M${x} -40 L${x*2} 70`,DK(cloth,.35),2.2,{'stroke-dasharray':'6 5'});trim(g,'M-84 192 L-16 192',10,o.border||'#D9381E','#F7D15C');trim(g,'M16 192 L84 192',10,o.border||'#D9381E','#F7D15C');pin(g,-32,176,12,dsk);pin(g,32,176,12,sk);}
  P(g,R(-68,-66,136,26,8),o.belt||'#B8312F',{st:'#ffd6a0'});gem(g,0,-53,7,TEAL);
  if(o.chest)o.chest(g);else{if(o.sash!==false)P(g,D('M-72 -258 L-42 -266 L68 -64 L40 -56Z'),o.sash||'#7A1E1E',{st:'#ffd6a0'});beads(g,0,-262,58,70,20,160,13,5,o.beadC||[RED,'#F5C542','#FFF6E6']);}
  if(o.headFn)o.headFn(g);else head(g,0,o.hy??-366,o.hs??.6,o.head);
  for(const a of arms.filter(a=>!a.back))arm(g,a,sk);
  if(o.front)o.front(g);
}

/* ---------- creatures ---------- */
function eyeAt(g,x,y,s,type,m,o={}){eye(grp(g,`translate(${x} ${y}) scale(${s})`),0,0,type,m,o);}
const JIV={
 nandi(g){const W='#EDE6D8',L2='#E2D8C6';
  el(g,'path',{d:'M-170 40 Q-236 20 -222 -40',fill:'none',stroke:L2,'stroke-width':12,'stroke-linecap':'round',filter:'url(#felt)'});P(g,E(-222,-54,12,20),'#6a5a4a',{st:false});
  P(g,E(-110,50,80,62),W);P(g,R(-170,96,110,30,15),L2);P(g,E(-176,111,16,14),'#5a4a3a',{st:false});
  P(g,E(0,30,170,80),W);P(g,E(-14,-44,74,46),W);
  P(g,D('M-120 -30 Q-10 -70 100 -30 L110 60 Q0 90 -120 60Z'),'#B8312F',{st:'#ffd6a0'});trim(g,'M-118 58 Q0 88 108 58',10,'#F2C230',TEAL);for(const [x,y] of[[-60,10],[0,0],[60,10]])gem(g,x,y,6,TEAL);
  P(g,R(50,88,124,32,16),L2);P(g,E(176,104,16,14),'#5a4a3a',{st:false});beads(g,110,96,50,8,0,180,7,3.4,['#F5C542']);
  const h=grp(g,'translate(186 -70) scale(1.3)');
  for(const s of[-1,1]){P(h,E(s*64,-10,36,15),L2,{tf:`rotate(${s*-18} ${s*64} -10)`});P(h,E(s*64,-10,22,7),'#E8B4A0',{st:false,tf:`rotate(${s*-18} ${s*64} -10)`});
   P(h,D(`M${s*28} -52 Q${s*58} -100 ${s*34} -128 Q${s*30} -96 ${s*12} -62Z`),'#cdbfa0',{st:'#8a7a5a',inset:2});P(h,C(s*34,-126,7),G,{st:false});}
  P(h,E(0,0,54,68),'#F1EBDD');for(const y of[-44,-36,-28])S(h,`M-26 ${y} Q0 ${y-4} 26 ${y}`,'#9aa8b8',3);el(h,'circle',{cx:0,cy:-36,r:4,fill:RED});
  eyeAt(h,-22,-8,.6,'open',true);eyeAt(h,22,-8,.6,'open',false);mouth(h,0,40,'muzzle');
  beads(h,0,40,64,44,20,160,13,6,['#F28C1B','#F5C542']);S(h,'M-50 64 Q0 92 50 64',RED,6);P(h,D('M-12 80 Q0 62 12 80 L16 100 L-16 100Z'),G,{st:'#8a5a12',inset:2});el(h,'circle',{cx:0,cy:102,r:4,fill:'#8a5a12'});},
 sheshnag(g,o={}){const n=o.heads||7,B='#2E6E8C',B2='#3a8aa6',BL='#bfe0c8';
  for(let i=0;i<3;i++){P(g,E(0,170-i*36,200-i*34,42),B,{st:'#bfe8f0'});el(g,'ellipse',{cx:0,cy:174-i*36,rx:120-i*30,ry:14,fill:'#1a4a5e',opacity:.6});}
  P(g,D('M-40 120 Q-56 20 -30 -60 L30 -60 Q56 20 40 120Z'),B);P(g,D('M-14 110 Q-24 10 -8 -56 L8 -56 Q24 10 14 110Z'),BL,{st:false});for(let y=-40;y<110;y+=16)S(g,`M-12 ${y} L12 ${y}`,'#7aa898',1.5);
  const pos=[];for(let i=0;i<n;i++){const a=-66+132*i/(n-1),r=o.r||230;pos.push([a,r*Math.sin(a*Math.PI/180),-60-r*Math.cos(a*Math.PI/180)*.92]);}
  // hood web behind necks
  el(g,'path',{d:'M0 -60 '+pos.map(([a,x,y])=>`L${x} ${y}`).join(' ')+'Z',fill:'#1f4f66',opacity:.9,filter:'url(#felt)'});
  for(const [a,x,y] of pos){el(g,'path',{d:`M0 -40 Q${x*.3} ${y*.5} ${x} ${y}`,fill:'none',stroke:B,'stroke-width':34,'stroke-linecap':'round',filter:'url(#felt)'});el(g,'path',{d:`M0 -40 Q${x*.3} ${y*.5} ${x} ${y}`,fill:'none',stroke:BL,'stroke-width':10,'stroke-linecap':'round',opacity:.8});}
  pos.forEach(([a,x,y],i)=>{const h=grp(g,`translate(${x} ${y}) rotate(${a*.7}) scale(1.35)`);
   P(h,D('M0 -38 Q40 -30 42 6 Q38 34 0 42 Q-38 34 -42 6 Q-40 -30 0 -38Z'),B2,{st:'#d8f4ff'});P(h,E(0,12,14,24),BL,{st:false});for(const s of[-1,1])P(h,D(`M${s*14} 22 q${s*12} -8 ${s*20} 6`),'#2E6E8C',{st:false,sh:false});
   for(const s of[-1,1]){el(h,'ellipse',{cx:s*10,cy:-18,rx:5,ry:6,fill:'#F5C542',stroke:INK,'stroke-width':1.6});el(h,'ellipse',{cx:s*10,cy:-18,rx:1.5,ry:4.4,fill:INK});}
   S(h,'M-12 -4 Q0 4 12 -4',INK,1.8);S(h,'M0 40 L0 52 M0 52 l-5 6 M0 52 l5 6',RED,1.8);if(i===(n-1)/2)gem(h,0,-44,7,RED);});},
 garuda(g){fig2(g,{skin:'#D9862A',cloth:'#B8312F',sash:'#2f7a4f',border:G,behind:wings,headFn:gg=>head(gg,0,-366,.6,{skin:'#D9642A',eyes:'open',brows:'thick',mouth:'beak',mouthY:30,nose:false,blush:0,ear:'kundal',faceFn:hh=>{P(hh,E(0,0,92,104),'#D9642A');P(hh,E(0,-4,72,66),'#F2C96B',{st:false});},
   back:hh=>{for(const [a,c] of[[-50,'#2f8f5b'],[-25,RED],[0,'#2f8f5b'],[25,RED],[50,'#2f8f5b']])P(hh,E(0,-120,16,52),c,{tf:`rotate(${a} 0 -40)`,st:'#ffe2b0'});},crown:hh=>kireet2(hh,{s:.75,ty:-8})}),
   arms:[{x:-70,y:-250,a1:20,a2:-120,back:true},{x:70,y:-250,a1:-20,a2:120}]});},
 hans(g){const W='#F6F1E6';
  P(g,D('M-120 30 Q-190 -20 -176 -66 Q-146 -20 -100 0Z'),'#EDE6D8');P(g,E(0,40,132,62),W);
  P(g,D('M-96 22 Q-20 -44 86 8 Q20 54 -96 52Z'),'#E2DACB');for(let r=0;r<3;r++)for(let i=0;i<5;i++)S(g,`M${-70+i*30+r*10} ${10+r*12} q12 10 24 0`,'#b0a690',2);
  el(g,'path',{d:'M84 24 Q150 -16 116 -92 Q100 -132 136 -152',fill:'none',stroke:W,'stroke-width':30,'stroke-linecap':'round',filter:'url(#felt)'});
  beads(g,108,-60,20,10,0,180,7,3.4,[G,RED]);
  P(g,C(142,-156,28),W);P(g,D('M164 -160 L208 -148 L166 -138Z'),'#F28C1B',{st:false});el(g,'circle',{cx:166,cy:-150,r:5,fill:'#2a1a0a'});
  el(g,'circle',{cx:146,cy:-162,r:4.4,fill:INK});el(g,'circle',{cx:147.5,cy:-163.5,r:1.4,fill:'#fff'});
  const c=grp(g,'translate(136 -184) scale(.32)');kireet2(c,{ty:70});
  for(let i=0;i<7;i++)P(g,D(`M${-200+i*70} 110 q35 -26 70 0`),'#2E8C9C',{st:false,sh:false});},
 simha(g){const M='#B8561E',F='#E8B04A',B='#D9962B';
  el(g,'path',{d:'M-150 0 Q-220 -20 -210 -90',fill:'none',stroke:B,'stroke-width':12,'stroke-linecap':'round',filter:'url(#felt)'});P(g,E(-210,-100,14,20),M,{st:false});
  P(g,R(-140,40,40,110,18),DK(B,.1));P(g,R(70,40,40,110,18),DK(B,.1));
  P(g,E(0,20,166,72),B);P(g,D('M-90 -40 Q0 -62 80 -40 L70 52 Q0 72 -90 52Z'),'#B8312F',{st:'#ffd6a0'});trim(g,'M-88 50 Q0 70 70 50',9,'#F2C230',TEAL);
  P(g,R(-110,44,40,110,18),B);P(g,R(100,44,40,110,18),B);for(const x of[-90,-120,90,120])P(g,E(x,156,26,12),F,{st:false});
  const h=grp(g,'translate(160 -60)');for(let i=0;i<16;i++)P(h,E(0,-82,24,40),M,{tf:`rotate(${i*22.5})`,st:false});P(h,C(0,0,84),M,{st:'#ffd6a0'});
  for(const s of[-1,1])P(h,C(s*44,-52,16),F);P(h,E(0,8,60,62),F);
  eyeAt(h,-24,-10,.62,'beast',true,{iris:'#E8A317'});eyeAt(h,24,-10,.62,'beast',false,{iris:'#E8A317'});brow(h,-24,-28,'angry',true,INK);brow(h,24,-28,'angry',false,INK);
  P(h,E(-14,34,20,15),'#F6EBD8',{st:false});P(h,E(14,34,20,15),'#F6EBD8',{st:false});P(h,D('M-12 16 L12 16 L0 30Z'),'#7a3a3a',{st:false});mouth(h,0,52,'roar');
  const c=grp(h,'translate(0 -40) scale(.5)');kireet2(c,{ty:30});beads(g,120,0,56,40,30,150,11,5,[G,RED]);},
 ullu(g){P(g,E(0,30,92,112),'#EDE6D8');for(const [x,y] of[[-40,40],[0,60],[40,40],[-20,90],[24,96]])P(g,D(`M${x-8} ${y} L${x+8} ${y} L${x} ${y+10}Z`),'#a8906a',{st:false,sh:false});
  for(const s of[-1,1])P(g,E(s*84,40,32,82),'#D8CDBA',{tf:`rotate(${s*-8} ${s*84} 40)`});
  P(g,E(0,-52,84,66),'#F6F1E6');for(const s of[-1,1])P(g,D(`M${s*50} -104 L${s*70} -144 L${s*80} -96Z`),'#D8CDBA',{st:false});
  for(const s of[-1,1]){P(g,C(s*34,-56,28),'#F2C230',{st:'#8a5a12',inset:3});el(g,'circle',{cx:s*34,cy:-56,r:14,fill:'#120804'});el(g,'circle',{cx:s*34+5,cy:-62,r:4.6,fill:'#fff'});}
  P(g,D('M-9 -40 L9 -40 L0 -16Z'),G,{st:false});beads(g,0,-10,50,24,20,160,9,4.4,[G,RED]);
  S(g,'M-120 150 Q0 130 120 150','#6b3a1e',14);for(const x of[-30,-14,14,30])S(g,`M${x} 136 l0 14`,'#E8B530',4);},
 mor(g){for(let i=0;i<9;i++){const a=-80+i*20;const t=grp(g,`rotate(${a} -40 60)`);P(t,E(-40,-110,24,70),'#2f8f5b',{st:'#bff0c9'});P(t,E(-40,-150,13,18),G,{st:false});P(t,E(-40,-151,8,11),'#2245b0',{st:false});}
  P(g,E(0,60,90,46),'#2245b0');P(g,D('M60 40 Q90 -20 76 -80 L100 -80 Q110 -10 90 50Z'),'#2a5ac8');P(g,C(92,-92,22),'#2a5ac8');P(g,D('M112 -96 L136 -90 L112 -84Z'),'#cfa060',{st:false});
  el(g,'circle',{cx:98,cy:-96,r:4,fill:INK});for(const x of[80,92,104])S(g,`M${x} -112 L${x+2} -134`,'#2a5ac8',2);for(const x of[80,92,104])el(g,'circle',{cx:x+2,cy:-136,r:4,fill:'#2f8f5b'});
  S(g,'M-10 100 L-14 140 M20 100 L24 140','#a8906a',5);},
 gaja(g){const W='#E6E2DC';P(g,E(-30,40,160,90),W);for(const x of[-150,-80,40,100])P(g,R(x,90,48,90,20),DK(W,.06));
  P(g,D('M-130 -30 Q-30 -70 80 -30 L90 70 Q-20 100 -130 70Z'),'#7A1E1E',{st:'#ffd6a0'});trim(g,'M-128 68 Q-20 98 88 68',10,'#F2C230',TEAL);
  const h=grp(g,'translate(130 -10)');for(const s of[-1,1])P(h,E(s*70,-10,50,64),DK(W,.04));P(h,E(0,-20,62,70),W);
  P(h,D('M-24 20 Q-30 90 -10 130 Q10 160 30 140 Q14 120 16 90 Q20 50 24 20Z'),W);for(const y of[40,60,80,100])S(h,`M-18 ${y} Q0 ${y+5} 18 ${y}`,'#b8b0a8',2);
  for(const s of[-1,1])P(h,D(`M${s*20} 30 Q${s*50} 70 ${s*40} 100 Q${s*30} 70 ${s*12} 40Z`),'#FFF8EC',{st:false});
  eyeAt(h,-26,-26,.5,'happy',true);eyeAt(h,26,-26,.5,'happy',false);P(h,D('M-40 -80 L40 -80 L30 -40 Q0 -30 -30 -40Z'),G,{st:'#8a5a12'});gem(h,0,-58,9,RED);},
 mushak(g){P(g,E(0,40,70,52),'#a8a2a0');S(g,'M-66 50 Q-130 40 -140 -10','#a8a2a0',6);P(g,C(56,-10,40),'#b8b2b0');for(const s of[-1,1])P(g,C(56+s*30,-44,20),'#b8b2b0');for(const s of[-1,1])el(g,'circle',{cx:56+s*30,cy:-44,r:11,fill:'#e8b4b0'});
  eyeAt(g,44,-14,.4,'open',true);eyeAt(g,68,-14,.4,'open',false);el(g,'circle',{cx:56,cy:8,r:6,fill:'#5a2a2a'});for(const s of[-1,1])S(g,`M${56+s*8} 8 l${s*30} -4 M${56+s*8} 12 l${s*30} 4`,'#5a5a5a',1.2);
  P(g,C(20,70,22),'#F2A23A',{st:'#ffe2b0'});},
 vanar(g){head(g,0,0,1,{skin:'#E8C08a',eyes:'open',mouth:'smile',blush:.2,back:hh=>{P(hh,E(0,-6,112,120),'#8a4a1e');for(const s of[-1,1])P(hh,C(s*110,0,30),'#8a4a1e');},faceFn:hh=>{P(hh,E(0,0,94,108),'#a85a2a');P(hh,D('M-70 -30 Q-80 -80 -30 -70 Q0 -50 30 -70 Q80 -80 70 -30 Q86 60 0 96 Q-86 60 -70 -30Z'),'#E8C08a',{st:false});},tilak:'vaishnav',crown:hh=>kireet2(hh,{s:.8,ty:-6})});},
 gau(g){JIV.nandi(g);},
 matsya(g){P(g,D('M-160 0 Q-60 -90 80 -30 Q130 -10 150 0 Q130 10 80 30 Q-60 90 -160 0Z'),'#E8A02A');for(let r=0;r<3;r++)for(let i=0;i<6;i++)S(g,`M${-110+i*36+r*12} ${-30+r*24} q14 12 0 24`,'#a8701a',2);
  P(g,D('M-160 0 L-230 -60 L-210 0 L-230 60Z'),'#D9381E');P(g,D('M-20 -60 Q10 -110 50 -50Z'),'#D9381E',{st:false});eyeAt(g,104,-6,.5,'open',false);},
 kurma(g){for(const [x,y] of[[-130,40],[130,40],[-90,90],[90,90]])P(g,E(x,y,34,22),'#8aa86a');P(g,C(170,0,36),'#8aa86a');eyeAt(g,180,-6,.45,'open',false);
  P(g,E(0,10,150,96),'#4a7a3a',{st:'#d8f0c0'});for(const [x,y] of[[0,0],[-70,-20],[70,-20],[-60,40],[60,40],[0,-56],[0,56]])P(g,D(`M${x-26} ${y} L${x-13} ${y-22} L${x+13} ${y-22} L${x+26} ${y} L${x+13} ${y+22} L${x-13} ${y+22}Z`),'#6a9a4a',{st:false});},
 naag(g){el(g,'path',{d:'M-140 120 Q-40 60 0 120 Q60 160 80 60 Q90 0 40 -40',fill:'none',stroke:'#2E8C6E','stroke-width':30,'stroke-linecap':'round',filter:'url(#felt)'});
  const h=grp(g,'translate(40 -110)');cobra(h,'#2E8C6E');},
};
function wings(g){for(const s of[-1,1]){const w=grp(g,`translate(${s*46} -244) scale(${s} 1)`);
  const feather=(x,y,r,len,c,c2)=>P(w,D(`M0 0 Q${len*.18} ${-len*.16} ${len} 0 Q${len*.18} ${len*.16} 0 0Z`),c,{tf:`translate(${x} ${y}) rotate(${r})`,st:c2||'#fff1d6',inset:3});
  for(let i=0;i<7;i++)feather(150+i*8,-150+i*34,-50+i*17,190-i*8,i%2?'#E8B530':'#2f8f5b');
  P(w,D('M0 0 Q90 -170 270 -210 Q250 -120 230 -40 Q170 60 30 90Z'),'#B8312F',{st:'#ffd6a0'});
  for(let i=0;i<6;i++)feather(60+i*30,-90+i*26,-40+i*16,110,'#E07A1F','#ffe2b0');
  trim(w,'M10 -10 Q100 -170 266 -206',8,G,RED);}}
/* ---------- world / bramhand props ---------- */
const PROP={
 surya(g){el(g,'circle',{r:120,fill:'#F2C96B',opacity:.6,filter:'url(#glow)'});for(let i=0;i<16;i++)P(g,D('M-12 -86 L0 -120 L12 -86Z'),i%2?'#F2A23A':'#E07A1F',{tf:`rotate(${i*22.5})`,st:false});P(g,C(0,0,84),'#E8A02A',{st:'#fff0c8'});P(g,C(0,0,58),'#F6DFA0',{st:'#b08a3a'});eyeAt(g,-20,-4,.5,'serene',true);eyeAt(g,20,-4,.5,'serene',false);mouth(g,0,24,'smile');},
 chandra(g){el(g,'circle',{r:100,fill:'#cfe0ff',opacity:.4,filter:'url(#glow)'});P(g,D('M30 -90 Q-90 -70 -80 20 Q-60 100 40 90 Q-30 60 -30 0 Q-20 -60 30 -90Z'),'#F4EEDC',{st:'#a89a7a'});eyeAt(g,-44,-10,.4,'serene',false);},
 taare(g){for(const [x,y,r] of[[-80,-50,16],[0,-80,22],[80,-30,14],[-40,40,12],[60,60,18]]){P(g,D(`M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z`),'#F5C542',{st:false});el(g,'circle',{cx:x,cy:y,r:r*1.6,fill:'#FFE7A3',opacity:.3,filter:'url(#blur4)'});}P(g,C(-90,60,26),'#c0703a',{st:'#ffd6a0'});S(g,'M-130 66 Q-90 40 -50 54','#f1e3c6',3);},
 kailash(g){P(g,D('M-180 100 L-60 -60 L0 20 L60 -120 L180 100Z'),'#8aa0b8',{st:'#e8f4ff'});P(g,D('M-60 -60 L-30 -20 L-50 -10 L-80 -34Z'),'#F6F9FF',{st:false});P(g,D('M60 -120 L100 -50 L76 -40 L60 -60 L40 -40 L22 -48Z'),'#F6F9FF',{st:false});},
 samudra(g){for(let r=0;r<3;r++)for(let i=0;i<6;i++)P(g,D(`M${-180+i*62+(r%2)*30} ${60-r*40} q31 -40 62 0Z`),['#1E6E8C','#2E8C9C','#8fd3e8'][r],{st:'#e8fbff'});},
 kalpvriksha(g){P(g,R(-16,0,32,120,10),'#7a4a2a');for(const [x,y,r] of[[0,-60,80],[-70,-20,50],[70,-20,50],[0,-130,56]])P(g,C(x,y,r),'#2f7a4f',{st:'#c8f0d8'});for(const [x,y,c] of[[-30,-80,RED],[30,-50,G],[-60,-10,TEAL],[50,-110,RED],[10,-20,G]])gem(g,x,y,7,c);},
 kamal(g){P(g,E(0,60,180,34),'#1E6E8C',{st:'#e8fbff'});for(const x of[-90,60])P(g,E(x,56,40,12),'#2f8f5b',{st:false});const f=grp(g,'translate(0 30)');ITEM.padma(grp(f,'scale(1.6) translate(0 30)'));},
 agni(g){P(g,R(-70,40,140,40,6),'#8a5a3a');for(const x of[-60,-20,20,60])P(g,R(x-10,30,20,12,3),'#5a3a1a',{st:false});ITEM.fire(grp(g,'translate(0 40) scale(1.6)'));},
 mandir(g){P(g,R(-110,20,220,90,4),'#E8C98a');P(g,D('M-70 20 L-50 -60 L-30 -60 L-16 -130 L0 -170 L16 -130 L30 -60 L50 -60 L70 20Z'),'#E39A2B',{st:'#7a4a0c'});P(g,R(-24,50,48,60,20),'#5a3a1a',{st:false});S(g,'M0 -170 L0 -200','#7a4a0c',3);P(g,D('M0 -200 L30 -190 L0 -180Z'),'#D9381E',{st:false});},
 mahal(g){P(g,R(-160,-20,320,130,4),'#F1E3C6');for(const x of[-110,0,110]){P(g,D(`M${x-40} -20 Q${x} -100 ${x+40} -20Z`),'#E8B530');P(g,R(x-18,30,36,70,16),'#7a3a2a',{st:false});}P(g,R(-170,100,340,16,3),'#B8312F',{st:false});},
 baadal(g){P(g,D('M-140 40 Q-150 -10 -100 -6 Q-90 -50 -40 -36 Q-10 -80 40 -46 Q100 -60 110 -10 Q160 -10 150 40Z'),'#EDE6D8',{st:'#9a8a7a'});for(const [x,y] of[[-90,10],[-30,-10],[40,0]])S(g,`M${x} ${y} m-10 0 a10 10 0 1 1 10 10`,'#b0a090',2);},
 vimaan(g){P(g,D('M-150 20 L150 20 L120 70 L-120 70Z'),G,{st:'#8a5a12'});P(g,D('M-80 20 L-60 -60 L60 -60 L80 20Z'),'#B8312F',{st:'#ffd6a0'});P(g,D('M-60 -60 L0 -120 L60 -60Z'),G,{st:'#8a5a12'});for(const s of[-1,1])P(g,D(`M${s*150} 20 Q${s*220} -20 ${s*240} 30 Q${s*200} 20 ${s*150} 50Z`),'#F6F1E6',{st:'#a89a7a'});},
};

/* ---------- scene helpers ---------- */
function temples(fr,list,base,c='#6a4a5a'){const far=grp(fr,'',{opacity:.5,filter:'url(#haze)'});for(const [x,h] of list)P(far,D(`M${x-60} ${base} L${x+60} ${base} L${x+60} ${base-h*.4} L${x+34} ${base-h*.4} L${x+22} ${base-h*.8} L${x} ${base-h} L${x-22} ${base-h*.8} L${x-34} ${base-h*.4} L${x-60} ${base-h*.4}Z`),c,{st:'#c9a0b0'});}
function cloudAt(fr,x,y,s,op=.85){const g=grp(fr,`translate(${x} ${y}) scale(${s})`,{opacity:op});PROP.baadal(g);}
function diyas(fr,xs,y){for(const x of xs){el(fr,'circle',{cx:x,cy:y,r:46,fill:'#FFB84D',opacity:.55,filter:'url(#glow)'});P(fr,D(`M${x-22} ${y+8} Q${x} ${y+28} ${x+22} ${y+8}Z`),'#a8561e',{st:false});P(fr,D(`M${x} ${y+6} Q${x-8} ${y-12} ${x} ${y-30} Q${x+8} ${y-12} ${x} ${y+6}Z`),'#FFD36B',{st:false});}}
function rays(fr,cx,n,W,H,op=.16){for(let i=0;i<n;i++)el(fr,'path',{d:`M${cx-80+i*30} 0 L${cx-360+i*140} ${H} L${cx-310+i*140} ${H} L${cx-65+i*30} 0Z`,fill:'url(#ray)',opacity:op});}
function grass(fr,W,H){const fg=grp(fr,'',{filter:'url(#blur3)',opacity:.9});for(let i=0;i<12;i++){const x=i<6?i*34:W-(i-6)*34;el(fg,'path',{d:`M${x} ${H} Q${x+10} ${H-118} ${x+30} ${H-178} Q${x+24} ${H-88} ${x+40} ${H}Z`,fill:'#24301e'});}}

/* ---------- bust for portrait ---------- */
function bust(b,o){const sk=o.skin||o.head.skin;
  if(o.behind)o.behind(b);
  P(b,D('M-240 260 Q-236 160 -70 130 L70 130 Q236 160 240 260Z'),o.top||sk);
  if(o.blouse)P(b,D('M-240 260 Q-236 160 -70 130 L70 130 Q236 160 240 260Z'),o.blouse);
  if(o.uttariya!==false){const u=o.uttariya||'#E9B92E';P(b,D('M-236 200 Q-200 150 -120 140 L40 260 L-70 260Z'),u);trim(b,'M-120 142 L36 258',10,o.trimC||'#D9381E','#F7D15C');P(b,D('M150 150 Q210 170 236 230 L200 260 Q180 200 130 170Z'),u);}
  if(o.mala!==false)beads(b,0,118,118,90,25,155,17,7,o.malaC||[RED,'#F5C542',TEAL,'#FFF6E6']);
  if(o.haar!==false){P(b,D('M-70 132 Q0 200 70 132 L64 150 Q0 222 -64 150Z'),G,{st:'#8a5a12',inset:3});gem(b,0,184,9,o.haarGem||RED);}
  if(o.chest)o.chest(b);
  pin(b,-172,190,22,sk);pin(b,172,190,22,sk);
  if(o.headFn)o.headFn(b);else head(b,0,0,1,o.head);
  if(o.over)o.over(b);
}

/* ================= SHEET BUILDER ================= */
function H(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;}
function card(parent,num,title,tag,fx,sub){const c=H('div','card'+(fx?' fx':''));c.appendChild(H('h2','',`<span class="n">${num}</span>${title}<span class="tag ${fx?'t2':'t1'}">${tag}</span>`));if(sub)c.appendChild(H('div','sub',sub));parent.appendChild(c);return c;}
function row(root,cols){const r=H('div','row');r.style.gridTemplateColumns=cols;root.appendChild(r);return r;}
function cellsGrid(c,cols,items,vb,bgFn){const box=H('div','cells');box.style.gridTemplateColumns=`repeat(${cols},1fr)`;c.appendChild(box);
  for(const it of items){const cell=box.appendChild(H('div','cell'));const v=it.vb||vb;const sv=el(cell,'svg',{viewBox:`0 0 ${v[0]} ${v[1]}`});
    if(it.bg)sky(sv,v[0],v[1],it.bg[0],it.bg[1]);else if(bgFn)bgFn(sv,v);else el(sv,'rect',{width:v[0],height:v[1],rx:12,fill:'#24140c',filter:'url(#bgfelt)'});
    if(it.glow)el(sv,'circle',{cx:v[0]/2,cy:v[1]*.42,r:v[0]*.36,fill:'#F2C96B',opacity:.3,filter:'url(#glow)'});
    const r=it.draw(sv,v);if(r&&it.rim!==false&&r.setAttribute)r.setAttribute('filter','url(#rim)');
    if(it.bg||it.finish)finish(sv,v[0],v[1]);
    cell.insertAdjacentHTML('beforeend',`<b>${it.n}</b>${it.d?`<span>${it.d}</span>`:''}${it.c?`<i>${it.c}</i>`:''}`);}
  return box;}
function callouts(sv,cx,cy,s,list,PH=1380){const left=list.filter(c=>c[2]==='L').sort((a,b)=>a[1]-b[1]),right=list.filter(c=>c[2]==='R').sort((a,b)=>a[1]-b[1]);
  const put=(arr,tx,al)=>arr.forEach((c,i)=>{const ty=52+i*((PH-110)/Math.max(arr.length-1,1));const [lx,ly,,title,txt]=c;const X=cx+lx*s,Y=cy+ly*s;const g=el(sv,'g',{});
    S(g,`M${X} ${Y} L${al==='end'?tx+14:tx-14} ${ty}`,'#fff6e0',2,{opacity:.9});el(g,'circle',{cx:X,cy:Y,r:7,fill:'#fff6e0',stroke:'#D9381E','stroke-width':3});
    const w=320,bx=al==='end'?tx-w:tx;el(g,'rect',{x:bx,y:ty-34,width:w,height:76,rx:12,fill:'#140a06',opacity:.88,stroke:'#F5C54266','stroke-width':2,'stroke-dasharray':'6 5'});
    el(g,'text',{x:bx+16,y:ty-6,'font-family':'Anton','font-size':24,fill:'#F5C542','letter-spacing':1,text:title});el(g,'text',{x:bx+16,y:ty+24,'font-family':'Poppins','font-size':15.5,fill:'#f1e3c6',text:txt});});
  put(left,350,'end');put(right,840,'start');}
function buildSheet(cfg){
  document.title='Bramhand Katha – '+cfg.title;
  const root=document.getElementById('root');
  root.appendChild(H('header','',`<h1>${cfg.title}<small>BRAMHAND KATHA · CHARACTER + FX SHEET</small></h1><div class="split"><div class="pill p1"><h3>DESIGN + CRAFT + BACKGROUND = ALMOST RELEVANT</h3>${cfg.designNote}</div><div class="pill p2"><h3>ANIMATION + 3D LOOK = MAYA EFFECTS</h3>${cfg.fxNote}</div></div>`));
  let n=1;
  // row 1 portrait + forms
  const r1=row(root,'1260px 1fr');
  const pc=card(r1,n++,cfg.portrait.title,'design: felt',false,cfg.portrait.sub);
  const PH=cfg.portrait.h||1480;const sv=el(pc,'svg',{viewBox:`0 0 1190 ${PH}`,width:1190,height:PH,style:'display:block;border-radius:18px'});
  const P0=cfg.portrait;sky(sv,1190,PH,P0.bg[0],P0.bg[1]);const cx=595,cy=P0.cy||740,s=P0.s||2.75;
  el(sv,'circle',{cx,cy:cy-60,r:470,fill:P0.glowC||'#F2C96B',opacity:.35,filter:'url(#glow)'});rays(sv,cx,7,1190,PH,.18);
  if(P0.halo!==false){const hc=P0.halo||['#F2A23A','#E07A1F','#E8A02A','#F1C65A','#F6DFA0'];const h=grp(sv,'');for(let i=0;i<20;i++)P(h,D(`M${cx-26} ${cy-430} L${cx} ${cy-510} L${cx+26} ${cy-430}Z`),i%2?hc[0]:hc[1],{tf:`rotate(${i*18} ${cx} ${cy-60})`,st:'#ffe2b0',inset:3});P(h,C(cx,cy-60,440),hc[2],{st:'#fff0c8'});P(h,C(cx,cy-60,390),hc[3],{st:'#8a5a12'});P(h,C(cx,cy-60,330),hc[4],{st:'#b08a3a'});}
  if(P0.bgFn)P0.bgFn(sv);
  hazeBand(sv,PH-340,300,1190,'#f0a070',.3);
  const b=grp(sv,`translate(${cx} ${cy}) scale(${s})`,{filter:'url(#rim)'});if(P0.drawFn)P0.drawFn(b);else bust(b,P0.bust);
  finish(sv,1190,PH);callouts(sv,cx,cy,s,P0.calls,PH);
  const fc=card(r1,n++,cfg.forms.title,'design: felt',false,cfg.forms.sub);cellsGrid(fc,2,cfg.forms.items,[470,470]);
  // feature rows
  for(const sec of cfg.sections){const r=row(root,sec.cols||'1fr');for(const c of sec.cards){const cc=card(r,n++,c.title,c.tag||'design: felt',c.fx,c.sub);
    if(c.custom)c.custom(cc);else cellsGrid(cc,c.ncols,c.items,c.vb||[340,260]);}}
  // vahana
  if(cfg.vahanas){const r=row(root,`repeat(${cfg.vahanas.length},1fr)`);for(const v of cfg.vahanas){const cc=card(r,n++,v.title,'design: felt · anim: maya',false,v.sub);
    const s2=el(cc,'svg',{viewBox:`0 0 ${v.vb[0]} ${v.vb[1]}`,style:'display:block;width:100%;height:auto;border-radius:16px'});sky(s2,v.vb[0],v.vb[1],v.bg[0],v.bg[1]);
    el(s2,'circle',{cx:v.vb[0]/2,cy:v.vb[1]*.45,r:v.vb[0]*.35,fill:'#F2C96B',opacity:.3,filter:'url(#glow)'});const g=v.draw(s2);if(g)g.setAttribute('filter','url(#rim)');finish(s2,v.vb[0],v.vb[1]);
    if(v.calls)for(const [x,y,t] of v.calls){const gg=el(s2,'g',{});el(gg,'circle',{cx:x,cy:y,r:7,fill:'#fff6e0',stroke:'#D9381E','stroke-width':3});const w=t.length*9.6+22;el(gg,'rect',{x:x+12,y:y-16,width:w,height:30,rx:8,fill:'#140a06',opacity:.85,stroke:'#F5C54266'});el(gg,'text',{x:x+23,y:y+5,'font-family':'Poppins','font-weight':600,'font-size':16,fill:'#F5C542',text:t});}
    const ul=H('ul','spec');ul.style.marginTop='16px';ul.innerHTML=v.notes.map(t=>`<li>${t}</li>`).join('');cc.appendChild(ul);}}
  // vesh + rig
  const r4=row(root,'1fr 1fr');const vc=card(r4,n++,cfg.vesh.title,'design: felt',false,cfg.vesh.sub);cellsGrid(vc,3,cfg.vesh.items,[340,260]);
  const rc=card(r4,n++,'KATHPUTLI RIG','animation: maya',true,cfg.rig.sub);const wrap=H('div');wrap.style.cssText='display:grid;grid-template-columns:560px 1fr;gap:22px';rc.appendChild(wrap);
  const rs=el(wrap,'svg',{viewBox:'0 0 560 920',width:560,height:920,style:'display:block;border-radius:16px'});sky(rs,560,920,cfg.rig.bg?cfg.rig.bg[0]:'#3a2a3a',cfg.rig.bg?cfg.rig.bg[1]:'#8a5a3a');el(rs,'rect',{y:760,width:560,height:160,fill:'#3a2418',filter:'url(#bgfelt)'});S(rs,'M0 760 L560 760','#d9a05a',3,{'stroke-dasharray':'10 8',opacity:.6});
  const sc=cfg.rig.s||.8,ty=cfg.rig.ty||490;const RF=cfg.rig.drawFn||(g=>fig2(g,cfg.rig.fig));RF(grp(rs,`translate(330 ${ty+12}) scale(${sc})`,{filter:'url(#cast)'}));RF(grp(rs,`translate(270 ${ty}) scale(${sc})`,{filter:'url(#rim)'}));finish(rs,560,920);
  const ul=H('ul','spec');ul.innerHTML=cfg.rig.notes.map(t=>`<li>${t}</li>`).join('');wrap.appendChild(ul);
  // scene
  const r5=row(root,'1fr');const scc=card(r5,n++,cfg.scene.title,'felt bg + maya 3d',true,cfg.scene.sub);
  const ss=el(scc,'svg',{viewBox:'0 0 2232 1256',style:'display:block;width:100%;height:auto;border-radius:14px'});const fr=el(ss,'svg',{width:2232,height:1256,viewBox:'0 0 2232 1256'});
  cfg.scene.draw(fr,2232,1256);finish(fr,2232,1256);
  const t=el(fr,'text',{x:1116,y:1200,'text-anchor':'middle','font-family':'Cinzel','font-weight':700,'font-size':54,fill:'#f6ecd6','letter-spacing':2,style:'font-variant:small-caps;paint-order:stroke',stroke:'#120a06','stroke-width':6});t.innerHTML=cfg.scene.subtitle;
  if(cfg.scene.tags)for(const [x,y,s] of cfg.scene.tags){const g=el(fr,'g',{});el(g,'rect',{x,y:y-28,width:s.length*12.6+28,height:40,rx:8,fill:'#120a07',opacity:.78,stroke:'#8fd3c7','stroke-width':1.4,'stroke-dasharray':'4 3'});el(g,'text',{x:x+14,y,'font-family':'JetBrains Mono','font-size':20,fill:'#8fd3c7',text:s});}
  root.appendChild(H('footer','',`BRAMHAND KATHA · ${cfg.title} · DESIGN: FELT · ANIMATION + 3D: KATHPUTLI CINEMA`));
  window.DONE=true;
}

/* ---------- cell helpers ---------- */
function headCell(o,sc=.95,y=275,extra){return (sv,v)=>{const g=grp(sv,`translate(${v[0]/2} ${y})`);if(extra&&extra.under)extra.under(g,sc);head(g,0,0,sc,o);if(extra&&extra.over)extra.over(g,sc);return g;};}
function eyeCell(type,br='calm',o={}){return (sv,v)=>{const g=grp(sv,`translate(${v[0]/2} ${v[1]/2+14}) scale(${o.s||3})`);el(g,'ellipse',{cx:0,cy:-6,rx:44,ry:30,fill:grad(o.skin||'#4D7FDB'),filter:'url(#felt)'});eye(g,0,0,type,false,{iris:o.iris,skin:o.skin});if(br)brow(g,0,-28,br,false,o.browC||INK);if(o.x)o.x(g);return g;};}
function mouthCell(type,o={}){return (sv,v)=>{const g=grp(sv,`translate(${v[0]/2} ${v[1]/2-(o.dy||0)}) scale(${o.s||3})`);el(g,'ellipse',{cx:0,cy:4,rx:44,ry:26,fill:grad(o.skin||'#4D7FDB'),filter:'url(#felt)'});mouth(g,0,0,type);return g;};}
function itemCell(name,s=.8,y=null){return (sv,v)=>{const g=grp(sv,`translate(${v[0]/2} ${y??v[1]*.72}) scale(${s})`);ITEM[name](g);return g;};}
function fnCell(fn,s=1,x=null,y=null){return (sv,v)=>{const g=grp(sv,`translate(${x??v[0]/2} ${y??v[1]/2}) scale(${s})`);fn(g);return g;};}
function narasimhaHead(g){const M='#B8561E',F='#E8B04A';P(g,R(-28,70,56,80,12),DK(F,.14));for(let i=0;i<18;i++)P(g,E(0,-112,28,48),M,{tf:`rotate(${i*20})`,st:false});P(g,C(0,0,120),M,{st:'#ffd6a0'});P(g,E(0,6,92,102),F);
  eyeAt(g,-38,-6,1,'beast',true);eyeAt(g,38,-6,1,'beast',false);brow(g,-38,-34,'angry',true,INK);brow(g,38,-34,'angry',false,INK);P(g,E(-20,40,26,18),'#F6EBD8',{st:false});P(g,E(20,40,26,18),'#F6EBD8',{st:false});P(g,D('M-16 20 L16 20 L0 38Z'),'#7a3a3a',{st:false});mouth(g,0,66,'roar');tilak(g,'vaishnav');kireet2(g,{ty:-12});kundal(g,110,40);kundal(g,-110,40);}
