/* رسومات تفاعلية لمادة تكنولوجيا التصنيع — MDP281s (m1..m13) */
(function(){
"use strict";
var VIZ = window.IXVIZ = window.IXVIZ || {};
function f1(n){ return (Math.round(n*10)/10).toFixed(1); }
function f2(n){ return (Math.round(n*100)/100).toFixed(2); }
function clamp(x,a,b){ return Math.max(a, Math.min(b, x)); }

/* 1. m1: Cutting Tool Angles (Rake α, Clearance γ, Wedge β) */
VIZ["mf-tool"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔪 هندسة أداة القطع: زوايا الرايش (α) والخلوص (γ) والإسفين (β)</div><span class="ix-wbadge">α + β + γ = 90°</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>زاوية الرايش Rake α <span class="v-a">+12°</span></label><input type="range" class="r-a" min="-10" max="26" step="2" value="12"></div>'+
      '<div class="ix-ctrl"><label>زاوية الخلوص Clearance γ <span class="v-g">8°</span></label><input type="range" class="r-g" min="2" max="20" step="1" value="8"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ra=host.querySelector(".r-a"), rg=host.querySelector(".r-g");
  var va=host.querySelector(".v-a"), vg=host.querySelector(".v-g"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var a=+ra.value, g=+rg.value, b=90 - a - g;
    va.textContent=(a>0?"+":"")+a+"°"; vg.textContent=g+"°";
    var tipX=260, tipY=145, len=115;
    var aRad = a*Math.PI/180, gRad = g*Math.PI/180;
    var rakeX = tipX + len*Math.sin(aRad), rakeY = tipY - len*Math.cos(aRad);
    var flkX = tipX + len*Math.cos(gRad), flkY = tipY - len*Math.sin(gRad);
    var weak = b < 58;
    svg.innerHTML =
      /* Workpiece */
      '<rect x="40" y="145" width="460" height="45" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>'+
      '<rect x="40" y="112" width="220" height="33" fill="#94a3b8" fill-opacity="0.6" stroke="#475569" stroke-width="1.8"/>'+
      '<text x="150" y="133" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Workpiece (v →)</text>'+
      /* Reference vertical & horizontal dashed lines at tip */
      '<line x1="'+tipX+'" y1="25" x2="'+tipX+'" y2="145" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>'+
      '<line x1="'+tipX+'" y1="'+tipY+'" x2="430" y2="'+tipY+'" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>'+
      /* Tool wedge */
      '<polygon points="'+tipX+','+tipY+' '+f1(rakeX)+','+f1(rakeY)+' 415,40 '+f1(flkX)+','+f1(flkY)+'" fill="'+(weak?'#fee2e2':'#ffedd5')+'" stroke="'+(weak?'#dc2626':'#ea580c')+'" stroke-width="2.8"/>'+
      /* Chip flowing up rake face */
      '<path d="M'+tipX+' '+tipY+' Q'+f1(rakeX-18)+' '+f1(rakeY+20)+' '+f1(rakeX-38)+' '+f1(rakeY-2)+'" fill="none" stroke="#1565c0" stroke-width="6" stroke-linecap="round"/>'+
      '<text x="'+f1(rakeX+20)+'" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">Chip · α='+(a>0?'+':'')+a+'°</text>'+
      '<text x="355" y="100" text-anchor="middle" font-size="13" font-weight="900" fill="'+(weak?'#dc2626':'#9a3412')+'">β = '+b+'°</text>'+
      '<text x="415" y="140" font-size="11.5" font-weight="800" fill="#15803d">γ = '+g+'° (Clearance)</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+(a>0?'+':'')+a+'°</b><span>زاوية الرايش α (تسهيل القطع)</span></div>'+
      '<div class="ix-stat '+(g<5?'bad':'ok')+'"><b>'+g+'°</b><span>زاوية الخلوص γ (تمنع الاحتكاك)</span></div>'+
      '<div class="ix-stat '+(weak?'bad':'ok')+'"><b>'+b+'°</b><span>زاوية الإسفين β (متانة الحد)</span></div>';
    nt.innerHTML = weak
      ? '⚠️ <b>تحذير!</b> زيادة الخلوص/الرايش قلّصت زاوية الإسفين (β='+b+'°) ← يصبح الحد القاطع رقيقاً وضعيفاً فيتشظى (Chipping) ويقصر عمر الأداة!'
      : (a>=10 ? '✓ زاوية رايش موجبة كبيرة تناسب المعادن اللدنة الطرية مثل <b>الألومنيوم</b> لسهولة انزلاق الرايش وتقليل قوى القطع.'
         : (a<0 ? '✓ زاوية رايش سالبة تقوّي الحد القاطع — تُستخدم مع أدوات <b>الكربيد والسيراميك</b> لقطع المعادن الصلدة والقطع المتقطع.'
            : '✓ توازن قياسي مناسب للفولاذ متوسط الصلادة. تذكّر: زاوية الخلوص γ يجب أن تكون <b>موجبة دائماً</b> لمنع احتكاك الوش الجانبي (Flank)!'));
  }
  ra.oninput=rg.oninput=draw; draw();
};

/* 2. m3: Up (Conventional) vs Down (Climb) Milling Visualizer */
VIZ["mf-milling"] = function(host){
  var up = true;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚙️ مقارنة التفريز الصاعد (Up/Conventional) مقابل الهابط (Down/Climb)</div><span class="ix-wbadge">اضغط للمقارنة</span></div>'+
    '<div class="ix-tabs"><button type="button" class="ix-tab on" data-m="1">تفريز صاعد (Up / Conventional)</button><button type="button" class="ix-tab" data-m="0">تفريز هابط (Down / Climb)</button></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 190"></svg></div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    svg.innerHTML =
      /* Workpiece */
      '<rect x="75" y="128" width="215" height="44" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>'+
      '<rect x="290" y="102" width="195" height="70" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>'+
      /* Cutter circle */
      '<circle cx="290" cy="76" r="52" fill="#ffedd5" stroke="#ea580c" stroke-width="3" stroke-dasharray="10 5"/>'+
      '<circle cx="290" cy="76" r="10" fill="#ea580c"/>'+
      /* Rotation & Feed arrows */
      '<text x="290" y="18" text-anchor="middle" font-size="12.5" font-weight="900" fill="#ea580c">'+(up?'Cutter Rotation ↺ (Opposes Feed)':'Cutter Rotation ↻ (With Feed)')+'</text>'+
      '<text x="388" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">← Table Feed</text>'+
      '<text x="175" y="155" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">'+(up?'Lifting Force ↑':'Clamping Force ↓')+'</text>';
    ro.innerHTML = up
      ? '<div class="ix-stat"><b>0 → Max</b><span>سمك الرايش (يبدأ باحتكاك)</span></div><div class="ix-stat warn"><b>لأعلى ↑ (رفع)</b><span>اتجاه القوة العمودية</span></div><div class="ix-stat ok"><b>مناسب للماكينات اليدوية</b><span>تأثير الخلوص (Backlash)</span></div>'
      : '<div class="ix-stat ok"><b>Max → 0</b><span>سمك الرايش (تشطيب أنعم!)</span></div><div class="ix-stat ok"><b>لأسفل ↓ (تثبيت)</b><span>اتجاه القوة العمودية</span></div><div class="ix-stat warn"><b>يتطلب CNC بلا خلوص</b><span>تأثير الخلوص (Backlash)</span></div>';
    nt.innerHTML = up
      ? 'في <b>التفريز الصاعد (Up Milling)</b>: تبدأ السن بسماكة رايش صفر (احتكاك وتآكل أكبر)، لكنه آمن على ماكينات الفريزة اليدوية القديمة لأن القوة تعاكس الخلوص (Backlash).'
      : 'في <b>التفريز الهابط (Down / Climb Milling)</b>: القوة تضغط القطعة نحو الطاولة فتعطي <b>تشطيباً أنعم وعمر أداة أطول</b>، لكنها تسحب الطاولة معها فتحتاج ماكينة حديثة (CNC) بلا خلوص!';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ up = b.dataset.m==="1"; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",(x.dataset.m==="1")===up);}); draw(); };
  });
  draw();
};

