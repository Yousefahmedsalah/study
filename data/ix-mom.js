/* رسومات تفاعلية لمادة ميكانيكا المواد — MDP212s (w1..w10) */
(function(){
"use strict";
var VIZ = window.IXVIZ = window.IXVIZ || {};
function f1(n){ return (Math.round(n*10)/10).toFixed(1); }
function f2(n){ return (Math.round(n*100)/100).toFixed(2); }
function clamp(x,a,b){ return Math.max(a, Math.min(b, x)); }

/* 1. w1: Simply-Supported Beam SFD & BMD (Tension-side convention!) */
VIZ["mm-nvm"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📐 محاكي مخططات القص والعزوم (V & M) — العزم الموجب للأسفل (جهة الشد)</div><span class="ix-wbadge">L = 6 m</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 250"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>قوة مركزة P <span class="v-p">20 kN</span></label><input type="range" class="r-p" min="0" max="40" step="2" value="20"></div>'+
      '<div class="ix-ctrl"><label>موضع القوة a <span class="v-a">2.5 m</span></label><input type="range" class="r-a" min="1" max="5" step="0.5" value="2.5"></div>'+
      '<div class="ix-ctrl"><label>حمل موزع w <span class="v-w">4 kN/m</span></label><input type="range" class="r-w" min="0" max="10" step="1" value="4"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rp=host.querySelector(".r-p"), ra=host.querySelector(".r-a"), rw=host.querySelector(".r-w");
  var vp=host.querySelector(".v-p"), va=host.querySelector(".v-a"), vw=host.querySelector(".v-w");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var L=6, P=+rp.value, a=+ra.value, w=+rw.value;
    vp.textContent=P+" kN"; va.textContent=f1(a)+" m"; vw.textContent=w+" kN/m";
    var RB = (P*a + w*L*L/2)/L, RA = P + w*L - RB;
    var xOf = function(x){ return 60 + (x/L)*440; };
    // Compute V(x) and M(x)
    var vPts=[], mPts=[], vmax=1, mmax=1, mPeak=0, xPeak=0;
    for(var k=0;k<=60;k++){
      var x = (k/60)*L;
      var V = RA - w*x - (x>a?P:0);
      var M = RA*x - 0.5*w*x*x - (x>a?P*(x-a):0);
      if(Math.abs(V)>vmax) vmax=Math.abs(V);
      if(Math.abs(M)>mmax) mmax=Math.abs(M);
      if(M>mPeak){ mPeak=M; xPeak=x; }
      vPts.push([x,V]); mPts.push([x,M]);
    }
    var yV0=125, yM0=182;
    var vPath="M60 "+yV0+" "+vPts.map(function(pt){ return "L"+f1(xOf(pt[0]))+" "+f1(yV0 - (pt[1]/vmax)*34); }).join(" ")+" L500 "+yV0+" Z";
    // Tension-side BMD: positive sagging M plotted DOWNWARD!
    var mPath="M60 "+yM0+" "+mPts.map(function(pt){ return "L"+f1(xOf(pt[0]))+" "+f1(yM0 + (pt[1]/mmax)*48); }).join(" ")+" L500 "+yM0+" Z";
    svg.innerHTML =
      /* Beam */
      '<line x1="60" y1="54" x2="500" y2="54" stroke="#334155" stroke-width="5"/>'+
      '<polygon points="60,56 50,70 70,70" fill="#1565c0"/><circle cx="500" cy="63" r="6" fill="#1565c0"/>'+
      (w>0 ? '<rect x="60" y="34" width="440" height="16" fill="#0ea5e9" fill-opacity="0.22" stroke="#0284c7" stroke-width="1.4"/><text x="280" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">w = '+w+' kN/m</text>' : '')+
      (P>0 ? '<line x1="'+f1(xOf(a))+'" y1="12" x2="'+f1(xOf(a))+'" y2="48" stroke="#dc2626" stroke-width="3.5"/><polygon points="'+f1(xOf(a))+',52 '+f1(xOf(a)-5)+',42 '+f1(xOf(a)+5)+',42" fill="#dc2626"/><text x="'+f1(xOf(a)+8)+'" y="22" font-size="11.5" font-weight="800" fill="#dc2626">P='+P+'kN</text>' : '')+
      '<text x="48" y="68" text-anchor="end" font-size="10.5" font-weight="800" fill="#1565c0">R_A='+f1(RA)+'</text>'+
      '<text x="512" y="68" font-size="10.5" font-weight="800" fill="#1565c0">R_B='+f1(RB)+'</text>'+
      /* SFD */
      '<line x1="60" y1="'+yV0+'" x2="500" y2="'+yV0+'" stroke="#64748b" stroke-width="1.4"/>'+
      '<path d="'+vPath+'" fill="#1565c0" fill-opacity="0.22" stroke="#1565c0" stroke-width="2.2"/>'+
      '<text x="52" y="'+(yV0+4)+'" text-anchor="end" font-size="11.5" font-weight="800" fill="#1565c0">V</text>'+
      /* BMD (downward = tension side +) */
      '<line x1="60" y1="'+yM0+'" x2="500" y2="'+yM0+'" stroke="#64748b" stroke-width="1.4"/>'+
      '<path d="'+mPath+'" fill="#ea580c" fill-opacity="0.22" stroke="#ea580c" stroke-width="2.5"/>'+
      '<text x="52" y="'+(yM0+4)+'" text-anchor="end" font-size="11.5" font-weight="800" fill="#ea580c">M (+↓)</text>'+
      '<circle cx="'+f1(xOf(xPeak))+'" cy="'+f1(yM0+48)+'" r="4.5" fill="#dc2626"/>'+
      '<text x="'+f1(xOf(xPeak))+'" y="244" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">M_max = +'+f1(mPeak)+' kN·m عند x = '+f2(xPeak)+' m (حيث V = 0!)</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f1(RA)+' / '+f1(RB)+' kN</b><span>ردا الفعل R_A / R_B</span></div>'+
      '<div class="ix-stat ok"><b>'+f1(mPeak)+' kN·m</b><span>أقصى عزم M_max</span></div>'+
      '<div class="ix-stat warn"><b>'+f2(xPeak)+' m</b><span>موضع V = 0 (القمة)</span></div>';
    nt.innerHTML = 'قاعدة المنهج: العزم الموجب (Sagging) يُرسم <b>للأسفل على جهة الشد (Tension side)</b>، وأقصى عزم يحدث دائماً عند نقطة انعدام القص <b>V = 0</b>!';
  }
  rp.oninput=ra.oninput=rw.oninput=draw; draw();
};

/* 2. w2: Bending Normal Stress & Transverse Shear Stress Distribution */
VIZ["mm-bend-shear"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📊 توزيع إجهاد الانحناء (σ = My/I) وإجهاد القص المستعرض (τ = VQ/It)</div><span class="ix-wbadge">مقطع مستطيل b × h</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>العزم M <span class="v-m">15 kN·m</span></label><input type="range" class="r-m" min="2" max="40" step="2" value="15"></div>'+
      '<div class="ix-ctrl"><label>قوة القص V <span class="v-v">30 kN</span></label><input type="range" class="r-v" min="5" max="80" step="5" value="30"></div>'+
      '<div class="ix-ctrl"><label>ارتفاع المقطع h (مع b=50 mm) <span class="v-h">120 mm</span></label><input type="range" class="r-h" min="60" max="200" step="10" value="120"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rm=host.querySelector(".r-m"), rv=host.querySelector(".r-v"), rh=host.querySelector(".r-h");
  var vm=host.querySelector(".v-m"), vv=host.querySelector(".v-v"), vh=host.querySelector(".v-h");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var M=+rm.value*1e6, V=+rv.value*1e3, b=50, h=+rh.value; // N·mm, N, mm
    vm.textContent=+rm.value+" kN·m"; vv.textContent=+rv.value+" kN"; vh.textContent=h+" mm";
    var I = b*h*h*h/12, A = b*h;
    var sigMax = M*(h/2)/I, tauMax = 1.5*V/A, tauAvg = V/A;
    var bh = clamp(h*0.65, 55, 130), topY = 105 - bh/2, botY = 105 + bh/2;
    svg.innerHTML =
      /* Cross section */
      '<text x="85" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">المقطع (b×h)</text>'+
      '<rect x="60" y="'+f1(topY)+'" width="50" height="'+f1(bh)+'" fill="#e2e8f0" stroke="#334155" stroke-width="2.4"/>'+
      '<line x1="35" y1="105" x2="525" y2="105" stroke="#64748b" stroke-width="1.4" stroke-dasharray="6 4"/>'+
      '<text x="48" y="102" text-anchor="end" font-size="10.5" font-weight="800" fill="#475569">N.A.</text>'+
      /* Bending stress triangle (max at top/bottom, 0 at NA) */
      '<text x="260" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">إجهاد الانحناء σ = My/I (خطي)</text>'+
      '<line x1="260" y1="'+f1(topY)+'" x2="260" y2="'+f1(botY)+'" stroke="#334155" stroke-width="2"/>'+
      '<polygon points="260,'+f1(topY)+' 195,'+f1(topY)+' 260,105" fill="#dc2626" fill-opacity="0.25" stroke="#dc2626" stroke-width="2.2"/>'+
      '<polygon points="260,'+f1(botY)+' 325,'+f1(botY)+' 260,105" fill="#1565c0" fill-opacity="0.25" stroke="#1565c0" stroke-width="2.2"/>'+
      '<text x="192" y="'+f1(topY-6)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">ضغط −'+f1(sigMax)+' MPa</text>'+
      '<text x="328" y="'+f1(botY+14)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#1565c0">شد +'+f1(sigMax)+' MPa</text>'+
      /* Shear stress parabola (0 at top/bottom, max at NA) */
      '<text x="450" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">القص المستعرض τ = VQ/It (قطع مكافئ)</text>'+
      '<line x1="415" y1="'+f1(topY)+'" x2="415" y2="'+f1(botY)+'" stroke="#334155" stroke-width="2"/>'+
      '<path d="M415 '+f1(topY)+' Q520 105 415 '+f1(botY)+' Z" fill="#0f766e" fill-opacity="0.25" stroke="#0f766e" stroke-width="2.4"/>'+
      '<text x="478" y="100" font-size="11.5" font-weight="800" fill="#0f766e">τ_max = '+f2(tauMax)+' MPa</text>'+
      '<text x="455" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">لاحظ: عند المحور المتعادل (N.A.) يكون σ=0 و τ=τ_max!</text>';
    ro.innerHTML =
      '<div class="ix-stat warn"><b>'+f1(sigMax)+' MPa</b><span>أقصى إجهاد انحناء σ_max</span></div>'+
      '<div class="ix-stat ok"><b>'+f2(tauMax)+' MPa</b><span>أقصى قص τ_max = 1.5·V/A</span></div>'+
      '<div class="ix-stat"><b>'+f2(tauAvg)+' MPa</b><span>متوسط القص V/A</span></div>';
    nt.innerHTML = 'جرّب مضاعفة الارتفاع <b>h</b> ولاحظ كيف ينخفض إجهاد الانحناء σ للربع (لأن <b>S = bh²/6 ∝ h²</b>)! وعكس بعضهما: أقصى انحناء على الحافة، وأقصى قص عند المحور المتعادل (N.A.).';
  }
  rm.oninput=rv.oninput=rh.oninput=draw; draw();
};

