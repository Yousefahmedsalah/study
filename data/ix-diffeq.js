/* رسومات تفاعلية لمادة المعادلات التفاضلية والتحليل العددي — PHM213s (d1..d14) */
(function(){
"use strict";
var VIZ = window.IXVIZ = window.IXVIZ || {};
function f1(n){ return (Math.round(n*10)/10).toFixed(1); }
function f2(n){ return (Math.round(n*100)/100).toFixed(2); }
function f4(n){ return (Math.round(n*10000)/10000).toFixed(4); }
function clamp(x,a,b){ return Math.max(a, Math.min(b, x)); }

/* 1. d1/d2: Interactive Slope Field & Integral Curves */
VIZ["de-slope"] = function(host){
  var odes = [
    {ar:"منفصلة: y' = −0.5·x·y", fn:function(x,y){ return -0.5*x*y; }, sol:function(x,y0){ return y0*Math.exp(-0.25*x*x); }, eq:"y(x) = C·e^(−x²/4)"},
    {ar:"خطية (امتحان!): y' + y·tan x = sec x", fn:function(x,y){ return (1/Math.cos(x)) - y*Math.tan(x); }, sol:function(x,y0){ return Math.sin(x) + y0*Math.cos(x); }, eq:"y(x) = sin x + C·cos x"},
    {ar:"نمو أسي: y' = 0.6·y", fn:function(x,y){ return 0.6*y; }, sol:function(x,y0){ return y0*Math.exp(0.6*x); }, eq:"y(x) = C·e^(0.6x)"}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🧭 حقل الميل ومنحنيات الحل (Slope Field & Particular Solution)</div><span class="ix-wbadge">غيّر الشرط الابتدائي y(0)</span></div>'+
    '<div class="ix-tabs">'+odes.map(function(o,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+o.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 215"></svg></div>'+
    '<div class="ix-ctrls"><div class="ix-ctrl"><label>الشرط الابتدائي C = y(0) <span class="v-c">1.0</span></label><input type="range" class="r-c" min="-2.0" max="2.5" step="0.25" value="1"></div></div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rc=host.querySelector(".r-c"), vc=host.querySelector(".v-c"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var o=odes[cur], c=+rc.value; vc.textContent=f2(c);
    var xmin = cur===1 ? -1.1 : -2.5, xmax = cur===1 ? 1.1 : 2.5, ymin=-3, ymax=3;
    var xOf=function(x){ return 55 + ((x-xmin)/(xmax-xmin))*450; };
    var yOf=function(y){ return 195 - ((y-ymin)/(ymax-ymin))*175; };
    var segs = "";
    for(var ix=0;ix<=12;ix++){
      var x = xmin + (ix/12)*(xmax-xmin);
      for(var iy=0;iy<=7;iy++){
        var y = ymin + (iy/7)*(ymax-ymin);
        var m = clamp(o.fn(x,y), -6, 6);
        var ang = Math.atan(m), dx = 11*Math.cos(ang), dy = -11*Math.sin(ang);
        var cx=xOf(x), cy=yOf(y);
        segs += '<line x1="'+f1(cx-dx)+'" y1="'+f1(cy-dy)+'" x2="'+f1(cx+dx)+'" y2="'+f1(cy+dy)+'" stroke="#94a3b8" stroke-width="1.3"/>';
      }
    }
    var path="M", first=true;
    for(var k=0;k<=60;k++){
      var xk = xmin + (k/60)*(xmax-xmin), yk = o.sol(xk, c);
      if(yk < ymin-0.4 || yk > ymax+0.4) continue;
      path += (first?"":"L")+f1(xOf(xk))+" "+f1(yOf(yk)); first=false;
    }
    svg.innerHTML =
      '<line x1="55" y1="'+f1(yOf(0))+'" x2="505" y2="'+f1(yOf(0))+'" stroke="#cbd5e1" stroke-width="1.5"/>'+
      '<line x1="'+f1(xOf(0))+'" y1="18" x2="'+f1(xOf(0))+'" y2="198" stroke="#cbd5e1" stroke-width="1.5"/>'+
      segs +
      (first ? '' : '<path d="'+path+'" fill="none" stroke="#1565c0" stroke-width="3.2"/>')+
      '<circle cx="'+f1(xOf(0))+'" cy="'+f1(yOf(c))+'" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="2"/>'+
      '<text x="'+f1(xOf(0)+10)+'" y="'+f1(yOf(c)-8)+'" font-size="11.5" font-weight="800" fill="#dc2626">(0, '+f2(c)+')</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+o.eq+'</b><span>الحل العام (عائلة منحنيات)</span></div>'+
      '<div class="ix-stat"><b>y(0.5) = '+f2(o.sol(0.5, c))+'</b><span>قيمة الحل عند x = 0.5</span></div>';
    nt.innerHTML = 'المعادلة التفاضلية تحدد <b>ميل المنحنى</b> عند كل نقطة (x, y)؛ والحل العام يمثل عائلة لانهائية من المنحنيات، بينما <b>الشرط الابتدائي y(0) = C</b> يلتقط منحنى واحداً فقط منها!';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ cur=+b.dataset.i; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.i===cur);}); draw(); };
  });
  rc.oninput=draw; draw();
};