/* 3. m4: Grinding Wheel Designation Decoder (A-46-K-5-V) */
VIZ["mf-grinding"] = function(host){
  var abrs=[["A","أكسيد ألومنيوم (للفولاذ والمعادن الحديدية)"],["C","كربيد سيليكون (للزهر والنحاس والكربيد)"]];
  var grits=[["16","خشن (Coarse — إزالة سريعة)"],["46","متوسط (Medium — شائع)"],["120","ناعم (Fine — تشطيب عالٍ ودقيق)"]];
  var grades=[["G","طري (Soft — لتجليخ المعادن الصلدة!)"],["K","متوسط (Medium)"],["R","صلد (Hard — لتجليخ المعادن الطرية!)"]];
  var structs=[["3","كثيف (Dense — تشطيب وقطع خفيف)"],["5","متوسط (Medium)"],["10","مفتوح (Open — معادن طرية وتبريد أفضل)"]];
  var bonds=[["V","زجاجي Vitrified (الأشهر، صلب ولا يتأثر بالماء)"],["B","راتنجي Resinoid (سرعات عالية وتقطيع)"],["R","مطاطي Rubber (مرن وتنعيم)"]];
  var s=[0,1,1,1,0];
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🎡 محلل كود حجر التجليخ القياسي (Standard Grinding Wheel Code)</div><span class="ix-wbadge">اضغط لتغيير الرموز</span></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>1. المادة الحاكّة <span class="v-0">A</span></label><input type="range" class="r-0" min="0" max="1" step="1" value="0"></div>'+
      '<div class="ix-ctrl"><label>2. حجم الحبيبات Grit <span class="v-1">46</span></label><input type="range" class="r-1" min="0" max="2" step="1" value="1"></div>'+
      '<div class="ix-ctrl"><label>3. الصلادة Grade <span class="v-2">K</span></label><input type="range" class="r-2" min="0" max="2" step="1" value="1"></div>'+
      '<div class="ix-ctrl"><label>4. البنية Structure <span class="v-3">5</span></label><input type="range" class="r-3" min="0" max="2" step="1" value="1"></div>'+
      '<div class="ix-ctrl"><label>5. الرابط Bond <span class="v-4">V</span></label><input type="range" class="r-4" min="0" max="2" step="1" value="0"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var code = abrs[s[0]][0]+" - "+grits[s[1]][0]+" - "+grades[s[2]][0]+" - "+structs[s[3]][0]+" - "+bonds[s[4]][0];
    host.querySelector(".v-0").textContent=abrs[s[0]][0]; host.querySelector(".v-1").textContent=grits[s[1]][0];
    host.querySelector(".v-2").textContent=grades[s[2]][0]; host.querySelector(".v-3").textContent=structs[s[3]][0]; host.querySelector(".v-4").textContent=bonds[s[4]][0];
    ro.innerHTML = '<div class="ix-stat ok"><b>'+code+'</b><span>رمز الحجر الكامل</span></div>';
    nt.innerHTML = '<b>التفصيل:</b> '+abrs[s[0]][1]+' · '+grits[s[1]][1]+' · '+grades[s[2]][1]+' · '+structs[s[3]][1]+' · '+bonds[s[4]][1]+'.<br><b>القاعدة العكسية الذهبية:</b> المعدن <b>الصلد</b> يحتاج حجراً <b>طرياً (Soft Grade)</b> حتى تتساقط الحبيبات المتآكلة بسرعة وتنكشف حبيبات حادة جديدة (Self-sharpening)!';
  }
  for(var i=0;i<5;i++){ (function(idx){ host.querySelector(".r-"+idx).oninput=function(){ s[idx]=+this.value; draw(); }; })(i); }
  draw();
};