/* 3. w3: Torsion Solid vs Hollow Shaft Comparison */
VIZ["mm-torsion"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🌀 مختبر الالتواء: عمود مصمت مقابل مجوّف (τ = Tr/J و φ = TL/JG)</div><span class="ix-wbadge">G = 80 GPa · L = 1 m</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 195"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>عزم الالتواء T <span class="v-t">800 N·m</span></label><input type="range" class="r-t" min="100" max="2000" step="100" value="800"></div>'+
      '<div class="ix-ctrl"><label>القطر الخارجي d_o <span class="v-do">50 mm</span></label><input type="range" class="r-do" min="30" max="80" step="5" value="50"></div>'+
      '<div class="ix-ctrl"><label>نسبة القطر الداخلي d_i / d_o <span class="v-r">0.60</span></label><input type="range" class="r-r" min="0" max="0.85" step="0.05" value="0.6"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rt=host.querySelector(".r-t"), rdo=host.querySelector(".r-do"), rr=host.querySelector(".r-r");
  var vt=host.querySelector(".v-t"), vdo=host.querySelector(".v-do"), vr=host.querySelector(".v-r");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var T=+rt.value*1000, do_=+rdo.value, rat=+rr.value, di=do_*rat, G=80000, L=1000;
    vt.textContent=+rt.value+" N·m"; vdo.textContent=do_+" mm"; vr.textContent=f2(rat)+" (d_i="+f1(di)+"mm)";
    var Jsol = Math.PI*Math.pow(do_,4)/32, Jhol = Math.PI*(Math.pow(do_,4)-Math.pow(di,4))/32;
    var tauSol = T*(do_/2)/Jsol, tauHol = T*(do_/2)/Jhol;
    var phiHol = (T*L/(Jhol*G))*(180/Math.PI);
    var wtSave = rat*rat*100;
    var rOuter = 54, rInner = rOuter*rat;
    svg.innerHTML =
      '<text x="135" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">المقطع وتوزيع إجهاد الالتواء τ</text>'+
      '<circle cx="135" cy="108" r="'+rOuter+'" fill="#dbeafe" stroke="#1565c0" stroke-width="2.6"/>'+
      (rInner>2 ? '<circle cx="135" cy="108" r="'+f1(rInner)+'" fill="#fff" stroke="#1565c0" stroke-width="2"/>' : '')+
      '<line x1="135" y1="108" x2="'+(135+rOuter)+'" y2="108" stroke="#dc2626" stroke-width="2.5"/>'+
      '<text x="135" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">τ_max عند السطح الخارجي (r = d_o/2)</text>'+
      /* Comparison bars on right */
      '<text x="405" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">لماذا العمود المجوّف عبقري هندسياً؟</text>'+
      '<text x="275" y="68" font-size="12" font-weight="800" fill="#475569">توفير في الوزن/المادة:</text>'+
      '<rect x="275" y="76" width="250" height="22" rx="6" fill="#e2e8f0"/><rect x="275" y="76" width="'+f1(250*wtSave/100)+'" height="22" rx="6" fill="#15803d"/>'+
      '<text x="530" y="92" text-anchor="end" font-size="12" font-weight="900" fill="#166534">'+Math.round(wtSave)+'%</text>'+
      '<text x="275" y="128" font-size="12" font-weight="800" fill="#475569">الزيادة في الإجهاد τ مقارنة بالمصمت:</text>'+
      '<rect x="275" y="136" width="250" height="22" rx="6" fill="#e2e8f0"/><rect x="275" y="136" width="'+f1(clamp((tauHol/tauSol - 1)*180, 4, 250))+'" height="22" rx="6" fill="#ea580c"/>'+
      '<text x="530" y="152" text-anchor="end" font-size="12" font-weight="900" fill="#9a3412">+'+Math.round((tauHol/tauSol - 1)*100)+'%</text>';
    ro.innerHTML =
      '<div class="ix-stat warn"><b>'+f1(tauHol)+' MPa</b><span>τ_max (المجوّف)</span></div>'+
      '<div class="ix-stat"><b>'+f1(tauSol)+' MPa</b><span>τ_max (المصمت)</span></div>'+
      '<div class="ix-stat ok"><b>'+Math.round(wtSave)+'%</b><span>توفير الوزن (d_i/d_o)²</span></div>'+
      '<div class="ix-stat"><b>'+f2(phiHol)+'°</b><span>زاوية الالتواء φ (L=1m)</span></div>';
    nt.innerHTML = 'لأن إجهاد الالتواء <b>τ = Tr/J</b> صغير جداً قرب المركز، فإن تفريغ قلب العمود بنسبة <b>d<sub>i</sub>/d<sub>o</sub> = 0.6</b> يوفّر <b>36% من الوزن</b> مقابل زيادة لا تتعدى <b>15%</b> فقط في الإجهاد!';
  }
  rt.oninput=rdo.oninput=rr.oninput=draw; draw();
};