/* 2. d5/d8: Characteristic Equation Roots & y_cf Shape Explorer */
VIZ["de-roots"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📈 مستكشف جذور المعادلة المميزة: r² + b·r + c = 0 وشكل الحل y_cf(x)</div><span class="ix-wbadge">غيّر b و c</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>معامل y\' (التخميد b) <span class="v-b">2.0</span></label><input type="range" class="r-b" min="-3" max="6" step="0.5" value="2"></div>'+
      '<div class="ix-ctrl"><label>معامل y (الصلابة c) <span class="v-c">5.0</span></label><input type="range" class="r-c" min="-4" max="10" step="0.5" value="5"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rb=host.querySelector(".r-b"), rc=host.querySelector(".r-c");
  var vb=host.querySelector(".v-b"), vc=host.querySelector(".v-c"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var b=+rb.value, c=+rc.value, disc=b*b - 4*c;
    vb.textContent=f1(b); vc.textContent=f1(c);
    var kind, rootsStr, ycfStr, fn;
    if(disc > 0.01){
      var r1=(-b+Math.sqrt(disc))/2, r2=(-b-Math.sqrt(disc))/2;
      kind="جذران حقيقيان مختلفان (Real Distinct)";
      rootsStr="r₁="+f2(r1)+" , r₂="+f2(r2);
      ycfStr="C₁ e^("+f1(r1)+"x) + C₂ e^("+f1(r2)+"x)";
      fn=function(x){ return 0.7*Math.exp(clamp(r1*x,-4,2.5)) + 0.3*Math.exp(clamp(r2*x,-4,2.5)); };
    } else if(Math.abs(disc) <= 0.01){
      var r0 = -b/2;
      kind="جذر حقيقي مكرر (Repeated — نضرب في x!)";
      rootsStr="r₁ = r₂ = "+f2(r0);
      ycfStr="(C₁ + C₂ x) e^("+f1(r0)+"x)";
      fn=function(x){ return (1 + x)*Math.exp(clamp(r0*x,-4,2.5)); };
    } else {
      var al=-b/2, be=Math.sqrt(-disc)/2;
      kind="جذران مركبان مترافقان (Complex — تذبذب!)";
      rootsStr=f2(al)+" ± "+f2(be)+" i";
      ycfStr="e^("+f1(al)+"x) [C₁ cos("+f1(be)+"x) + C₂ sin("+f1(be)+"x)]";
      fn=function(x){ return Math.exp(clamp(al*x,-4,2.2))*Math.cos(be*x); };
    }
    var xOf=function(x){ return 55 + (x/6)*455; }, yOf=function(y){ return 108 - clamp(y,-2.5,2.5)*34; };
    var path="M";
    for(var k=0;k<=72;k++){
      var xk=(k/72)*6; path += (k?"L":"")+f1(xOf(xk))+" "+f1(yOf(fn(xk)));
    }
    svg.innerHTML =
      '<line x1="55" y1="108" x2="515" y2="108" stroke="#94a3b8" stroke-width="1.5"/>'+
      '<line x1="55" y1="20" x2="55" y2="195" stroke="#334155" stroke-width="2"/>'+
      '<path d="'+path+'" fill="none" stroke="'+(disc<-0.01?'#7c3aed':Math.abs(disc)<=0.01?'#ea580c':'#1565c0')+'" stroke-width="3"/>'+
      '<text x="510" y="124" text-anchor="end" font-size="11.5" font-weight="800" fill="#475569">x →</text>'+
      '<text x="285" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">y_cf(x) = '+ycfStr+'</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>Δ = '+f1(disc)+'</b><span>المميّز b² − 4c</span></div>'+
      '<div class="ix-stat"><b>'+rootsStr+'</b><span>الجذور</span></div>'+
      '<div class="ix-stat warn"><b>'+kind+'</b><span>نوع الحل</span></div>';
    nt.innerHTML = 'جرّب ضبط <b>b=4, c=4</b> (Δ=0 جذر مكرر!) ثم <b>b=0, c=4</b> (تذبذب نقي بلا تخميد!) ثم <b>b=2, c=5</b> (تذبذب متضائل!). في معادلة <b>كوشي-أويلر</b> استبدل <b>e<sup>rx</sup></b> بـ <b>x<sup>m</sup></b> و x بـ <b>ln(x)</b>!';
  }
  rb.oninput=rc.oninput=draw; draw();
};