/* 4. m7: Flow Curve σ = K ε^n & Average Flow Stress Y_f */
VIZ["mf-flow"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📈 منحنى الانسياب البلاستيكي (σ = K·εⁿ) ومتوسط إجهاد الانسياب Ȳ_f</div><span class="ix-wbadge">محاضرات د. تيسير</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 195"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>معامل المقاومة K <span class="v-k">600 MPa</span></label><input type="range" class="r-k" min="200" max="1000" step="50" value="600"></div>'+
      '<div class="ix-ctrl"><label>أس التصلّد الانفعالي n <span class="v-n">0.25</span></label><input type="range" class="r-n" min="0.05" max="0.50" step="0.05" value="0.25"></div>'+
      '<div class="ix-ctrl"><label>الانفعال الحقيقي النهائي ε <span class="v-e">0.50</span></label><input type="range" class="r-e" min="0.1" max="1.0" step="0.05" value="0.5"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rk=host.querySelector(".r-k"), rn=host.querySelector(".r-n"), re=host.querySelector(".r-e");
  var vk=host.querySelector(".v-k"), vn=host.querySelector(".v-n"), ve=host.querySelector(".v-e"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var K=+rk.value, n=+rn.value, e=+re.value;
    vk.textContent=K+" MPa"; vn.textContent=f2(n); ve.textContent=f2(e);
    var Yf = K*Math.pow(e, n), Ybar = Yf/(1+n);
    var xOf=function(ev){ return 60 + ev*445; }, yOf=function(sv){ return 175 - clamp(sv/1050,0,1)*150; };
    var path="M60 175";
    for(var k=1;k<=40;k++){ var ev=(k/40)*e; path+=" L"+f1(xOf(ev))+" "+f1(yOf(K*Math.pow(ev,n))); }
    var area = path + " L"+f1(xOf(e))+" 175 Z";
    svg.innerHTML =
      '<line x1="60" y1="175" x2="515" y2="175" stroke="#334155" stroke-width="2"/><line x1="60" y1="175" x2="60" y2="20" stroke="#334155" stroke-width="2"/>'+
      '<path d="'+area+'" fill="#38bdf8" fill-opacity="0.18"/><path d="'+path+'" fill="none" stroke="#1565c0" stroke-width="3"/>'+
      '<line x1="60" y1="'+f1(yOf(Ybar))+'" x2="'+f1(xOf(e))+'" y2="'+f1(yOf(Ybar))+'" stroke="#15803d" stroke-width="2.4" stroke-dasharray="6 4"/>'+
      '<circle cx="'+f1(xOf(e))+'" cy="'+f1(yOf(Yf))+'" r="5.5" fill="#dc2626"/>'+
      '<text x="'+f1(xOf(e)+8)+'" y="'+f1(yOf(Yf))+'" font-size="11.5" font-weight="800" fill="#dc2626">Y_f='+Math.round(Yf)+'</text>'+
      '<text x="'+f1(xOf(e)/2+30)+'" y="'+f1(yOf(Ybar)-7)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Avg Ȳ_f = '+Math.round(Ybar)+' MPa</text>';
    ro.innerHTML =
      '<div class="ix-stat warn"><b>'+Math.round(Yf)+' MPa</b><span>إجهاد الانسياب النهائي Y_f = Kεⁿ</span></div>'+
      '<div class="ix-stat ok"><b>'+Math.round(Ybar)+' MPa</b><span>المتوسط Ȳ_f = Kεⁿ/(1+n)</span></div>'+
      '<div class="ix-stat"><b>'+Math.round(Ybar*e)+' MJ/m³</b><span>الشغل النوعي u = Ȳ_f · ε</span></div>';
    nt.innerHTML = 'لأن المعدن يتصلّد أثناء التشكيل على البارد (<b>n &gt; 0</b>)، نستخدم المتوسط <b>Ȳ<sub>f</sub> = K·ε<sup>n</sup> / (1 + n)</b> لحساب قوة التشكيل والشغل في الدرفلة والبثق والسحب — أما في <b>التشكيل على الساخن</b> (<b>T &gt; 0.5 T<sub>m</sub></b>) فتحدث إعادة تبلور ويصبح <b>n ≈ 0</b>!';
  }
  rk.oninput=rn.oninput=re.oninput=draw; draw();
};

