/* رسومات تفاعلية لمادة الدوائر والآلات الكهربائية — EPM214s (e1..e10) */
(function(){
"use strict";
var VIZ = window.IXVIZ = window.IXVIZ || {};
function f1(n){ return (Math.round(n*10)/10).toFixed(1); }
function f2(n){ return (Math.round(n*100)/100).toFixed(2); }
function f3(n){ return (Math.round(n*1000)/1000).toFixed(3); }
function clamp(x,a,b){ return Math.max(a, Math.min(b, x)); }

/* 1. e1: Series/Parallel + Voltage/Current Divider + Power Balance */
VIZ["el-divider"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚡ مختبر التوالي والتوازي ومقسم الجهد والتيار وتوازن القدرة</div><span class="ix-wbadge">حرّك المقاومات</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>جهد المصدر V_s <span class="v-vs">24 V</span></label><input type="range" class="r-vs" min="6" max="48" step="2" value="24"></div>'+
      '<div class="ix-ctrl"><label>مقاومة التوالي R₁ <span class="v-r1">4 Ω</span></label><input type="range" class="r-r1" min="1" max="16" step="1" value="4"></div>'+
      '<div class="ix-ctrl"><label>فرع التوازي R₂ <span class="v-r2">12 Ω</span></label><input type="range" class="r-r2" min="2" max="24" step="2" value="12"></div>'+
      '<div class="ix-ctrl"><label>فرع التوازي R₃ <span class="v-r3">6 Ω</span></label><input type="range" class="r-r3" min="2" max="24" step="2" value="6"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rvs=host.querySelector(".r-vs"), rr1=host.querySelector(".r-r1"), rr2=host.querySelector(".r-r2"), rr3=host.querySelector(".r-r3");
  var vvs=host.querySelector(".v-vs"), vr1=host.querySelector(".v-r1"), vr2=host.querySelector(".v-r2"), vr3=host.querySelector(".v-r3");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Vs=+rvs.value, R1=+rr1.value, R2=+rr2.value, R3=+rr3.value;
    vvs.textContent=Vs+" V"; vr1.textContent=R1+" Ω"; vr2.textContent=R2+" Ω"; vr3.textContent=R3+" Ω";
    var Rp=(R2*R3)/(R2+R3), Req=R1+Rp, I=Vs/Req;
    var V1=I*R1, Vp=I*Rp, I2=Vp/R2, I3=Vp/R3;
    var Ps=Vs*I, P1=I*I*R1, P2=I2*I2*R2, P3=I3*I3*R3;
    svg.innerHTML =
      '<path d="M80 155 V180 H450 V40 H265 M80 40 H125 M195 40 H265 M80 40 V85" fill="none" stroke="#334155" stroke-width="2.4"/>'+
      '<circle cx="80" cy="120" r="26" fill="#eff6ff" stroke="#1565c0" stroke-width="2.5"/>'+
      '<text x="80" y="114" text-anchor="middle" font-size="14" font-weight="900" fill="#1565c0">+</text>'+
      '<text x="80" y="133" text-anchor="middle" font-size="14" font-weight="900" fill="#1565c0">−</text>'+
      '<text x="46" y="124" text-anchor="end" font-size="13" font-weight="800" fill="#1565c0">'+Vs+' V</text>'+
      /* R1 */
      '<rect x="125" y="28" width="70" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/>'+
      '<text x="160" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">R₁='+R1+'Ω</text>'+
      '<text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">V₁='+f1(V1)+' V</text>'+
      /* R2 branch */
      '<line x1="295" y1="40" x2="295" y2="75" stroke="#334155" stroke-width="2.4"/>'+
      '<rect x="281" y="75" width="28" height="68" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>'+
      '<line x1="295" y1="143" x2="295" y2="180" stroke="#334155" stroke-width="2.4"/>'+
      '<text x="272" y="106" text-anchor="end" font-size="12" font-weight="800" fill="#166534">R₂='+R2+'Ω</text>'+
      '<text x="272" y="124" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">I₂='+f2(I2)+' A</text>'+
      /* R3 branch */
      '<rect x="436" y="75" width="28" height="68" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>'+
      '<text x="472" y="106" text-anchor="start" font-size="12" font-weight="800" fill="#0369a1">R₃='+R3+'Ω</text>'+
      '<text x="472" y="124" text-anchor="start" font-size="11.5" font-weight="800" fill="#dc2626">I₃='+f2(I3)+' A</text>'+
      /* Node & Total current */
      '<circle cx="295" cy="40" r="4.5" fill="#1565c0"/><circle cx="295" cy="180" r="4.5" fill="#1565c0"/>'+
      '<text x="242" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">I = '+f2(I)+' A →</text>'+
      '<text x="372" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">V_p = '+f1(Vp)+' V</text>'+
      '<text x="280" y="201" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">KCL: I₂ + I₃ = '+f2(I2+I3)+' A = I  ✓   |   KVL: V₁ + V_p = '+f1(V1+Vp)+' V = V_s  ✓</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f2(Req)+' Ω</b><span>المقاومة المكافئة R_eq</span></div>'+
      '<div class="ix-stat ok"><b>'+f2(I)+' A</b><span>تيار المصدر I</span></div>'+
      '<div class="ix-stat"><b>'+f1(Ps)+' W</b><span>قدرة المصدر (مُعطاة)</span></div>'+
      '<div class="ix-stat ok"><b>'+f1(P1+P2+P3)+' W</b><span>مجموع قدرات المقاومات ✓</span></div>';
    nt.innerHTML = 'لاحظ <b>مقسم التيار</b>: الفرع ذو المقاومة الأصغر ('+(R2<R3?'R₂':'R₃')+') يسحب التيار الأكبر! ودائماً <b>R₂ ∥ R₃ = '+f2(Rp)+' Ω</b> أقل من أصغر مقاومة فيهما.';
  }
  rvs.oninput=rr1.oninput=rr2.oninput=rr3.oninput=draw; draw();
};

/* 2. e2: Source Transformation Equivalence Lab */
VIZ["el-src-tx"] = function(host){
  var form = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔄 محاكي تحويل المصادر (V_s توالي R ↔ I_s توازي R)</div><span class="ix-wbadge">قارن تأثير الحمل R_L</span></div>'+
    '<div class="ix-tabs"><button type="button" class="ix-tab on" data-f="0">صيغة مصدر الجهد (V_s + R)</button><button type="button" class="ix-tab" data-f="1">صيغة مصدر التيار (I_s ∥ R)</button></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 190"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>جهد المصدر V_s <span class="v-v">12 V</span></label><input type="range" class="r-v" min="4" max="30" step="2" value="12"></div>'+
      '<div class="ix-ctrl"><label>المقاومة المرافقة R <span class="v-r">3 Ω</span></label><input type="range" class="r-r" min="1" max="10" step="1" value="3"></div>'+
      '<div class="ix-ctrl"><label>مقاومة الحمل R_L <span class="v-l">6 Ω</span></label><input type="range" class="r-l" min="1" max="15" step="1" value="6"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rv=host.querySelector(".r-v"), rr=host.querySelector(".r-r"), rl=host.querySelector(".r-l");
  var vv=host.querySelector(".v-v"), vr=host.querySelector(".v-r"), vl=host.querySelector(".v-l");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Vs=+rv.value, R=+rr.value, RL=+rl.value, Is=Vs/R;
    vv.textContent=Vs+" V"; vr.textContent=R+" Ω"; vl.textContent=RL+" Ω";
    var IL = Vs/(R+RL), VL = IL*RL;
    var leftC = form===0
      ? '<path d="M90 140 V160 H320 M90 40 H155 M225 40 H320 M90 40 V78" fill="none" stroke="#334155" stroke-width="2.5"/>'+
        '<circle cx="90" cy="109" r="24" fill="#eff6ff" stroke="#1565c0" stroke-width="2.5"/><text x="90" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#1565c0">+</text><text x="90" y="121" text-anchor="middle" font-size="14" font-weight="900" fill="#1565c0">−</text>'+
        '<text x="58" y="114" text-anchor="end" font-size="13" font-weight="800" fill="#1565c0">V_s='+Vs+'V</text>'+
        '<rect x="155" y="28" width="70" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/><text x="190" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">R='+R+'Ω</text>'
      : '<path d="M90 133 V160 H320 M90 40 H320 M90 40 V85 M215 40 V68 M215 132 V160" fill="none" stroke="#334155" stroke-width="2.5"/>'+
        '<circle cx="90" cy="109" r="24" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><line x1="90" y1="122" x2="90" y2="96" stroke="#15803d" stroke-width="3"/><polygon points="90,92 85,101 95,101" fill="#15803d"/>'+
        '<text x="58" y="114" text-anchor="end" font-size="13" font-weight="800" fill="#15803d">I_s='+f2(Is)+'A</text>'+
        '<rect x="201" y="68" width="28" height="64" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/><text x="236" y="105" font-size="12" font-weight="800" fill="#9a3412">R='+R+'Ω</text>';
    svg.innerHTML = leftC +
      '<circle cx="320" cy="40" r="5" fill="#0f172a"/><text x="320" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">a</text>'+
      '<circle cx="320" cy="160" r="5" fill="#0f172a"/><text x="320" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">b</text>'+
      '<path d="M320 40 H430 V68 M430 132 V160 H320" fill="none" stroke="#0284c7" stroke-width="2.5"/>'+
      '<rect x="416" y="68" width="28" height="64" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/>'+
      '<text x="454" y="96" font-size="12.5" font-weight="800" fill="#0369a1">R_L = '+RL+' Ω</text>'+
      '<text x="454" y="115" font-size="12" font-weight="800" fill="#dc2626">I_L = '+f2(IL)+' A</text>'+
      '<text x="454" y="133" font-size="12" font-weight="800" fill="#15803d">V_L = '+f2(VL)+' V</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f2(Is)+' A</b><span>تيار المصدر I_s = V_s / R</span></div>'+
      '<div class="ix-stat ok"><b>'+f2(VL)+' V</b><span>جهد الحمل V_L (متطابق!)</span></div>'+
      '<div class="ix-stat ok"><b>'+f2(IL)+' A</b><span>تيار الحمل I_L (متطابق!)</span></div>';
    nt.innerHTML = 'بدّل بين الزرين بالأعلى ولاحظ: عند الطرفين <b>a–b</b> يبقى جهد وتيار الحمل (V_L و I_L) <b>متطابقين 100%</b>! اتجاه سهم مصدر التيار دائماً نحو القطب الموجب (+) لمصدر الجهد.';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ form=+b.dataset.f; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.f===form);}); draw(); };
  });
  rv.oninput=rr.oninput=rl.oninput=draw; draw();
};

