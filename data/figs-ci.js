/* رسومات دوائر مادة Electrical Circuits & Machines — SVG متجهي (يتبع لون النص، فيشتغل بالوضع الفاتح والغامق) */
(function(){
var F=window.FIGS=window.FIGS||{};
function f(n){return Math.round(n*10)/10;}
function T(x,y,s,a,cls){return '<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+(a||'middle')+'"'+(cls?' class="'+cls+'"':'')+'>'+s+'</text>';}
function W(){var a=arguments,d='M'+a[0]+' '+a[1];for(var i=2;i<a.length;i+=2)d+='L'+a[i]+' '+a[i+1];return '<path d="'+d+'"/>';}
function dot(x,y){return '<circle class="dt" cx="'+x+'" cy="'+y+'" r="3.6"/>';}
function term(x,y,lab,a){return '<circle class="tm" cx="'+x+'" cy="'+y+'" r="4.5"/>'+(lab?T(x+(a==='end'?-10:a==='start'?10:0),y+(a?5:-10),lab,a||'middle','lb'):'');}
function gnd(x,y){return '<path d="M'+x+' '+y+'v10m-14 0h28m-20 6h12m-6 6h0.1"/>';}
/* عنصر بين نقطتين: أسلاك + جسم العنصر بالنص + اسم على الجنب */
function el(x1,y1,x2,y2,len,body,lab,side,lab2){
  var dx=x2-x1,dy=y2-y1,d=Math.sqrt(dx*dx+dy*dy),ux=dx/d,uy=dy/d,mx=(x1+x2)/2,my=(y1+y2)/2,h=len/2,ang=Math.atan2(dy,dx)*180/Math.PI;
  var s=W(x1,y1,f(mx-ux*h),f(my-uy*h))+W(f(mx+ux*h),f(my+uy*h),x2,y2);
  s+='<g transform="translate('+f(mx)+' '+f(my)+') rotate('+f(ang)+')">'+body.local+'</g>'+(body.glob?body.glob(mx,my,ux,uy):'');
  var sd=side||1,nx=-uy*sd,ny=ux*sd,off=(body.r||12)+12;
  if(Math.abs(ux)>0.9){nx=0;ny=-sd;} else if(Math.abs(uy)>0.9){nx=sd;ny=0;}
  function put(t,k){ if(!t) return ''; var lx=mx+nx*off,ly=my+ny*off+5+k*18,an='middle'; if(Math.abs(nx)>0.5){an=nx>0?'start':'end';} else if(ny>0){ly+=8;} return T(lx,ly,t,an,'lb'); }
  if(lab2){ return s+put(lab,-0.5)+put(lab2,0.5); }
  return s+put(lab,0);
}
var ZZ={local:'<path d="M-30 0l5 -9 10 18 10 -18 10 18 10 -18 10 18 5 -9"/>',r:10};
function R(x1,y1,x2,y2,lab,side,l2){return el(x1,y1,x2,y2,60,ZZ,lab,side,l2);}
function Rv(x1,y1,x2,y2,lab,side){return el(x1,y1,x2,y2,60,{local:ZZ.local+'<path d="M-24 14L22 -16" marker-end="url(#ah)"/>',r:16},lab,side);}
function Lc(x1,y1,x2,y2,lab,side,l2){return el(x1,y1,x2,y2,60,{local:'<path d="M-30 0a7.5 7.5 0 0 1 15 0a7.5 7.5 0 0 1 15 0a7.5 7.5 0 0 1 15 0a7.5 7.5 0 0 1 15 0"/>',r:10},lab,side,l2);}
function Cp(x1,y1,x2,y2,lab,side,l2){return el(x1,y1,x2,y2,14,{local:'<path d="M-7 0H-6M7 0H6M-6 -15V15M6 -15V15"/>',r:14},lab,side,l2);}
function Zb(x1,y1,x2,y2,lab,side,l2){var inn=lab&&lab.charAt(0)==='@';return el(x1,y1,x2,y2,56,{local:'<rect x="-28" y="-11" width="56" height="22" rx="2"/>',r:12,glob:inn?function(mx,my){return T(mx,my+5,lab.slice(1),'middle','lb');}:null},inn?'':lab,side,l2);}
/* مصدر جهد: الموجب جهة النقطة الثانية */
function V(x1,y1,x2,y2,lab,side){return el(x1,y1,x2,y2,40,{local:'<circle r="20"/>',r:20,glob:function(mx,my,ux,uy){var px=mx+ux*10,py=my+uy*10,qx=mx-ux*10,qy=my-uy*10,mn=Math.abs(ux)>0.5?'M'+f(qx-5)+' '+f(qy)+'h10':'M'+f(qx-5)+' '+f(qy)+'h10';return '<path d="M'+f(px-5)+' '+f(py)+'h10M'+f(px)+' '+f(py-5)+'v10'+mn+'"/>';}},lab,side);}
/* مصدر تيار: السهم باتجاه النقطة الثانية */
function I(x1,y1,x2,y2,lab,side){return el(x1,y1,x2,y2,40,{local:'<circle r="20"/><path d="M-11 0H9" marker-end="url(#ah)"/>',r:20},lab,side);}
function AC(x1,y1,x2,y2,lab,side){return el(x1,y1,x2,y2,40,{local:'<circle r="20"/>',r:20,glob:function(mx,my){return '<path d="M'+f(mx-11)+' '+my+'q5.5 -10 11 0t11 0"/>';}},lab,side);}
function Mc(x1,y1,x2,y2,lab,side,ch){return el(x1,y1,x2,y2,44,{local:'<circle r="22"/>',r:22,glob:function(mx,my){return T(mx,my+6,ch||'M','middle','big');}},lab,side);}
function sw(x1,y1,x2,y2){return W(x1,y1,x2,y2);}
/* سهم تيار على سلك */
function arr(x,y,dir,lab,a){var d={r:[1,0],l:[-1,0],u:[0,-1],d:[0,1]}[dir];return '<path class="ia" d="M'+f(x-d[0]*9)+' '+f(y-d[1]*9)+'L'+f(x+d[0]*7)+' '+f(y+d[1]*7)+'" marker-end="url(#ah)"/>'+(lab?T(x+(d[1]?12:0),y+(d[1]?5:-10),lab,d[1]?'start':'middle','lb ac'):'');}
/* تيار حلقة */
function mesh(cx,cy,lab){return '<path class="ia" d="M'+(cx-14)+' '+(cy+10)+'a17 17 0 1 1 10 6" marker-end="url(#ah)"/>'+T(cx+2,cy+5,lab,'middle','lb ac');}
function pm(x,y1,y2,lab,a){return T(x,y1+5,'+','middle','pm')+T(x,y2+5,'−','middle','pm')+T(x+(a==='end'?-6:6),(y1+y2)/2+5,lab,a||'start','lb ac');}
function svg(w,h,body,cap){
  return '<svg class="circuit-svg" viewBox="-50 -4 '+(w+80)+' '+(h+(cap?30:4))+'" role="img" aria-label="'+(cap||'circuit').replace(/<[^>]+>/g,'')+'" xmlns="http://www.w3.org/2000/svg">'+
  '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8z" fill="currentColor" stroke="none"/></marker></defs>'+
  '<style>.circuit-svg path,.circuit-svg circle,.circuit-svg rect,.circuit-svg ellipse,.circuit-svg line{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.circuit-svg .dt{fill:currentColor}.circuit-svg text{fill:currentColor;stroke:none;font-family:Arial,Helvetica,sans-serif;font-size:15px}.circuit-svg .lb{font-size:14.5px}.circuit-svg .ac{fill:#d23b2a}.circuit-svg .ia{stroke:#d23b2a}.circuit-svg .pm{font-size:17px;font-weight:700}.circuit-svg .big{font-size:18px;font-weight:700}.circuit-svg .cap{font-size:13.5px;opacity:.75}.circuit-svg .dash{stroke-dasharray:6 5;opacity:.7}.circuit-svg .core{fill:currentColor;fill-opacity:.12}.circuit-svg .fl{stroke:#2a6fd2}.circuit-svg .flt{fill:#2a6fd2}</style>'+
  '<g>'+body+'</g>'+(cap?T(w/2,h+18,cap,'middle','cap'):'')+'</svg>';
}
function box(s){return '<div class="circuit-box" dir="ltr">'+s+'</div>';}
function img(src,alt){return '<div class="circuit-box circuit-img" dir="ltr"><img src="'+src+'" alt="'+alt+'" loading="lazy"></div>';}
var C={};
/* ===== 1. Basic laws ===== */
C['e1:e0']=svg(470,220,V(60,180,60,50,'24 V',-1)+W(60,180,60,200,380,200)+W(60,50,60,30)+R(60,30,230,30,'4 Ω')+W(230,30,380,30)+R(230,30,230,200,'12 Ω')+R(380,30,380,200,'6 Ω')+dot(230,30)+dot(230,200)+arr(85,30,'r','I')+arr(230,165,'d','I₁₂')+arr(380,165,'d','I₆'),'24 V · 4 Ω in series with (12 Ω ∥ 6 Ω)');
C['e1:e1']=svg(560,220,R(110,30,40,175,'30 Ω',-1)+R(110,30,180,175,'30 Ω')+R(40,175,180,175,'30 Ω',-1)+term(110,30,'1')+term(40,175,'2','end')+term(180,175,'3','start')+'<path d="M245 110h60" marker-end="url(#ah)"/>'+T(275,95,'Δ → Y','middle','lb')+R(430,115,430,25,'10 Ω')+R(430,115,350,185,'10 Ω',1)+R(430,115,510,185,'10 Ω',-1)+dot(430,115)+term(430,25,'1','start')+term(350,185,'2','end')+term(510,185,'3','start'),'R_Y = R_Δ / 3');
C['e1:p0']=svg(400,200,term(40,40,'a','end')+R(40,40,200,40,'6 Ω')+W(200,40,320,40)+R(200,40,200,170,'3 Ω',-1)+R(320,40,320,170,'6 Ω')+W(320,170,40,170)+term(40,170,'b','end')+dot(200,40)+dot(200,170)+'<path d="M95 105H45" marker-end="url(#ah)"/>'+T(100,110,'R_eq','start','lb ac'),'R_eq between a and b');
C['e1:p1']=svg(380,210,V(60,170,60,40,'12 V',-1)+W(60,40,60,30)+R(60,30,230,30,'2 Ω')+W(230,30,300,30)+R(300,30,300,190,'4 Ω',-1)+W(300,190,60,190,60,170)+pm(330,70,150,'V₄')+arr(88,30,'r','I'),'Series circuit: find V across 4 Ω');
C['e1:p2']=img('img/ci/q01-1.png','Circuit with 6 mA source, 6 V source, V_A and Io');
/* ===== 2. Source transformation ===== */
C['e2:e0']=svg(560,220,V(60,175,60,45,'12 V',-1)+W(60,45,60,30)+R(60,30,210,30,'3 Ω')+W(210,30,450,30)+I(210,200,210,30,'2 A')+R(320,30,320,200,'6 Ω')+R(450,30,450,200,'4 Ω',1,'(load)')+W(450,200,60,200,60,175)+dot(210,30)+dot(320,30)+dot(210,200)+dot(320,200)+pm(505,70,160,'V_L'),'12 V + 3 Ω, 2 A source, 6 Ω and the 4 Ω load in parallel');
C['e2:p0']=svg(540,200,V(60,155,60,45,'10 V',-1)+W(60,45,60,30)+R(60,30,200,30,'5 Ω')+term(200,30,'a','start')+W(60,155,60,170,200,170)+term(200,170,'b','start')+'<path d="M235 100h40" marker-end="url(#ah)"/>'+W(380,30,490,30)+W(380,170,490,170)+I(380,170,380,30,'I = ?',-1)+R(440,30,440,170,'5 Ω')+dot(440,30)+dot(440,170)+term(490,30,'a','start')+term(490,170,'b','start'),'Voltage source + series R ⇒ current source ∥ R');
C['e2:p1']=img('img/ci/q02-1.png','Source transformation circuit, find Io');
/* ===== 3. Nodal ===== */
C['e3:e0']=svg(520,230,I(50,200,50,30,'5 A',-1)+W(50,30,330,30)+R(170,30,170,200,'2 Ω',-1)+R(170,30,330,30,'4 Ω')+R(330,30,330,200,'4 Ω',-1)+W(330,30,450,30)+I(450,30,450,200,'2 A')+W(50,200,450,200)+dot(170,30)+dot(330,30)+dot(170,200)+dot(330,200)+T(170,18,'V₁','middle','lb ac')+T(330,18,'V₂','middle','lb ac')+gnd(250,200),'Two-node circuit: find V₁ and V₂');
C['e3:p0']=svg(460,210,term(40,40,'V_a','end')+R(40,40,200,40,'3 Ω')+W(200,40,330,40)+R(200,40,200,180,'6 Ω',-1)+I(330,180,330,40,'2 A')+W(200,180,330,180)+dot(200,40)+T(200,26,'V','middle','lb ac')+gnd(265,180),'Write KCL at node V');
C['e3:p1']=img('img/ci/q03-2.png','Nodal analysis circuit with 6 V, 12 V and 6 mA, find V0');
/* ===== 4. Mesh ===== */
C['e4:e0']=svg(500,220,V(60,170,60,50,'10 V',-1)+W(60,50,60,30)+R(60,30,240,30,'2 Ω')+R(240,30,420,30,'6 Ω')+R(240,30,240,200,'4 Ω',-1)+V(420,170,420,50,'4 V')+W(420,30,420,50)+W(420,170,420,200,60,200,60,170)+dot(240,30)+dot(240,200)+mesh(150,115,'I₁')+mesh(330,115,'I₂'),'Two meshes sharing the 4 Ω resistor');
C['e4:p0']=img('img/ci/q04-1.png','Mesh analysis circuit with 8 V and 2 mA, find V0');
/* ===== 5. Superposition / Thevenin / Norton ===== */
C['e5:e0']=svg(470,220,V(60,175,60,45,'12 V',-1)+W(60,45,60,30)+R(60,30,230,30,'4 Ω')+W(230,30,370,30)+R(230,30,230,200,'6 Ω',-1)+I(370,200,370,30,'2 A')+W(370,200,60,200,60,175)+dot(230,30)+dot(230,200)+T(230,18,'V','middle','lb ac')+gnd(300,200),'Superposition: 12 V source and 2 A source');
C['e5:e1']=svg(460,210,V(60,165,60,45,'24 V',-1)+W(60,45,60,30)+R(60,30,230,30,'6 Ω')+W(230,30,360,30)+R(230,30,230,190,'12 Ω',-1)+W(360,190,60,190,60,165)+dot(230,30)+dot(230,190)+term(360,30,'a','start')+term(360,190,'b','start')+'<path d="M420 110h-40" marker-end="url(#ah)"/>'+T(425,115,'load','start','lb'),'Find V_th, R_th and I_N at terminals a–b');
C['e5:p0']=svg(560,190,V(60,150,60,50,'V_s',-1)+W(60,50,60,30)+W(60,150,60,170)+term(60,30)+term(60,170)+'<path d="M115 100h45" marker-end="url(#ah)"/>'+W(210,30,210,170)+term(210,30)+term(210,170)+T(220,105,'short (0 V)','start','lb ac')+I(360,150,360,50,'I_s',-1)+W(360,50,360,30)+W(360,150,360,170)+term(360,30)+term(360,170)+'<path d="M415 100h45" marker-end="url(#ah)"/>'+W(500,30,500,80)+W(500,120,500,170)+term(500,30)+term(500,170)+term(500,80)+term(500,120)+T(510,105,'open','start','lb ac'),'Killing sources: V-source → short circuit, I-source → open circuit');
C['e5:p1']=svg(560,200,V(60,155,60,45,'10 V',-1)+W(60,45,60,30)+R(60,30,200,30,'5 Ω')+term(200,30,'a','start')+W(60,155,60,170,200,170)+term(200,170,'b','start')+'<path d="M235 100h40" marker-end="url(#ah)"/>'+W(380,30,500,30)+W(380,170,500,170)+I(380,170,380,30,'I_N',-1)+R(445,30,445,170,'5 Ω')+dot(445,30)+dot(445,170)+term(500,30,'a','start')+term(500,170,'b','start'),'Thevenin (10 V, 5 Ω) ⇒ Norton (I_N ∥ 5 Ω)');
/* ===== 6. AC & max power ===== */
C['e6:e0']=svg(600,220,AC(60,170,60,50,'120 V rms',-1)+W(60,50,60,30)+R(60,30,230,30,'R = 30 Ω')+Lc(230,30,400,30,'jX_L = j60 Ω')+W(400,30,450,30)+Cp(450,30,450,200,'−jX_C = −j20 Ω')+W(450,200,60,200,60,170)+arr(130,200,'l','I'),'Series RLC circuit');
C['e6:e1']=svg(460,210,V(60,165,60,45,'V_th = 16 V',-1)+W(60,45,60,30)+R(60,30,240,30,'R_th = 4 Ω')+W(240,30,330,30)+Rv(330,30,330,190,'R_L = ?')+W(330,190,60,190,60,165)+arr(290,30,'r','I'),'Maximum power transfer: R_L = R_th');
C['e6:p0']=svg(460,210,AC(60,165,60,45,'V_th',-1)+W(60,45,60,30)+Zb(60,30,240,30,'Z_th = 3 + j4 Ω')+W(240,30,330,30)+Zb(330,30,330,190,'Z_L = ?')+W(330,190,60,190,60,165),'Max average power: Z_L = Z_th*');
C['e6:p1']=svg(520,220,'<path d="M50 190H250" marker-end="url(#ah)"/><path d="M250 190V60" marker-end="url(#ah)"/><path d="M50 190L250 60" marker-end="url(#ah)"/>'+T(150,212,'P (W)','middle','lb')+T(258,130,'Q (VAR)','start','lb')+T(130,112,'S (VA)','end','lb')+'<path d="M95 190a45 45 0 0 0 -7 -24"/>'+T(108,182,'θ','start','lb ac')+T(150,30,'Lagging (inductive): Q > 0','middle','lb')+'<path d="M300 60H460"/>'+T(380,40,'Leading (capacitive): Q < 0','middle','lb')+'<path d="M300 80H470" marker-end="url(#ah)"/><path d="M470 80V170" marker-end="url(#ah)"/><path d="M300 80L470 170" marker-end="url(#ah)"/>'+T(385,72,'P','middle','lb')+T(478,130,'Q','start','lb')+T(370,145,'S','end','lb'),'Power triangle: pf = cos θ = P / S');
/* ===== 7. Magnetic circuits ===== */
function core(gap){var s='<path class="core" d="M60 30H330V200H60Z M115 80V150H275V80Z" fill-rule="evenodd"/>';s+='<path d="M60 30H330V200H60Z M115 80H275V150H115Z"/>';if(gap) s+='<rect x="272" y="100" width="62" height="30" style="fill:#fff;stroke:none"/><path d="M275 100H330M275 130H330"/>'+T(345,120,'air gap g','start','lb ac');
 s+='<path class="dash" d="M88 55H302V175H88Z"/>';
 for(var i=0;i<5;i++){var y=88+i*12;s+='<path d="M52 '+y+'L122 '+(y+6)+'"/>';}
 s+=W(52,88,25,88)+W(52,136,25,136)+'<path class="ia" d="M30 88H18" marker-end="url(#ah)"/>'+T(18,78,'I','middle','lb ac')+T(25,165,'N turns','middle','lb');
 s+='<path class="fl" d="M200 55h30" marker-end="url(#ah)"/>'+T(215,47,'Φ','middle','lb flt')+T(205,190,'mean length l','middle','lb');return s;}
C['e7:e0']=svg(470,215,core(false)+T(360,60,'N = 500','start','lb')+T(360,82,'I = 0.5 A','start','lb')+T(360,104,'l = 0.4 m','start','lb')+T(360,126,'A = 4 cm²','start','lb')+T(360,148,'μr = 2000','start','lb'),'Magnetic core with a coil');
C['e7:p0']=svg(470,215,core(true),'Core with an air gap: ℛ = ℛ_core + ℛ_gap');
C['e7:p1']=svg(400,180,I(70,150,70,40,'2 A',-1)+W(70,40,70,30,300,30)+Lc(300,30,300,150,'L = 0.1 H',1,'N = 200')+W(300,150,70,150),'W = ½ L I²');
/* ===== 8. Transformers ===== */
function xfmr(x,y,h){var s='';for(var i=0;i<4;i++){s+='<path d="M'+x+' '+(y+i*h/4)+'a'+(h/8)+' '+(h/8)+' 0 0 1 0 '+(h/4)+'"/>';s+='<path d="M'+(x+50)+' '+(y+i*h/4)+'a'+(h/8)+' '+(h/8)+' 0 0 0 0 '+(h/4)+'"/>';}return s+'<path d="M'+(x+20)+' '+(y-8)+'V'+(y+h+8)+'M'+(x+30)+' '+(y-8)+'V'+(y+h+8)+'"/>';}
C['e8:e0']=svg(500,215,AC(60,160,60,60,'2400 V',-1)+W(60,60,60,40,200,40,200,60)+W(60,160,60,180,200,180,200,160)+xfmr(200,60,100)+W(250,60,250,40,400,40)+Zb(400,40,400,180,'Load',1,'pf 0.8 lag')+W(400,180,250,180,250,160)+T(225,22,'10 kVA, 2400/240 V','middle','lb')+arr(120,40,'r','I₁')+arr(320,40,'r','I₂'),'Single-phase transformer feeding a load');
C['e8:p0']=svg(480,200,term(50,40)+term(50,170)+W(50,40,190,40,190,55)+W(50,170,190,170,190,155)+xfmr(190,55,100)+W(240,55,240,40,360,40)+R(360,40,360,170,'10 Ω')+W(360,170,240,170,240,155)+T(215,22,'N₁ : N₂ = 1000 : 100','middle','lb')+'<path d="M120 105H60" marker-end="url(#ah)"/>'+T(90,130,'Z_in = (N₁/N₂)² Z_L','middle','lb ac'),'Impedance referred to the primary');
function teq2(o){return svg(780,240,AC(45,180,45,70,o.v||'V₁',-1)+W(45,70,45,40,140,40)+W(45,180,45,210,690,210)+R(140,40,140,210,o.rc||'R_c')+W(140,40,300,40)+Lc(300,40,300,210,o.xm||'jX_m')+dot(140,40)+dot(300,40)+dot(140,210)+dot(300,210)+R(300,40,470,40,o.r||'R_eq')+Lc(470,40,620,40,o.x||'jX_eq')+W(620,40,690,40)+Zb(690,40,690,210,o.ld||'Load',1,o.ld2||'')+arr(90,40,'r','I₁')+arr(655,40,'r','I₂′')+(o.extra||''),o.cap||'Approximate equivalent circuit referred to the primary');}
C['e8:p1']=teq2({r:'R_eq (copper)',x:'jX_eq',rc:'R_c (core)',cap:'Max efficiency when copper loss = core loss'});
/* ===== 9. DC machines ===== */
function dcm(o){return svg(560,230,term(40,30)+term(40,200)+W(40,30,330,30)+W(40,200,330,200)+(o.shunt?R(150,30,150,200,'R_f',-1)+dot(150,30)+dot(150,200)+arr(150,175,'d','I_f'):'')+R(330,30,330,115,'R_a',-1)+Mc(330,115,330,200,'',1,o.ch||'M')+T(365,165,o.ea||'E_a','start','lb')+arr(260,30,'r','I_a')+(o.il?arr(90,30,'r','I_L'):'')+pm(22,70,160,o.v||'V','end')+(o.extra||''),o.cap||'');}
C['e9:e0']=dcm({shunt:1,il:1,v:'240 V',ea:'E_a',extra:T(400,60,'R_a = 0.5 Ω','start','lb')+T(400,82,'I_a = 40 A','start','lb')+T(400,104,'1200 rpm','start','lb'),cap:'DC shunt motor: V = E_a + I_a R_a'});
C['e9:p0']=dcm({ch:'G',v:'200 V',ea:'E_g = ?',extra:T(400,60,'R_a = 0.2 Ω','start','lb')+T(400,82,'I_a = 50 A','start','lb'),cap:'DC generator: E_g = V + I_a R_a'});
C['e9:p1']=dcm({v:'V',ea:'E_a = 0 at start',extra:T(400,60,'n = 0 ⇒ E_a = 0','start','lb ac')+T(400,82,'I_start = V / R_a','start','lb ac'),cap:'At starting the back emf is zero'});
/* ===== 10. Three-phase & induction ===== */
C['e10:e0']=svg(560,250,term(40,40,'a','end')+term(40,120,'b','end')+term(40,200,'c','end')+W(40,40,300,40)+W(40,120,240,120)+W(40,200,300,200)+Zb(300,40,400,120,'@Z')+Zb(240,120,400,120,'@Z')+Zb(300,200,400,120,'@Z')+dot(400,120)+T(410,125,'N','start','lb')+arr(120,40,'r','I_L')+pm(60,60,110,'400 V','start')+T(470,60,'Z = 8 + j6 Ω','start','lb')+T(470,82,'per phase','start','lb'),'Balanced Y load: V_ph = V_L/√3, I_L = I_ph');
function imq(o){o=o||{};return svg(660,230,AC(45,170,45,70,'V₁',-1)+W(45,70,45,40,60,40)+R(60,40,170,40,'R₁')+Lc(170,40,280,40,'jX₁')+W(280,40,330,40)+Lc(330,40,330,200,'jX_m',-1)+dot(330,40)+dot(330,200)+Lc(330,40,450,40,'jX₂′')+W(450,40,560,40)+R(560,40,560,200,'R₂′/s')+W(560,200,45,200,45,170)+arr(100,200,'l','I₁')+arr(510,40,'r','I₂′')+(o.extra||''),o.cap||'Induction motor per-phase equivalent circuit');}
C['e10:e1']=svg(560,190,'<circle cx="120" cy="95" r="70"/><circle cx="120" cy="95" r="44"/>'+'<path class="fl" d="M120 25a70 70 0 0 1 64 40" marker-end="url(#ah)"/>'+T(200,40,'n_s = 120f / P','start','lb flt')+'<path class="ia" d="M120 51a44 44 0 0 1 38 22" marker-end="url(#ah)"/>'+T(120,100,'n_r','middle','lb ac')+T(270,90,'s = (n_s − n_r) / n_s','start','lb')+T(270,115,'f_r = s f','start','lb')+T(270,140,'4 poles, 50 Hz, 1440 rpm','start','lb'),'Stator field (n_s) and rotor (n_r)');
C['e10:p0']=svg(560,250,term(40,40,'a','end')+term(40,200,'b','end')+term(40,120,'c','end')+W(40,40,300,40)+W(40,200,300,200)+W(40,120,190,120)+Zb(300,40,300,200,'@Z')+Zb(190,120,300,40,'@Z')+Zb(190,120,300,200,'@Z')+dot(300,40)+dot(300,200)+dot(190,120)+arr(100,40,'r','I_L')+T(400,60,'V_L = 380 V','start','lb')+T(400,82,'I_ph = 10 A','start','lb')+T(400,104,'I_L = √3 I_ph','start','lb ac'),'Balanced Δ load');
C['e10:p1']=imq({extra:T(420,140,'s = 3%','start','lb ac'),cap:'n_r = (1 − s) n_s'});
/* إخراج */
for(var k in C){var p=k.split(':');F['elec:'+p[0]+':'+p[1]+':q']=C[k].indexOf('<svg')===0?box(C[k]):C[k];}
window.CIFIG={svg:svg,box:box,teq2:teq2,dcm:dcm,imq:imq,C:C};
})();