/* 5. m9: Flat Rolling Bite Condition (d_max = μ²R) & Roll Force */
VIZ["mf-rolling"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🏭 محاكي الدرفلة المسطحة (Flat Rolling): شرط السحب d_max = μ²R وقوة الدرفلة</div><span class="ix-wbadge">t₀=25 mm, w=200 mm, Ȳ_f=300 MPa</span></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>نصف قطر الدرفيل R <span class="v-r">250 mm</span></label><input type="range" class="r-r" min="100" max="400" step="25" value="250"></div>'+
      '<div class="ix-ctrl"><label>معامل الاحتكاك μ <span class="v-m">0.12</span></label><input type="range" class="r-m" min="0.06" max="0.25" step="0.01" value="0.12"></div>'+
      '<div class="ix-ctrl"><label>مقدار الخفض Draft d <span class="v-d">3.0 mm</span></label><input type="range" class="r-d" min="0.5" max="10" step="0.5" value="3.0"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var rr=host.querySelector(".r-r"), rm=host.querySelector(".r-m"), rd=host.querySelector(".r-d");
  var vr=host.querySelector(".v-r"), vm=host.querySelector(".v-m"), vd=host.querySelector(".v-d"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var R=+rr.value, mu=+rm.value, d=+rd.value, w=200, Ybar=300;
    vr.textContent=R+" mm"; vm.textContent=f2(mu); vd.textContent=f1(d)+" mm";
    var dmax = mu*mu*R, ok = d <= dmax;
    var L = Math.sqrt(R*d), F = (Ybar * w * L)/1e6; // MN
    var T = 0.5 * F * L; // kN·m (since MN * mm = kN·m)
    ro.innerHTML =
      '<div class="ix-stat '+(ok?'ok':'bad')+'"><b>'+f2(dmax)+' mm</b><span>أقصى خفض ممكن d_max = μ²R</span></div>'+
      '<div class="ix-stat '+(ok?'ok':'bad')+'"><b>'+(ok?'✓ يُسحب الشريط':'✕ ينزلق! d > d_max')+'</b><span>حالة الدرفلة</span></div>'+
      '<div class="ix-stat"><b>'+f1(L)+' mm</b><span>طول التلامس L = √(Rd)</span></div>'+
      '<div class="ix-stat warn"><b>'+f2(F)+' MN</b><span>قوة الدرفلة F = Ȳ_f·w·L</span></div>';
    nt.innerHTML = ok
      ? '✓ الدرافيل تسحب الشريط بنجاح (عزم الدرفيل الواحد <b>0.5·F·L = '+f1(T)+' kN·m</b>، والقدرة الكلية للدرفيلين <b>P = 2π·N·F·L</b>). تذكّر: كلما زاد R أو μ زاد أقصى خفض <b>d<sub>max</sub> = μ²R</b>!'
      : '✕ <b>ينزلق المعدن ولا يدخل بين الدرفيلين!</b> لأن <b>d &gt; μ²R</b>. الحل: قلّل الخفض d (قسّمه على عدة تمريرات) أو زد نصف قطر الدرفيل R أو الاحتكاك μ!';
  }
  rr.oninput=rm.oninput=rd.oninput=draw; draw();
};