/* 3. d7: Operator D Cases 1–4 Decision Explorer */
VIZ["de-opd"] = function(host){
  var cases = [
    {ar:"الحالة 1: e^(ax)", rhs:"e^(ax)", rule:"عوّض D ← a مباشرة: 1/f(D) e^(ax) = e^(ax) / f(a)", fail:"إذا f(a)=0 (حالة فشل!): اضرب في x واشتق المقام ⇒ x·e^(ax) / f'(a) (وكرر إن لزم!).", ex:"مثال: 1/(D²−4) e^(2x) → f(2)=0 ⇒ x·e^(2x)/(2·2) = (x/4)e^(2x)."},
    {ar:"الحالة 2: sin(ax) / cos(ax)", rhs:"sin(ax) أو cos(ax)", rule:"عوّض D² ← −a² فقط (لا تعوض D!): 1/f(D²) sin(ax) = sin(ax)/f(−a²)", fail:"إذا بقي D في المقام اضرب في المرافق! وإذا f(−a²)=0 (رنين): x/(f'(D)) ثم كرر!", ex:"مثال: 1/(D²+9) cos(3x) → f(−9)=0 ⇒ x·cos(3x)/(2D) = (x/6)sin(3x)."},
    {ar:"الحالة 3: كثيرة حدود x^n", rhs:"x^n", rule:"اسحب أقل قوة لـ D عاملاً مشتركاً ثم افك [1+g(D)]⁻¹ بمتسلسلة ذات الحدين حتى الدرجة n!", fail:"تذكّر: 1/(1+u) = 1−u+u²−u³... و 1/(1−u) = 1+u+u²+u³... والباقي بعد الدرجة n صفر!", ex:"مثال: 1/(1−D) x² = (1+D+D²)x² = x² + 2x + 2."},
    {ar:"الحالة 4: e^(ax)·V(x)", rhs:"e^(ax)·V(x)", rule:"قاعدة الإزاحة (Shift Rule): أخرج e^(ax) لليسار واستبدل كل D بـ (D + a)!", fail:"1/f(D) [e^(ax) V(x)] = e^(ax) · [1/f(D+a)] V(x) — ثم حل V(x) بالحالة 2 أو 3!", ex:"مثال: 1/(D−1)² [e^x x²] = e^x · (1/D²) x² = e^x · x⁴/12."}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🎛️ دليل الحالات الأربع للعامل التفاضلي D (الاختصارات وحالات الفشل)</div><span class="ix-wbadge">اضغط لكل حالة</span></div>'+
    '<div class="ix-tabs">'+cases.map(function(c,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+c.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var c=cases[cur];
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+c.rhs+'</b><span>شكل الطرف الأيمن R(x)</span></div>'+
      '<div class="ix-stat"><b>'+c.rule+'</b><span>القاعدة المباشرة</span></div>';
    nt.innerHTML = '<b>عند الفشل / التنبيه:</b> '+c.fail+'<br><b>تطبيق سريع:</b> <bdi dir="ltr">'+c.ex+'</bdi>';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ cur=+b.dataset.i; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.i===cur);}); draw(); };
  });
  draw();
};