/* 3. e3: 2-Node KCL Nodal Analysis Interactive Solver */
VIZ["el-nodal"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📍 مختبر التحليل العقدي (Nodal Analysis — 2 Nodes)</div><span class="ix-wbadge">حل فوري بـ KCL</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>مصدر تيار عقدة 1 (I_s1 داخل) <span class="v-i1">5 A</span></label><input type="range" class="r-i1" min="0" max="10" step="1" value="5"></div>'+
      '<div class="ix-ctrl"><label>مصدر تيار عقدة 2 (I_s2 خارج) <span class="v-i2">2 A</span></label><input type="range" class="r-i2" min="-4" max="8" step="1" value="2"></div>'+
      '<div class="ix-ctrl"><label>المقاومة المشتركة R₁₂ <span class="v-r12">4 Ω</span></label><input type="range" class="r-r12" min="1" max="10" step="1" value="4"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ri1=host.querySelector(".r-i1"), ri2=host.querySelector(".r-i2"), rr12=host.querySelector(".r-r12");
  var vi1=host.querySelector(".v-i1"), vi2=host.querySelector(".v-i2"), vr12=host.querySelector(".v-r12");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Is1=+ri1.value, Is2=+ri2.value, R1=2, R2=4, R12=+rr12.value;
    vi1.textContent=Is1+" A"; vi2.textContent=Is2+" A"; vr12.textContent=R12+" Ω";
    // G11*V1 - G12*V2 = Is1 ; -G12*V1 + G22*V2 = -Is2
    var G11 = 1/R1 + 1/R12, G12 = 1/R12, G22 = 1/R2 + 1/R12;
    var det = G11*G22 - G12*G12;
    var V1 = (Is1*G22 - G12*Is2)/det, V2 = (G12*Is1 - G11*Is2)/det;
    var I12 = (V1 - V2)/R12;
    svg.innerHTML =
      '<path d="M80 165 H480 M80 42 H240 M320 42 H480 M180 42 V72 M180 132 V165 M380 42 V72 M380 132 V165 M80 42 V80 M80 128 V165 M480 42 V80 M480 128 V165" fill="none" stroke="#334155" stroke-width="2.4"/>'+
      /* Ground symbol */
      '<line x1="280" y1="165" x2="280" y2="177" stroke="#334155" stroke-width="2.4"/><line x1="264" y1="177" x2="296" y2="177" stroke="#334155" stroke-width="2.4"/><line x1="270" y1="183" x2="290" y2="183" stroke="#334155" stroke-width="2.4"/><text x="280" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Reference (0 V)</text>'+
      /* Is1 */
      '<circle cx="80" cy="104" r="22" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><line x1="80" y1="117" x2="80" y2="91" stroke="#15803d" stroke-width="3"/><polygon points="80,87 75,96 85,96" fill="#15803d"/><text x="48" y="109" text-anchor="end" font-size="12" font-weight="800" fill="#15803d">'+Is1+' A</text>'+
      /* Is2 */
      '<circle cx="480" cy="104" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><line x1="480" y1="91" x2="480" y2="117" stroke="#dc2626" stroke-width="3"/><polygon points="480,121 475,112 485,112" fill="#dc2626"/><text x="510" y="109" font-size="12" font-weight="800" fill="#dc2626">'+Is2+' A</text>'+
      /* Resistors */
      '<rect x="167" y="72" width="26" height="60" rx="5" fill="#eff6ff" stroke="#1565c0" stroke-width="2"/><text x="160" y="107" text-anchor="end" font-size="11.5" font-weight="800" fill="#1565c0">2Ω</text>'+
      '<rect x="367" y="72" width="26" height="60" rx="5" fill="#eff6ff" stroke="#1565c0" stroke-width="2"/><text x="400" y="107" font-size="11.5" font-weight="800" fill="#1565c0">4Ω</text>'+
      '<rect x="240" y="30" width="80" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/><text x="280" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">R₁₂='+R12+'Ω</text>'+
      /* Node dots & values */
      '<circle cx="180" cy="42" r="6" fill="#1565c0"/><text x="180" y="25" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">V₁ = '+f2(V1)+' V</text>'+
      '<circle cx="380" cy="42" r="6" fill="#7c3aed"/><text x="380" y="25" text-anchor="middle" font-size="13" font-weight="900" fill="#7c3aed">V₂ = '+f2(V2)+' V</text>'+
      '<text x="280" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">I₁₂ = '+f2(Math.abs(I12))+' A '+(I12>=0?'→':'←')+'</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f2(V1)+' V</b><span>جهد العقدة V₁</span></div>'+
      '<div class="ix-stat"><b>'+f2(V2)+' V</b><span>جهد العقدة V₂</span></div>'+
      '<div class="ix-stat warn"><b>'+f2(I12)+' A</b><span>تيار R₁₂ = (V₁−V₂)/R₁₂</span></div>';
    nt.innerHTML = 'معادلتا KCL: عند العقدة 1: <bdi dir="ltr">V₁/2 + (V₁−V₂)/'+R12+' = '+Is1+'</bdi> · وعند العقدة 2: <bdi dir="ltr">(V₂−V₁)/'+R12+' + V₂/4 + '+Is2+' = 0</bdi>.';
  }
  ri1.oninput=ri2.oninput=rr12.oninput=draw; draw();
};