/* 4. w4: Interactive Mohr's Circle & Principal Stresses */
VIZ["mm-mohr"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⭕ دائرة مور التفاعلية (Mohr\'s Circle) وتحويل الإجهاد</div><span class="ix-wbadge">جرّب تدوير الزاوية θ</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 245"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>σ_x <span class="v-sx">80 MPa</span></label><input type="range" class="r-sx" min="-100" max="120" step="10" value="80"></div>'+
      '<div class="ix-ctrl"><label>σ_y <span class="v-sy">-20 MPa</span></label><input type="range" class="r-sy" min="-100" max="120" step="10" value="-20"></div>'+
      '<div class="ix-ctrl"><label>τ_xy <span class="v-txy">40 MPa</span></label><input type="range" class="r-txy" min="-80" max="80" step="5" value="40"></div>'+
      '<div class="ix-ctrl"><label>زاوية التدوير θ <span class="v-th">0°</span></label><input type="range" class="r-th" min="0" max="90" step="3" value="0"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rsx=host.querySelector(".r-sx"), rsy=host.querySelector(".r-sy"), rtxy=host.querySelector(".r-txy"), rth=host.querySelector(".r-th");
  var vsx=host.querySelector(".v-sx"), vsy=host.querySelector(".v-sy"), vtxy=host.querySelector(".v-txy"), vth=host.querySelector(".v-th");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var sx=+rsx.value, sy=+rsy.value, txy=+rtxy.value, th=+rth.value;
    vsx.textContent=sx+" MPa"; vsy.textContent=sy+" MPa"; vtxy.textContent=txy+" MPa"; vth.textContent=th+"° (2θ="+2*th+"°)";
    var avg = (sx+sy)/2, diff = (sx-sy)/2;
    var R = Math.sqrt(diff*diff + txy*txy);
    var s1 = avg + R, s2 = avg - R;
    var thp = 0.5*Math.atan2(2*txy, sx-sy)*180/Math.PI;
    var rad2 = 2*th*Math.PI/180;
    var sxp = avg + diff*Math.cos(rad2) + txy*Math.sin(rad2);
    var syp = avg - diff*Math.cos(rad2) - txy*Math.sin(rad2);
    var txyp = -diff*Math.sin(rad2) + txy*Math.cos(rad2);
    var tmaxAbs = Math.max(R, Math.abs(s1)/2, Math.abs(s2)/2);

    var cx0 = 290, cy0 = 122, maxS = Math.max(130, Math.abs(s1)+20, Math.abs(s2)+20, R+20);
    var sc = 96/maxS;
    var xS = function(s){ return cx0 + s*sc; };
    var yT = function(t){ return cy0 + t*sc; }; // +tau downward (Beer & Johnston)
    var xC = xS(avg), rPx = R*sc;
    svg.innerHTML =
      '<line x1="65" y1="'+cy0+'" x2="520" y2="'+cy0+'" stroke="#334155" stroke-width="1.8"/>'+
      '<line x1="'+cx0+'" y1="16" x2="'+cx0+'" y2="232" stroke="#334155" stroke-width="1.8"/>'+
      '<text x="515" y="'+(cy0-7)+'" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">σ (+ Tension)</text>'+
      '<text x="'+(cx0+6)+'" y="232" font-size="11.5" font-weight="800" fill="#334155">+τ (↓)</text>'+
      '<circle cx="'+f1(xC)+'" cy="'+cy0+'" r="'+f1(rPx)+'" fill="#38bdf8" fill-opacity="0.14" stroke="#1565c0" stroke-width="2.6"/>'+
      /* Original diameter X-Y */
      '<line x1="'+f1(xS(sx))+'" y1="'+f1(yT(txy))+'" x2="'+f1(xS(sy))+'" y2="'+f1(yT(-txy))+'" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>'+
      /* Rotated diameter X'-Y' */
      '<line x1="'+f1(xS(sxp))+'" y1="'+f1(yT(txyp))+'" x2="'+f1(xS(syp))+'" y2="'+f1(yT(-txyp))+'" stroke="#dc2626" stroke-width="2.6"/>'+
      '<circle cx="'+f1(xS(sxp))+'" cy="'+f1(yT(txyp))+'" r="5.5" fill="#dc2626"/>'+
      '<circle cx="'+f1(xS(s1))+'" cy="'+cy0+'" r="4.5" fill="#15803d"/>'+
      '<circle cx="'+f1(xS(s2))+'" cy="'+cy0+'" r="4.5" fill="#15803d"/>'+
      '<text x="'+f1(xS(s1)+6)+'" y="'+(cy0-10)+'" font-size="11" font-weight="800" fill="#15803d">σ₁='+f1(s1)+'</text>'+
      '<text x="'+f1(xS(s2)-6)+'" y="'+(cy0-10)+'" text-anchor="end" font-size="11" font-weight="800" fill="#15803d">σ₂='+f1(s2)+'</text>'+
      '<text x="'+f1(xC)+'" y="'+(cy0+16)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1565c0">C='+f1(avg)+'</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(s1)+' / '+f1(s2)+' MPa</b><span>الإجهادات الرئيسية σ₁ / σ₂</span></div>'+
      '<div class="ix-stat warn"><b>'+f1(R)+' MPa</b><span>أقصى قص مستوٍ τ_max (R)</span></div>'+
      '<div class="ix-stat"><b>'+f1(tmaxAbs)+' MPa</b><span>أقصى قص مطلق (3D)</span></div>'+
      '<div class="ix-stat"><b>'+f1(sxp)+' / '+f1(txyp)+'</b><span>σ_x\' / τ_x\'y\' عند θ='+th+'°</span></div>';
    nt.innerHTML = 'المركز <b>C = '+f1(avg)+' MPa</b>، نصف القطر <b>R = τ<sub>max</sub> = '+f1(R)+' MPa</b>، والزاوية الرئيسية <b>θ<sub>p</sub> = '+f1(thp)+'°</b>. تذكّر: كل دوران θ على العنصر يقابله <b>2θ</b> على دائرة مور!';
  }
  rsx.oninput=rsy.oninput=rtxy.oninput=rth.oninput=draw; draw();
};

