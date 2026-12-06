/* رسومات توضيحية (SVG) لمادة Mechanics of Materials: الأسئلة والحلول.
   المفتاح: mom:<topic>:<e|p><index>:<q|s>  (q = رسمة السؤال، s = رسمة الحل) */
(function(){
"use strict";
var F=window.FIGS=window.FIGS||{};
var BL="#1565c0", RD="#c62828", GR="#2e7d32", MU="#8a96a3";
function svg(w,h,inner){ return '<svg class="fg" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia,\'Times New Roman\',serif" font-size="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'; }
function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" fill="'+(o.c||'currentColor')+'" stroke="none" text-anchor="'+(o.a||'middle')+'" font-size="'+(o.s||14)+'"'+(o.i===false?'':' font-style="italic"')+(o.b?' font-weight="700"':'')+'>'+s+'</text>'; }
function L(x1,y1,x2,y2,o){ o=o||{}; return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>'; }
function R(x,y,w,h,o){ o=o||{}; return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(o.f||'none')+'" fill-opacity="'+(o.fo!=null?o.fo:0.12)+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.r?' rx="'+o.r+'"':'')+'/>'; }
function C(x,y,r,o){ o=o||{}; return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(o.f||'none')+'" fill-opacity="'+(o.fo!=null?o.fo:(r<=6?1:0.12))+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>'; }
function P(d,o){ o=o||{}; return '<path d="'+d+'" fill="'+(o.f||'none')+'" stroke="'+(o.c||'currentColor')+'" stroke-width="'+(o.w||2)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+(o.op?' fill-opacity="'+o.op+'"':'')+'/>'; }
function arrow(x1,y1,x2,y2,c,w){ c=c||BL; var a=Math.atan2(y2-y1,x2-x1), s=9; var p1=[x2-s*Math.cos(a-0.45),y2-s*Math.sin(a-0.45)], p2=[x2-s*Math.cos(a+0.45),y2-s*Math.sin(a+0.45)];
  return '<g stroke="'+c+'" fill="'+c+'" stroke-width="'+(w||2.4)+'"><line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-5*Math.cos(a))+'" y2="'+(y2-5*Math.sin(a))+'" fill="none"/><polygon points="'+x2+','+y2+' '+p1[0]+','+p1[1]+' '+p2[0]+','+p2[1]+'" stroke="none"/></g>'; }
function pin(x,y){ return P('M'+x+' '+y+' L'+(x-13)+' '+(y+22)+' L'+(x+13)+' '+(y+22)+' Z')+L(x-20,y+22,x+20,y+22)+hatch(x-20,x+20,y+22); }
function roller(x,y){ return P('M'+x+' '+y+' L'+(x-12)+' '+(y+18)+' L'+(x+12)+' '+(y+18)+' Z')+C(x-6,y+23,4)+C(x+6,y+23,4)+L(x-20,y+28,x+20,y+28)+hatch(x-20,x+20,y+28); }
function hatch(x1,x2,y){ var s=''; for(var x=x1+4;x<=x2;x+=8) s+=L(x,y,x-6,y+8,{w:1.2}); return s; }
function wall(x,y1,y2,right){ var s=L(x,y1,x,y2,{w:3}); for(var y=y1+4;y<=y2;y+=8) s+=L(x,y,x+(right?8:-8),y+6,{w:1.2}); return s; }
function dim(x1,x2,y,label){ return L(x1,y,x2,y,{w:1.3,c:MU})+L(x1,y-5,x1,y+5,{w:1.3,c:MU})+L(x2,y-5,x2,y+5,{w:1.3,c:MU})+T((x1+x2)/2,y-6,label,{s:13,i:false}); }
function vdim(x,y1,y2,label,left){ return L(x,y1,x,y2,{w:1.3,c:MU})+L(x-5,y1,x+5,y1,{w:1.3,c:MU})+L(x-5,y2,x+5,y2,{w:1.3,c:MU})+T(left?x-8:x+8,(y1+y2)/2+4,label,{s:13,i:false,a:left?'end':'start'}); }
function curved(cx,cy,r,a0,a1,c,label){ var x0=cx+r*Math.cos(a0), y0=cy+r*Math.sin(a0), x1=cx+r*Math.cos(a1), y1=cy+r*Math.sin(a1); var big=Math.abs(a1-a0)>Math.PI?1:0, sw=a1>a0?1:0;
  var a=a1+(sw?Math.PI/2:-Math.PI/2), hx=9;
  return '<g><path d="M'+x0+' '+y0+' A'+r+' '+r+' 0 '+big+' '+sw+' '+x1+' '+y1+'" fill="none" stroke="'+c+'" stroke-width="2.4"/>'+arrow(x1-6*Math.cos(a),y1-6*Math.sin(a),x1+2*Math.cos(a),y1+2*Math.sin(a),c,2.4)+'</g>'; }

/* ---------- عارضة مع أحمال ---------- */
var X0=60, X1=480, YB=90;
function beamBase(Lm,sup,opts){ opts=opts||{}; var s=L(X0,YB,X1,YB,{w:5});
  if(sup==="ss") s+=pin(X0,YB+2)+roller(X1,YB+2); else if(sup==="cant") s+=wall(X0,YB-26,YB+26); return s; }
function xm(Lm,x){ return X0+(X1-X0)*x/Lm; }
function pointLoad(Lm,x,lab){ var px=xm(Lm,x); return arrow(px,YB-58,px,YB-4,BL)+T(px,YB-64,lab,{c:BL,i:false,b:true}); }
function udl(Lm,xa,xb,lab){ var a=xm(Lm,xa), b=xm(Lm,xb), s=L(a,YB-40,b,YB-40,{c:BL,w:2.4}); for(var x=a;x<=b+0.1;x+=(b-a)/10) s+=arrow(x,YB-40,x,YB-5,BL,1.8); return s+T((a+b)/2,YB-48,lab,{c:BL,i:false,b:true}); }
function beamFig(Lm,sup,loads,dims,extra){ return svg(540,175,beamBase(Lm,sup)+loads+dims+(extra||'')); }
/* مخطط (V أو M) */
function plot(w,h,yTop,pts,xsTotal,ymax,color,label,marks){ var x0=X0,x1=X1, y0=yTop+h/2, k=(h/2-6)/ymax, d='M'+x0+' '+y0;
  pts.forEach(function(p){ d+=' L'+(x0+(x1-x0)*p[0]/xsTotal).toFixed(1)+' '+(y0-p[1]*k).toFixed(1); }); d+=' L'+x1+' '+y0+' Z';
  var s=P(d,{c:color,f:color,op:0.16,w:2.2})+L(x0-6,y0,x1+6,y0,{w:1.3,c:MU})+T(20,y0+4,label,{a:'middle',b:true,i:false,c:color});
  (marks||[]).forEach(function(m){ var px=x0+(x1-x0)*m[0]/xsTotal, py=y0-m[1]*k; s+=C(px,py,3.2,{f:color,c:color,w:1})+T(px+(m[3]||0),py+(m[1]>=0?-8:18),m[2],{s:12.5,c:color,i:false,b:true}); }); return s; }
function ssPlots(Lm,V,Mk,Vmax,Mmax,Vmarks,Mmarks,hh){ hh=hh||110; var n=200, vp=[], mp=[]; for(var i=0;i<=n;i++){ var x=Lm*i/n; vp.push([x,V(x)]); mp.push([x,Mk(x)]); }
  return svg(540,2*hh+30,plot(540,hh,8,vp,Lm,Vmax,GR,'V',Vmarks)+plot(540,hh,hh+20,mp,Lm,Mmax,RD,'M',Mmarks)); }

/* ---------- المواضيع ---------- */
// w1: Loading diagrams
F["mom:w1:e0:q"]=beamFig(6,"ss",pointLoad(6,2,"12 kN"),dim(X0,xm(6,2),YB+58,"2 m")+dim(xm(6,2),X1,YB+58,"4 m")+T(X0,YB+50,"A",{a:'middle'})+T(X1,YB+50,"B",{a:'middle'}));
F["mom:w1:e0:s"]=ssPlots(6,function(x){ return x<2?8:-4; },function(x){ return x<=2?8*x:8*x-12*(x-2); },9,18,[[0.02,8,"+8"],[2.02,-4,"−4",14]],[[2,16,"16 kN·m"]]);
F["mom:w1:e1:q"]=beamFig(6,"ss",udl(6,0,6,"w = 5 kN/m"),dim(X0,X1,YB+58,"6 m")+T(X0,YB+50,"A")+T(X1,YB+50,"B"));
F["mom:w1:e1:s"]=ssPlots(6,function(x){ return 15-5*x; },function(x){ return 15*x-2.5*x*x; },16,24,[[0.02,15,"+15"],[5.95,-15,"−15",-12]],[[3,22.5,"22.5 kN·m"]]);
F["mom:w1:p0:q"]=svg(540,175,beamBase(2,"cant")+pointLoad(2,2,"4 kN")+dim(X0,X1,YB+58,"2 m"));
// w2: Bending & shear stress
F["mom:w2:e0:q"]=svg(540,230,R(200,30,100,150,{w:2.6,f:BL})+'<rect x="200" y="30" width="100" height="150" fill="'+BL+'" fill-opacity="0.12" stroke="none"/>'+L(200,105,300,105,{d:"6 5",c:MU,w:1.4})+T(250,26,"b = 100 mm",{i:false,s:13})+vdim(318,30,180,"h = 200 mm")+T(250,205,"M = 16 kN·m ،  V = 8 kN",{i:false,c:BL,b:true})+T(250,222,"(rectangular section)",{i:false,s:12,c:MU}));
F["mom:w2:e0:s"]=svg(540,250,
  R(70,30,60,160,{w:2.4})+L(70,110,130,110,{d:"5 4",c:MU,w:1.3})+T(100,22,"Section",{i:false,s:12,c:MU})
  +L(250,30,250,190,{w:1.6,c:MU})+P("M250 30 L330 30 L250 110 L170 190 L250 190",{c:RD,f:RD,op:0.14})+T(340,38,"+σmax",{c:RD,s:13,a:'start',i:false,b:true})+T(160,200,"−σmax",{c:RD,s:13,i:false,a:'end',b:true})+T(250,22,"bending σ = 24 MPa",{c:RD,i:false,s:12})
  +L(420,30,420,190,{w:1.6,c:MU})+P("M420 30 Q500 110 420 190 Z",{c:GR,f:GR,op:0.16})+T(470,22,"shear τmax = 0.6 MPa",{c:GR,i:false,s:12})+T(470,206,"(at neutral axis)",{c:GR,i:false,s:11}));
F["mom:w2:p1:q"]=svg(540,200,C(270,100,70,{w:2.6,f:BL})+'<circle cx="270" cy="100" r="70" fill="'+BL+'" fill-opacity="0.1" stroke="none"/>'+L(200,100,340,100,{d:"6 5",c:MU,w:1.4})+L(270,100,340,100,{c:RD,w:1.6})+T(305,92,"d/2",{i:false,s:12,c:RD})+T(270,185,"d = 60 mm ،  M = 1 kN·m",{i:false,c:BL,b:true}));
// w3: Torsion
function shaft(lbl,dlab){ return L(80,90,420,90,{w:3})+'<g stroke-width="2.6"><rect x="80" y="60" width="340" height="60" fill="'+BL+'" fill-opacity="0.1"/></g>'+C(80,90,0)+'<ellipse cx="80" cy="90" rx="10" ry="30" fill="none"/><ellipse cx="420" cy="90" rx="10" ry="30" fill="none"/>'+wall(60,40,140,false)+dim(80,420,166,lbl)+T(250,84,dlab,{i:false,s:13}); }
F["mom:w3:e0:q"]=svg(540,185,shaft("L = 1 m","d = 40 mm")+curved(430,90,42,-1.1,1.1,RD)+T(470,38,"T = 500 N·m",{c:RD,b:true,i:false,s:13,a:'middle'}));
F["mom:w3:e0:s"]=svg(540,230,'<ellipse cx="120" cy="110" rx="70" ry="70" fill="'+BL+'" fill-opacity="0.08" stroke="currentColor" stroke-width="2.6"/>'+L(120,110,190,110,{c:RD,w:2.2})+arrow(190,110,190,60,RD)+T(120,108,"O",{s:12})+T(228,104,"d/2 = 20 mm",{i:false,s:12,c:RD,a:'start'})+T(120,200,"Section",{i:false,s:12,c:MU})
  +L(300,110,430,110,{w:1.6,c:MU})+P("M300 110 L430 40 L430 110 Z",{c:RD,f:RD,op:0.16})+T(300,128,"0",{s:12,i:false})+T(430,128,"τmax = 39.8 MPa",{c:RD,s:12,i:false,b:true,a:'end'})+T(365,28,"τ varies linearly with r",{i:false,s:12,c:MU}));
F["mom:w3:p0:q"]=svg(540,215,L(110,110,430,110,{w:4})+C(240,110,64,{w:2.6,f:BL})+'<circle cx="240" cy="110" r="64" fill="'+BL+'" fill-opacity="0.08" stroke="none"/>'+C(240,110,5,{f:'currentColor'})+L(240,110,240,176,{c:MU,w:1.3,d:"4 3"})+T(256,152,"D = 500 mm",{a:'start',i:false,s:12})+arrow(180,174,180,208,RD)+T(168,196,"T₁ = 10 kN",{a:'end',i:false,c:RD,b:true,s:13})+arrow(300,174,300,196,RD)+T(312,192,"T₂ = 3 kN",{a:'start',i:false,c:RD,b:true,s:13})+L(180,110,180,174,{c:BL,w:2})+L(300,110,300,174,{c:BL,w:2})+T(440,94,"1000 rpm",{i:false,s:13,a:'start'}));
// w4: stress element + Mohr
function element(sx,sy,tau,ox,oy,s){ s=s||34; var x0=ox-s,y0=oy-s,w=2*s; var o=R(x0,y0,w,w,{w:2.4,f:BL});
  o+='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+w+'" fill="'+BL+'" fill-opacity="0.1" stroke="none"/>';
  if(sx!=null){ o+=arrow(x0+w,oy,x0+w+44,oy,RD)+arrow(x0,oy,x0-44,oy,RD)+T(x0+w+48,oy+4,sx,{a:'start',c:RD,i:false,b:true,s:13})+T(x0-48,oy+4,sx,{a:'end',c:RD,i:false,b:true,s:13}); }
  if(sy!=null){ o+=arrow(ox,y0,ox,y0-40,RD)+arrow(ox,y0+w,ox,y0+w+40,RD)+T(ox+8,y0-42,sy,{a:'start',c:RD,i:false,b:true,s:13})+T(ox+8,y0+w+52,sy,{a:'start',c:RD,i:false,b:true,s:13}); }
  if(tau){ o+=arrow(x0+w+6,y0+10,x0+w+6,y0+w-10,GR,2)+arrow(x0-6,y0+w-10,x0-6,y0+10,GR,2)+arrow(x0+10,y0-6,x0+w-10,y0-6,GR,2)+arrow(x0+w-10,y0+w+6,x0+10,y0+w+6,GR,2)+T(x0+w+14,y0+w+16,tau,{a:'start',c:GR,i:false,b:true,s:12.5}); } return o; }
F["mom:w4:e0:q"]=svg(540,230,element("80 MPa","20 MPa","30 MPa",270,115,34));
F["mom:w4:e0:s"]=(function(){ var cx=270, cy=150, k=2.9, c=50, R_=42.43, o=L(40,cy,500,cy,{w:1.4,c:MU})+L(cx-c*k+15,cy-95,cx-c*k+15,cy+95,{w:1.4,c:MU})+T(500,cy+18,"σ",{a:'end'})+T(cx-c*k+25,cy-88,"τ",{a:'start'});
  var px=function(s){ return cx+(s-c)*k; };
  o+=C(px(50),cy,R_*k,{c:BL,w:2.4,f:BL})+'<circle cx="'+px(50)+'" cy="'+cy+'" r="'+(R_*k)+'" fill="'+BL+'" fill-opacity="0.1" stroke="none"/>';
  var A=[px(80),cy-30*k], Bp=[px(20),cy+30*k]; o+=L(A[0],A[1],Bp[0],Bp[1],{c:MU,w:1.6,d:"5 4"})+C(A[0],A[1],4.5,{f:RD,c:RD})+C(Bp[0],Bp[1],4.5,{f:RD,c:RD})+T(A[0]+8,A[1]-6,"X (80, 30)",{a:'start',i:false,s:12})+T(Bp[0]-8,Bp[1]+16,"Y (20, −30)",{a:'end',i:false,s:12});
  o+=C(px(92.43),cy,4.5,{f:GR,c:GR})+C(px(7.57),cy,4.5,{f:GR,c:GR})+T(px(92.43)+4,cy+18,"σ1 = 92.43",{a:'start',c:GR,i:false,b:true,s:12.5})+T(px(7.57)-4,cy+18,"σ2 = 7.57",{a:'end',c:GR,i:false,b:true,s:12.5});
  o+=C(px(50),cy-R_*k,4,{f:RD,c:RD})+T(px(50)+8,cy-R_*k-6,"τmax = 42.43",{a:'start',c:RD,i:false,b:true,s:12.5})+C(px(50),cy,3,{f:'currentColor'})+T(px(50),cy+16,"C (50)",{i:false,s:12})+L(px(50),cy,A[0],A[1],{c:BL,w:2});
  o+=P("M"+(px(50)+36)+" "+cy+" A36 36 0 0 0 "+(px(50)+36*Math.cos(0.785))+" "+(cy-36*Math.sin(0.785)),{c:RD,w:1.6})+T(px(50)+44,cy-14,"2θp = 45°",{a:'start',c:RD,i:false,s:12}); return svg(540,290,o); })();
F["mom:w4:p0:q"]=svg(540,230,element(null,null,"τ = 40 MPa",270,115,34)+T(270,215,"shaft in pure torsion",{i:false,s:12,c:MU}));
// w5: Goodman
F["mom:w5:e1:q"]=(function(){ var o=L(70,190,70,30,{w:1.6,c:MU})+L(70,190,490,190,{w:1.6,c:MU})+T(70,22,"σ",{a:'middle'})+T(478,186,"t",{a:'end'});
  var y=function(s){ return 120-s*0.45; }; o+=L(70,y(0),490,y(0),{d:"4 4",c:MU,w:1})+T(60,y(0)+4,"0",{a:'end',i:false,s:12});
  var d='M70 '+y(-50)+' '; for(var i=0;i<=210;i++){ var t=i/210*Math.PI*4; var s=75+125*Math.sin(t); d+='L'+(70+i*2)+' '+y(s)+' '; } o+=P(d.replace('M70 '+y(-50)+' L','M'),{c:BL,w:2.4});
  o+=L(70,y(200),490,y(200),{d:"3 4",c:RD,w:1.2})+T(494,y(200)+4,"σmax = 200",{a:'start',c:RD,i:false,s:12,b:true})+L(70,y(-50),490,y(-50),{d:"3 4",c:RD,w:1.2})+T(494,y(-50)+4,"σmin = −50",{a:'start',c:RD,i:false,s:12,b:true}); return svg(560,215,o); })();
F["mom:w5:e1:s"]=(function(){ var X=function(s){ return 90+s*0.7; }, Y=function(s){ return 190-s*0.7; }; var o=L(90,190,480,190,{w:1.6,c:MU})+L(90,190,90,40,{w:1.6,c:MU})+T(486,194,"σm",{a:'start'})+T(80,36,"σa",{a:'end'})
  +L(X(500),Y(0),X(0),Y(200),{c:RD,w:2.4})+T(X(500),Y(0)+16,"Su = 500",{c:RD,i:false,s:12,b:true})+T(X(0)-6,Y(200)+4,"Se = 200",{a:'end',c:RD,i:false,s:12,b:true})
  +C(X(75),Y(125),5,{f:BL,c:BL})+T(X(75)+10,Y(125)-6,"(σm, σa) = (75, 125)",{a:'start',c:BL,i:false,s:12,b:true})+L(X(0),Y(0),X(75*1.29),Y(125*1.29),{c:GR,w:1.6,d:"5 4"})+T(X(75*1.29)+10,Y(125*1.29)+34,"n = 1.29 (safe)",{a:'start',c:GR,i:false,s:12.5,b:true})+T(300,60,"Goodman line",{c:RD,i:false,s:12}); return svg(560,215,o); })();
// w6: Pulley / belt
F["mom:w6:e0:q"]=svg(540,210,L(70,110,470,110,{w:4})+C(270,110,66,{w:2.6,f:BL})+'<circle cx="270" cy="110" r="66" fill="'+BL+'" fill-opacity="0.08" stroke="none"/>'+C(270,110,5,{f:'currentColor'})+L(270,110,336,110,{c:MU,w:1.3,d:"4 3"})+T(303,102,"r = 0.25 m",{i:false,s:12})+arrow(204,176,204,206,RD)+T(196,200,"T₁",{a:'end',c:RD,b:true})+arrow(336,176,336,196,RD)+T(344,196,"T₂",{a:'start',c:RD,b:true})+L(204,110,204,176,{c:BL})+L(336,110,336,176,{c:BL})+T(470,94,"20 kW ، 1000 rpm",{a:'end',i:false,s:12.5})+T(270,30,"μ = 0.3 ،  θ = π",{i:false,s:13,c:BL,b:true}));
// w7: Deflection
function defl(Lm,sup,loads,curve,label,dims){ return svg(540,205,beamBase(Lm,sup)+loads+curve+(label||'')+(dims||'')); }
F["mom:w7:e0:q"]=defl(2,"cant",pointLoad(2,2,"3 kN"),P("M"+X0+" "+YB+" Q"+(X0+250)+" "+YB+" "+X1+" "+(YB+46),{c:RD,w:2.2,d:"6 4"}),T(X1-6,YB+70,"δ = ?",{a:'end',c:RD,b:true,i:false})+vdim(X1+14,YB,YB+46,'',false),dim(X0,X1,YB+96,"L = 2 m")+T(270,24,"E = 200 GPa ،  I = 8×10⁻⁶ m⁴",{i:false,s:12.5,c:MU}));
F["mom:w7:e0:s"]=defl(2,"cant","",P("M"+X0+" "+YB+" Q"+(X0+250)+" "+YB+" "+X1+" "+(YB+46),{c:RD,w:2.6}),T(X1-6,YB+70,"δ = PL³/3EI = 5 mm",{a:'end',c:RD,b:true,i:false,s:13})+vdim(X1+14,YB,YB+46,'',false),"");
F["mom:w7:e1:q"]=defl(4,"ss",udl(4,0,4,"w = 10 kN/m"),P("M"+X0+" "+YB+" Q"+((X0+X1)/2)+" "+(YB+52)+" "+X1+" "+YB,{c:RD,w:2.2,d:"6 4"}),T((X0+X1)/2,YB+80,"δmax = ?",{c:RD,b:true,i:false}),dim(X0,X1,YB+104,"L = 4 m")+T(270,22,"E = 200 GPa ،  I = 10⁻⁴ m⁴",{i:false,s:12.5,c:MU}));
F["mom:w7:e1:s"]=defl(4,"ss","",P("M"+X0+" "+YB+" Q"+((X0+X1)/2)+" "+(YB+52)+" "+X1+" "+YB,{c:RD,w:2.6}),T((X0+X1)/2,YB+80,"δmax = 5wL⁴/384EI = 1.67 mm (at midspan)",{c:RD,b:true,i:false,s:13}),"");
F["mom:w7:p0:q"]=defl(4,"ss",pointLoad(4,2,"P"),P("M"+X0+" "+YB+" Q"+((X0+X1)/2)+" "+(YB+52)+" "+X1+" "+YB,{c:RD,w:2.2,d:"6 4"}),T((X0+X1)/2,YB+80,"δmax = ?",{c:RD,b:true,i:false}),dim(X0,xm(4,2),YB+104,"L/2")+dim(xm(4,2),X1,YB+104,"L/2"));
// w8: Columns
function colFig(x,top,hh,kind,lab){ var b=top+hh, o=''; var w=36;
  if(kind==="pp"){ o+=P("M"+x+" "+top+" L"+x+" "+b,{w:3.4})+pin(x,b)+'<g transform="translate(0,-22)">'+P("M"+(x-11)+" "+(top+22)+" L"+(x+11)+" "+(top+22)+" L"+x+" "+top+" Z")+'</g>'; }
  if(kind==="ff"){ o+=P("M"+x+" "+(top)+" L"+x+" "+b,{w:3.4})+wall(x-18,b,b,false)+L(x-20,b,x+20,b,{w:3})+hatch(x-20,x+20,b)+'<g>'+C(x,top,0)+'</g>'; }
  if(kind==="fp"){ o+=P("M"+x+" "+top+" L"+x+" "+b,{w:3.4})+L(x-20,b,x+20,b,{w:3})+hatch(x-20,x+20,b); }
  if(kind==="fx"){ o+=P("M"+x+" "+top+" L"+x+" "+b,{w:3.4})+L(x-20,b,x+20,b,{w:3})+hatch(x-20,x+20,b)+L(x-20,top,x+20,top,{w:3}); }
  return o+arrow(x,top-26,x,top-3,BL,2.2)+T(x,top-32,'P',{c:BL,b:true})+T(x,b+52,lab,{i:false,s:12.5}); }
F["mom:w8:e0:q"]=svg(540,235,P("M270 50 L270 170",{w:4})+P("M258 195 L270 172 L282 195 Z")+L(254,195,286,195)+hatch(254,286,195)+P("M258 50 L270 28 L282 50 Z")+arrow(270,6,270,26,BL,2.2)+T(284,20,"P",{a:'start',c:BL,b:true})+vdim(330,50,172,"L = 2 m")+T(180,120,"d = 50 mm",{i:false,s:13,a:'end'})+T(270,222,"Pinned–pinned steel column",{i:false,s:12,c:MU}));
F["mom:w8:p0:q"]=svg(560,250,colFig(70,60,110,"pp","pinned–pinned  Le = L")+colFig(210,60,110,"fp","fixed–free  Le = 2L")+colFig(350,60,110,"fp","fixed–pinned  Le = 0.7L")+colFig(490,60,110,"fx","fixed–fixed  Le = 0.5L")+T(280,18,"Pcr = π²EI / Le²",{i:false,b:true,c:RD,s:14}));
// w9: Pressure vessels
F["mom:w9:e0:q"]=svg(540,215,'<rect x="110" y="55" width="300" height="100" rx="46" fill="'+BL+'" fill-opacity="0.1" stroke="currentColor" stroke-width="2.6"/>'+vdim(70,55,155,"D = 1 m",true)+T(260,110,"p = 2 MPa",{c:RD,b:true,i:false,s:14})+L(190,55,190,45,{w:0})+T(260,45,"thin wall, t = 10 mm",{i:false,s:12.5,c:MU})+arrow(190,100,190,70,RD,1.8)+arrow(330,100,330,70,RD,1.8)+arrow(190,100,190,140,RD,1.8)+arrow(330,100,330,140,RD,1.8));
F["mom:w9:e0:s"]=svg(540,240,element("σL = 50 MPa","σh = 100 MPa",null,270,110,32)+T(270,222,"σh = pD/2t = 100 MPa ،  σL = pD/4t = 50 MPa",{i:false,s:13,b:true,c:RD}));
F["mom:w9:e1:q"]=svg(540,262,C(270,115,90,{w:2.6,f:BL})+'<circle cx="270" cy="115" r="90" fill="'+BL+'" fill-opacity="0.1" stroke="none"/>'+C(270,115,45,{w:2.6,f:'var(--paper,#fff)'})+'<circle cx="270" cy="115" r="45" fill="#fff" fill-opacity="0.9" stroke="currentColor" stroke-width="2.6"/>'+L(270,115,360,115,{c:RD,w:1.6})+L(270,115,315,115,{c:GR,w:1.6})+T(292,110,"ri",{i:false,s:12,c:GR,a:'middle'})+T(338,110,"ro",{i:false,s:12,c:RD,a:'middle'})+T(270,230,"pi = 100 MPa",{i:false,s:13,c:RD,b:true})+T(270,250,"Thick cylinder cross-section (po = 0)",{i:false,s:12,c:MU})+arrow(270,92,270,70,RD,1.6)+arrow(270,138,270,160,RD,1.6));
F["mom:w9:e1:s"]=(function(){ var o=L(80,200,480,200,{w:1.6,c:MU})+L(80,30,80,210,{w:1.6,c:MU})+T(486,204,"r",{a:'start'})+T(80,24,"σ",{a:'end'});
  var X=function(r){ return 80+(r-50)*8; }, Y=function(s){ return 150-s*0.52; };
  var ri=50,ro=100,pi=100,A=pi*ri*ri/(ro*ro-ri*ri), B=A*ro*ro;
  function th(r){ return A+B/(r*r); } function rr(r){ return A-B/(r*r); }
  var d1='M',d2='M'; for(var r=50;r<=100;r+=1){ d1+=(r===50?'':' L')+X(r)+' '+Y(th(r)); d2+=(r===50?'':' L')+X(r)+' '+Y(rr(r)); }
  o+=L(80,Y(0),480,Y(0),{d:"4 4",c:MU,w:1})+P(d1,{c:RD,w:2.6})+P(d2,{c:BL,w:2.6})+T(X(50)+8,Y(166.7)-6,"σθ = 166.7 (at ri)",{a:'start',c:RD,i:false,s:12,b:true})+T(X(100)-4,Y(66.7)-8,"66.7",{a:'end',c:RD,i:false,s:12,b:true})+T(X(50)+52,Y(-100)+14,"σr = −100",{a:'start',c:BL,i:false,s:12,b:true})+T(X(100)-4,Y(0)-8,"0",{a:'end',c:BL,i:false,s:12,b:true})+L(X(50),200,X(50),204,{})+T(X(50),218,"50",{i:false,s:12})+T(X(100),218,"100",{i:false,s:12});
  return svg(560,230,o); })();
F["mom:w9:p0:q"]=svg(540,215,C(270,110,78,{w:2.6,f:BL})+'<circle cx="270" cy="110" r="78" fill="'+BL+'" fill-opacity="0.1" stroke="none"/>'+L(270,110,348,110,{c:RD,w:1.6})+T(309,102,"r = 0.5 m",{i:false,s:12,c:RD})+T(262,150,"p = 1 MPa",{c:RD,b:true,i:false,s:13})+T(270,205,"Thin spherical shell, t = 5 mm",{i:false,s:12,c:MU}));
// w10: Thermal
function thermalFig(lab){ return svg(540,190,wall(70,40,150,false)+wall(470,40,150,true)+'<rect x="70" y="80" width="400" height="30" fill="'+RD+'" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6"/>'+dim(70,470,150,lab)+T(270,98,"ΔT = "+(lab.indexOf("1 m")>=0?"50":"40")+" °C",{c:RD,b:true,i:false,s:14})+arrow(150,70,150,50,RD,1.6)+arrow(390,70,390,50,RD,1.6)+T(270,60,"heating",{i:false,s:12,c:RD})+T(270,176,"Both ends fixed: expansion prevented ⇒ compressive stress",{i:false,s:12,c:MU})); }
F["mom:w10:e0:q"]=thermalFig("L = 1 m");
F["mom:w10:p0:q"]=thermalFig("L");
})();