/* 4. e4: 2-Mesh KVL Interactive Solver */
VIZ["el-mesh"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔁 مختبر تحليل الحلقات (Mesh Analysis — 2 Loops)</div><span class="ix-wbadge">حل فوري بـ KVL</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>مصدر الحلقة 1 (V₁) <span class="v-v1">10 V</span></label><input type="range" class="r-v1" min="2" max="24" step="2" value="10"></div>'+
      '<div class="ix-ctrl"><label>مصدر الحلقة 2 (V₂) <span class="v-v2">4 V</span></label><input type="range" class="r-v2" min="0" max="20" step="2" value="4"></div>'+
      '<div class="ix-ctrl"><label>المقاومة المشتركة R_m <span class="v-rm">4 Ω</span></label><input type="range" class="r-rm" min="1" max="10" step="1" value="4"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rv1=host.querySelector(".r-v1"), rv2=host.querySelector(".r-v2"), rrm=host.querySelector(".r-rm");
  var vv1=host.querySelector(".v-v1"), vv2=host.querySelector(".v-v2"), vrm=host.querySelector(".v-rm");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var V1=+rv1.value, V2=+rv2.value, R1=2, R2=6, Rm=+rrm.value;
    vv1.textContent=V1+" V"; vv2.textContent=V2+" V"; vrm.textContent=Rm+" Ω";
    var a=R1+Rm, b=-Rm, c=-Rm, d=R2+Rm, det=a*d - b*c;
    var I1=(V1*d - b*(-V2))/det, I2=(a*(-V2) - c*V1)/det, Im=I1-I2;
    svg.innerHTML =
      '<path d="M90 165 H470 M90 42 H145 M215 42 H345 M415 42 H470 M90 42 V80 M90 128 V165 M280 42 V72 M280 132 V165 M470 42 V80 M470 128 V165" fill="none" stroke="#334155" stroke-width="2.4"/>'+
      '<circle cx="90" cy="104" r="22" fill="#eff6ff" stroke="#1565c0" stroke-width="2.3"/><text x="90" y="99" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">+</text><text x="90" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">−</text><text x="58" y="109" text-anchor="end" font-size="12" font-weight="800" fill="#1565c0">'+V1+' V</text>'+
      '<circle cx="470" cy="104" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.3"/><text x="470" y="99" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">+</text><text x="470" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">−</text><text x="502" y="109" font-size="12" font-weight="800" fill="#dc2626">'+V2+' V</text>'+
      '<rect x="145" y="30" width="70" height="24" rx="5" fill="#eff6ff" stroke="#1565c0" stroke-width="2"/><text x="180" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#1565c0">2 Ω</text>'+
      '<rect x="345" y="30" width="70" height="24" rx="5" fill="#eff6ff" stroke="#1565c0" stroke-width="2"/><text x="380" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#1565c0">6 Ω</text>'+
      '<rect x="267" y="72" width="26" height="60" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/><text x="280" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">المشتركة R_m='+Rm+'Ω ⇒ I_m = I₁ − I₂ = '+f2(Im)+' A ↓</text>'+
      /* Clockwise loop arcs */
      '<path d="M160 115 A26 26 0 1 1 196 122" fill="none" stroke="#1565c0" stroke-width="2.5"/><text x="180" y="112" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1565c0">I₁='+f2(I1)+'A</text>'+
      '<path d="M355 115 A26 26 0 1 1 391 122" fill="none" stroke="#7c3aed" stroke-width="2.5"/><text x="375" y="112" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7c3aed">I₂='+f2(I2)+'A</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f2(I1)+' A</b><span>تيار الحلقة الأولى I₁</span></div>'+
      '<div class="ix-stat"><b>'+f2(I2)+' A</b><span>تيار الحلقة الثانية I₂</span></div>'+
      '<div class="ix-stat warn"><b>'+f2(Im)+' A</b><span>تيار الفرع المشترك (I₁ − I₂)</span></div>';
    nt.innerHTML = 'معادلتا KVL: الحلقة 1: <bdi dir="ltr">'+(2+Rm)+'I₁ − '+Rm+'I₂ = '+V1+'</bdi> · الحلقة 2: <bdi dir="ltr">−'+Rm+'I₁ + '+(6+Rm)+'I₂ = −'+V2+'</bdi> (لاحظ إشارة −V₂ لأن I₂ يدخل من قطبها الموجب!).';
  }
  rv1.oninput=rv2.oninput=rrm.oninput=draw; draw();
};