/* 5. w5: Failure Theories Safe Envelopes (Tresca vs von Mises vs Rankine) */
VIZ["mm-failure"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🛡️ مغلّفات الأمان لنظريات الفشل (Tresca · von Mises · Rankine)</div><span class="ix-wbadge">σ_y = 250 MPa</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 235"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>الإجهاد الرئيسي σ₁ <span class="v-s1">180 MPa</span></label><input type="range" class="r-s1" min="-280" max="280" step="10" value="180"></div>'+
      '<div class="ix-ctrl"><label>الإجهاد الرئيسي σ₂ <span class="v-s2">-80 MPa</span></label><input type="range" class="r-s2" min="-280" max="280" step="10" value="-80"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rs1=host.querySelector(".r-s1"), rs2=host.querySelector(".r-s2");
  var vs1=host.querySelector(".v-s1"), vs2=host.querySelector(".v-s2"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var s1=+rs1.value, s2=+rs2.value, Sy=250;
    vs1.textContent=s1+" MPa"; vs2.textContent=s2+" MPa";
    var vmEq = Math.sqrt(s1*s1 - s1*s2 + s2*s2);
    var trEq = Math.max(Math.abs(s1), Math.abs(s2), Math.abs(s1-s2));
    var rkEq = Math.max(Math.abs(s1), Math.abs(s2));
    var nVM = vmEq>0 ? Sy/vmEq : 99, nTr = trEq>0 ? Sy/trEq : 99, nRk = rkEq>0 ? Sy/rkEq : 99;

    var cx=280, cy=118, sc=82/Sy;
    var px=function(v){ return cx+v*sc; }, py=function(v){ return cy-v*sc; };
    // von Mises ellipse rotated 45 deg: parametric s1 = Sy*cos(t)/sqrt(1-sin(t)cos(t)) ... easier direct sampling
    var vmPts=[];
    for(var k=0;k<=72;k++){
      var th = (k/72)*2*Math.PI;
      var denom = Math.sqrt(Math.cos(th)*Math.cos(th) - Math.cos(th)*Math.sin(th) + Math.sin(th)*Math.sin(th));
      var r = Sy/denom;
      vmPts.push(f1(px(r*Math.cos(th)))+" "+f1(py(r*Math.sin(th))));
    }
    var tresca = [[Sy,0],[Sy,Sy],[0,Sy],[-Sy,0],[-Sy,-Sy],[0,-Sy]].map(function(p){ return f1(px(p[0]))+","+f1(py(p[1])); }).join(" ");
    svg.innerHTML =
      '<line x1="120" y1="'+cy+'" x2="440" y2="'+cy+'" stroke="#334155" stroke-width="1.6"/>'+
      '<line x1="'+cx+'" y1="12" x2="'+cx+'" y2="224" stroke="#334155" stroke-width="1.6"/>'+
      '<text x="435" y="'+(cy-6)+'" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">σ₁</text>'+
      '<text x="'+(cx+6)+'" y="24" font-size="11.5" font-weight="800" fill="#334155">σ₂</text>'+
      /* Rankine square */
      '<rect x="'+f1(px(-Sy))+'" y="'+f1(py(Sy))+'" width="'+f1(2*Sy*sc)+'" height="'+f1(2*Sy*sc)+'" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>'+
      /* von Mises ellipse */
      '<path d="M'+vmPts.join(" L")+' Z" fill="#0f766e" fill-opacity="0.12" stroke="#0f766e" stroke-width="2.5"/>'+
      /* Tresca hexagon */
      '<polygon points="'+tresca+'" fill="#1565c0" fill-opacity="0.14" stroke="#1565c0" stroke-width="2.5"/>'+
      /* Stress point */
      '<circle cx="'+f1(px(s1))+'" cy="'+f1(py(s2))+'" r="6" fill="'+(nTr<1?'#dc2626':'#15803d')+'" stroke="#fff" stroke-width="2"/>'+
      '<text x="40" y="34" font-size="11" font-weight="800" fill="#1565c0">■ Tresca (سداسي — الأكثر تحفظاً)</text>'+
      '<text x="40" y="52" font-size="11" font-weight="800" fill="#0f766e">● von Mises (قطع ناقص — أدق للمرن)</text>'+
      '<text x="40" y="70" font-size="11" font-weight="800" fill="#64748b">▢ Rankine (مربع — للمواد الهشة)</text>';
    ro.innerHTML =
      '<div class="ix-stat '+(nTr>=1?'ok':'bad')+'"><b>n = '+f2(nTr)+'</b><span>معامل أمان Tresca</span></div>'+
      '<div class="ix-stat '+(nVM>=1?'ok':'bad')+'"><b>n = '+f2(nVM)+'</b><span>معامل أمان von Mises</span></div>'+
      '<div class="ix-stat '+(nRk>=1?'ok':'bad')+'"><b>n = '+f2(nRk)+'</b><span>معامل أمان Rankine</span></div>';
    nt.innerHTML = 'لاحظ أن سداسي <b>Tresca</b> يقع بالكامل <b>داخل</b> قطع <b>von Mises</b>، لذا Tresca أكثر تحفظاً وأماناً (وهو المعتمد في تصميم أعمدة النقل في منهجنا)!';
  }
  rs1.oninput=rs2.oninput=draw; draw();
};