/* 6. m12: Sheet Metal Blanking vs Punching Clearance & Force */
VIZ["mf-sheet"] = function(host){
  var blank = true;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">✂️ تشكيل الصفائح: أين نضع الخلوص (Blanking مقابل Punching) وقوة القص</div><span class="ix-wbadge">بدّل العملية</span></div>'+
    '<div class="ix-tabs"><button type="button" class="ix-tab on" data-b="1">تخريم خارجي (Blanking — القرص هو المنتج)</button><button type="button" class="ix-tab" data-b="0">تثقيب (Punching — الثقب هو المنتج)</button></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>القطر المطلوب D <span class="v-d">40 mm</span></label><input type="range" class="r-d" min="20" max="100" step="5" value="40"></div>'+
      '<div class="ix-ctrl"><label>سماكة الصفيحة t <span class="v-t">3.0 mm</span></label><input type="range" class="r-t" min="1" max="6" step="0.5" value="3"></div>'+
      '<div class="ix-ctrl"><label>نسبة الخلوص a_c <span class="v-a">0.06</span></label><input type="range" class="r-a" min="0.04" max="0.10" step="0.01" value="0.06"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var rd=host.querySelector(".r-d"), rt=host.querySelector(".r-t"), ra=host.querySelector(".r-a");
  var vd=host.querySelector(".v-d"), vt=host.querySelector(".v-t"), va=host.querySelector(".v-a"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var D=+rd.value, t=+rt.value, ac=+ra.value, c=ac*t, S=300; // MPa shear strength
    vd.textContent=D+" mm"; vt.textContent=f1(t)+" mm"; va.textContent=f2(ac)+" (c="+f2(c)+"mm)";
    var Dd = blank ? D : D + 2*c;
    var Dp = blank ? D - 2*c : D;
    var F = (S * t * Math.PI * D)/1000; // kN
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f2(Dd)+' mm</b><span>قطر القالب (Die D_d)</span></div>'+
      '<div class="ix-stat"><b>'+f2(Dp)+' mm</b><span>قطر الثاقب (Punch D_p)</span></div>'+
      '<div class="ix-stat warn"><b>'+f1(F)+' kN</b><span>قوة القص F = S·t·(πD)</span></div>';
    nt.innerHTML = blank
      ? 'في <b>Blanking (التقطيع)</b> القرص المقصوص هو المنتج: مقاس القالب يحدد القرص (<b>D<sub>d</sub> = D</b>) ويُطرح الخلوص من <b>الثاقب</b> (<b>D<sub>p</sub> = D − 2c</b>)!'
      : 'في <b>Piercing / Punching (التثقيب)</b> الثقب هو المنتج: مقاس الثاقب يحدد الثقب (<b>D<sub>p</sub> = D</b>) ويُضاف الخلوص إلى <b>القالب</b> (<b>D<sub>d</sub> = D + 2c</b>)!';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ blank = b.dataset.b==="1"; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",(x.dataset.b==="1")===blank);}); draw(); };
  });
  rd.oninput=rt.oninput=ra.oninput=draw; draw();
};

})();