/* 5. e5: Superposition & Thevenin/Norton Interactive Lab */
VIZ["el-super-th"] = function(host){
  var st = 0; // 0=Both, 1=V only, 2=I only, 3=Thevenin
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🧩 مختبر التراكب (Superposition) ومكافئ ثيفنن/نورتن</div><span class="ix-wbadge">بدّل الحالات</span></div>'+
    '<div class="ix-tabs">'+
      '<button type="button" class="ix-tab on" data-s="0">الدائرة الكاملة</button>'+
      '<button type="button" class="ix-tab" data-s="1">1) مصدر الجهد فقط (I=مفتوح)</button>'+
      '<button type="button" class="ix-tab" data-s="2">2) مصدر التيار فقط (V=قصر)</button>'+
      '<button type="button" class="ix-tab" data-s="3">مكافئ ثيفنن / نورتن</button>'+
    '</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 195"></svg></div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    // Circuit: 12V + 4Ω to node V, 6Ω load to ground, 2A entering node V.
    // V' = 12*(6/10) = 7.2 V, P' = 7.2^2/6 = 8.64 W
    // V'' = 2*(4||6) = 4.8 V, P'' = 4.8^2/6 = 3.84 W
    // Total V = 12.0 V, P = 12^2/6 = 24.0 W != 8.64+3.84 (12.48 W)
    if(st === 3){
      svg.innerHTML =
        '<text x="280" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#0d47a1">إزالة الحمل (6Ω) وإيجاد مكافئ ثيفنن (V_th, R_th) ونورتن (I_N, R_N)</text>'+
        '<rect x="36" y="44" width="230" height="128" rx="12" fill="#eff6ff" stroke="#1565c0" stroke-width="2.2"/>'+
        '<text x="151" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">Thevenin Equivalent</text>'+
        '<text x="151" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">V_th = V_oc = 12 + 2×4 = 20 V</text>'+
        '<text x="151" y="126" text-anchor="middle" font-size="13" font-weight="800" fill="#ea580c">R_th = 4 Ω (توالي)</text>'+
        '<text x="151" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">على الحمل 6Ω: V = 20×6/10 = 12 V ✓</text>'+
        '<rect x="294" y="44" width="230" height="128" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>'+
        '<text x="409" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">Norton Equivalent</text>'+
        '<text x="409" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">I_N = I_sc = 20 / 4 = 5 A</text>'+
        '<text x="409" y="126" text-anchor="middle" font-size="13" font-weight="800" fill="#ea580c">R_N = R_th = 4 Ω (توازي)</text>'+
        '<text x="409" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#1565c0">على الحمل 6Ω: I_L = 5×4/10 = 2 A ✓</text>';
      ro.innerHTML = '<div class="ix-stat ok"><b>20 V</b><span>V_th = V_oc</span></div><div class="ix-stat"><b>5 A</b><span>I_N = I_sc</span></div><div class="ix-stat warn"><b>4 Ω</b><span>R_th = R_N = V_th/I_N</span></div>';
      nt.innerHTML = 'ثيفنن ونورتن وجهان لعملة واحدة عبر تحويل المصادر: <b>V<sub>th</sub> = I<sub>N</sub> · R<sub>th</sub></b> و <b>R<sub>th</sub> = R<sub>N</sub></b>!';
      return;
    }
    var vOn = st!==2, iOn = st!==1;
    var Vn = st===0 ? 12.0 : (st===1 ? 7.2 : 4.8);
    var Pn = Vn*Vn/6;
    svg.innerHTML =
      '<path d="M90 155 H470 M90 45 H155 M225 45 H470 M290 45 V72 M290 132 V155 M90 45 V82 M90 126 V155" fill="none" stroke="#334155" stroke-width="2.4"/>'+
      (vOn
        ? '<circle cx="90" cy="104" r="22" fill="#eff6ff" stroke="#1565c0" stroke-width="2.4"/><text x="90" y="100" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">+</text><text x="90" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">−</text><text x="58" y="109" text-anchor="end" font-size="12.5" font-weight="800" fill="#1565c0">12 V</text>'
        : '<line x1="90" y1="78" x2="90" y2="132" stroke="#dc2626" stroke-width="4"/><text x="76" y="109" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">Short (0 V)</text>')+
      (iOn
        ? '<path d="M470 45 V82 M470 126 V155" stroke="#334155" stroke-width="2.4"/><circle cx="470" cy="104" r="22" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/><line x1="470" y1="116" x2="470" y2="92" stroke="#15803d" stroke-width="3"/><polygon points="470,88 465,97 475,97" fill="#15803d"/><text x="502" y="109" font-size="12.5" font-weight="800" fill="#15803d">2 A</text>'
        : '<path d="M470 45 V82 M470 126 V155" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/><circle cx="470" cy="82" r="4" fill="#fff" stroke="#dc2626" stroke-width="2"/><circle cx="470" cy="126" r="4" fill="#fff" stroke="#dc2626" stroke-width="2"/><text x="484" y="108" font-size="11.5" font-weight="800" fill="#dc2626">Open (0 A)</text>')+
      '<rect x="155" y="33" width="70" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><text x="190" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">4 Ω</text>'+
      '<rect x="276" y="72" width="28" height="60" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/><text x="314" y="107" font-size="12.5" font-weight="800" fill="#0369a1">R_L = 6 Ω</text>'+
      '<circle cx="290" cy="45" r="6" fill="#1565c0"/><text x="290" y="28" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1565c0">V = '+f1(Vn)+' V</text>'+
      '<text x="280" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">V_total = V\' (7.2) + V\'\' (4.8) = 12.0 V ✓   |   P_total = 24 W ≠ 8.64 + 3.84 W !</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(Vn)+' V</b><span>الجهد في هذه الحالة</span></div>'+
      '<div class="ix-stat"><b>'+f2(Vn/6)+' A</b><span>التيار في 6Ω</span></div>'+
      '<div class="ix-stat warn"><b>'+f2(Pn)+' W</b><span>قدرة 6Ω (لا تُجمع بالتراكب!)</span></div>';
    nt.innerHTML = '<b>قاعدة ذهبية:</b> التراكب ينطبق على الجهود والتيارات (علاقات خطية) فقط: <b>V = V′ + V″</b>؛ أما <b>القدرة P = V²/R فهي تربيعية</b> فلا تُجمع أبداً بالتراكب!';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ st=+b.dataset.s; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.s===st);}); draw(); };
  });
  draw();
};