/* 6. w6: Transmission Shaft Design Calculator (2-Plane M + T + Kb/Kt) */
VIZ["mm-shaft"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔩 مصمّم أعمدة النقل التفاعلي (M_v, M_h, T, K_b, K_t — نظرية Tresca)</div><span class="ix-wbadge">σ_y = 320 MPa · n = 2</span></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>العزم الرأسي M_v <span class="v-mv">400 N·m</span></label><input type="range" class="r-mv" min="0" max="1000" step="25" value="400"></div>'+
      '<div class="ix-ctrl"><label>العزم الأفقي M_h <span class="v-mh">300 N·m</span></label><input type="range" class="r-mh" min="0" max="1000" step="25" value="300"></div>'+
      '<div class="ix-ctrl"><label>عزم الالتواء T <span class="v-t">600 N·m</span></label><input type="range" class="r-t" min="50" max="1500" step="50" value="600"></div>'+
      '<div class="ix-ctrl"><label>معامل الصدمة K_b / K_t <span class="v-k">1.5 / 1.0</span></label><input type="range" class="r-k" min="0" max="2" step="1" value="0"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var rmv=host.querySelector(".r-mv"), rmh=host.querySelector(".r-mh"), rt=host.querySelector(".r-t"), rk=host.querySelector(".r-k");
  var vmv=host.querySelector(".v-mv"), vmh=host.querySelector(".v-mh"), vt=host.querySelector(".v-t"), vk=host.querySelector(".v-k");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  var ks = [[1.5,1.0,"ثابت تدريجي (1.5 / 1.0)"],[1.75,1.25,"صدمة خفيفة (1.75 / 1.25)"],[2.0,1.5,"صدمة قوية (2.0 / 1.5)"]];
  function draw(){
    var Mv=+rmv.value, Mh=+rmh.value, T=+rt.value, kf=ks[+rk.value];
    vmv.textContent=Mv+" N·m"; vmh.textContent=Mh+" N·m"; vt.textContent=T+" N·m"; vk.textContent=kf[2];
    var M = Math.sqrt(Mv*Mv + Mh*Mh);
    var Teq = Math.sqrt(Math.pow(kf[0]*M, 2) + Math.pow(kf[1]*T, 2)); // N·m
    var tauAllow = 320/(2*2); // 80 MPa = 80 N/mm²
    var d3 = (16 * Teq * 1000) / (Math.PI * tauAllow);
    var d = Math.cbrt(d3);
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f1(M)+' N·m</b><span>العزم المحصل √(M_v²+M_h²)</span></div>'+
      '<div class="ix-stat"><b>'+f1(Teq)+' N·m</b><span>العزم المكافئ √((K_bM)²+(K_tT)²)</span></div>'+
      '<div class="ix-stat ok"><b>'+f1(d)+' mm</b><span>أصغر قطر آمن d (عمود مصمت)</span></div>';
    nt.innerHTML = 'بتطبيق معادلة ورقة القوانين: <b>τ<sub>max</sub> = (16 / πd³)·√((K<sub>b</sub>M)² + (K<sub>t</sub>T)²) ≤ σ<sub>y</sub>/(2n) = 80 MPa</b> ← نقرّب القطر لأعلى مقاس قياسي (مثلاً '+Math.ceil(d/5)*5+' mm).';
  }
  rmv.oninput=rmh.oninput=rt.oninput=rk.oninput=draw; draw();
};