/* 4. d11: Laplace Transform & Heaviside Unit Step u(t - a) */
VIZ["de-laplace"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📡 محاكي دالة الخطوة لهيفيسايد u(t−a) ونظرية الإزاحة الثانية في لابلاس</div><span class="ix-wbadge">t ≥ 0</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 185"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>زمن التشغيل a <span class="v-a">2.0 s</span></label><input type="range" class="r-a" min="0" max="4" step="0.5" value="2"></div>'+
      '<div class="ix-ctrl"><label>تردد الإشارة ω <span class="v-w">2.0 rad/s</span></label><input type="range" class="r-w" min="1" max="4" step="0.5" value="2"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ra=host.querySelector(".r-a"), rw=host.querySelector(".r-w");
  var va=host.querySelector(".v-a"), vw=host.querySelector(".v-w"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var a=+ra.value, w=+rw.value; va.textContent=f1(a)+" s"; vw.textContent=f1(w)+" rad/s";
    var xOf=function(t){ return 55 + (t/7)*455; }, yOf=function(y){ return 100 - y*55; };
    var p = "M55 "+yOf(0)+" L"+f1(xOf(a))+" "+yOf(0);
    for(var k=0;k<=60;k++){
      var tk = a + (k/60)*(7 - a);
      p += " L"+f1(xOf(tk))+" "+f1(yOf(Math.sin(w*(tk - a))));
    }
    svg.innerHTML =
      '<line x1="55" y1="100" x2="515" y2="100" stroke="#94a3b8" stroke-width="1.5"/>'+
      '<line x1="55" y1="22" x2="55" y2="168" stroke="#334155" stroke-width="2"/>'+
      '<line x1="'+f1(xOf(a))+'" y1="26" x2="'+f1(xOf(a))+'" y2="165" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/>'+
      '<path d="'+p+'" fill="none" stroke="#1565c0" stroke-width="3"/>'+
      '<text x="'+f1(xOf(a)+6)+'" y="38" font-size="11.5" font-weight="800" fill="#dc2626">يبدأ التشغيل عند t = '+f1(a)+'</text>'+
      '<text x="510" y="116" text-anchor="end" font-size="11" font-weight="800" fill="#475569">t →</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>sin('+f1(w)+'(t−'+f1(a)+'))·u(t−'+f1(a)+')</b><span>الدالة في مجال الزمن f(t)</span></div>'+
      '<div class="ix-stat ok"><b>e^(−'+f1(a)+'s) · '+f1(w)+' / (s² + '+f1(w*w)+')</b><span>تحويل لابلاس F(s)</span></div>';
    nt.innerHTML = 'قاعدة الإزاحة الثانية: أي تأخير زمني <b>u(t − a)</b> يضرب التحويل في <b>e<sup>−as</sup></b> — بشرط أن تكون الدالة مكتوبة بدلالة (t − a)! (وعكسياً: <b>e<sup>−as</sup>F(s) → f(t − a)·u(t − a)</b>).';
  }
  ra.oninput=rw.oninput=draw; draw();
};