/* 6. e6: AC Impedance, Power Triangle & Max Power Transfer */
VIZ["el-ac-power"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">〰️ مختبر التيار المتردد ومثلث القدرة (P, Q, S) وأقصى نقل للقدرة</div><span class="ix-wbadge">V_rms = 120 V</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>المقاومة R <span class="v-r">30 Ω</span></label><input type="range" class="r-r" min="10" max="60" step="5" value="30"></div>'+
      '<div class="ix-ctrl"><label>المفاعلة الحثية X_L = ωL <span class="v-xl">60 Ω</span></label><input type="range" class="r-xl" min="0" max="80" step="5" value="60"></div>'+
      '<div class="ix-ctrl"><label>المفاعلة السعوية X_C = 1/ωC <span class="v-xc">20 Ω</span></label><input type="range" class="r-xc" min="0" max="80" step="5" value="20"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rr=host.querySelector(".r-r"), rxl=host.querySelector(".r-xl"), rxc=host.querySelector(".r-xc");
  var vr=host.querySelector(".v-r"), vxl=host.querySelector(".v-xl"), vxc=host.querySelector(".v-xc");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var R=+rr.value, XL=+rxl.value, XC=+rxc.value, V=120;
    vr.textContent=R+" Ω"; vxl.textContent=XL+" Ω"; vxc.textContent=XC+" Ω";
    var X = XL - XC, Z = Math.sqrt(R*R + X*X), phi = Math.atan2(X, R), deg = phi*180/Math.PI;
    var I = V/Z, P = I*I*R, Q = I*I*X, S = V*I, pf = Math.cos(phi);
    var pfType = Math.abs(X)<0.5 ? "Unity (رنين!)" : (X>0 ? "Lagging (حثي)" : "Leading (سعوي)");
    // Left: Power Triangle [45..265], Right: v(t) & i(t) waveforms [305..540]
    var sc = 135/Math.max(S, 120);
    var px = 70 + clamp(P*sc, 20, 175), py = 115 - clamp(Q*sc, -75, 75);
    var vPath="M", iPath="M";
    for(var k=0;k<=48;k++){
      var th = (k/48)*2*Math.PI, x = 310 + (k/48)*225;
      var yv = 115 - 58*Math.sin(th), yi = 115 - 42*Math.sin(th - phi);
      vPath += (k?"L":"")+f1(x)+" "+f1(yv);
      iPath += (k?"L":"")+f1(x)+" "+f1(yi);
    }
    svg.innerHTML =
      '<text x="155" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">مثلث القدرة (P, Q, S)</text>'+
      '<line x1="70" y1="115" x2="'+f1(px)+'" y2="115" stroke="#15803d" stroke-width="3.2"/>'+
      '<line x1="'+f1(px)+'" y1="115" x2="'+f1(px)+'" y2="'+f1(py)+'" stroke="#dc2626" stroke-width="3"/>'+
      '<line x1="70" y1="115" x2="'+f1(px)+'" y2="'+f1(py)+'" stroke="#1565c0" stroke-width="3.2"/>'+
      '<text x="'+f1((70+px)/2)+'" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">P='+Math.round(P)+' W</text>'+
      '<text x="'+f1(px+6)+'" y="'+f1((115+py)/2+4)+'" font-size="11.5" font-weight="800" fill="#dc2626">Q='+Math.round(Q)+' var</text>'+
      '<text x="'+f1((70+px)/2-10)+'" y="'+f1((115+py)/2-8)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">S='+Math.round(S)+' VA</text>'+
      '<text x="155" y="198" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">Z = '+R+(X>=0?' + j':' − j')+Math.abs(X)+' = '+f1(Z)+'∠'+f1(deg)+'° Ω</text>'+
      /* Waveforms */
      '<text x="422" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">الموجتان v(t) و i(t) — فرق الطور φ = '+f1(deg)+'°</text>'+
      '<line x1="305" y1="115" x2="540" y2="115" stroke="#94a3b8" stroke-width="1.5"/>'+
      '<path d="'+vPath+'" fill="none" stroke="#1565c0" stroke-width="2.5"/>'+
      '<path d="'+iPath+'" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="6 3"/>'+
      '<text x="422" y="198" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">أقصى نقل للقدرة عند Z_L = Z_th* = '+R+(X>=0?' − j':' + j')+Math.abs(X)+' Ω</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f2(I)+' A</b><span>التيار الفعّال I_rms</span></div>'+
      '<div class="ix-stat ok"><b>'+f1(P)+' W</b><span>القدرة الفعالة P</span></div>'+
      '<div class="ix-stat '+(Math.abs(X)<0.5?'ok':'warn')+'"><b>'+f2(pf)+' · '+pfType+'</b><span>عامل القدرة pf = cos φ</span></div>'+
      '<div class="ix-stat"><b>'+f1(V*V/(4*R))+' W</b><span>P_max (لو Z هو Z_th)</span></div>';
    nt.innerHTML = 'في حالة الرنين (X_L = X_C) تنعدم القدرة غير الفعالة Q = 0 ويصبح عامل القدرة 1 (Unity)! وفي أقصى نقل للقدرة نلغي المفاعلة بجعل <b>Z_L = Z_th*</b>.';
  }
  rr.oninput=rxl.oninput=rxc.oninput=draw; draw();
};