/* 7. w8: Euler vs Johnson Column Buckling Curve */
VIZ["mm-buckling"] = function(host){
  var ends = [
    {ar:"مفصلي-مفصلي (Pinned-Pinned, c=1)", c:1},
    {ar:"مثبّت-حر (Fixed-Free, c=0.25)", c:0.25},
    {ar:"مثبّت-مفصلي (Fixed-Pinned, c=2)", c:2},
    {ar:"مثبّت-مثبّت (Fixed-Fixed, c=4)", c:4}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🏛️ منحنى انبعاج الأعمدة: أويلر (Euler) مقابل جونسون (Johnson)</div><span class="ix-wbadge">فولاذ: E=200 GPa, σ_y=250 MPa</span></div>'+
    '<div class="ix-tabs">'+ends.map(function(e,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+e.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 215"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>نسبة النحافة L / K <span class="v-lk">100</span></label><input type="range" class="r-lk" min="10" max="220" step="5" value="100"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rlk=host.querySelector(".r-lk"), vlk=host.querySelector(".v-lk");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var c = ends[cur].c, E = 200000, Sy = 250, lk = +rlk.value;
    vlk.textContent = lk;
    var lkStar = Math.sqrt(2*c*Math.PI*Math.PI*E/Sy);
    var isEuler = lk >= lkStar;
    var scr = isEuler ? (c*Math.PI*Math.PI*E/(lk*lk)) : Sy*(1 - Sy*lk*lk/(4*c*Math.PI*Math.PI*E));
    var alpha = Sy/scr;
    var xOf = function(v){ return 60 + clamp(v/240, 0, 1)*455; };
    var yOf = function(s){ return 190 - clamp(s/280, 0, 1)*162; };
    var jPath="M", ePath="M";
    for(var k=0;k<=24;k++){
      var v = (k/24)*Math.min(lkStar, 240);
      var sj = Sy*(1 - Sy*v*v/(4*c*Math.PI*Math.PI*E));
      jPath += (k?"L":"")+f1(xOf(v))+" "+f1(yOf(sj));
    }
    var started = false;
    for(var m=0;m<=30;m++){
      var v2 = lkStar + (m/30)*Math.max(10, 240 - lkStar);
      if(v2 > 240) break;
      var se = c*Math.PI*Math.PI*E/(v2*v2);
      ePath += (started?"L":"")+f1(xOf(v2))+" "+f1(yOf(se)); started = true;
    }
    svg.innerHTML =
      '<line x1="60" y1="190" x2="520" y2="190" stroke="#334155" stroke-width="2"/><line x1="60" y1="190" x2="60" y2="22" stroke="#334155" stroke-width="2"/>'+
      '<text x="515" y="207" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">Slenderness Ratio L/K</text>'+
      '<text x="52" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">σ_cr</text>'+
      '<path d="'+jPath+'" fill="none" stroke="#ea580c" stroke-width="3"/>'+
      (started ? '<path d="'+ePath+'" fill="none" stroke="#1565c0" stroke-width="3"/>' : '')+
      (lkStar<=240 ? '<line x1="'+f1(xOf(lkStar))+'" y1="'+f1(yOf(Sy/2))+'" x2="'+f1(xOf(lkStar))+'" y2="190" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="'+f1(xOf(lkStar))+'" cy="'+f1(yOf(Sy/2))+'" r="5" fill="#7c3aed"/><text x="'+f1(xOf(lkStar))+'" y="'+f1(yOf(Sy/2)-10)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">(L/K)*='+f1(lkStar)+'</text>' : '')+
      '<circle cx="'+f1(xOf(lk))+'" cy="'+f1(yOf(scr))+'" r="6.5" fill="'+(isEuler?'#1565c0':'#ea580c')+'" stroke="#fff" stroke-width="2"/>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f1(lkStar)+'</b><span>الحد الفاصل (L/K)*</span></div>'+
      '<div class="ix-stat '+(isEuler?'ok':'warn')+'"><b>'+(isEuler?'أويلر (عمود طويل)':'جونسون (عمود متوسط)')+'</b><span>النظرية المطبّقة</span></div>'+
      '<div class="ix-stat"><b>'+f1(scr)+' MPa</b><span>الإجهاد الحرج σ_cr = F_cr/A</span></div>'+
      '<div class="ix-stat warn"><b>α = '+f2(alpha)+'</b><span>معامل الانبعاج σ_y/σ_cr</span></div>';
    nt.innerHTML = 'عند الحد الفاصل <b>(L/K)* = '+f1(lkStar)+'</b> يلتقي منحنيَا جونسون وأويلر مماسياً عند <b>σ<sub>cr</sub> = σ<sub>y</sub>/2 = 125 MPa</b> (α = 2). تذكّر: <b>K = √(I/A)</b> هو <b>نصف قطر القصور</b>!';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ cur=+b.dataset.i; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.i===cur);}); draw(); };
  });
  rlk.oninput=draw; draw();
};

