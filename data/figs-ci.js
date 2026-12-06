/* رسومات الدوائر الكهربائية (SVG) لمادة Electrical Circuits & Machines.
   المفتاح: elec:<topic>:<e|p><index>:<q|s>  (q = رسمة السؤال، s = رسمة الحل) */
(function(){
"use strict";
var F=window.FIGS=window.FIGS||{};
var BL="#1565c0", RD="#c62828", GR="#2e7d32", MU="#8a96a3";
function svg(w,h,inner){ return '<svg class="fg" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia,\'Times New Roman\',serif" font-size="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'; }
function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" fill="'+(o.c||'currentColor')+'" stroke="none" text-anchor="'+(o.a||'middle')+'" font-size="'+(o.s||14)+'"'+(o.i?' font-style="italic"':'')+(o.b?' font-weight="700"':'')+'>'+s+'</text>'; }
function Ln(x1,y1,x2,y2,o){ o=o||{}; return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>'; }
function Pt(d,o){ o=o||{}; return '<path d="'+d+'" fill="'+(o.f||'none')+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>'; }
function Ci(x,y,r,o){ o=o||{}; return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(o.f||'none')+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"/>'; }
function wire(){ var a=arguments, d='M'+a[0][0]+' '+a[0][1]; for(var i=1;i<a.length;i++) d+=' L'+a[i][0]+' '+a[i][1]; return Pt(d); }
function dot(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="4" fill="currentColor" stroke="none"/>'; }
function term(x,y,lab,dx,dy){ return Ci(x,y,4.5,{f:'#fff'})+(lab?T(x+(dx||0),y+(dy||-10),lab,{i:true}):''); }
function gnd(x,y){ return Ln(x,y,x,y+8)+Ln(x-14,y+8,x+14,y+8)+Ln(x-9,y+14,x+9,y+14)+Ln(x-4,y+20,x+4,y+20); }
function arr(x1,y1,x2,y2,c,w){ c=c||RD; var a=Math.atan2(y2-y1,x2-x1), s=9; var p1=[x2-s*Math.cos(a-0.45),y2-s*Math.sin(a-0.45)], p2=[x2-s*Math.cos(a+0.45),y2-s*Math.sin(a+0.45)];
  return '<g stroke="'+c+'" fill="'+c+'" stroke-width="'+(w||2)+'"><line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-4*Math.cos(a))+'" y2="'+(y2-4*Math.sin(a))+'" fill="none"/><polygon points="'+x2+','+y2+' '+p1[0]+','+p1[1]+' '+p2[0]+','+p2[1]+'" stroke="none"/></g>'; }
/* عنصر على خط (x1,y1)->(x2,y2): type = R | V | I | C | L | Z | ACV */
function comp(type,x1,y1,x2,y2,lab,o){ o=o||{}; var dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI, mx=(x1+x2)/2, my=(y1+y2)/2, body='';
  var lo=o.l!=null?o.l:20, nx=-dy/len, ny=dx/len; /* عمودي */
  if(type==="R"){ var a=len*0.25, b=len*0.75, n=6, d='M0 0 L'+a+' 0'; for(var i=0;i<n;i++){ var xx=a+(b-a)*(i+0.5)/n; d+=' L'+xx+' '+(i%2?9:-9); } d+=' L'+b+' 0 L'+len+' 0'; body=Pt(d); }
  else if(type==="V"||type==="ACV"){ var c=len/2, r=15; body=Ln(0,0,c-r,0)+Ln(c+r,0,len,0)+Ci(c,0,r);
    if(type==="V"){ var s=o.pol===-1?-1:1; body+=T(c-7*s,5,'+',{s:15,b:true})+T(c+7*s,5,'−',{s:16,b:true}); } else body+=Pt('M'+(c-9)+' 0 Q'+(c-4.5)+' -10 '+c+' 0 T'+(c+9)+' 0'); }
  else if(type==="I"){ var c2=len/2, r2=15, s2=o.rev?-1:1; body=Ln(0,0,c2-r2,0)+Ln(c2+r2,0,len,0)+Ci(c2,0,r2)+arr(c2-9*s2,0,c2+10*s2,0,'currentColor',2); }
  else if(type==="C"){ var c3=len/2; body=Ln(0,0,c3-5,0)+Ln(c3+5,0,len,0)+Ln(c3-5,-13,c3-5,13)+Ln(c3+5,-13,c3+5,13); }
  else if(type==="L"){ var a4=len*0.25, b4=len*0.75, n4=4, w4=(b4-a4)/n4, d4='M0 0 L'+a4+' 0'; for(var k=0;k<n4;k++) d4+=' A'+(w4/2)+' '+(w4/2)+' 0 0 1 '+(a4+w4*(k+1))+' 0'; d4+=' L'+len+' 0'; body=Pt(d4); }
  else if(type==="Z"){ var a5=len*0.25, b5=len*0.75; body=Ln(0,0,a5,0)+Ln(b5,0,len,0)+'<rect x="'+a5+'" y="-10" width="'+(b5-a5)+'" height="20" fill="#fff" fill-opacity="0.001" stroke="currentColor" stroke-width="2"/>'; }
  var g='<g transform="translate('+x1+','+y1+') rotate('+ang+')">'+body+'</g>';
  var tx=mx+(o.lx!=null?o.lx:nx*lo*(o.side===-1?-1:1)), ty=my+(o.ly!=null?o.ly:ny*lo*(o.side===-1?-1:1))+4;
  return g+(lab?T(tx,ty,lab,{c:o.c||'currentColor',b:o.b,s:o.s||14,a:o.a||'middle'}):''); }
function R(x1,y1,x2,y2,lab,o){ return comp("R",x1,y1,x2,y2,lab,o); }
function V(x1,y1,x2,y2,lab,o){ return comp("V",x1,y1,x2,y2,lab,o); }
function I(x1,y1,x2,y2,lab,o){ return comp("I",x1,y1,x2,y2,lab,o); }
var RL=function(x,y,s,c){ return T(x,y,s,{c:c||RD,b:true,s:13}); };

/* ---------- e1: القوانين الأساسية ---------- */
function ckt1(cur){ var s=wire([70,60],[110,60])+R(110,60,230,60,"4 Ω",{lx:0,ly:cur?26:-22})+wire([230,60],[400,60])+wire([300,60],[300,70])+R(300,70,300,160,"12 Ω",{lx:cur?-28:26,ly:0})+wire([300,160],[300,170])+wire([400,60],[400,70])+R(400,70,400,160,"6 Ω",{lx:cur?-24:24,ly:0})+wire([400,160],[400,170])+wire([70,170],[400,170])+V(70,170,70,60,"24 V",{lx:-34,ly:0,pol:1})+dot(300,60)+dot(400,60)+dot(300,170)+dot(400,170);
  if(cur){ s+=arr(120,46,170,46,RD)+RL(146,34,"I = 3 A")+arr(318,92,318,128,RD)+RL(344,112,"1 A")+arr(418,92,418,128,RD)+RL(444,112,"2 A")+T(350,196,"V across the parallel pair = 12 V",{s:12,c:GR,b:true}); }
  return svg(540,cur?208:190,s); }
F["elec:e1:e0:q"]=ckt1(false); F["elec:e1:e0:s"]=ckt1(true);
function delta(){ return wire([270,40],[130,170])+wire([130,170],[410,170])+wire([410,170],[270,40]); }
F["elec:e1:e1:q"]=(function(){ var s=R(270,40,130,170,"30 Ω",{lx:-30,ly:-6})+R(130,170,410,170,"30 Ω",{lx:0,ly:24,side:-1})+R(410,170,270,40,"30 Ω",{lx:34,ly:-6})+dot(270,40)+dot(130,170)+dot(410,170)+T(270,26,"a",{i:true})+T(112,186,"b",{i:true})+T(428,186,"c",{i:true})+T(270,120,"Δ",{s:20,c:MU}); return svg(540,205,s); })();
F["elec:e1:e1:s"]=(function(){ var cx=270,cy=120, s=R(cx,cy,cx,40,"10 Ω",{lx:28,ly:0})+R(cx,cy,175,190,"10 Ω",{lx:-30,ly:2})+R(cx,cy,365,190,"10 Ω",{lx:30,ly:2})+dot(cx,cy)+term(270,34,"a")+term(170,196,"b",-8,14)+term(370,196,"c",8,14)+T(450,110,"Y: R = RΔ/3 = 10 Ω",{c:GR,b:true,s:13,a:'middle'}); return svg(540,225,s); })();
F["elec:e1:p0:q"]=(function(){ var s=term(60,60,"a")+wire([64,60],[100,60])+R(100,60,220,60,"6 Ω",{lx:0,ly:-22})+wire([220,60],[340,60])+dot(260,60)+wire([260,60],[260,70])+R(260,70,260,160,"3 Ω",{lx:-24,ly:0})+wire([260,160],[260,170])+wire([340,60],[340,70])+R(340,70,340,160,"6 Ω",{lx:24,ly:0})+wire([340,160],[340,170])+wire([64,170],[340,170])+term(60,170,"b")+dot(260,170)+T(450,115,"Req = ?",{c:RD,b:true}); return svg(540,205,s); })();
F["elec:e1:p1:q"]=(function(){ var s=V(80,170,80,60,"12 V",{lx:-34,ly:0,pol:1})+wire([80,60],[150,60])+R(150,60,270,60,"2 Ω",{lx:0,ly:-22})+wire([270,60],[400,60])+wire([400,60],[400,70])+R(400,70,400,160,"4 Ω",{lx:28,ly:0})+wire([400,160],[400,170])+wire([80,170],[400,170])+arr(440,90,440,140,GR)+T(470,118,"Vo",{c:GR,b:true,i:true}); return svg(540,195,s); })();
/* ---------- e2: تحويل المصادر ---------- */
function ckt2(red){ var top=50,bot=170;
  if(!red){ var s=wire([60,top],[470,top])+wire([60,bot],[470,bot])
    +V(90,bot,90,100,"12 V",{lx:-34,ly:0})+wire([90,100],[90,top+0])+wire([90,100],[90,104])
    +dot(90,top)+wire([90,top],[90,top])
    +R(90,top,90,100,"",{l:0})+'';
    /* فرع 1: مصدر 12V ثم مقاومة 3Ω بالتسلسل */
    s=wire([60,top],[470,top])+wire([60,bot],[470,bot])+wire([100,top],[100,top+10])+R(100,top+10,100,90,"3 Ω",{lx:26,ly:0})+V(100,90,100,bot-10,"12 V",{lx:-36,ly:0,pol:1})+wire([100,bot-10],[100,bot])
    +wire([200,top],[200,top+10])+I(200,top+10,200,bot-10,"2 A",{lx:28,ly:0,rev:true})+wire([200,bot-10],[200,bot])
    +wire([300,top],[300,top+10])+R(300,top+10,300,bot-10,"6 Ω",{lx:26,ly:0})+wire([300,bot-10],[300,bot])
    +wire([400,top],[400,top+10])+R(400,top+10,400,bot-10,"4 Ω",{lx:-26,ly:0})+wire([400,bot-10],[400,bot])+dot(100,top)+dot(200,top)+dot(300,top)+dot(400,top)+dot(100,bot)+dot(200,bot)+dot(300,bot)+dot(400,bot)+arr(455,80,455,140,GR)+T(482,114,"VL",{c:GR,b:true,i:true});
    return svg(540,205,s); }
  var s2=wire([60,top],[470,top])+wire([60,bot],[470,bot])+wire([130,top],[130,top+10])+I(130,top+10,130,bot-10,"6 A",{lx:-30,ly:0,rev:true})+wire([130,bot-10],[130,bot])+wire([260,top],[260,top+10])+R(260,top+10,260,bot-10,"3 Ω ∥ 6 Ω = 2 Ω",{lx:60,ly:0})+wire([260,bot-10],[260,bot])+wire([390,top],[390,top+10])+R(390,top+10,390,bot-10,"4 Ω",{lx:26,ly:0})+wire([390,bot-10],[390,bot])+dot(130,top)+dot(260,top)+dot(390,top)+dot(130,bot)+dot(260,bot)+dot(390,bot)+T(300,200,"VL = 6 A × (2 ∥ 4) Ω = 8 V",{c:GR,b:true,s:13});
  return svg(540,215,s2); }
F["elec:e2:e0:q"]=ckt2(false); F["elec:e2:e0:s"]=ckt2(true);
F["elec:e2:p0:q"]=(function(){ var s=V(60,170,60,60,"10 V",{lx:-32,ly:0})+wire([60,60],[100,60])+R(100,60,200,60,"5 Ω",{lx:0,ly:-22})+term(205,60,"a")+wire([60,170],[205,170])+term(205,170,"b")+T(255,120,"⇔",{s:26,c:MU})
   +wire([320,60],[420,60])+wire([320,170],[420,170])+wire([330,60],[330,70])+I(330,70,330,160,"?",{lx:-24,ly:0,rev:true,c:RD})+wire([330,160],[330,170])+wire([400,60],[400,70])+R(400,70,400,160,"5 Ω",{lx:26,ly:0})+wire([400,160],[400,170])+wire([400,60],[420,60])+term(424,60,"a")+term(424,170,"b")+dot(330,60)+dot(400,60)+dot(330,170)+dot(400,170); return svg(540,205,s); })();
/* ---------- e3: تحليل العقد ---------- */
function ckt3(sol){ var top=60,bot=170; var s=wire([60,bot],[470,bot])+gnd(265,bot)
  +wire([110,top],[330,top])+wire([110,top],[110,top+10])+I(110,top+10,110,bot-10,"5 A",{lx:-28,ly:0,rev:true})+wire([110,bot-10],[110,bot])
  +wire([200,top],[200,top+10])+R(200,top+10,200,bot-10,"2 Ω",{lx:-24,ly:0})+wire([200,bot-10],[200,bot])
  +R(200,top,330,top,"4 Ω",{lx:0,ly:-22})+wire([330,top],[420,top])
  +wire([330,top],[330,top+10])+R(330,top+10,330,bot-10,"4 Ω",{lx:-24,ly:0})+wire([330,bot-10],[330,bot])
  +wire([420,top],[420,top+10])+I(420,top+10,420,bot-10,"2 A",{lx:28,ly:0})+wire([420,bot-10],[420,bot])
  +dot(110,top)+dot(200,top)+dot(330,top)+dot(420,top)+dot(200,bot)+dot(330,bot)+T(200,top-24,"1",{b:true,s:15,i:true})+T(330,top-24,"2",{b:true,s:15,i:true});
  if(sol) s+=T(200,top-40,"V1 = 6.4 V",{c:GR,b:true,s:13})+T(330,top-40,"V2 = −0.8 V",{c:GR,b:true,s:13}); return svg(540,sol?215:205,s); }
F["elec:e3:e0:q"]=ckt3(false); F["elec:e3:e0:s"]=ckt3(true);
F["elec:e3:p0:q"]=(function(){ var s=term(70,60,"",0,0)+T(70,44,"Va",{i:true,b:true})+wire([74,60],[110,60])+R(110,60,230,60,"3 Ω",{lx:0,ly:-22})+wire([230,60],[330,60])+dot(300,60)+T(300,44,"V",{i:true,b:true})+wire([300,60],[300,70])+R(300,70,300,160,"6 Ω",{lx:28,ly:0})+wire([300,160],[300,170])+wire([230,60],[300,60])+wire([200,170],[400,170])+gnd(300,170)+wire([380,60],[380,70])+I(380,70,380,160,"2 A",{lx:28,ly:0,rev:true})+wire([380,160],[380,170])+wire([300,60],[380,60])+dot(380,170)+dot(300,170); return svg(540,210,s); })();
/* ---------- e4: تحليل العقدة الحلقية (Mesh) ---------- */
function ckt4(sol){ var x1=80,x2=250,x3=420,top=50,bot=170;
  var s=wire([x1,top],[x1+40,top])+R(x1+40,top,x2-30,top,"2 Ω",{lx:0,ly:-22})+wire([x2-30,top],[x2,top])+wire([x2,top],[x2,top+10])+R(x2,top+10,x2,bot-10,"4 Ω",{lx:-26,ly:0})+wire([x2,bot-10],[x2,bot])
   +wire([x2,top],[x3-100,top])+R(x3-100,top,x3-30,top,"6 Ω",{lx:0,ly:-22})+wire([x3-30,top],[x3,top])+wire([x3,top],[x3,top+10])+V(x3,top+10,x3,bot-10,"4 V",{lx:30,ly:0,pol:-1})+wire([x3,bot-10],[x3,bot])
   +wire([x1,bot],[x3,bot])+V(x1,bot,x1,top,"10 V",{lx:-34,ly:0,pol:1})+dot(x2,top)+dot(x2,bot)
   ;
  s+=T(165,115,"I1",{c:BL,b:true,i:true,s:16})+T(335,115,"I2",{c:BL,b:true,i:true,s:16})+curv(165,110,26)+curv(335,110,26);
  if(sol) s+=T(165,148,"1.909 A",{c:GR,b:true,s:12.5})+T(335,148,"0.364 A",{c:GR,b:true,s:12.5})+T(270,198,"I(4Ω) = I1 − I2 = 1.545 A",{c:GR,b:true,s:13});
  return svg(540,sol?215:200,s); }
function curv(cx,cy,r){ return '<g stroke="'+BL+'" fill="'+BL+'"><path d="M'+(cx-r)+' '+cy+' A'+r+' '+r+' 0 1 1 '+(cx+r*0.4)+' '+(cy+r*0.9)+'" fill="none" stroke-width="2"/><polygon points="'+(cx+r*0.4)+','+(cy+r*0.9)+' '+(cx+r*0.4+9)+','+(cy+r*0.9-8)+' '+(cx+r*0.4-3)+','+(cy+r*0.9-10)+'" stroke="none"/></g>'; }
F["elec:e4:e0:q"]=ckt4(false); F["elec:e4:e0:s"]=ckt4(true);
F["elec:e4:p0:q"]=(function(){ var s=wire([80,50],[120,50])+R(120,50,220,50,"R1",{lx:0,ly:-22})+wire([220,50],[300,50])+wire([300,50],[300,60])+I(300,60,300,160,"IA",{lx:28,ly:0,rev:true})+wire([300,160],[300,170])+wire([80,170],[400,170])+V(80,170,80,50,"Vs",{lx:-30,ly:0})+wire([220,50],[220,60])+R(220,60,220,160,"R2",{lx:-24,ly:0})+wire([220,160],[220,170])+wire([300,50],[400,50])+wire([400,50],[400,60])+R(400,60,400,160,"R3",{lx:-26,ly:0})+wire([400,160],[400,170])+arr(440,80,440,140,GR)+T(488,114,"Vo = 4 V",{c:GR,b:true,s:13,a:"middle"})+dot(220,50)+dot(300,50)+T(270,196,"(exact circuit: see question file 04)",{s:11,c:MU}); return svg(540,205,s); })();
/* ---------- e5: التراكب ونورتن ---------- */
F["elec:e5:e0:q"]=(function(){ var top=60,bot=170; var s=V(70,bot,70,top,"12 V",{lx:-34,ly:0})+wire([70,top],[110,top])+R(110,top,230,top,"4 Ω",{lx:0,ly:-22})+wire([230,top],[400,top])+dot(300,top)+wire([300,top],[300,top+10])+R(300,top+10,300,bot-10,"6 Ω",{lx:28,ly:0})+wire([300,bot-10],[300,bot])+wire([400,top],[400,top+10])+I(400,top+10,400,bot-10,"2 A",{lx:28,ly:0,rev:true})+wire([400,bot-10],[400,bot])+wire([70,bot],[400,bot])+dot(300,bot)+T(300,top-26,"V = ?",{c:RD,b:true}); return svg(540,200,s); })();
F["elec:e5:e0:s"]=(function(){ var top=50,bot=130; function half(ox,which){ var s=wire([ox,bot],[ox+190,bot]);
    if(which===1){ s+=V(ox,bot,ox,top,"12 V",{lx:-32,ly:0}); } else { s+=wire([ox,bot],[ox,top])+Ci(ox,(top+bot)/2,0)+T(ox-8,(top+bot)/2+4,"short",{a:'end',s:11,c:MU}); }
    s+=wire([ox,top],[ox+20,top])+R(ox+20,top,ox+80,top,"4Ω",{lx:0,ly:-20,s:12})+wire([ox+80,top],[ox+190,top])+wire([ox+110,top],[ox+110,top+8])+R(ox+110,top+8,ox+110,bot-8,"6Ω",{lx:24,ly:0,s:12})+wire([ox+110,bot-8],[ox+110,bot])+dot(ox+110,top)+dot(ox+110,bot);
    s+=wire([ox+170,top],[ox+170,top+8]);
    if(which===2) s+=I(ox+170,top+8,ox+170,bot-8,"2A",{lx:22,ly:0,rev:true,s:12})+wire([ox+170,bot-8],[ox+170,bot]); else s+=Ln(ox+170,top+8,ox+170,bot-8,{d:"3 4",c:MU})+T(ox+170+4,(top+bot)/2+4,"open",{a:'start',s:11,c:MU})+wire([ox+170,bot-8],[ox+170,bot]); return s; }
  var s=half(50,1)+half(300,2)+T(145,170,"V′ = 7.2 V",{c:GR,b:true,s:13})+T(395,170,"V″ = 4.8 V",{c:GR,b:true,s:13})+T(270,198,"V = V′ + V″ = 12 V",{c:RD,b:true,s:14}); return svg(540,212,s); })();
F["elec:e5:e1:q"]=(function(){ var top=60,bot=170; var s=V(70,bot,70,top,"24 V",{lx:-34,ly:0})+wire([70,top],[110,top])+R(110,top,230,top,"6 Ω",{lx:0,ly:-22})+wire([230,top],[330,top])+dot(300,top)+wire([300,top],[300,top+10])+R(300,top+10,300,bot-10,"12 Ω",{lx:30,ly:0})+wire([300,bot-10],[300,bot])+wire([300,top],[420,top])+term(424,top,"a")+wire([70,bot],[420,bot])+term(424,bot,"b")+dot(300,bot)+T(470,115,"Vth, Rth, IN ?",{c:RD,b:true,s:13,a:'middle'}); return svg(540,200,s); })();
F["elec:e5:e1:s"]=(function(){ var s=V(70,170,70,70,"16 V",{lx:-32,ly:0})+wire([70,70],[100,70])+R(100,70,200,70,"4 Ω",{lx:0,ly:-22})+term(206,70,"a")+wire([70,170],[206,170])+term(206,170,"b")+T(110,206,"Thevenin: Vth = 16 V , Rth = 4 Ω",{c:GR,b:true,s:12.5,a:'start'})
   +wire([330,70],[470,70])+wire([330,170],[470,170])+wire([340,70],[340,80])+I(340,80,340,160,"4 A",{lx:-26,ly:0,rev:true})+wire([340,160],[340,170])+wire([420,70],[420,80])+R(420,80,420,160,"4 Ω",{lx:28,ly:0})+wire([420,160],[420,170])+dot(340,70)+dot(420,70)+dot(340,170)+dot(420,170)+term(474,70,"a")+term(474,170,"b")+T(335,206,"Norton: IN = 4 A , RN = 4 Ω",{c:GR,b:true,s:12.5,a:'start'}); return svg(540,222,s); })();
F["elec:e5:p1:q"]=(function(){ var s=V(70,170,70,70,"10 V",{lx:-32,ly:0})+wire([70,70],[100,70])+R(100,70,200,70,"5 Ω",{lx:0,ly:-22})+term(206,70,"a")+wire([70,170],[206,170])+term(206,170,"b")+T(270,120,"→",{s:28,c:MU})+wire([330,70],[470,70])+wire([330,170],[470,170])+wire([340,70],[340,80])+I(340,80,340,160,"IN = ?",{lx:-34,ly:0,rev:true,c:RD})+wire([340,160],[340,170])+wire([420,70],[420,80])+R(420,80,420,160,"5 Ω",{lx:28,ly:0})+wire([420,160],[420,170])+dot(340,70)+dot(420,70)+dot(340,170)+dot(420,170)+term(474,70,"a")+term(474,170,"b"); return svg(540,200,s); })();
/* ---------- e6: AC ---------- */
F["elec:e6:e0:q"]=(function(){ var top=60,bot=170; var s=comp("ACV",70,bot,70,top,"120 V",{lx:-42,ly:0})+T(70,196,"(rms)",{s:11,c:MU})+wire([70,top],[110,top])+R(110,top,200,top,"R = 30 Ω",{lx:0,ly:-22})+comp("L",200,top,310,top,"jXL = j60 Ω",{lx:0,ly:-24})+comp("C",310,top,400,top,"−jXC = −j20 Ω",{lx:0,ly:-24})+wire([400,top],[440,top])+wire([440,top],[440,bot])+wire([70,bot],[440,bot])+arr(452,90,452,140,RD)+T(472,120,"I",{c:RD,b:true,i:true}); return svg(540,200,s); })();
F["elec:e6:e0:s"]=(function(){ var ox=130,oy=170,k=3.4; var s=Ln(ox,oy,ox+175,oy,{c:MU,w:1.4})+Ln(ox,oy,ox,oy-150,{c:MU,w:1.4})+arr(ox,oy,ox+30*k,oy,BL)+arr(ox+30*k,oy,ox+30*k,oy-40*k,RD)+arr(ox,oy,ox+30*k,oy-40*k,GR,2.6)+T(ox+15*k,oy+16,"R = 30 Ω",{c:BL,b:true,s:12.5})+T(ox+30*k+8,oy-20*k,"X = 40 Ω",{a:'start',c:RD,b:true,s:12.5})+T(ox+12,oy-28*k-8,"Z = 50 Ω",{a:'end',c:GR,b:true,s:12.5})+Pt('M'+(ox+36)+' '+oy+' A36 36 0 0 0 '+(ox+36*Math.cos(0.927))+' '+(oy-36*Math.sin(0.927)),{c:MU,w:1.6})+T(ox+56,oy-14,"53.13°",{a:'start',s:12,c:MU})
   +T(400,70,"I = 120/50 = 2.4 A",{b:true,s:13,c:GR})+T(400,96,"P = 172.8 W",{b:true,s:13})+T(400,118,"Q = 230.4 var",{b:true,s:13})+T(400,140,"S = 288 VA",{b:true,s:13})+T(400,162,"pf = 0.6 lag",{b:true,s:13,c:RD}); return svg(540,205,s); })();
F["elec:e6:e1:q"]=(function(){ var top=60,bot=170; var s=V(70,bot,70,top,"16 V",{lx:-34,ly:0})+wire([70,top],[110,top])+R(110,top,230,top,"Rth = 4 Ω",{lx:0,ly:-22})+term(236,top,"a")+wire([240,top],[360,top])+wire([360,top],[360,top+10])+R(360,top+10,360,bot-10,"RL = ?",{lx:34,ly:0,c:RD})+wire([360,bot-10],[360,bot])+wire([70,bot],[360,bot])+term(236,bot,"b")+T(270,198,"Find RL for maximum power transfer",{s:11,c:MU}); return svg(540,205,s); })();
F["elec:e6:e1:s"]=(function(){ var X=function(r){ return 70+r*34; }, Y=function(p){ return 170-p*8; }; var s=Ln(70,170,470,170,{c:MU,w:1.5})+Ln(70,170,70,30,{c:MU,w:1.5})+T(476,176,"RL",{a:'start',i:true})+T(64,28,"P",{a:'end',i:true}); var d='M'; for(var r=0.3;r<=11.5;r+=0.1){ var pw=256*r/Math.pow(4+r,2); d+=(d==='M'?'':' L')+X(r).toFixed(1)+' '+Y(pw).toFixed(1); }
  s+=Pt(d,{c:BL,w:2.6})+Ci(X(4),Y(16),5,{f:RD,c:RD})+Ln(X(4),Y(16),X(4),170,{c:RD,d:"4 4",w:1.4})+Ln(70,Y(16),X(4),Y(16),{c:RD,d:"4 4",w:1.4})+T(X(4)+10,Y(16)-8,"Pmax = 16 W at RL = Rth = 4 Ω",{a:'start',c:RD,b:true,s:12.5})+T(X(4),186,"4",{s:12}); return svg(540,205,s); })();
F["elec:e6:p0:q"]=(function(){ var s=wire([70,60],[110,60])+comp("Z",110,60,240,60,"Zth = 3 + j4 Ω",{lx:0,ly:-24})+term(246,60,"a")+wire([250,60],[330,60])+wire([330,60],[330,70])+comp("Z",330,70,330,160,"ZL = ?",{lx:34,ly:0,c:RD})+wire([330,160],[330,170])+wire([70,170],[330,170])+comp("ACV",70,170,70,60,"Vth",{lx:-30,ly:0})+term(246,170,"b"); return svg(540,205,s); })();
/* ---------- e7: الدوائر المغناطيسية ---------- */
function core(withN){ var s='<rect x="150" y="40" width="240" height="130" fill="#888" fill-opacity="0.16" stroke="currentColor" stroke-width="2.4"/><rect x="195" y="82" width="150" height="46" fill="#fff" stroke="currentColor" stroke-width="2"/>';
  s+=Ci(0,0,0); var coil=''; for(var i=0;i<6;i++) coil+=Pt('M150 '+(62+i*16)+' q-26 8 0 16',{c:BL,w:2.4}); s+=coil+Ln(150,62,100,62,{c:BL,w:2})+Ln(150,158,100,158,{c:BL,w:2});
  s+=Pt('M270 60 A0.1 0.1 0 1 1 270 60',{c:'none'})+arr(240,106,300,106,RD,1.8).replace('<g','<g');
  s=s.replace(arr(240,106,300,106,RD,1.8),'')+'<g>'+arr(205,60,335,60,RD,2.2)+'</g>'+T(270,54,"Φ",{c:RD,b:true,i:true,s:16});
  return s; }
F["elec:e7:e0:q"]=svg(540,210,core()+wire([100,62],[90,62])+T(70,112,"N = 500",{a:'end',c:BL,b:true})+arr(100,170,100,150,GR,2)+T(88,186,"I = 0.5 A",{a:'middle',c:GR,b:true,s:13})+vd(390,40,170,"lm = 0.4 m")+T(270,152,"A = 4 cm², μr = 2000",{s:13,c:MU}));
function vd(x,y1,y2,lab){ return Ln(x+18,y1,x+18,y2,{w:1.3,c:MU})+Ln(x+13,y1,x+23,y1,{w:1.3,c:MU})+Ln(x+13,y2,x+23,y2,{w:1.3,c:MU})+T(x+28,(y1+y2)/2+4,lab,{a:'start',s:12.5}); }
F["elec:e7:e0:s"]=(function(){ var s=""+V(90,170,90,70,"NI",{lx:-24,ly:0,c:BL})+T(60,196,"NI = 250 A·t",{a:"start",c:BL,b:true,s:12.5})+wire([90,70],[170,70])+R(170,70,330,70,"ℛ = 3.98×10⁵",{lx:0,ly:-24,c:RD})+wire([330,70],[400,70])+wire([400,70],[400,170])+wire([90,170],[400,170])+arr(200,102,260,102,GR,2)+T(280,126,"Φ = NI/ℛ = 0.628 mWb",{c:GR,b:true,s:13})+T(280,200,"B = Φ/A = 1.57 T ،  L = N²/ℛ = 0.628 H",{b:true,s:13}); return svg(540,215,s); })();
F["elec:e7:p1:q"]=(function(){ var s=wire([100,100],[140,100]); var d='M140 100'; for(var i=0;i<5;i++) d+=' A12 12 0 0 1 '+(140+24*(i+1))+' 100'; s+=Pt(d,{c:BL,w:2.6})+wire([260,100],[320,100])+arr(150,76,230,76,GR,2)+T(190,66,"I = 2 A",{c:GR,b:true})+T(200,130,"N = 200 ،  L = 0.1 H",{b:true,s:13})+T(200,156,"W = ½ L I² = ?",{c:RD,b:true,s:13}); return svg(540,185,s); })();
/* ---------- e8: المحوّل ---------- */
function xfmr(lab1,lab2,load){ var s='';
  for(var i=0;i<5;i++) s+=Pt('M200 '+(60+i*22)+' q-26 11 0 22',{c:BL,w:2.4});
  for(var j=0;j<5;j++) s+=Pt('M268 '+(60+j*22)+' q26 11 0 22',{c:RD,w:2.4});
  s+=Ln(228,52,228,172,{w:2.4})+Ln(240,52,240,172,{w:2.4})
   +wire([200,60],[120,60])+wire([200,170],[120,170])+comp("ACV",120,170,120,60,"",{})+T(150,38,lab1,{c:BL,b:true,s:13,a:'middle'})
   +wire([268,60],[350,60])+wire([268,170],[350,170])+wire([350,60],[350,70])+comp("Z",350,70,350,160,load,{lx:44,ly:0})+wire([350,160],[350,170])+T(310,38,lab2,{c:RD,b:true,s:13,a:'middle'}); return s; }
F["elec:e8:e0:q"]=svg(540,205,xfmr("2400 V","240 V","Load (0.8 pf)")+T(234,196,"10 kVA ، Pcu = 200 W ، Pcore = 100 W",{s:12.5,c:MU}));
F["elec:e8:e0:s"]=svg(540,215,xfmr("I1 = 4.17 A","I2 = 41.7 A","η = 96.4 %")+T(234,196,"η = 8 kW / (8 + 0.2 + 0.1) kW",{s:12.5,c:GR,b:true}));
F["elec:e8:p0:q"]=svg(540,210,xfmr("N1 = 1000","N2 = 100","10 Ω")+T(234,198,"Z in = 10 × (N1/N2)² = ?",{s:13,c:RD,b:true}));
/* ---------- e9: آلات التيار المستمر ---------- */
F["elec:e9:e0:q"]=(function(){ var top=50,bot=170; var s=V(70,bot,70,top,"240 V",{lx:-36,ly:0})+wire([70,top],[400,top])+wire([70,bot],[400,bot])
  +wire([170,top],[170,top+10])+R(170,top+10,170,95,"Ra = 0.5 Ω",{lx:48,ly:0})+V(170,95,170,bot-10,"Ea",{lx:-22,ly:0,pol:1})+wire([170,bot-10],[170,bot])
  +wire([300,top],[300,top+10])+comp("L",300,top+10,300,bot-10,"Field",{lx:34,ly:0})+wire([300,bot-10],[300,bot])+dot(170,top)+dot(300,top)+dot(170,bot)+dot(300,bot)
  +arr(120,40,160,40,RD,2)+T(140,30,"Ia = 40 A",{c:RD,b:true,s:13})+T(230,112,"M",{s:20,b:true,c:MU})+T(370,112,"1200 rpm",{a:'start',s:13,c:MU}); return svg(540,205,s); })();
F["elec:e9:p0:q"]=(function(){ var top=50,bot=170; var s=wire([170,top],[400,top])+wire([170,bot],[400,bot])+wire([170,top],[170,top+10])+R(170,top+10,170,95,"Ra = 0.2 Ω",{lx:-50,ly:0})+V(170,95,170,bot-10,"Eg = ?",{lx:-48,ly:0,pol:1,c:RD})+wire([170,bot-10],[170,bot])+wire([400,top],[400,top+10])+comp("Z",400,top+10,400,bot-10,"Load",{lx:30,ly:0})+wire([400,bot-10],[400,bot])+arr(240,38,290,38,RD,2)+T(266,28,"Ia = 50 A",{c:RD,b:true,s:13})+arr(462,80,462,140,GR,2)+T(500,114,"200 V",{c:GR,b:true,s:13}); return svg(540,200,s); })();
/* ---------- e10: ثلاثي الأطوار ---------- */
F["elec:e10:e0:q"]=(function(){ var cx=330,cy=120, s=comp("Z",cx,cy,cx,40,"Z = 8 + j6 Ω",{lx:78,ly:0,s:12.5})+comp("Z",cx,cy,250,190,"Z = 8 + j6 Ω",{lx:-86,ly:6,s:12.5})+comp("Z",cx,cy,410,190,"Z = 8 + j6 Ω",{lx:86,ly:6,s:12.5});
  s+=dot(cx,cy)+T(cx+16,cy+4,"N",{i:true,s:13,b:true})+T(cx,28,"A",{i:true,b:true})+T(240,206,"B",{i:true,b:true})+T(420,206,"C",{i:true,b:true})+T(90,86,"VL = 400 V",{c:BL,b:true,s:14})+T(90,112,"3-phase, 3-wire, Y load",{s:12,c:MU})+T(90,138,"Vp = 400/√3 = 230.9 V",{c:GR,b:true,s:12.5}); return svg(540,215,s); })();
F["elec:e10:p0:q"]=(function(){ var s=wire([270,40],[130,170])+wire([130,170],[410,170])+wire([410,170],[270,40]); s=comp("Z",270,40,130,170,"Zφ",{lx:-26,ly:-8})+comp("Z",130,170,410,170,"Zφ",{lx:0,ly:26,side:-1})+comp("Z",410,170,270,40,"Zφ",{lx:30,ly:-8})+dot(270,40)+dot(130,170)+dot(410,170)+T(270,26,"A",{i:true,b:true})+T(112,186,"B",{i:true,b:true})+T(428,186,"C",{i:true,b:true})+T(455,100,"Iφ = 10 A",{c:RD,b:true,s:13})+T(455,120,"(per phase)",{s:12,c:MU})+T(110,50,"VL = 380 V",{c:BL,b:true,s:13,a:'middle'})+T(270,120,"IL = ?",{c:RD,b:true,s:14}); return svg(540,205,s); })();
})();