/* 7. e7: Magnetic Circuit + Air-Gap Reluctance Lab */
VIZ["el-mag"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🧲 مختبر الدائرة المغناطيسية وتأثير الفجوة الهوائية (Air Gap)</div><span class="ix-wbadge">N=300، l_c=0.4m، A=4cm²</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 195"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>تيار الملف I <span class="v-i">2.0 A</span></label><input type="range" class="r-i" min="0.5" max="6" step="0.5" value="2"></div>'+
      '<div class="ix-ctrl"><label>طول الفجوة الهوائية g <span class="v-g">2.0 mm</span></label><input type="range" class="r-g" min="0" max="6" step="0.5" value="2"></div>'+
      '<div class="ix-ctrl"><label>النفاذية النسبية للقلب μ_r <span class="v-m">1000</span></label><input type="range" class="r-m" min="200" max="3000" step="200" value="1000"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), ri=host.querySelector(".r-i"), rg=host.querySelector(".r-g"), rm=host.querySelector(".r-m");
  var vi=host.querySelector(".v-i"), vg=host.querySelector(".v-g"), vm=host.querySelector(".v-m");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var I=+ri.value, gmm=+rg.value, mur=+rm.value, N=300, lc=0.4, A=4e-4, mu0=4*Math.PI*1e-7;
    vi.textContent=f1(I)+" A"; vg.textContent=f1(gmm)+" mm"; vm.textContent=mur;
    var g = gmm/1000;
    var Rc = lc/(mu0*mur*A), Rg = g/(mu0*A), Rtot = Rc + Rg;
    var mmf = N*I, phi = mmf/Rtot, B = phi/A, L = N*N/Rtot, W = 0.5*L*I*I;
    var pctGap = Rtot>0 ? (Rg/Rtot)*100 : 0;
    var gapPx = gmm*4.5;
    svg.innerHTML =
      /* C-core drawing on left */
      '<rect x="55" y="34" width="165" height="128" rx="14" fill="none" stroke="#475569" stroke-width="22"/>'+
      (gapPx>0 ? '<rect x="206" y="'+f1(98-gapPx/2)+'" width="30" height="'+f1(gapPx)+'" fill="#fff"/>' : '')+
      (gapPx>0 ? '<text x="234" y="102" font-size="11.5" font-weight="800" fill="#dc2626">← g='+f1(gmm)+'mm</text>' : '')+
      /* Coil on left leg */
      '<rect x="38" y="64" width="34" height="68" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="2.4"/>'+
      '<text x="55" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">N·I</text>'+
      '<text x="137" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#1565c0">B = '+f2(B)+' T</text>'+
      /* Reluctance bar comparison on right */
      '<text x="415" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d47a1">توزيع الممانعة المغناطيسية ℛ = ℛ_c + ℛ_g</text>'+
      '<rect x="305" y="58" width="220" height="32" rx="8" fill="#e2e8f0"/>'+
      '<rect x="305" y="58" width="'+f1(220*(1-pctGap/100))+'" height="32" rx="8" fill="#1565c0"/>'+
      '<rect x="'+f1(305+220*(1-pctGap/100))+'" y="58" width="'+f1(220*(pctGap/100))+'" height="32" rx="6" fill="#dc2626"/>'+
      '<text x="305" y="110" font-size="11.5" font-weight="800" fill="#1565c0">القلب ℛ_c: '+Math.round(100-pctGap)+'%</text>'+
      '<text x="525" y="110" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">الفجوة ℛ_g: '+Math.round(pctGap)+'%</text>'+
      '<text x="415" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">كثافة الطاقة بالفجوة B²/(2μ₀) = '+f1((B*B/(2*mu0))/1000)+' kJ/m³</text>'+
      '<text x="415" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">قوة الجذب F ≈ B²A/(2μ₀) = '+f1(B*B*A/(2*mu0))+' N</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f2(B)+' T</b><span>كثافة الفيض B</span></div>'+
      '<div class="ix-stat"><b>'+f2(phi*1000)+' mWb</b><span>الفيض Φ = NI / ℛ</span></div>'+
      '<div class="ix-stat ok"><b>'+f3(L)+' H</b><span>المحاثة L = N² / ℛ</span></div>'+
      '<div class="ix-stat warn"><b>'+f3(W)+' J</b><span>الطاقة المخزنة ½LI²</span></div>';
    nt.innerHTML = gmm>0
      ? 'رغم أن الفجوة ('+f1(gmm)+' mm) أصغر بمئات المرات من طول القلب (400 mm)، فإنها تشكّل <b>'+Math.round(pctGap)+'%</b> من الممانعة الكلية وتخزن معظم الطاقة المغناطيسية!'
      : 'عند g = 0 (قلب مغلق بلا فجوة) تهبط الممانعة بشدة ويرتفع الفيض والمحاثة لأقصى قيمة (لكن عملياً يدخل الحديد منطقة التشبّع!).';
  }
  ri.oninput=rg.oninput=rm.oninput=draw; draw();
};