/* 8. w9: Thick Cylinder Lamé Radial & Hoop Stress Profile */
VIZ["mm-lame"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🛢️ توزيع إجهادات لامي (Lamé) في الأسطوانة السميكة (σ_t و σ_r)</div><span class="ix-wbadge">r_i = 50 mm</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>الضغط الداخلي p_i <span class="v-pi">60 MPa</span></label><input type="range" class="r-pi" min="0" max="120" step="10" value="60"></div>'+
      '<div class="ix-ctrl"><label>الضغط الخارجي p_o <span class="v-po">0 MPa</span></label><input type="range" class="r-po" min="0" max="100" step="10" value="0"></div>'+
      '<div class="ix-ctrl"><label>نصف القطر الخارجي r_o <span class="v-ro">100 mm</span></label><input type="range" class="r-ro" min="60" max="150" step="5" value="100"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rpi=host.querySelector(".r-pi"), rpo=host.querySelector(".r-po"), rro=host.querySelector(".r-ro");
  var vpi=host.querySelector(".v-pi"), vpo=host.querySelector(".v-po"), vro=host.querySelector(".v-ro");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var pi=+rpi.value, po=+rpo.value, ri=50, ro_=+rro.value;
    vpi.textContent=pi+" MPa"; vpo.textContent=po+" MPa"; vro.textContent=ro_+" mm (r_i/t="+f1(ri/(ro_-ri))+")";
    var den = ro_*ro_ - ri*ri;
    var A = (pi*ri*ri - po*ro_*ro_)/den, B = (pi - po)*ri*ri*ro_*ro_/den;
    var sti = A + B/(ri*ri), sto = A + B/(ro_*ro_), sri = -pi, sro = -po;
    var maxS = Math.max(120, Math.abs(sti), Math.abs(sto), Math.abs(sri), Math.abs(sro));
    var xOf = function(r){ return 90 + ((r - ri)/(ro_ - ri))*390; };
    var y0 = 110, yOf = function(s){ return y0 - (s/maxS)*82; };
    var tPath="M", rPath="M";
    for(var k=0;k<=24;k++){
      var rk = ri + (k/24)*(ro_ - ri);
      var st = A + B/(rk*rk), sr = A - B/(rk*rk);
      tPath += (k?"L":"")+f1(xOf(rk))+" "+f1(yOf(st));
      rPath += (k?"L":"")+f1(xOf(rk))+" "+f1(yOf(sr));
    }
    svg.innerHTML =
      '<line x1="80" y1="'+y0+'" x2="500" y2="'+y0+'" stroke="#334155" stroke-width="1.8"/>'+
      '<line x1="90" y1="22" x2="90" y2="195" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'+
      '<line x1="480" y1="22" x2="480" y2="195" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'+
      '<path d="'+tPath+'" fill="none" stroke="#1565c0" stroke-width="3"/>'+
      '<path d="'+rPath+'" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 4"/>'+
      '<text x="95" y="203" font-size="11" font-weight="800" fill="#475569">السطح الداخلي r_i=50</text>'+
      '<text x="475" y="203" text-anchor="end" font-size="11" font-weight="800" fill="#475569">السطح الخارجي r_o='+ro_+'</text>'+
      '<text x="100" y="'+f1(yOf(sti)-8)+'" font-size="11.5" font-weight="800" fill="#1565c0">σ_t(r_i) = '+f1(sti)+' MPa</text>'+
      '<text x="100" y="'+f1(yOf(sri)+15)+'" font-size="11.5" font-weight="800" fill="#dc2626">σ_r(r_i) = '+f1(sri)+' MPa</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(sti)+' / '+f1(sto)+' MPa</b><span>الإجهاد المحيطي σ_t (داخلي/خارجي)</span></div>'+
      '<div class="ix-stat warn"><b>'+f1(sri)+' / '+f1(sro)+' MPa</b><span>الإجهاد القطري σ_r</span></div>'+
      '<div class="ix-stat"><b>'+(ri/(ro_-ri)>=10?'رقيقة (Thin)':'سميكة (Thick)')+'</b><span>التصنيف (r_i/t = '+f1(ri/(ro_-ri))+')</span></div>';
    nt.innerHTML = 'تحت ضغط داخلي فقط (<b>p<sub>o</sub> = 0</b>): أقصى إجهاد محيطي شدّي (<b>σ<sub>t</sub></b>) وأقصى إجهاد قطري ضغطي (<b>σ<sub>r</sub> = −p<sub>i</sub></b>) يقعان معاً عند <b>السطح الداخلي r<sub>i</sub></b> — وهناك يبدأ الانهيار!';
  }
  rpi.oninput=rpo.oninput=rro.oninput=draw; draw();
};