/* 5. d13: Numerical ODEs Lab — Euler vs Improved Euler vs RK4 (Exam ODE!) */
VIZ["de-num"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">💻 مقارنة الطرق العددية: أويلر مقابل أويلر المحسّن مقابل RK4 (معادلة الامتحان!)</div><span class="ix-wbadge">y\'+y·tan x=sec x, y(0)=1</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-ctrls"><div class="ix-ctrl"><label>طول الخطوة h <span class="v-h">0.25 (خطوتان)</span></label><input type="range" class="r-h" min="0" max="2" step="1" value="0"></div></div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rh=host.querySelector(".r-h"), vh=host.querySelector(".v-h"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  var hs = [0.25, 0.125, 0.05];
  function f(x,y){ return (1/Math.cos(x)) - y*Math.tan(x); }
  function exact(x){ return Math.sin(x) + Math.cos(x); }
  function draw(){
    var h = hs[+rh.value], steps = Math.round(0.5/h);
    vh.textContent = h+" ("+steps+" خطوة حتى x=0.5)";
    var ye=1, yi=1, yr=1, pE=[[0,1]], pI=[[0,1]], pR=[[0,1]];
    for(var n=0;n<steps;n++){
      var x=n*h;
      ye = ye + h*f(x, ye); pE.push([x+h, ye]);
      var k1i=f(x,yi), k2i=f(x+h, yi+h*k1i);
      yi = yi + 0.5*h*(k1i+k2i); pI.push([x+h, yi]);
      var k1=f(x,yr), k2=f(x+0.5*h, yr+0.5*h*k1), k3=f(x+0.5*h, yr+0.5*h*k2), k4=f(x+h, yr+h*k3);
      yr = yr + (h/6)*(k1+2*k2+2*k3+k4); pR.push([x+h, yr]);
    }
    var ex = exact(0.5);
    var xOf=function(x){ return 65 + (x/0.5)*430; }, yOf=function(y){ return 188 - ((y - 0.95)/0.55)*160; };
    var exP="M"; for(var k=0;k<=30;k++){ var xk=(k/30)*0.5; exP+=(k?"L":"")+f1(xOf(xk))+" "+f1(yOf(exact(xk))); }
    var mk=function(arr){ return "M"+arr.map(function(pt){ return f1(xOf(pt[0]))+" "+f1(yOf(pt[1])); }).join(" L"); };
    svg.innerHTML =
      '<line x1="65" y1="188" x2="505" y2="188" stroke="#334155" stroke-width="2"/><line x1="65" y1="188" x2="65" y2="22" stroke="#334155" stroke-width="2"/>'+
      '<path d="'+exP+'" fill="none" stroke="#15803d" stroke-width="3.5"/>'+
      '<path d="'+mk(pE)+'" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"/>'+
      '<path d="'+mk(pI)+'" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="4 3"/>'+
      '<path d="'+mk(pR)+'" fill="none" stroke="#1565c0" stroke-width="2.2"/>'+
      '<text x="80" y="38" font-size="11.5" font-weight="800" fill="#15803d">━ الحل الدقيق sin x + cos x = '+f4(ex)+'</text>'+
      '<text x="80" y="55" font-size="11.5" font-weight="800" fill="#1565c0">━ RK4 (دقة فائقة O(h⁴)): '+f4(yr)+'</text>'+
      '<text x="80" y="72" font-size="11.5" font-weight="800" fill="#dc2626">--- أويلر العادي O(h): '+f4(ye)+'</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f4(ex)+'</b><span>الحل الدقيق y(0.5)</span></div>'+
      '<div class="ix-stat bad"><b>'+f4(ye)+' (خطأ '+f2(Math.abs(ye-ex)/ex*100)+'%)</b><span>Euler O(h)</span></div>'+
      '<div class="ix-stat warn"><b>'+f4(yi)+' (خطأ '+f2(Math.abs(yi-ex)/ex*100)+'%)</b><span>Improved Euler O(h²)</span></div>'+
      '<div class="ix-stat ok"><b>'+f4(yr)+' (خطأ '+f4(Math.abs(yr-ex)/ex*100)+'%)</b><span>RK4 O(h⁴)</span></div>';
    nt.innerHTML = 'انظر لدقة <b>RK4</b> حتى عند خطوتين فقط (<b>h = 0.25</b>): ينطبق تماماً على الحل الدقيق لأربع خانات عشرية! وتصغير الخطوة h للنصف يقلل خطأ أويلر للنصف وخطأ RK4 إلى <b>1/16</b>!';
  }
  rh.oninput=draw; draw();
};

/* 6. d14: Finite Difference Laplace 5-Point Stencil Grid Solver */
VIZ["de-pde"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔲 محاكي شبكة لابلاس بالفروق المنتهية (u_ij = متوسط الجيران الأربعة!)</div><span class="ix-wbadge">∇²u = 0 (Elliptic)</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 195"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>حرارة الحافة العلوية T_top <span class="v-t">100°</span></label><input type="range" class="r-t" min="0" max="200" step="20" value="100"></div>'+
      '<div class="ix-ctrl"><label>حرارة الحافة اليمنى T_right <span class="v-r">40°</span></label><input type="range" class="r-r" min="0" max="200" step="20" value="40"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rt=host.querySelector(".r-t"), rr=host.querySelector(".r-r");
  var vt=host.querySelector(".v-t"), vr=host.querySelector(".v-r"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Tt=+rt.value, Tr=+rr.value, Tl=0, Tb=0;
    vt.textContent=Tt+"°"; vr.textContent=Tr+"°";
    // Solve 2x2 interior grid (u1 top-left, u2 top-right, u3 bot-left, u4 bot-right) iteratively
    var u1=0,u2=0,u3=0,u4=0;
    for(var it=0;it<40;it++){
      u1=(Tl+Tt+u2+u3)/4; u2=(u1+Tt+Tr+u4)/4; u3=(Tl+u1+u4+Tb)/4; u4=(u3+u2+Tr+Tb)/4;
    }
    svg.innerHTML =
      /* Grid box */
      '<rect x="170" y="34" width="220" height="128" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>'+
      '<line x1="243" y1="34" x2="243" y2="162" stroke="#cbd5e1" stroke-width="1.6"/>'+
      '<line x1="317" y1="34" x2="317" y2="162" stroke="#cbd5e1" stroke-width="1.6"/>'+
      '<line x1="170" y1="77" x2="390" y2="77" stroke="#cbd5e1" stroke-width="1.6"/>'+
      '<line x1="170" y1="119" x2="390" y2="119" stroke="#cbd5e1" stroke-width="1.6"/>'+
      '<text x="280" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">T_top = '+Tt+'°</text>'+
      '<text x="280" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">T_bottom = 0°</text>'+
      '<text x="158" y="102" text-anchor="end" font-size="12" font-weight="800" fill="#0284c7">T_left = 0°</text>'+
      '<text x="402" y="102" font-size="12" font-weight="800" fill="#ea580c">T_right = '+Tr+'°</text>'+
      '<circle cx="243" cy="77" r="17" fill="#dbeafe" stroke="#1565c0" stroke-width="2"/><text x="243" y="81" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e3a8a">'+f1(u1)+'</text>'+
      '<circle cx="317" cy="77" r="17" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><text x="317" y="81" text-anchor="middle" font-size="11.5" font-weight="900" fill="#9a3412">'+f1(u2)+'</text>'+
      '<circle cx="243" cy="119" r="17" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="243" y="123" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">'+f1(u3)+'</text>'+
      '<circle cx="317" cy="119" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="317" y="123" text-anchor="middle" font-size="11.5" font-weight="900" fill="#92400e">'+f1(u4)+'</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>u₁ = '+f2(u1)+'</b><span>أعلى يسار</span></div>'+
      '<div class="ix-stat warn"><b>u₂ = '+f2(u2)+'</b><span>أعلى يمين</span></div>'+
      '<div class="ix-stat"><b>u₃ = '+f2(u3)+'</b><span>أسفل يسار</span></div>'+
      '<div class="ix-stat"><b>u₄ = '+f2(u4)+'</b><span>أسفل يمين</span></div>';
    nt.innerHTML = 'قاعدة النقطة الخماسية (5-point stencil) في معادلة لابلاس عند <b>h = k</b>: كل عقدة داخلية تساوي بالضبط <b>متوسط جيرانها الأربعة</b>: <b>u<sub>i,j</sub> = ¼ (u<sub>i+1,j</sub> + u<sub>i−1,j</sub> + u<sub>i,j+1</sub> + u<sub>i,j−1</sub>)</b>!';
  }
  rt.oninput=rr.oninput=draw; draw();
};

})();