/* 8. e8: Single-Phase Transformer Efficiency Curve & Max Efficiency */
VIZ["el-xfmr"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔌 منحنى كفاءة المحول أحادي الطور والحمل الأمثل (10 kVA)</div><span class="ix-wbadge">P_cu = P_core عند القمة</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 215"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>نسبة التحميل x <span class="v-x">0.80</span></label><input type="range" class="r-x" min="0.1" max="1.3" step="0.05" value="0.8"></div>'+
      '<div class="ix-ctrl"><label>خسائر الحديد P_core <span class="v-pc">125 W</span></label><input type="range" class="r-pc" min="50" max="300" step="25" value="125"></div>'+
      '<div class="ix-ctrl"><label>خسائر النحاس بالحمل الكامل P_cu,fl <span class="v-cu">200 W</span></label><input type="range" class="r-cu" min="50" max="400" step="25" value="200"></div>'+
      '<div class="ix-ctrl"><label>عامل القدرة cos φ <span class="v-pf">0.85</span></label><input type="range" class="r-pf" min="0.5" max="1.0" step="0.05" value="0.85"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rx=host.querySelector(".r-x"), rpc=host.querySelector(".r-pc"), rcu=host.querySelector(".r-cu"), rpf=host.querySelector(".r-pf");
  var vx=host.querySelector(".v-x"), vpc=host.querySelector(".v-pc"), vcu=host.querySelector(".v-cu"), vpf=host.querySelector(".v-pf");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var x=+rx.value, Pc=+rpc.value, Pcufl=+rcu.value, pf=+rpf.value, S=10000;
    vx.textContent=f2(x)+" ("+Math.round(x*100)+"%)"; vpc.textContent=Pc+" W"; vcu.textContent=Pcufl+" W"; vpf.textContent=f2(pf);
    var etaOf = function(xv){ var po=xv*S*pf; return po/(po+Pc+xv*xv*Pcufl)*100; };
    var xOpt = Math.sqrt(Pc/Pcufl), etaMax = etaOf(xOpt), etaCur = etaOf(x), PcuCur = x*x*Pcufl;
    var xMap = function(xv){ return 65 + (xv/1.35)*445; };
    var yMap = function(et){ return 190 - clamp((et - 75)/25, 0, 1)*155; };
    var path = "M";
    for(var k=1;k<=40;k++){
      var xv = 0.05 + (k/40)*1.3;
      path += (k>1?"L":"")+f1(xMap(xv))+" "+f1(yMap(etaOf(xv)));
    }
    var xoX = clamp(xMap(xOpt), 65, 510), xoY = yMap(etaMax);
    svg.innerHTML =
      '<line x1="65" y1="190" x2="525" y2="190" stroke="#334155" stroke-width="2"/><line x1="65" y1="190" x2="65" y2="25" stroke="#334155" stroke-width="2"/>'+
      '<text x="520" y="207" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">Load Fraction x</text>'+
      '<text x="55" y="34" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">η (%)</text>'+
      '<text x="58" y="38" text-anchor="end" font-size="10" fill="#64748b">100%</text><text x="58" y="190" text-anchor="end" font-size="10" fill="#64748b">75%</text>'+
      '<path d="'+path+'" fill="none" stroke="#1565c0" stroke-width="3"/>'+
      '<line x1="'+f1(xoX)+'" y1="'+f1(xoY)+'" x2="'+f1(xoX)+'" y2="190" stroke="#15803d" stroke-width="1.8" stroke-dasharray="5 4"/>'+
      '<circle cx="'+f1(xoX)+'" cy="'+f1(xoY)+'" r="5.5" fill="#15803d"/>'+
      '<text x="'+f1(xoX)+'" y="'+f1(xoY-10)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Peak: x_opt='+f2(xOpt)+' (η='+f2(etaMax)+'%)</text>'+
      '<circle cx="'+f1(xMap(x))+'" cy="'+f1(yMap(etaCur))+'" r="6.5" fill="#dc2626" stroke="#fff" stroke-width="2"/>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f2(etaCur)+'%</b><span>الكفاءة الحالية η</span></div>'+
      '<div class="ix-stat"><b>'+f2(xOpt)+' ('+f1(xOpt*10)+' kVA)</b><span>الحمل الأمثل x_opt</span></div>'+
      '<div class="ix-stat"><b>'+Math.round(Pc)+' W</b><span>خسائر الحديد (ثابتة)</span></div>'+
      '<div class="ix-stat warn"><b>'+Math.round(PcuCur)+' W</b><span>خسائر النحاس x²·P_cu,fl</span></div>';
    nt.innerHTML = 'تتحقق <b>أقصى كفاءة</b> بالضبط عندما تتساوى الخسائر المتغيرة (النحاس <b>x²·P<sub>cu,fl</sub></b>) مع الخسائر الثابتة (الحديد <b>P<sub>core</sub></b>)، أي عند <b>x<sub>opt</sub> = √(P<sub>core</sub> / P<sub>cu,fl</sub>)</b>.';
  }
  rx.oninput=rpc.oninput=rcu.oninput=rpf.oninput=draw; draw();
};

/* 9. e9: Separately-Excited DC Motor Speed & Back-EMF Lab */
VIZ["el-dc"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚙️ مختبر محرك التيار المستمر (V_t = E_a + I_a R_a)</div><span class="ix-wbadge">K_e = 2.22 V·s/rad</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 190"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>جهد الأطراف V_t <span class="v-vt">240 V</span></label><input type="range" class="r-vt" min="120" max="280" step="8" value="240"></div>'+
      '<div class="ix-ctrl"><label>تيار المنتج I_a (الحمل) <span class="v-ia">32.5 A</span></label><input type="range" class="r-ia" min="5" max="80" step="2.5" value="32.5"></div>'+
      '<div class="ix-ctrl"><label>مقاومة المنتج R_a <span class="v-ra">0.22 Ω</span></label><input type="range" class="r-ra" min="0.1" max="1.0" step="0.06" value="0.22"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rvt=host.querySelector(".r-vt"), ria=host.querySelector(".r-ia"), rra=host.querySelector(".r-ra");
  var vvt=host.querySelector(".v-vt"), via=host.querySelector(".v-ia"), vra=host.querySelector(".v-ra");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Vt=+rvt.value, Ia=+ria.value, Ra=+rra.value, Ke=2.223;
    vvt.textContent=Vt+" V"; via.textContent=f1(Ia)+" A"; vra.textContent=f2(Ra)+" Ω";
    var drop = Ia*Ra, Ea = Math.max(0, Vt - drop), w = Ea/Ke, rpm = w*60/(2*Math.PI);
    var Pin = Vt*Ia, Pdev = Ea*Ia, Pcu = Ia*Ia*Ra, T = Ke*Ia;
    var pctEa = Vt>0 ? (Ea/Vt)*100 : 0;
    svg.innerHTML =
      '<path d="M85 150 H335 V125 M85 45 H145 M215 45 H335 V70 M85 45 V78 M85 122 V150" fill="none" stroke="#334155" stroke-width="2.4"/>'+
      '<circle cx="85" cy="100" r="22" fill="#eff6ff" stroke="#1565c0" stroke-width="2.4"/><text x="85" y="95" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">+</text><text x="85" y="112" text-anchor="middle" font-size="13" font-weight="900" fill="#1565c0">−</text><text x="54" y="105" text-anchor="end" font-size="12.5" font-weight="800" fill="#1565c0">'+Vt+'V</text>'+
      '<rect x="145" y="33" width="70" height="24" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2.2"/><text x="180" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">R_a='+f2(Ra)+'Ω</text>'+
      '<circle cx="335" cy="98" r="28" fill="#dcfce7" stroke="#15803d" stroke-width="2.6"/><text x="335" y="94" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">M</text><text x="335" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">E_a='+f1(Ea)+'V</text>'+
      '<text x="260" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">I_a = '+f1(Ia)+' A →</text>'+
      /* Speed gauge on right */
      '<rect x="395" y="34" width="145" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'+
      '<text x="467" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">السرعة n</text>'+
      '<text x="467" y="98" text-anchor="middle" font-size="22" font-weight="900" fill="#1565c0">'+Math.round(rpm)+'</text>'+
      '<text x="467" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#1565c0">rpm</text>'+
      '<text x="467" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">العزم T = '+f1(T)+' N·m</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(Ea)+' V ('+Math.round(pctEa)+'%)</b><span>القوة العكسية E_a</span></div>'+
      '<div class="ix-stat"><b>'+Math.round(rpm)+' rpm</b><span>السرعة n = 60E_a/(2πK_e)</span></div>'+
      '<div class="ix-stat"><b>'+f2(Pdev/1000)+' kW</b><span>القدرة المحوّلة E_a·I_a</span></div>'+
      '<div class="ix-stat warn"><b>'+Math.round(Pcu)+' W</b><span>خسائر النحاس I_a²R_a</span></div>';
    nt.innerHTML = 'التحكم بجهد المنتج <b>V<sub>t</sub></b> هو أنظف طريقة لتغيير السرعة (تحت السرعة المقننة): عند خفض V<sub>t</sub> مع ثبات المجال ينخفض E<sub>a</sub> فتتباطأ السرعة n مباشرة!';
  }
  rvt.oninput=ria.oninput=rra.oninput=draw; draw();
};