/* 9. w7: Beam Deflection & Slope Explorer (Simply Supported vs Cantilever) */
VIZ["mm-deflect"] = function(host){
  var cases = [
    {ar:"كمرة بسيطة + حمل بالمنتصف", f:"y_max = PL³ / (48 EI)", th:"θ = PL² / (16 EI)", kY:1/48, kT:1/16, cant:false},
    {ar:"كمرة بسيطة + حمل موزع w", f:"y_max = 5 w L⁴ / (384 EI)", th:"θ = w L³ / (24 EI)", kY:5/384, kT:1/24, cant:false},
    {ar:"كابولي (Cantilever) + حمل بالطرف", f:"y_max = PL³ / (3 EI)", th:"θ = PL² / (2 EI)", kY:1/3, kT:1/2, cant:true},
    {ar:"كابولي + حمل موزع w", f:"y_max = w L⁴ / (8 EI)", th:"θ = w L³ / (6 EI)", kY:1/8, kT:1/6, cant:true}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📉 محاكي انحراف الكمرات (Deflection) — تأثير الطول L³ و L⁴</div><span class="ix-wbadge">EI = 10 MN·m²</span></div>'+
    '<div class="ix-tabs">'+cases.map(function(c,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+c.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 175"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>طول الكمرة L <span class="v-l">4.0 m</span></label><input type="range" class="r-l" min="2" max="6" step="0.5" value="4"></div>'+
      '<div class="ix-ctrl"><label>شدة الحمل P (أو w·L) <span class="v-p">20 kN</span></label><input type="range" class="r-p" min="5" max="50" step="5" value="20"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var svg=host.querySelector("svg"), rl=host.querySelector(".r-l"), rp=host.querySelector(".r-p");
  var vl=host.querySelector(".v-l"), vp=host.querySelector(".v-p"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var c=cases[cur], L=+rl.value, P=+rp.value, EI=10000; // kN·m²
    vl.textContent=f1(L)+" m"; vp.textContent=P+" kN";
    var ymax = c.kY * P * Math.pow(L,3) / EI * 1000; // mm
    var thmax = c.kT * P * Math.pow(L,2) / EI * (180/Math.PI); // deg
    var drop = clamp(ymax*2.2, 8, 76);
    var curve = c.cant
      ? 'M80 65 Q280 '+f1(65+drop*0.25)+' 480 '+f1(65+drop)
      : 'M80 65 Q280 '+f1(65+drop*1.8)+' 480 65';
    svg.innerHTML =
      '<line x1="80" y1="65" x2="480" y2="65" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>'+
      (c.cant ? '<rect x="64" y="32" width="16" height="66" fill="#475569"/>' : '<polygon points="80,68 70,82 90,82" fill="#1565c0"/><circle cx="480" cy="74" r="6" fill="#1565c0"/>')+
      '<path d="'+curve+'" fill="none" stroke="#dc2626" stroke-width="3.5"/>'+
      '<text x="280" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">'+c.f+'   |   '+c.th+'</text>';
    ro.innerHTML =
      '<div class="ix-stat warn"><b>'+f2(ymax)+' mm</b><span>أقصى انحراف y_max</span></div>'+
      '<div class="ix-stat"><b>'+f2(thmax)+'°</b><span>أقصى ميل θ_max</span></div>'+
      '<div class="ix-stat ok"><b>'+(c.cant?'عند الطرف الحر':'في المنتصف')+'</b><span>موضع أقصى انحراف</span></div>';
    nt.innerHTML = 'جرّب زيادة الطول <b>L</b> من 2 m إلى 4 m (الضعف) وشاهد كيف يقفز الانحراف <b>8 أضعاف</b> (لأن <b>y ∝ L³</b>)! وفي الامتحان نستخدم التكامل المزدوج (<b>EI·y″ = M</b>) أو الشغل الافتراضي (<b>Δ = ∫ (M·m / EI) dx</b>).';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){ cur=+b.dataset.i; [].forEach.call(host.querySelectorAll(".ix-tab"),function(x){x.classList.toggle("on",+x.dataset.i===cur);}); draw(); };
  });
  rl.oninput=rp.oninput=draw; draw();
};

/* 10. w10: Thermal Stress Lab (Restrained Bar with Gap + Thick Cylinder Radial ΔT) */
VIZ["mm-thermal"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🌡️ مختبر الإجهادات الحرارية (قضيب محصور بفجوة + أسطوانة بتدرج حراري)</div><span class="ix-wbadge">فولاذ: E=200 GPa, α=12×10⁻⁶/°C</span></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>ارتفاع الحرارة ΔT <span class="v-dt">100 °C</span></label><input type="range" class="r-dt" min="10" max="250" step="10" value="100"></div>'+
      '<div class="ix-ctrl"><label>الفجوة الابتدائية Δ_gap (لطول L=1m) <span class="v-g">0.4 mm</span></label><input type="range" class="r-g" min="0" max="2.0" step="0.1" value="0.4"></div>'+
      '<div class="ix-ctrl"><label>نسبة السماكة للأسطوانة m = t/r_i <span class="v-m">0.30</span></label><input type="range" class="r-m" min="0" max="1.0" step="0.1" value="0.3"></div>'+
    '</div>'+
    '<div class="ix-readout"></div><div class="ix-note"></div></div>';
  var rdt=host.querySelector(".r-dt"), rg=host.querySelector(".r-g"), rm=host.querySelector(".r-m");
  var vdt=host.querySelector(".v-dt"), vg=host.querySelector(".v-g"), vm=host.querySelector(".v-m");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var dT=+rdt.value, gap=+rg.value, m=+rm.value, E=200000, alp=12e-6, nu=0.3, L=1000;
    vdt.textContent=dT+" °C"; vg.textContent=f1(gap)+" mm"; vm.textContent=f2(m);
    var dFree = alp*L*dT; // mm
    var sigBar = dFree > gap ? -E*(dFree - gap)/L : 0; // MPa
    var sigCylIn = -(alp*E*dT/(2*(1-nu)))*(1 + m/3);
    var sigCylOut = +(alp*E*dT/(2*(1-nu)))*(1 - m/3);
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f2(dFree)+' mm</b><span>التمدد الحر αLΔT</span></div>'+
      '<div class="ix-stat '+(sigBar<0?'warn':'ok')+'"><b>'+f1(sigBar)+' MPa</b><span>إجهاد القضيب (ضغط إذا أُغلقت الفجوة)</span></div>'+
      '<div class="ix-stat warn"><b>'+f1(sigCylIn)+' MPa</b><span>الأسطوانة (الداخل الساخن — ضغط)</span></div>'+
      '<div class="ix-stat ok"><b>+'+f1(sigCylOut)+' MPa</b><span>الأسطوانة (الخارج البارد — شد)</span></div>';
    nt.innerHTML = sigBar===0
      ? 'التمدد الحر ('+f2(dFree)+' mm) أقل من الفجوة ('+f1(gap)+' mm) ← القضيب يتمدد بحرية <b>والإجهاد الحراري = صفر!</b>'
      : 'القضيب أغلق الفجوة وضغط على الجدار فنشأ إجهاد ضغط '+f1(sigBar)+' MPa. وفي الأسطوانة السميكة (<b>T<sub>i</sub> &gt; T<sub>o</sub></b>): السطح الداخلي الساخن يريد التمدد فيُمنع (<b>ضغط −</b>)، والخارجي البارد يُسحب (<b>شد +</b>)!';
  }
  rdt.oninput=rg.oninput=rm.oninput=draw; draw();
};

})();