/* 10. e10: 3-Phase Induction Motor Slip & Power Flow Waterfall */
VIZ["el-ind"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🌀 شلال القدرة والانزلاق في المحرك الحثي ثلاثي الأطوار</div><span class="ix-wbadge">P_in = 42.4 kW</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>عدد الأقطاب p <span class="v-p">4 poles</span></label><input type="range" class="r-p" min="2" max="8" step="2" value="4"></div>'+
      '<div class="ix-ctrl"><label>التردد f <span class="v-f">50 Hz</span></label><input type="range" class="r-f" min="50" max="60" step="10" value="50"></div>'+
      '<div class="ix-ctrl"><label>الانزلاق s <span class="v-s">2.0%</span></label><input type="range" class="r-s" min="0.005" max="0.15" step="0.005" value="0.02"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rp=host.querySelector(".r-p"), rf=host.querySelector(".r-f"), rs=host.querySelector(".r-s");
  var vp=host.querySelector(".v-p"), vf=host.querySelector(".v-f"), vs=host.querySelector(".v-s");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var p=+rp.value, f=+rf.value, s=+rs.value;
    vp.textContent=p+" poles"; vf.textContent=f+" Hz"; vs.textContent=f1(s*100)+"% ("+f3(s)+")";
    var ns = 120*f/p, n = ns*(1-s), fr = s*f;
    var Pin = 42.4, Pscl = 2.0, Pcore = 1.8, Pag = Pin - Pscl - Pcore; // 38.6 kW
    var Prcl = s*Pag, Pconv = (1-s)*Pag, Pmech = 0.6, Pout = Math.max(0, Pconv - Pmech);
    var eta = (Pout/Pin)*100, w = 2*Math.PI*n/60, T = w>0 ? (Pout*1000)/w : 0;
    var bar = function(x, val, col, lab){
      var h = clamp((val/45)*130, 12, 130), y = 165 - h;
      return '<rect x="'+x+'" y="'+f1(y)+'" width="92" height="'+f1(h)+'" rx="8" fill="'+col+'" fill-opacity="0.82"/>'+
        '<text x="'+(x+46)+'" y="'+f1(y-8)+'" text-anchor="middle" font-size="12" font-weight="900" fill="'+col+'">'+f1(val)+' kW</text>'+
        '<text x="'+(x+46)+'" y="185" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">'+lab+'</text>';
    };
    svg.innerHTML =
      bar(34, Pin, "#1565c0", "P_in") +
      '<text x="148" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">−3.8 kW</text><text x="148" y="102" text-anchor="middle" font-size="9.5" fill="#64748b">(Stator+Core)</text>'+
      bar(170, Pag, "#0284c7", "P_ag (فجوة)") +
      '<text x="284" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">−'+f2(Prcl)+' kW</text><text x="284" y="102" text-anchor="middle" font-size="9.5" fill="#64748b">(s·P_ag)</text>'+
      bar(306, Pconv, "#0f766e", "P_conv") +
      '<text x="420" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">−0.6 kW</text><text x="420" y="102" text-anchor="middle" font-size="9.5" fill="#64748b">(Mech)</text>'+
      bar(442, Pout, "#15803d", "P_out (الخرج)");
    ro.innerHTML =
      '<div class="ix-stat"><b>'+Math.round(ns)+' / '+Math.round(n)+' rpm</b><span>المتزامنة n_s / الفعلية n</span></div>'+
      '<div class="ix-stat ok"><b>'+f2(fr)+' Hz</b><span>تردد الدوار f_r = s·f</span></div>'+
      '<div class="ix-stat ok"><b>'+f1(eta)+'%</b><span>الكفاءة η = P_out / P_in</span></div>'+
      '<div class="ix-stat"><b>'+f1(T)+' N·m</b><span>عزم العمود T_shaft</span></div>';
    nt.innerHTML = 'النسبة الذهبية في المحرك الحثي: <b>P<sub>ag</sub> : P<sub>rcl</sub> : P<sub>conv</sub> = 1 : s : (1 − s)</b>. كلما زاد الانزلاق s زادت خسائر نحاس الدوار <b>s·P<sub>ag</sub></b> وانخفضت الكفاءة!';
  }
  rp.oninput=rf.oninput=rs.oninput=draw; draw();
};

})();
