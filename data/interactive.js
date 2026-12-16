/* محرك الرسومات التفاعلية واختبارات الفهم السريعة داخل الشرائح */
(function(){
"use strict";
var VIZ = window.IXVIZ = window.IXVIZ || {};

function stopAnnot(el){
  ["pointerdown","touchstart","mousedown"].forEach(function(ev){
    el.addEventListener(ev, function(e){ e.stopPropagation(); }, false);
  });
}

function wireChecks(root){
  [].forEach.call(root.querySelectorAll(".ix-check"), function(box){
    if(box.__ixWired) return;
    box.__ixWired = true;
    stopAnnot(box);
    var ans = +box.dataset.ans;
    var fb = box.querySelector(".ix-ck-fb");
    var opts = [].slice.call(box.querySelectorAll(".ix-ck-opt"));
    opts.forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        var i = +btn.dataset.oi;
        opts.forEach(function(o){ o.classList.remove("right","wrong"); });
        if(i === ans){
          btn.classList.add("right");
        } else {
          btn.classList.add("wrong");
          if(opts[ans]) opts[ans].classList.add("right");
        }
        if(fb){ fb.hidden = false; if(window.typeset) try{ window.typeset(fb); }catch(_){} }
      });
    });
  });
}

window.mountInteractive = function(root){
  var r = root || document;
  wireChecks(r);
  [].forEach.call(r.querySelectorAll(".ix-host[data-viz]"), function(host){
    if(host.getAttribute("data-mounted") === "1") return;
    var id = host.getAttribute("data-viz");
    var fn = VIZ[id];
    if(!fn) return;
    host.setAttribute("data-mounted", "1");
    stopAnnot(host);
    try { fn(host); } catch(err){ console.error("IXVIZ error:", id, err); }
  });
};

/* Helpers */
function f1(n){ return (Math.round(n*10)/10).toFixed(1); }
function f2(n){ return (Math.round(n*100)/100).toFixed(2); }
function f3(n){ return (Math.round(n*1000)/1000).toFixed(3); }
function clamp(x,a,b){ return Math.max(a, Math.min(b, x)); }

/* =====================================================================
   1. THERMAL: Systems & Boundaries (Closed / Open / Isolated)
   ===================================================================== */
VIZ["th-systems"] = function(host){
  var modes = [
    {id:"closed", ar:"نظام مغلق (Closed / Control Mass)", mass:false, energy:true, col:"#1565c0",
     ex:"مكبس-أسطوانة (Piston-Cylinder)، خزان صلب مغلق، غاز محبوس مع سخان كهربائي.",
     note:"الكتلة ثابتة لا تعبر الحد (m = const)، لكن الحرارة Q والشغل W يمكنهما العبور — والحد قد يكون ثابتاً أو متحركاً (كالمكبس)."},
    {id:"open", ar:"نظام مفتوح (Open / Control Volume)", mass:true, energy:true, col:"#0f766e",
     ex:"توربين، ضاغط، بوق (Nozzle)، ناشر (Diffuser)، غلاية، حلة ضغط أثناء خروج البخار، خزان يُملأ أو يُفرّغ.",
     note:"كل من الكتلة والطاقة تعبران سطح التحكم (Control Surface). في الجريان المستقر (SSSF) يكون معدل الكتلة الداخلة = الخارجة."},
    {id:"isolated", ar:"نظام معزول (Isolated System)", mass:false, energy:false, col:"#7c3aed",
     ex:"ترمس مثالي مغلق ومعزول تماماً، أو الكون كله (System + Surroundings).",
     note:"لا كتلة ولا حرارة ولا شغل تعبر الحدود أبداً (Δm = 0, Q = 0, W = 0)؛ وبالتالي تبقى طاقته الكلية ثابتة."}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔬 محاكاة أنواع الأنظمة والحدود</div><span class="ix-wbadge">تفاعلي — اضغط للتبديل</span></div>'+
    '<div class="ix-tabs">'+modes.map(function(m,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+m.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 225" class="ix-svg"></svg></div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg = host.querySelector("svg"), ro = host.querySelector(".ix-readout"), nt = host.querySelector(".ix-note");
  function draw(){
    var m = modes[cur];
    var wallDash = m.id==="open" ? 'stroke-dasharray="9 6"' : '';
    var wallW = m.id==="isolated" ? 7 : 3;
    var massColor = m.mass ? "#0f766e" : "#cbd5e1";
    var enColor = m.energy ? "#d97706" : "#cbd5e1";
    var html =
      '<defs>'+
      '<marker id="ix-am" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="'+massColor+'"/></marker>'+
      '<marker id="ix-ae" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="'+enColor+'"/></marker>'+
      '</defs>'+
      '<rect x="10" y="10" width="540" height="205" rx="14" fill="rgba(148,163,184,0.10)" stroke="rgba(148,163,184,0.35)" stroke-dasharray="5 5"/>'+
      '<text x="24" y="30" font-size="13" font-weight="700" fill="#64748b">Surroundings (المحيط) — الكل = Universe</text>'+
      (m.id==="isolated" ? '<rect x="166" y="48" width="228" height="132" rx="18" fill="none" stroke="#7c3aed" stroke-width="10" opacity="0.18"/>' : '')+
      '<rect x="174" y="56" width="212" height="116" rx="14" fill="'+m.col+'" fill-opacity="0.12" stroke="'+m.col+'" stroke-width="'+wallW+'" '+wallDash+'/>'+
      '<text x="280" y="108" text-anchor="middle" font-size="16" font-weight="800" fill="'+m.col+'">SYSTEM</text>'+
      '<text x="280" y="128" text-anchor="middle" font-size="12" fill="#475569">'+(m.id==="open"?"Control Volume":m.id==="closed"?"Control Mass":"Isolated")+'</text>'+
      '<text x="280" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="'+m.col+'">Boundary '+(m.id==="open"?"(Control Surface)":"(الحد الفاصل)")+'</text>'+
      /* Mass in/out arrows */
      '<line x1="65" y1="114" x2="164" y2="114" stroke="'+massColor+'" stroke-width="3.5" marker-end="url(#ix-am)"/>'+
      '<line x1="396" y1="114" x2="495" y2="114" stroke="'+massColor+'" stroke-width="3.5" marker-end="url(#ix-am)"/>'+
      '<text x="112" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="'+massColor+'">Mass in</text>'+
      '<text x="448" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="'+massColor+'">Mass out</text>'+
      (!m.mass ? '<text x="168" y="119" text-anchor="middle" font-size="18" font-weight="900" fill="#dc2626">✕</text><text x="392" y="119" text-anchor="middle" font-size="18" font-weight="900" fill="#dc2626">✕</text>' : '')+
      /* Energy Q & W arrows */
      '<line x1="230" y1="22" x2="230" y2="66" stroke="'+enColor+'" stroke-width="3" marker-end="url(#ix-ae)"/>'+
      '<text x="215" y="42" text-anchor="end" font-size="12" font-weight="800" fill="'+enColor+'">Q (حرارة)</text>'+
      '<line x1="330" y1="68" x2="330" y2="24" stroke="'+enColor+'" stroke-width="3" marker-end="url(#ix-ae)"/>'+
      '<text x="345" y="42" text-anchor="start" font-size="12" font-weight="800" fill="'+enColor+'">W (شغل)</text>'+
      (!m.energy ? '<text x="230" y="54" text-anchor="middle" font-size="16" font-weight="900" fill="#dc2626">✕</text><text x="330" y="54" text-anchor="middle" font-size="16" font-weight="900" fill="#dc2626">✕</text>' : '');
    svg.innerHTML = html;
    ro.innerHTML =
      '<div class="ix-stat '+(m.mass?'ok':'bad')+'"><b>'+(m.mass?'نعم ✓':'لا ✕')+'</b><span>عبور الكتلة (Mass)</span></div>'+
      '<div class="ix-stat '+(m.energy?'ok':'bad')+'"><b>'+(m.energy?'نعم ✓':'لا ✕')+'</b><span>عبور الطاقة (Q , W)</span></div>'+
      '<div class="ix-stat"><b>'+(m.id==="open"?'متغيرة أو ثابتة':'ثابتة (const)')+'</b><span>كتلة النظام</span></div>';
    nt.innerHTML = '<b>أمثلة من المنهج:</b> '+m.ex+'<br><b>الخلاصة:</b> '+m.note;
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      cur = +b.dataset.i;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", +x.dataset.i===cur); });
      draw();
    };
  });
  draw();
};

/* =====================================================================
   2. THERMAL: Pressure Scale (Abs / Gauge / Vac) + Manometer / Diver
   ===================================================================== */
VIZ["th-pressure"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📏 مختبر الضغط المطلق والمقاس وعمود السائل</div><span class="ix-wbadge">اسحب المؤشرات</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 220"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>الضغط المطلق P_abs <span class="v-p">180 kPa</span></label><input type="range" class="r-p" min="15" max="320" step="5" value="180"></div>'+
      '<div class="ix-ctrl"><label>الضغط الجوي P_atm <span class="v-a">101.3 kPa</span></label><input type="range" class="r-a" min="75" max="105" step="0.5" value="101.3"></div>'+
      '<div class="ix-ctrl"><label>عمق السائل h (ماء بحر) <span class="v-h">8.0 m</span></label><input type="range" class="r-h" min="0" max="20" step="0.5" value="8"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rp=host.querySelector(".r-p"), ra=host.querySelector(".r-a"), rh=host.querySelector(".r-h");
  var vp=host.querySelector(".v-p"), va=host.querySelector(".v-a"), vh=host.querySelector(".v-h");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var pAbs = +rp.value, pAtm = +ra.value, h = +rh.value;
    vp.textContent = f1(pAbs)+" kPa"; va.textContent = f1(pAtm)+" kPa"; vh.textContent = f1(h)+" m";
    var diff = pAbs - pAtm;
    var isVac = diff < 0;
    var pSea = pAtm + 1030*9.81*h/1000;
    var y0 = 195, maxP = 330, sc = 165/maxP;
    var yAtm = y0 - pAtm*sc, yAbs = y0 - pAbs*sc;
    var col = isVac ? "#dc2626" : "#1565c0";
    var seaTop = 45, seaH = 145, divY = seaTop + (h/20)*130;
    svg.innerHTML =
      /* Left: Pressure bar diagram */
      '<text x="145" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#0d47a1">مقياس الضغط (Abs / Gauge / Vac)</text>'+
      '<line x1="35" y1="'+y0+'" x2="265" y2="'+y0+'" stroke="#334155" stroke-width="2"/>'+
      '<text x="35" y="'+(y0+15)+'" font-size="11" font-weight="700" fill="#475569">Absolute Vacuum (P_abs = 0)</text>'+
      '<line x1="35" y1="'+yAtm+'" x2="265" y2="'+yAtm+'" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 4"/>'+
      '<text x="262" y="'+(yAtm-5)+'" text-anchor="end" font-size="11" font-weight="700" fill="#0f766e">P_atm = '+f1(pAtm)+' kPa</text>'+
      '<rect x="62" y="'+yAbs+'" width="54" height="'+(y0-yAbs)+'" rx="6" fill="'+col+'" fill-opacity="0.22" stroke="'+col+'" stroke-width="2.2"/>'+
      '<text x="89" y="'+(yAbs-6)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+col+'">'+f1(pAbs)+'</text>'+
      /* Gauge/Vac bracket */
      '<line x1="150" y1="'+yAtm+'" x2="150" y2="'+yAbs+'" stroke="'+(isVac?'#dc2626':'#d97706')+'" stroke-width="3.5"/>'+
      '<circle cx="150" cy="'+yAbs+'" r="4" fill="'+(isVac?'#dc2626':'#d97706')+'"/>'+
      '<text x="160" y="'+((yAtm+yAbs)/2+4)+'" font-size="12" font-weight="800" fill="'+(isVac?'#dc2626':'#d97706')+'">'+(isVac?'P_vac = '+f1(-diff):'P_gage = '+f1(diff))+' kPa</text>'+
      /* Right: Hydrostatic column */
      '<line x1="295" y1="15" x2="295" y2="205" stroke="#e2e8f0" stroke-width="1.5"/>'+
      '<text x="425" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#0d47a1">عمود السائل (P = P_atm + ρgh)</text>'+
      '<rect x="335" y="'+seaTop+'" width="180" height="'+seaH+'" rx="8" fill="#0ea5e9" fill-opacity="0.16" stroke="#0284c7" stroke-width="2"/>'+
      '<text x="425" y="'+(seaTop-6)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">السطح: P_atm = '+f1(pAtm)+' kPa</text>'+
      '<line x1="365" y1="'+seaTop+'" x2="365" y2="'+divY+'" stroke="#0369a1" stroke-width="2" stroke-dasharray="4 3"/>'+
      '<circle cx="425" cy="'+divY+'" r="8" fill="#1565c0"/>'+
      '<text x="440" y="'+(divY+4)+'" font-size="12" font-weight="800" fill="#0f172a">h = '+f1(h)+' m</text>'+
      '<text x="425" y="'+(seaTop+seaH+18)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">P_water = '+f1(pSea)+' kPa (ρ=1030)</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f1(pAbs)+' kPa</b><span>الضغط المطلق P_abs</span></div>'+
      '<div class="ix-stat '+(isVac?'warn':'ok')+'"><b>'+(isVac?'Vacuum '+f1(-diff):'Gauge +'+f1(diff))+' kPa</b><span>قراءة العدّاد</span></div>'+
      '<div class="ix-stat"><b>'+f1(1030*9.81*h/1000)+' kPa</b><span>ضغط العمود ρgh</span></div>'+
      '<div class="ix-stat"><b>'+f1(pSea)+' kPa</b><span>ضغط البحر عند العمق h</span></div>';
    nt.innerHTML = isVac
      ? 'الضغط أقل من الجوي ← يُسمى <b>ضغط فراغ (Vacuum)</b>: P_abs = P_atm − P_vac. أقصى فراغ ممكن هو P_atm نفسه (عند P_abs = 0).'
      : 'الضغط أعلى من الجوي ← <b>ضغط مقاس (Gauge)</b>: P_abs = P_atm + P_gage. تذكّر دائماً: قوانين الغاز والجداول تستخدم <b>P_abs فقط</b>!';
  }
  rp.oninput = ra.oninput = rh.oninput = draw;
  draw();
};

/* =====================================================================
   3. THERMAL: Interactive T-v Phase Dome & Quality x Explorer (Water)
   ===================================================================== */
VIZ["th-dome"] = function(host){
  // Representative accurate water saturation points (P kPa, Tsat °C, vf, vg, hfg kJ/kg)
  var pts = [
    {P:10,   T:45.8,  vf:0.001010, vg:14.67,   hfg:2392.1},
    {P:50,   T:81.3,  vf:0.001030, vg:3.240,   hfg:2305.4},
    {P:100,  T:99.6,  vf:0.001043, vg:1.694,   hfg:2257.5},
    {P:200,  T:120.2, vf:0.001061, vg:0.8857,  hfg:2201.6},
    {P:500,  T:151.8, vf:0.001093, vg:0.3748,  hfg:2108.0},
    {P:1000, T:179.9, vf:0.001127, vg:0.1944,  hfg:2014.6},
    {P:2000, T:212.4, vf:0.001177, vg:0.0996,  hfg:1889.8},
    {P:5000, T:263.9, vf:0.001286, vg:0.0394,  hfg:1639.7},
    {P:10000,T:311.0, vf:0.001452, vg:0.0180,  hfg:1317.1},
    {P:15000,T:342.2, vf:0.001657, vg:0.0103,  hfg:1000.0},
    {P:22064,T:374.0, vf:0.003106, vg:0.003106,hfg:0.0}
  ];
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🌡️ قبة البخار التفاعلية (T–v Diagram) للماء</div><span class="ix-wbadge">غيّر الضغط والحالة</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 250"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>مستوى الضغط P <span class="v-p">1000 kPa</span></label><input type="range" class="r-p" min="0" max="9" step="1" value="5"></div>'+
      '<div class="ix-ctrl"><label>موضع النقطة على خط الضغط الثابت <span class="v-s">خليط مشبع</span></label><input type="range" class="r-s" min="0" max="100" step="1" value="50"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rp=host.querySelector(".r-p"), rs=host.querySelector(".r-s");
  var vp=host.querySelector(".v-p"), vs=host.querySelector(".v-s");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  // Map log10(v) to x [65..430], T [20..440] to y [220..25]
  function xOfV(v){
    var lv = Math.log10(Math.max(0.0008, v));
    return 65 + (lv - (-3.1)) / (1.5 - (-3.1)) * 365;
  }
  function yOfT(T){ return 222 - (T - 20) / (450 - 20) * 195; }

  function draw(){
    var p = pts[+rp.value], s = +rs.value;
    vp.textContent = p.P >= 1000 ? (p.P/1000)+" MPa" : p.P+" kPa";
    // Build dome path
    var leftD = "M", rightD = "M";
    pts.forEach(function(pt,i){
      leftD += (i?"L":"")+f1(xOfV(pt.vf))+" "+f1(yOfT(pt.T));
    });
    for(var i=pts.length-1;i>=0;i--){
      rightD += (i===pts.length-1?"":"L")+f1(xOfV(pts[i].vg))+" "+f1(yOfT(pts[i].T));
    }
    var domeFill = leftD + rightD.replace("M","L") + "Z";

    var xf = xOfV(p.vf), xg = xOfV(p.vg), yt = yOfT(p.T);
    // Isobar path: subcooled -> sat liq -> sat vap -> superheated
    var xSub = Math.max(58, xf - 18), ySub = Math.min(218, yt + 55);
    var xSup = Math.min(445, xg + 58), ySup = Math.max(26, yt - 70);
    var isoPath = "M"+f1(xSub)+" "+f1(ySub)+" L"+f1(xf)+" "+f1(yt)+" L"+f1(xg)+" "+f1(yt)+" L"+f1(xSup)+" "+f1(ySup);

    // Current dot position along isobar: 0..20 compressed, 20..80 wet (x=0..1), 80..100 superheated
    var dx, dy, region, xVal = null, Tcur, vcur, liqFrac = 1;
    if(s < 20){
      var u = s/20;
      dx = xSub + u*(xf - xSub); dy = ySub + u*(yt - ySub);
      Tcur = p.T - (1-u)*60; vcur = p.vf*(0.97 + 0.03*u);
      region = "سائل مضغوط (Compressed Liquid)"; liqFrac = 1;
    } else if(s <= 80){
      var x = (s - 20)/60; xVal = x;
      dx = xf + x*(xg - xf); dy = yt;
      Tcur = p.T; vcur = p.vf + x*(p.vg - p.vf);
      region = x===0 ? "سائل مشبع (Sat. Liquid, x=0)" : (x===1 ? "بخار مشبع (Sat. Vapor, x=1)" : "خليط مشبع (Saturated Mixture)");
      // Visual liquid volume fraction = (1-x)*vf / v
      liqFrac = clamp(((1-x)*p.vf)/Math.max(vcur,1e-6), 0, 1);
    } else {
      var w = (s - 80)/20;
      dx = xg + w*(xSup - xg); dy = yt + w*(ySup - yt);
      Tcur = p.T + w*120; vcur = p.vg*(1 + 0.65*w);
      region = "بخار محمّص (Superheated Vapor)"; liqFrac = 0;
    }
    vs.textContent = xVal!==null ? "x = "+f2(xVal) : (s<20?"مضغوط":"محمّص");

    var xCr = xOfV(0.003106), yCr = yOfT(374);
    var tankH = 120, liqH = Math.max(liqFrac>0?4:0, liqFrac*tankH);

    svg.innerHTML =
      /* Axes */
      '<line x1="50" y1="222" x2="455" y2="222" stroke="#334155" stroke-width="2"/>'+
      '<line x1="50" y1="222" x2="50" y2="18" stroke="#334155" stroke-width="2"/>'+
      '<text x="448" y="239" text-anchor="end" font-size="12" font-weight="800" fill="#334155">v (log scale, m³/kg)</text>'+
      '<text x="36" y="24" text-anchor="end" font-size="12" font-weight="800" fill="#334155">T (°C)</text>'+
      /* Dome */
      '<path d="'+domeFill+'" fill="#38bdf8" fill-opacity="0.14"/>'+
      '<path d="'+leftD+'" fill="none" stroke="#1565c0" stroke-width="2.6"/>'+
      '<path d="'+rightD+'" fill="none" stroke="#dc2626" stroke-width="2.6"/>'+
      '<circle cx="'+f1(xCr)+'" cy="'+f1(yCr)+'" r="4.5" fill="#7c3aed"/>'+
      '<text x="'+f1(xCr)+'" y="'+f1(yCr-9)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">Critical Point (374°C, 22.06 MPa)</text>'+
      /* Region labels */
      '<text x="86" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1565c0">Compressed</text>'+
      '<text x="235" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Wet Mixture (f + g)</text>'+
      '<text x="390" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Superheated</text>'+
      /* Isobar */
      '<path d="'+isoPath+'" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6 4"/>'+
      '<circle cx="'+f1(xf)+'" cy="'+f1(yt)+'" r="3.5" fill="#1565c0"/>'+
      '<circle cx="'+f1(xg)+'" cy="'+f1(yt)+'" r="3.5" fill="#dc2626"/>'+
      /* State dot */
      '<circle cx="'+f1(dx)+'" cy="'+f1(dy)+'" r="7" fill="#0f766e" stroke="#fff" stroke-width="2"/>'+
      /* Right mini cylinder tank showing liquid vs vapor volume */
      '<text x="505" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">داخل الوعاء</text>'+
      '<rect x="472" y="54" width="66" height="'+tankH+'" rx="8" fill="#fef3c7" fill-opacity="0.55" stroke="#334155" stroke-width="2"/>'+
      (liqH>0 ? '<rect x="474" y="'+f1(54+tankH-liqH)+'" width="62" height="'+f1(liqH-2)+'" rx="4" fill="#0284c7" fill-opacity="0.72"/>' : '')+
      '<text x="505" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">'+(xVal===null?(s<20?'100% سائل':'100% بخار'):'كتلة البخار '+Math.round(xVal*100)+'%')+'</text>';

    ro.innerHTML =
      '<div class="ix-stat"><b>'+f1(p.T)+' °C</b><span>حرارة التشبع T_sat</span></div>'+
      '<div class="ix-stat"><b>'+f1(p.hfg)+' kJ/kg</b><span>الحرارة الكامنة h_fg</span></div>'+
      '<div class="ix-stat ok"><b>'+(xVal!==null?f2(xVal):'—')+'</b><span>الجودة (Quality x)</span></div>'+
      '<div class="ix-stat"><b>'+(vcur<0.01?f3(vcur):f2(vcur))+' m³/kg</b><span>الحجم النوعي v</span></div>';
    nt.innerHTML = '<b>الحالة الحالية:</b> '+region+' عند T = '+f1(Tcur)+' °C. لاحظ عند رفع الضغط P: <b>T_sat ترتفع</b> و <b>h_fg تنقص</b> حتى تصبح صفراً عند النقطة الحرجة!';
  }
  rp.oninput = rs.oninput = draw;
  draw();
};

/* =====================================================================
   4. THERMAL: Rigid Tank Heating vs v_cr
   ===================================================================== */
VIZ["th-rigid-heat"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔥 تسخين خزان صلب (v ثابت): هل ينتهي بسائل أم بخار؟</div><span class="ix-wbadge">قارن v مع v_cr</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 220"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>الحجم النوعي للخزان v = V/m <span class="v-v">0.0020 m³/kg</span></label><input type="range" class="r-v" min="1" max="100" step="1" value="22"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rv=host.querySelector(".r-v"), vv=host.querySelector(".v-v"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    // Map slider 1..100 to log10(v) from -2.92 (0.0012) to -1.5 (0.0316); v_cr=0.003106 => log10 = -2.5078 (around slider 30)
    var lv = -2.92 + ((+rv.value - 1)/99) * 1.42;
    var v = Math.pow(10, lv);
    var vcr = 0.003106;
    vv.textContent = v.toFixed(4)+" m³/kg";
    var xOf = function(l){ return 70 + ((l - (-3.0))/1.6)*420; };
    var xCr = xOf(Math.log10(vcr)); // ~200
    var xV = xOf(lv);
    var isLiq = v < vcr, isCrit = Math.abs(v - vcr) < 0.00018;
    // Simple parabolic dome peaking at (xCr, 45)
    var dome = "M 82 200 Q 115 65 "+f1(xCr)+" 45 Q 345 65 485 200";
    // Approximate dome y at xV
    var tHit = isLiq ? 45 + 155*Math.pow((xCr - xV)/(xCr - 82), 1.7) : 45 + 155*Math.pow((xV - xCr)/(485 - xCr), 1.7);
    tHit = clamp(tHit, 45, 195);
    var col = isCrit ? "#7c3aed" : (isLiq ? "#1565c0" : "#dc2626");
    svg.innerHTML =
      '<line x1="60" y1="202" x2="510" y2="202" stroke="#334155" stroke-width="2"/>'+
      '<line x1="60" y1="202" x2="60" y2="20" stroke="#334155" stroke-width="2"/>'+
      '<text x="505" y="216" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">v (m³/kg)</text>'+
      '<text x="48" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">T</text>'+
      '<path d="'+dome+'" fill="#38bdf8" fill-opacity="0.13" stroke="#0284c7" stroke-width="2.5"/>'+
      '<line x1="'+f1(xCr)+'" y1="45" x2="'+f1(xCr)+'" y2="202" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 4"/>'+
      '<circle cx="'+f1(xCr)+'" cy="45" r="4.5" fill="#7c3aed"/>'+
      '<text x="'+f1(xCr)+'" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">v_cr = 0.003106</text>'+
      /* Vertical heating path */
      '<line x1="'+f1(xV)+'" y1="196" x2="'+f1(xV)+'" y2="'+f1(tHit)+'" stroke="'+col+'" stroke-width="3.5"/>'+
      '<polygon points="'+f1(xV)+','+f1(tHit-2)+' '+f1(xV-5)+','+f1(tHit+9)+' '+f1(xV+5)+','+f1(tHit+9)+'" fill="'+col+'"/>'+
      '<circle cx="'+f1(xV)+'" cy="'+f1(tHit)+'" r="6" fill="'+col+'" stroke="#fff" stroke-width="2"/>'+
      '<text x="'+f1(xV + (isLiq?-8:10))+'" y="'+f1(tHit-10)+'" text-anchor="'+(isLiq?'end':'start')+'" font-size="12" font-weight="800" fill="'+col+'">'+(isCrit?'نقطة حرجة!':isLiq?'سائل مشبع ✓':'بخار مشبع ✓')+'</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+v.toFixed(4)+'</b><span>v = V/m للخزان</span></div>'+
      '<div class="ix-stat"><b>0.003106</b><span>v_cr للماء</span></div>'+
      '<div class="ix-stat '+(isLiq?'ok':'warn')+'"><b>'+(isCrit?'النقطة الحرجة':isLiq?'سائل بالكامل (Liquid)':'بخار بالكامل (Vapor)')+'</b><span>الطور النهائي عند التسخين</span></div>';
    nt.innerHTML = isLiq
      ? 'بما أن <b>v &lt; v_cr</b>، عند التسخين بحجم ثابت يتمدد السائل ويملأ الخزان بالكامل فيصل لخط <b>السائل المشبع (Saturated Liquid)</b>!'
      : 'بما أن <b>v &gt; v_cr</b>، عند التسخين بحجم ثابت يتبخر السائل تدريجياً حتى يتحول الخزان بالكامل إلى <b>بخار مشبع (Saturated Vapor)</b>!';
  }
  rv.oninput = draw;
  draw();
};

/* =====================================================================
   5. THERMAL: P-V Boundary Work Lab
   ===================================================================== */
VIZ["th-pv-work"] = function(host){
  var procs = [
    {id:"isobaric", ar:"ضغط ثابت (Isobaric)", n:0, formula:"W = P(V₂ − V₁) = mR(T₂ − T₁)"},
    {id:"isothermal", ar:"حرارة ثابتة (Isothermal)", n:1, formula:"W = P₁V₁ ln(V₂ / V₁)"},
    {id:"polytropic", ar:"متعدد الأس (Polytropic PVⁿ=c)", n:1.25, formula:"W = (P₂V₂ − P₁V₁) / (1 − n)"},
    {id:"adiabatic", ar:"أديباتي عكوس (PVᵏ=c, k=1.4)", n:1.4, formula:"W = (P₂V₂ − P₁V₁) / (1 − k)"},
    {id:"isochoric", ar:"حجم ثابت (Isochoric)", n:999, formula:"W = 0 (لا حركة للمكبس)"}
  ];
  var cur = 1;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚙️ مختبر الشغل الحدودي ومساحة منحنى P–V</div><span class="ix-wbadge">تمدد ↔ انضغاط</span></div>'+
    '<div class="ix-tabs">'+procs.map(function(p,i){ return '<button type="button" class="ix-tab'+(i===cur?' on':'')+'" data-i="'+i+'">'+p.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 235"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>نسبة الحجم V₂ / V₁ <span class="v-r">2.00</span></label><input type="range" class="r-r" min="0.4" max="3.0" step="0.1" value="2.0"></div>'+
      '<div class="ix-ctrl poly-box"><label>الأس متعدد الأس n <span class="v-n">1.25</span></label><input type="range" class="r-n" min="0.5" max="2.2" step="0.05" value="1.25"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rr=host.querySelector(".r-r"), rn=host.querySelector(".r-n");
  var vr=host.querySelector(".v-r"), vn=host.querySelector(".v-n"), pbox=host.querySelector(".poly-box");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  function draw(){
    var pr = procs[cur];
    pbox.style.display = pr.id==="polytropic" ? "flex" : "none";
    var n = pr.id==="polytropic" ? +rn.value : pr.n;
    var P1 = 200, V1 = 0.5, T1 = 300; // kPa, m3, K
    var ratio = pr.id==="isochoric" ? 1.0 : +rr.value;
    vr.textContent = f2(ratio); vn.textContent = f2(n);
    var V2 = V1 * ratio, P2, T2, W;
    if(pr.id==="isochoric"){
      P2 = 340; T2 = T1*(P2/P1); W = 0;
    } else if(pr.id==="isobaric"){
      P2 = P1; T2 = T1*ratio; W = P1*(V2 - V1);
    } else if(pr.id==="isothermal"){
      P2 = P1/ratio; T2 = T1; W = P1*V1*Math.log(ratio);
    } else {
      P2 = P1*Math.pow(V1/V2, n); T2 = T1*Math.pow(V1/V2, n-1); W = (P2*V2 - P1*V1)/(1 - n);
    }
    var xOf = function(V){ return 60 + (V/1.7)*320; };
    var maxP = Math.max(460, P1, P2)*1.08;
    var yOf = function(P){ return 205 - (P/maxP)*175; };

    var curve = "", area = "";
    if(pr.id==="isochoric"){
      curve = "M"+f1(xOf(V1))+" "+f1(yOf(P1))+" L"+f1(xOf(V1))+" "+f1(yOf(P2));
    } else {
      var steps = 32, ptsC = [];
      for(var k=0;k<=steps;k++){
        var vk = V1 + (V2 - V1)*(k/steps);
        var pk = pr.id==="isobaric" ? P1 : P1*Math.pow(V1/vk, n);
        ptsC.push([xOf(vk), yOf(pk)]);
      }
      curve = "M"+ptsC.map(function(pt){ return f1(pt[0])+" "+f1(pt[1]); }).join(" L");
      area = curve + " L"+f1(xOf(V2))+" 205 L"+f1(xOf(V1))+" 205 Z";
    }
    var col = W > 0.01 ? "#15803d" : (W < -0.01 ? "#dc2626" : "#64748b");
    // Mini piston schematic on the right
    var pX = 435 + clamp((V2/1.5)*75, 18, 92);
    svg.innerHTML =
      '<line x1="60" y1="205" x2="395" y2="205" stroke="#334155" stroke-width="2"/>'+
      '<line x1="60" y1="205" x2="60" y2="22" stroke="#334155" stroke-width="2"/>'+
      '<text x="392" y="223" text-anchor="end" font-size="12" font-weight="800" fill="#334155">Volume V (m³)</text>'+
      '<text x="48" y="30" text-anchor="end" font-size="12" font-weight="800" fill="#334155">P</text>'+
      (area ? '<path d="'+area+'" fill="'+col+'" fill-opacity="0.18"/>' : '')+
      '<path d="'+curve+'" fill="none" stroke="'+col+'" stroke-width="3.2"/>'+
      '<circle cx="'+f1(xOf(V1))+'" cy="'+f1(yOf(P1))+'" r="5" fill="#1565c0"/>'+
      '<text x="'+f1(xOf(V1))+'" y="'+f1(yOf(P1)-9)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">1</text>'+
      '<circle cx="'+f1(xOf(V2))+'" cy="'+f1(yOf(P2))+'" r="5" fill="'+col+'"/>'+
      '<text x="'+f1(xOf(V2))+'" y="'+f1(yOf(P2)-9)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="'+col+'">2</text>'+
      (area ? '<text x="'+f1((xOf(V1)+xOf(V2))/2)+'" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="'+col+'">Area = W = '+f1(W)+' kJ</text>' : '')+
      /* Piston visual */
      '<text x="480" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">حركة المكبس</text>'+
      '<rect x="425" y="75" width="115" height="72" rx="4" fill="none" stroke="#334155" stroke-width="3"/>'+
      '<rect x="427" y="77" width="'+f1(pX-427)+'" height="68" fill="'+col+'" fill-opacity="0.18"/>'+
      '<rect x="'+f1(pX)+'" y="77" width="12" height="68" fill="#475569"/>'+
      '<line x1="'+f1(pX+12)+'" y1="111" x2="552" y2="111" stroke="#475569" stroke-width="5"/>'+
      '<text x="480" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="'+col+'">'+(W>0.01?'تمدد (W > 0 خارج)':W<-0.01?'انضغاط (W < 0 داخل)':'حجم ثابت (W = 0)')+'</text>';
    ro.innerHTML =
      '<div class="ix-stat '+(W>0?'ok':W<0?'bad':'')+'"><b>'+(W>0?'+':'')+f1(W)+' kJ</b><span>الشغل الحدودي W_b</span></div>'+
      '<div class="ix-stat"><b>'+f1(P2)+' kPa</b><span>الضغط النهائي P₂</span></div>'+
      '<div class="ix-stat"><b>'+f1(T2)+' K</b><span>الحرارة النهائية T₂</span></div>'+
      '<div class="ix-stat"><b>'+f2(V2)+' m³</b><span>الحجم النهائي V₂</span></div>';
    nt.innerHTML = '<b>القانون المستخدم:</b> <bdi dir="ltr">'+pr.formula+'</bdi> (مع P₁=200 kPa، V₁=0.5 m³، T₁=300 K).';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      cur = +b.dataset.i;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", +x.dataset.i===cur); });
      draw();
    };
  });
  rr.oninput = rn.oninput = draw;
  draw();
};

/* =====================================================================
   6. THERMAL: First Law Closed System Sandbox (Q - W = ΔU)
   ===================================================================== */
VIZ["th-firstlaw"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚡ ميزان الطاقة لنظام مغلق (Q − W = ΔU = m·c_v·ΔT)</div><span class="ix-wbadge">2 kg هواء</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 205"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>الحرارة Q (+ داخلة / − خارجة) <span class="v-q">+120 kJ</span></label><input type="range" class="r-q" min="-200" max="200" step="10" value="120"></div>'+
      '<div class="ix-ctrl"><label>الشغل W (+ خارج / − داخل مثل مروحة) <span class="v-w">+40 kJ</span></label><input type="range" class="r-w" min="-200" max="200" step="10" value="40"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rq=host.querySelector(".r-q"), rw=host.querySelector(".r-w");
  var vq=host.querySelector(".v-q"), vw=host.querySelector(".v-w"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var Q = +rq.value, W = +rw.value, dU = Q - W;
    var m = 2, cv = 0.718, dT = dU/(m*cv);
    vq.textContent = (Q>0?"+":"")+Q+" kJ"; vw.textContent = (W>0?"+":"")+W+" kJ";
    var uCol = dU > 0 ? "#dc2626" : (dU < 0 ? "#0284c7" : "#15803d");
    var qDir = Q >= 0 ? "M 55 102 L 180 102" : "M 180 102 L 55 102";
    var wDir = W >= 0 ? "M 380 102 L 505 102" : "M 505 102 L 380 102";
    svg.innerHTML =
      '<defs>'+
      '<marker id="ix-fq" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ea580c"/></marker>'+
      '<marker id="ix-fw" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#1565c0"/></marker>'+
      '</defs>'+
      '<rect x="188" y="34" width="184" height="136" rx="16" fill="'+uCol+'" fill-opacity="0.12" stroke="'+uCol+'" stroke-width="3"/>'+
      '<text x="280" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Closed System (2 kg Air)</text>'+
      '<text x="280" y="112" text-anchor="middle" font-size="22" font-weight="900" fill="'+uCol+'">ΔU = '+(dU>0?'+':'')+dU+' kJ</text>'+
      '<text x="280" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="'+uCol+'">ΔT = '+(dT>0?'+':'')+f1(dT)+' °C</text>'+
      (Q!==0 ? '<path d="'+qDir+'" stroke="#ea580c" stroke-width="'+f1(2.5+Math.abs(Q)/55)+'" marker-end="url(#ix-fq)"/>' : '')+
      '<text x="115" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#ea580c">Q = '+(Q>0?'+':'')+Q+' kJ</text>'+
      '<text x="115" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">'+(Q>0?'حرارة داخلة (+)':Q<0?'حرارة خارجة (−)':'معزول (Adiabatic)')+'</text>'+
      (W!==0 ? '<path d="'+wDir+'" stroke="#1565c0" stroke-width="'+f1(2.5+Math.abs(W)/55)+'" marker-end="url(#ix-fw)"/>' : '')+
      '<text x="445" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#1565c0">W = '+(W>0?'+':'')+W+' kJ</text>'+
      '<text x="445" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">'+(W>0?'شغل من النظام (+)':W<0?'شغل على النظام (−)':'لا شغل (Rigid)')+'</text>';
    var sp = "عملية عامة";
    if(Q===0 && W===0) sp = "معزول + صلب (أو Free Expansion): ΔU = 0";
    else if(Q===0 && W<0) sp = "غرفة معزولة بها سخان أو مروحة: الطاقة تتحول كلها لـ ΔU↑";
    else if(Q===0) sp = "عملية أديباتية (Adiabatic): −W = ΔU";
    else if(W===0) sp = "خزان صلب (Isochoric): Q = ΔU";
    else if(dU===0) sp = "حرارة ثابتة لغاز مثالي (Isothermal) أو دورة كاملة: Q = W";
    ro.innerHTML =
      '<div class="ix-stat"><b>'+(Q>0?'+':'')+Q+' kJ</b><span>Q (الحرارة)</span></div>'+
      '<div class="ix-stat"><b>'+(W>0?'+':'')+W+' kJ</b><span>W (الشغل)</span></div>'+
      '<div class="ix-stat '+(dU>0?'warn':dU<0?'ok':'')+'"><b>'+(dU>0?'+':'')+dU+' kJ</b><span>ΔU = Q − W</span></div>'+
      '<div class="ix-stat"><b>'+(dT>0?'+':'')+f1(dT)+' K</b><span>تغيّر الحرارة ΔT</span></div>';
    nt.innerHTML = '<b>الحالة المكتشفة:</b> '+sp+'. تذكّر اتفاقية الإشارة في المنهج: الحرارة الداخلة للنظام (+)، والشغل الخارج من النظام (+).';
  }
  rq.oninput = rw.oninput = draw;
  draw();
};

/* =====================================================================
   7. THERMAL: Open System SSSF Devices Interactive Explorer
   ===================================================================== */
VIZ["th-open-devices"] = function(host){
  var devs = [
    {id:"nozzle", ar:"البوق (Nozzle)", eq:"h₁ + V₁²/2000 = h₂ + V₂²/2000",
     zero:"Q̇ ≈ 0 ، Ẇ = 0 ، Δpe ≈ 0", effect:"المساحة تقل ← السرعة تزيد جداً (V₂ ≫ V₁) والضغط والإنثالبي يقلان.",
     shape:'<polygon points="150,45 390,78 390,132 150,165" fill="#dbeafe" stroke="#1565c0" stroke-width="3"/><text x="270" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="#0d47a1">NOZZLE</text><text x="90" y="100" font-size="12" font-weight="700" fill="#1565c0">P₁ عالي، V₁ بطيء</text><text x="405" y="100" font-size="12" font-weight="800" fill="#dc2626">V₂ سريع جداً →</text>'},
    {id:"diffuser", ar:"الناشر (Diffuser)", eq:"h₁ + V₁²/2000 = h₂ + V₂²/2000",
     zero:"Q̇ ≈ 0 ، Ẇ = 0 ، Δpe ≈ 0", effect:"عكس البوق تماماً: المساحة تزيد ← السرعة تنخفض والضغط والإنثالبي يرتفعان.",
     shape:'<polygon points="150,78 390,45 390,165 150,132" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><text x="270" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">DIFFUSER</text><text x="72" y="100" font-size="12" font-weight="800" fill="#dc2626">V₁ عالي →</text><text x="405" y="100" font-size="12" font-weight="700" fill="#0369a1">P₂ أعلى، V₂ بطيء</text>'},
    {id:"turbine", ar:"التوربين (Turbine)", eq:"Ẇ_out = ṁ(h₁ − h₂) − Q̇_loss",
     zero:"Δke ≈ 0 ، Δpe ≈ 0 (وغالباً Q̇ ≈ 0)", effect:"يتمدد البخار/الغاز فينخفض الضغط والإنثالبي وينتج شغل عمود موجب (+Ẇ).",
     shape:'<polygon points="175,65 375,35 375,175 175,145" fill="#dcfce7" stroke="#15803d" stroke-width="3"/><text x="275" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="#166534">TURBINE</text><line x1="275" y1="160" x2="275" y2="198" stroke="#15803d" stroke-width="4"/><text x="290" y="192" font-size="13" font-weight="800" fill="#15803d">Ẇ_out (+)</text><text x="75" y="105" font-size="12" font-weight="700" fill="#166534">P₁, T₁ عالية →</text><text x="390" y="105" font-size="12" font-weight="700" fill="#475569">→ P₂, h₂ أقل</text>'},
    {id:"comp", ar:"الضاغط / المضخة", eq:"Ẇ_in = ṁ(h₂ − h₁) + Q̇_loss   (وللمضخة: w_p = vΔP)",
     zero:"Δke ≈ 0 ، Δpe ≈ 0", effect:"نُدخل شغل عمود (Ẇ سالب بالمعادلة) لرفع ضغط الغاز (ضاغط) أو السائل (مضخة).",
     shape:'<polygon points="175,35 375,65 375,145 175,175" fill="#ffedd5" stroke="#c2410c" stroke-width="3"/><text x="275" y="110" text-anchor="middle" font-size="15" font-weight="800" fill="#9a3412">COMPRESSOR</text><line x1="275" y1="196" x2="275" y2="158" stroke="#c2410c" stroke-width="4"/><text x="290" y="190" font-size="13" font-weight="800" fill="#c2410c">Ẇ_in (−)</text><text x="75" y="105" font-size="12" font-weight="700" fill="#475569">P₁ منخفض →</text><text x="390" y="105" font-size="12" font-weight="800" fill="#c2410c">→ P₂ مرتفع</text>'},
    {id:"throttle", ar:"صمام الخنق (Throttle)", eq:"h₁ = h₂   (Isenthalpic)",
     zero:"Q̇ = 0 ، Ẇ = 0 ، Δke ≈ 0 ، Δpe ≈ 0", effect:"هبوط حاد في الضغط دون أي شغل — للغاز المثالي T₁ = T₂، أما للبخار/المبرّد فالحرارة قد تنخفض.",
     shape:'<rect x="130" y="80" width="300" height="50" rx="6" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.5"/><polygon points="255,80 280,105 255,130" fill="#7c3aed"/><polygon points="305,80 280,105 305,130" fill="#7c3aed"/><text x="280" y="65" text-anchor="middle" font-size="14" font-weight="800" fill="#6d28d9">Throttling Valve (h₁ = h₂)</text><text x="145" y="155" font-size="12" font-weight="700" fill="#6d28d9">P₁ عالي</text><text x="360" y="155" font-size="12" font-weight="700" fill="#dc2626">P₂ منخفض جداً</text>'},
    {id:"hx", ar:"المبادل والخلّاط", eq:"مبادل: ṁ_h Δh_h = ṁ_c Δh_c  |  خلّاط: ṁ₁h₁ + ṁ₂h₂ = ṁ₃h₃",
     zero:"Ẇ = 0 ، Q̇_ext = 0 (معزول عن الخارج)", effect:"في المبادل الحراري لا يختلط التياران؛ في الخلّاط يختلطان فيخرج تيار واحد بكتلة ṁ₃ = ṁ₁ + ṁ₂.",
     shape:'<rect x="165" y="45" width="230" height="120" rx="14" fill="#fef9c3" stroke="#ca8a04" stroke-width="3"/><line x1="115" y1="80" x2="445" y2="80" stroke="#dc2626" stroke-width="3.5"/><line x1="445" y1="130" x2="115" y2="130" stroke="#0284c7" stroke-width="3.5"/><text x="280" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">تيار ساخن (يفقد Q̇) →</text><text x="280" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">← تيار بارد (يكسب Q̇)</text>'},
    {id:"flash", ar:"غرفة الوميض (Flash Chamber)", eq:"h_in = h_f + x₂ h_fg  ⇒  ṁ_g = x₂ ṁ ، ṁ_f = (1−x₂) ṁ",
     zero:"Q̇ = 0 ، Ẇ = 0 (بعد الخنق)", effect:"يدخلها خليط مشبع بعد صمام خنق، فتفصل البخار المشبع (من الأعلى، h_g) عن السائل المشبع (من الأسفل، h_f).",
     shape:'<rect x="215" y="40" width="130" height="130" rx="18" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><rect x="217" y="115" width="126" height="53" rx="10" fill="#0284c7" fill-opacity="0.35"/><line x1="115" y1="105" x2="215" y2="105" stroke="#7c3aed" stroke-width="3.5"/><line x1="280" y1="40" x2="280" y2="12" stroke="#dc2626" stroke-width="3"/><line x1="280" y1="170" x2="280" y2="198" stroke="#0284c7" stroke-width="3"/><text x="160" y="95" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">خليط (h_in)</text><text x="360" y="30" font-size="11.5" font-weight="800" fill="#dc2626">بخار مشبع (x·ṁ, h_g) ↑</text><text x="360" y="192" font-size="11.5" font-weight="800" fill="#0284c7">سائل مشبع ((1−x)ṁ, h_f) ↓</text>'}
  ];
  var cur = 0;
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🏭 مستكشف أجهزة الجريان المستقر (SSSF Devices)</div><span class="ix-wbadge">اختر أي جهاز</span></div>'+
    '<div class="ix-tabs">'+devs.map(function(d,i){ return '<button type="button" class="ix-tab'+(i===0?' on':'')+'" data-i="'+i+'">'+d.ar+'</button>'; }).join("")+'</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 210"></svg></div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var d = devs[cur];
    svg.innerHTML = d.shape;
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+d.eq+'</b><span>المعادلة المختصرة</span></div>'+
      '<div class="ix-stat"><b>'+d.zero+'</b><span>الحدود المشطوبة (≈ 0)</span></div>';
    nt.innerHTML = '<b>الوظيفة الفيزيائية:</b> '+d.effect;
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      cur = +b.dataset.i;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", +x.dataset.i===cur); });
      draw();
    };
  });
  draw();
};

/* =====================================================================
   8. THERMAL: Interactive Ideal Rankine Cycle Simulator
   ===================================================================== */
VIZ["th-rankine"] = function(host){
  // Simplified physically-calibrated steam tables for condenser P_L and boiler P_H + T_3
  var conds = [
    {P:10, T:45.8, hf:191.8, hfg:2392.1, sf:0.6492, sfg:7.4996, vf:0.00101},
    {P:20, T:60.1, hf:251.4, hfg:2357.5, sf:0.8320, sfg:7.0752, vf:0.001017},
    {P:50, T:81.3, hf:340.5, hfg:2304.7, sf:1.0912, sfg:6.5019, vf:0.00103},
    {P:100,T:99.6, hf:417.5, hfg:2257.5, sf:1.3028, sfg:6.0562, vf:0.001043}
  ];
  var boilers = [
    {P:2000, Tsat:212.4, h400:3247.6, s400:7.1271, h500:3467.6, s500:7.4317, h600:3690.1, s600:7.7024},
    {P:5000, Tsat:263.9, h400:3195.7, s400:6.6459, h500:3433.8, s500:6.9759, h600:3666.5, s600:7.2589},
    {P:8000, Tsat:295.0, h400:3138.3, s400:6.3634, h500:3398.3, s500:6.7240, h600:3642.0, s600:7.0206},
    {P:12000,Tsat:324.7, h400:3051.3, s400:6.0747, h500:3349.3, s500:6.4871, h600:3608.3, s600:6.8037}
  ];
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">⚡ محاكاة دورة رانكن البخارية (T–s & تأثير الضغط والتحميص)</div><span class="ix-wbadge">جرّب تحسين الكفاءة</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 235"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>ضغط الغلاية P_boiler <span class="v-bh">5 MPa</span></label><input type="range" class="r-bh" min="0" max="3" step="1" value="1"></div>'+
      '<div class="ix-ctrl"><label>ضغط المكثف P_cond <span class="v-bl">10 kPa</span></label><input type="range" class="r-bl" min="0" max="3" step="1" value="0"></div>'+
      '<div class="ix-ctrl"><label>حرارة التحميص T₃ <span class="v-t3">500 °C</span></label><input type="range" class="r-t3" min="400" max="600" step="20" value="500"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rbh=host.querySelector(".r-bh"), rbl=host.querySelector(".r-bl"), rt3=host.querySelector(".r-t3");
  var vbh=host.querySelector(".v-bh"), vbl=host.querySelector(".v-bl"), vt3=host.querySelector(".v-t3");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  function interp3(b, T3){
    if(T3 <= 500){
      var f = (T3-400)/100;
      return {h: b.h400 + f*(b.h500-b.h400), s: b.s400 + f*(b.s500-b.s400)};
    } else {
      var f2 = (T3-500)/100;
      return {h: b.h500 + f2*(b.h600-b.h500), s: b.s500 + f2*(b.s600-b.s500)};
    }
  }
  function draw(){
    var b = boilers[+rbh.value], c = conds[+rbl.value], T3 = +rt3.value;
    vbh.textContent = (b.P/1000)+" MPa"; vbl.textContent = c.P+" kPa"; vt3.textContent = T3+" °C";
    var st3 = interp3(b, T3);
    var wp = c.vf*(b.P - c.P);
    var h2 = c.hf + wp;
    var x4 = (st3.s - c.sf)/c.sfg;
    var h4 = x4 <= 1 ? (c.hf + x4*c.hfg) : (c.hf + c.hfg + 2.0*(x4-1)*c.sfg*40);
    var wt = st3.h - h4;
    var wnet = wt - wp;
    var qin = st3.h - h2;
    var eta = (wnet/qin)*100;
    var moist = Math.max(0, (1 - Math.min(1, x4))*100);

    // Draw T-s diagram on left [55..330], schematic on right [355..545]
    var xS = function(s){ return 60 + (s/9.0)*265; };
    var yT = function(T){ return 212 - (T/650)*185; };
    var dome = "M "+f1(xS(0.65))+" "+f1(yT(46))+" Q "+f1(xS(2.5))+" "+f1(yT(260))+" "+f1(xS(4.43))+" "+f1(yT(374))+" Q "+f1(xS(6.4))+" "+f1(yT(260))+" "+f1(xS(8.15))+" "+f1(yT(46));
    var x1 = xS(c.sf), y1 = yT(c.T), y2 = yT(c.T + 14);
    var x2b = xS(c.sf + (b.Tsat/374)*2.4), y2b = yT(b.Tsat);
    var x2g = xS(4.43 + (1 - b.Tsat/374)*3.1);
    var x3 = xS(st3.s), y3 = yT(T3);
    var x4p = x3, y4p = y1;
    var cycPath = "M"+f1(x1)+" "+f1(y1)+" L"+f1(x1)+" "+f1(y2)+" L"+f1(x2b)+" "+f1(y2b)+" L"+f1(x2g)+" "+f1(y2b)+" L"+f1(x3)+" "+f1(y3)+" L"+f1(x4p)+" "+f1(y4p)+" Z";

    svg.innerHTML =
      '<line x1="55" y1="212" x2="335" y2="212" stroke="#334155" stroke-width="2"/>'+
      '<line x1="55" y1="212" x2="55" y2="20" stroke="#334155" stroke-width="2"/>'+
      '<text x="330" y="228" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">s (kJ/kg·K)</text>'+
      '<text x="45" y="26" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">T</text>'+
      '<path d="'+dome+'" fill="#e0f2fe" fill-opacity="0.4" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>'+
      '<path d="'+cycPath+'" fill="#f97316" fill-opacity="0.22" stroke="#ea580c" stroke-width="2.8"/>'+
      '<circle cx="'+f1(x1)+'" cy="'+f1(y1)+'" r="4" fill="#1565c0"/><text x="'+f1(x1-10)+'" y="'+f1(y1+4)+'" font-size="11" font-weight="800" fill="#1565c0">1</text>'+
      '<circle cx="'+f1(x3)+'" cy="'+f1(y3)+'" r="4.5" fill="#dc2626"/><text x="'+f1(x3+8)+'" y="'+f1(y3)+'" font-size="11" font-weight="800" fill="#dc2626">3</text>'+
      '<circle cx="'+f1(x4p)+'" cy="'+f1(y4p)+'" r="4.5" fill="'+(moist>12?'#dc2626':'#15803d')+'"/><text x="'+f1(x4p+8)+'" y="'+f1(y4p+4)+'" font-size="11" font-weight="800" fill="'+(moist>12?'#dc2626':'#15803d')+'">4</text>'+
      '<text x="'+f1((x1+x3)/2)+'" y="'+f1((y2b+y1)/2)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">w_net = '+f1(wnet)+'</text>'+
      /* Right: 4-device plant loop */
      '<rect x="370" y="34" width="165" height="36" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><text x="452" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">2→3 Boiler (q_in)</text>'+
      '<rect x="462" y="96" width="82" height="44" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="503" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">3→4 Turbine</text>'+
      '<rect x="370" y="166" width="165" height="36" rx="8" fill="#dbeafe" stroke="#1565c0" stroke-width="2"/><text x="452" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">4→1 Condenser (q_out)</text>'+
      '<rect x="360" y="96" width="80" height="44" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/><text x="400" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">1→2 Pump</text>';
    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(eta)+'%</b><span>الكفاءة الحرارية η</span></div>'+
      '<div class="ix-stat"><b>'+f1(wnet)+' kJ/kg</b><span>الشغل الصافي w_net</span></div>'+
      '<div class="ix-stat"><b>'+f1(wp)+' kJ/kg</b><span>شغل المضخة (صغير!)</span></div>'+
      '<div class="ix-stat '+(moist>12?'bad':'ok')+'"><b>'+(x4<=1?f3(x4):'محمّص')+' ('+f1(moist)+'% رطوبة)</b><span>جودة مخرج التوربين x₄</span></div>';
    nt.innerHTML = moist > 12
      ? '⚠️ <b>تحذير رطوبة!</b> الرطوبة عند مخرج التوربين ('+f1(moist)+'%) تآكل ريش التوربين — جرب <b>رفع T₃ (Superheat)</b> لتقليل الرطوبة وزيادة الكفاءة معاً!'
      : '✓ لاحظ كيف <b>رفع T₃</b> يزيد الكفاءة ويقلل الرطوبة معاً، بينما <b>رفع P_boiler</b> أو <b>خفض P_cond</b> يزيدان الكفاءة لكنهما يزيدان الرطوبة.';
  }
  rbh.oninput = rbl.oninput = rt3.oninput = draw;
  draw();
};

/* =====================================================================
   9. THERMAL: Interactive Brayton, Modifications, Turbojet & Combined Cycle (Lec 6B)
   ===================================================================== */
VIZ["th-brayton"] = function(host){
  var mode = "brayton";
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">✈️ مختبر دورات القدرة الغازية — Lec 6B (Brayton · التعديلات · Turbojet & Combined)</div><span class="ix-wbadge">مطابق للمنهج</span></div>'+
    '<div class="ix-tabs">'+
      '<button type="button" class="ix-tab on" data-m="brayton">برايتون المثالية (Brayton)</button>'+
      '<button type="button" class="ix-tab" data-m="mod">التعديلات (Regen / Reheat / Intercool)</button>'+
      '<button type="button" class="ix-tab" data-m="jet">المحرك النفاث (Turbojet) والمركّبة (HRSG)</button>'+
    '</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 225"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl c-rp"><label>نسبة الضغط r_p <span class="v-r">10</span></label><input type="range" class="r-r" min="3" max="24" step="1" value="10"></div>'+
      '<div class="ix-ctrl c-t3"><label>أقصى حرارة T₃ <span class="v-t3">1400 K</span></label><input type="range" class="r-t3" min="900" max="1800" step="50" value="1400"></div>'+
      '<div class="ix-ctrl c-k"><label>نوع الغاز (k) <span class="v-k">Air (1.40)</span></label><input type="range" class="r-k" min="0" max="1" step="1" value="0"></div>'+
      '<div class="ix-ctrl c-ve" style="display:none"><label>سرعة العادم V_exit <span class="v-ve">850 m/s</span></label><input type="range" class="r-ve" min="400" max="1200" step="25" value="850"></div>'+
      '<div class="ix-ctrl c-va" style="display:none"><label>سرعة الطائرة V_aircraft <span class="v-va">250 m/s</span></label><input type="range" class="r-va" min="100" max="380" step="10" value="250"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rr=host.querySelector(".r-r"), rt3=host.querySelector(".r-t3"), rk=host.querySelector(".r-k");
  var rve=host.querySelector(".r-ve"), rva=host.querySelector(".r-va");
  var vr=host.querySelector(".v-r"), vt3=host.querySelector(".v-t3"), vk=host.querySelector(".v-k"), vve=host.querySelector(".v-ve"), vva=host.querySelector(".v-va");
  var crp=host.querySelector(".c-rp"), ct3=host.querySelector(".c-t3"), ck=host.querySelector(".c-k"), cve=host.querySelector(".c-ve"), cva=host.querySelector(".c-va");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  function draw(){
    var isHe = +rk.value === 1;
    var k = isHe ? 1.667 : 1.4, cp = isHe ? 5.193 : 1.005;
    vk.textContent = isHe ? "Helium / Argon (1.667)" : "Air (1.40)";
    var r = +rr.value, T1 = 300, T3 = +rt3.value;
    vr.textContent = r; vt3.textContent = T3+" K";

    if(mode === "brayton"){
      crp.style.display="flex"; ct3.style.display="flex"; ck.style.display="flex"; cve.style.display="none"; cva.style.display="none";
      var exp = (k-1)/k;
      var T2 = T1*Math.pow(r, exp), T4 = T3/Math.pow(r, exp);
      var wc = cp*(T2-T1), wt = cp*(T3-T4), wnet = wt - wc;
      var eta = (1 - 1/Math.pow(r, exp))*100;
      var bwr = wt>0 ? (wc/wt)*100 : 0;
      var rpOpt = Math.pow(T3/T1, k/(2*(k-1)));
      var canRegen = T4 > T2;
      var x1=95, x3=245, y1=190, y2=clamp(190-(T2-250)/1600*160,35,185), y3=clamp(190-(T3-250)/1600*160,25,175), y4=clamp(190-(T4-250)/1600*160,35,185);
      var wPts = [], wMax = 1;
      for(var rv=2; rv<=24; rv++){
        var wv = cp*(T3*(1-Math.pow(rv,-exp)) - T1*(Math.pow(rv,exp)-1));
        if(wv > wMax) wMax = wv;
        wPts.push([rv, Math.max(0,wv)]);
      }
      var xR = function(rv){ return 325 + ((rv-2)/22)*205; };
      var yW = function(wv){ return 190 - (wv/wMax)*145; };
      var wPath = "M"+wPts.map(function(pt){ return f1(xR(pt[0]))+" "+f1(yW(pt[1])); }).join(" L");
      svg.innerHTML =
        '<text x="170" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">دورة برايتون على T–s</text>'+
        '<line x1="55" y1="200" x2="285" y2="200" stroke="#334155" stroke-width="2"/><line x1="55" y1="200" x2="55" y2="24" stroke="#334155" stroke-width="2"/>'+
        '<path d="M'+x1+' '+y1+' L'+x1+' '+f1(y2)+' Q170 '+f1((y2+y3)/2-14)+' '+x3+' '+f1(y3)+' L'+x3+' '+f1(y4)+' Q170 '+f1((y4+y1)/2+10)+' '+x1+' '+y1+' Z" fill="#1565c0" fill-opacity="0.18" stroke="#1565c0" stroke-width="2.6"/>'+
        '<text x="'+(x1-10)+'" y="'+(y1+4)+'" font-size="11" font-weight="800" fill="#1565c0">1</text>'+
        '<text x="'+(x1-10)+'" y="'+f1(y2)+'" font-size="11" font-weight="800" fill="#1565c0">2</text>'+
        '<text x="'+(x3+8)+'" y="'+f1(y3)+'" font-size="11" font-weight="800" fill="#dc2626">3</text>'+
        '<text x="'+(x3+8)+'" y="'+f1(y4)+'" font-size="11" font-weight="800" fill="#15803d">4</text>'+
        '<text x="428" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">w_net مقابل r_p (يوجد r_p أمثل!)</text>'+
        '<line x1="325" y1="190" x2="535" y2="190" stroke="#334155" stroke-width="2"/><line x1="325" y1="190" x2="325" y2="32" stroke="#334155" stroke-width="2"/>'+
        '<path d="'+wPath+'" fill="none" stroke="#0f766e" stroke-width="2.8"/>'+
        '<circle cx="'+f1(xR(r))+'" cy="'+f1(yW(Math.max(0,wnet)))+'" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="2"/>'+
        '<text x="530" y="207" text-anchor="end" font-size="11" font-weight="700" fill="#334155">r_p</text>';
      ro.innerHTML =
        '<div class="ix-stat ok"><b>'+f1(eta)+'%</b><span>الكفاءة η = 1 − r_p^(-(k-1)/k)</span></div>'+
        '<div class="ix-stat '+(wnet>0?'ok':'bad')+'"><b>'+f1(wnet)+' kJ/kg</b><span>الشغل الصافي w_net</span></div>'+
        '<div class="ix-stat warn"><b>'+f1(bwr)+'%</b><span>نسبة الشغل الخلفي r_b = W_c/W_t</span></div>'+
        '<div class="ix-stat '+(canRegen?'ok':'bad')+'"><b>T₄='+Math.round(T4)+' vs T₂='+Math.round(T2)+' K</b><span>'+(canRegen?'التجديد ممكن (T₄>T₂)':'لا يصلح تجديد (T₂≥T₄)')+'</span></div>';
      nt.innerHTML = '<b>قاعدة ذهبية:</b> كفاءة برايتون المثالية تعتمد على <b>r_p و k فقط</b>، لكن الشغل الصافي w_net يبلغ أقصاه عند r_p,opt ≈ '+f1(rpOpt)+' ثم ينخفض. وإذا كانت T₄ &gt; T₂ يمكننا استخدام <b>مجدد حرارة (Regenerator)</b> لتسخين الهواء قبل غرفة الاحتراق!';
    } else if(mode === "mod"){
      crp.style.display="flex"; ct3.style.display="flex"; ck.style.display="none"; cve.style.display="none"; cva.style.display="none";
      var exp2 = 0.2857, T2m = T1*Math.pow(r, exp2), T4m = T3/Math.pow(r, exp2);
      var etaBase = (1 - 1/Math.pow(r, exp2))*100;
      var regenOk = T4m > T2m;
      var etaRegen = regenOk ? (1 - (T1/T3)*Math.pow(r, exp2))*100 : etaBase;
      // 2-stage intercooling + 2-stage reheat at sqrt(r)
      var rs = Math.sqrt(r), T2i = T1*Math.pow(rs, exp2), T4r = T3/Math.pow(rs, exp2);
      var wc2 = 2*1.005*(T2i - T1), wt2 = 2*1.005*(T3 - T4r), wnet2 = wt2 - wc2;
      var wnet1 = 1.005*((T3-T4m) - (T2m-T1));
      svg.innerHTML =
        '<text x="280" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#0d47a1">تعديلات دورة برايتون الثلاثة (Lec 6B — Intercooling + Regeneration + Reheating)</text>'+
        '<rect x="24" y="42" width="160" height="145" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>'+
        '<text x="104" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">1. Intercooling</text>'+
        '<text x="104" y="90" text-anchor="middle" font-size="11.5" fill="#1e293b">تبريد بين مرحلتي ضغط</text>'+
        '<text x="104" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">↓ شغل الضاغط W_c</text>'+
        '<text x="104" y="138" text-anchor="middle" font-size="11.5" fill="#c2410c">↑ Q_add (يحتاج Regen)</text>'+
        '<text x="104" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">يقترب من ضغط أيزوثرمال</text>'+
        '<rect x="200" y="42" width="160" height="145" rx="12" fill="'+(regenOk?'#dcfce7':'#fee2e2')+'" stroke="'+(regenOk?'#15803d':'#dc2626')+'" stroke-width="2"/>'+
        '<text x="280" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="'+(regenOk?'#166534':'#991b1b')+'">2. Regeneration</text>'+
        '<text x="280" y="90" text-anchor="middle" font-size="11.5" fill="#1e293b">العادم يسخن هواء الضاغط</text>'+
        '<text x="280" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="'+(regenOk?'#15803d':'#dc2626')+'">'+(regenOk?'↓ الوقود ⇒ ↑ η!':'T₂ ≥ T₄ لا يعمل!')+'</text>'+
        '<text x="280" y="138" text-anchor="middle" font-size="11.5" fill="#1e293b">w_net يبقى كما هو</text>'+
        '<text x="280" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">الشرط: T₄ &gt; T₂</text>'+
        '<rect x="376" y="42" width="160" height="145" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>'+
        '<text x="456" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">3. Reheating</text>'+
        '<text x="456" y="90" text-anchor="middle" font-size="11.5" fill="#1e293b">إعادة تسخين بين توربينين</text>'+
        '<text x="456" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">↑ شغل التوربين W_t</text>'+
        '<text x="456" y="138" text-anchor="middle" font-size="11.5" fill="#c2410c">↑ T_exhaust (يمكّن Regen)</text>'+
        '<text x="456" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">يقترب من تمدد أيزوثرمال</text>';
      ro.innerHTML =
        '<div class="ix-stat"><b>'+f1(etaBase)+'%</b><span>كفاءة برايتون بسيطة</span></div>'+
        '<div class="ix-stat '+(regenOk?'ok':'bad')+'"><b>'+f1(etaRegen)+'%</b><span>مع مجدّد مثالي (Regen)</span></div>'+
        '<div class="ix-stat"><b>'+f1(wnet1)+' kJ/kg</b><span>w_net (مرحلة واحدة)</span></div>'+
        '<div class="ix-stat ok"><b>'+f1(wnet2)+' kJ/kg</b><span>w_net (مع Intercool+Reheat)</span></div>';
      nt.innerHTML = '<b>الخلاصة الذكية:</b> التبريد البيني (Intercooling) وإعادة التسخين (Reheating) يرفعان <b>الشغل الصافي w_net</b> بشكل كبير، وعند دمجهما مع <b>التجديد (Regeneration)</b> تقفز الكفاءة الحرارية η أيضاً!';
    } else {
      crp.style.display="none"; ct3.style.display="none"; ck.style.display="none"; cve.style.display="flex"; cva.style.display="flex";
      var ve = +rve.value, va = Math.min(+rva.value, ve - 50);
      rva.value = va; vve.textContent = ve+" m/s"; vva.textContent = va+" m/s ("+Math.round(va*3.6)+" km/h)";
      var mdot = 30; // kg/s
      var F = mdot*(ve - va)/1000; // kN
      var Wp = F*va/1000; // MW
      var Qin = 22; // MW representative combustor input
      var etaJet = clamp((Wp/Qin)*100, 0, 99);
      svg.innerHTML =
        '<text x="280" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#0d47a1">Turbojet Cycle: W_turb = |W_comp| (Zero Net Shaft Work)</text>'+
        '<line x1="160" y1="62" x2="335" y2="62" stroke="#475569" stroke-width="2.5" stroke-dasharray="5 3"/>'+
        '<line x1="160" y1="62" x2="160" y2="75" stroke="#475569" stroke-width="2"/>'+
        '<line x1="335" y1="62" x2="335" y2="75" stroke="#475569" stroke-width="2"/>'+
        '<text x="248" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Shaft: W_t = |W_c|</text>'+
        '<polygon points="45,92 115,74 115,156 45,138" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="80" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Diffuser</text>'+
        '<polygon points="115,74 205,88 205,142 115,156" fill="#dbeafe" stroke="#1565c0" stroke-width="2"/><text x="160" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">Comp.</text>'+
        '<rect x="205" y="88" width="90" height="54" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><text x="250" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Combustor</text>'+
        '<polygon points="295,88 375,74 375,156 295,142" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="335" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Turbine</text>'+
        '<polygon points="375,74 475,98 475,132 375,156" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/><text x="422" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#6d28d9">Nozzle</text>'+
        '<text x="80" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">V_in = '+va+' m/s →</text>'+
        '<text x="468" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">→ V_exit = '+ve+' m/s</text>'+
        '<text x="280" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Combined Cycle: Gas Turbine Exhaust → HRSG → Steam Rankine Cycle (η &gt; 55%)</text>';
      ro.innerHTML =
        '<div class="ix-stat ok"><b>'+f1(F)+' kN</b><span>قوة الدفع F = ṁ(V_e − V_i)</span></div>'+
        '<div class="ix-stat"><b>'+f2(Wp)+' MW</b><span>القدرة الدافعة Ẇ_p = F·V_aircraft</span></div>'+
        '<div class="ix-stat ok"><b>'+f1(etaJet)+'%</b><span>الكفاءة الدافعة (عند Q̇_in=22 MW)</span></div>';
      nt.innerHTML = 'في <b>Turbojet</b> (مع ṁ = 30 kg/s هنا): التوربين يدير الضاغط فقط (W_net_shaft = 0)، ولا تنسَ تحويل km/h إلى m/s بالقسمة على 3.6 وضرب الدفع في <b>سرعة الطائرة</b> لا سرعة العادم!';
    }
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      mode = b.dataset.m;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", x.dataset.m===mode); });
      draw();
    };
  });
  rr.oninput = rt3.oninput = rk.oninput = rve.oninput = rva.oninput = draw;
  draw();
};

/* =====================================================================
   10. THERMAL: Second Law — Heat Engine / Refrigerator / Heat Pump + Carnot
   ===================================================================== */
VIZ["th-carnot"] = function(host){
  var mode = "he";
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🔥❄️ مختبر القانون الثاني وحد كارنو ومتباينة كلاوزيوس</div><span class="ix-wbadge">اختبر ادّعاء المخترع</span></div>'+
    '<div class="ix-tabs">'+
      '<button type="button" class="ix-tab on" data-m="he">محرك حراري (Heat Engine)</button>'+
      '<button type="button" class="ix-tab" data-m="ref">ثلاجة (Refrigerator)</button>'+
      '<button type="button" class="ix-tab" data-m="hp">مضخة حرارية (Heat Pump)</button>'+
    '</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 225"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>المستودع الساخن T_H <span class="v-th">800 K</span></label><input type="range" class="r-th" min="310" max="1200" step="10" value="800"></div>'+
      '<div class="ix-ctrl"><label>المستودع البارد T_L <span class="v-tl">300 K</span></label><input type="range" class="r-tl" min="200" max="360" step="5" value="300"></div>'+
      '<div class="ix-ctrl"><label class="l-cl">الكفاءة المُدّعاة η <span class="v-cl">45%</span></label><input type="range" class="r-cl" min="5" max="95" step="1" value="45"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rth=host.querySelector(".r-th"), rtl=host.querySelector(".r-tl"), rcl=host.querySelector(".r-cl");
  var vth=host.querySelector(".v-th"), vtl=host.querySelector(".v-tl"), vcl=host.querySelector(".v-cl"), lcl=host.querySelector(".l-cl");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  function draw(){
    var TH = +rth.value, TL = Math.min(+rtl.value, TH - 10);
    rtl.value = TL;
    vth.textContent = TH+" K ("+Math.round(TH-273.15)+"°C)";
    vtl.textContent = TL+" K ("+Math.round(TL-273.15)+"°C)";
    var carnot, claimed, etaII, claus, verdict, vCls, QH, QL, W;
    if(mode === "he"){
      carnot = (1 - TL/TH)*100;
      claimed = +rcl.value;
      vcl.textContent = f1(claimed)+"%";
      QH = 100; W = claimed; QL = 100 - claimed;
      etaII = (claimed/carnot)*100;
      claus = QH/TH - QL/TL; // ∮ δQ/T for QH in at TH, QL out at TL
    } else if(mode === "ref"){
      carnot = TL/(TH - TL);
      claimed = +rcl.value / 10; // 0.5 to 15.0
      vcl.textContent = f2(claimed);
      W = 10; QL = claimed*W; QH = QL + W;
      etaII = (claimed/carnot)*100;
      claus = QL/TL - QH/TH;
    } else {
      carnot = TH/(TH - TL);
      claimed = +rcl.value / 10;
      vcl.textContent = f2(claimed);
      W = 10; QH = claimed*W; QL = Math.max(0, QH - W);
      etaII = (claimed/carnot)*100;
      claus = QL/TL - QH/TH;
    }
    if(Math.abs(claimed - carnot) < (mode==="he"?0.6:0.06)){
      verdict = "عكوس مثالي (Reversible — Carnot)"; vCls = "ok";
    } else if(claimed < carnot){
      verdict = "ممكن عملياً (Irreversible ✓)"; vCls = "ok";
    } else {
      verdict = "مستحيل! يخالف القانون الثاني ✕"; vCls = "bad";
    }
    var col = vCls==="bad" ? "#dc2626" : "#1565c0";
    var up = mode !== "he";
    svg.innerHTML =
      '<defs><marker id="ix-ca" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ea580c"/></marker>'+
      '<marker id="ix-cb" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#0284c7"/></marker></defs>'+
      /* Hot Reservoir */
      '<rect x="130" y="10" width="220" height="36" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>'+
      '<text x="240" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">Hot Reservoir: T_H = '+TH+' K</text>'+
      /* Cold Reservoir */
      '<rect x="130" y="178" width="220" height="36" rx="10" fill="#dbeafe" stroke="#1565c0" stroke-width="2.2"/>'+
      '<text x="240" y="201" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">Cold Reservoir: T_L = '+TL+' K</text>'+
      /* Cycle circle */
      '<circle cx="240" cy="112" r="34" fill="'+col+'" fill-opacity="0.14" stroke="'+col+'" stroke-width="3"/>'+
      '<text x="240" y="117" text-anchor="middle" font-size="14" font-weight="900" fill="'+col+'">'+(mode==="he"?"HE":mode==="ref"?"REF":"HP")+'</text>'+
      /* Arrows Q_H and Q_L */
      '<line x1="240" y1="'+(up?76:48)+'" x2="240" y2="'+(up?48:76)+'" stroke="#ea580c" stroke-width="3.5" marker-end="url(#ix-ca)"/>'+
      '<text x="255" y="66" font-size="12" font-weight="800" fill="#ea580c">Q_H = '+f1(QH)+'</text>'+
      '<line x1="240" y1="'+(up?176:148)+'" x2="240" y2="'+(up?148:176)+'" stroke="#0284c7" stroke-width="3.5" marker-end="url(#ix-cb)"/>'+
      '<text x="255" y="167" font-size="12" font-weight="800" fill="#0284c7">Q_L = '+f1(QL)+'</text>'+
      /* Work arrow */
      '<line x1="'+(up?365:276)+'" y1="112" x2="'+(up?276:365)+'" y2="112" stroke="#15803d" stroke-width="3.5" marker-end="url(#ix-cb)"/>'+
      '<text x="378" y="116" font-size="13" font-weight="800" fill="#15803d">'+(up?'W_in = ':'W_net = ')+f1(W)+'</text>'+
      /* Verdict badge */
      '<rect x="378" y="142" width="170" height="32" rx="8" fill="'+(vCls==='bad'?'#fee2e2':'#dcfce7')+'" stroke="'+(vCls==='bad'?'#dc2626':'#15803d')+'"/>'+
      '<text x="463" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="'+(vCls==='bad'?'#991b1b':'#166534')+'">'+(vCls==='bad'?'✕ مستحيل!':'✓ ممكن (≤ Carnot)')+'</text>';

    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+(mode==="he"?f1(carnot)+'%':f2(carnot))+'</b><span>حد كارنو الأقصى</span></div>'+
      '<div class="ix-stat '+vCls+'"><b>'+verdict+'</b><span>حكم القانون الثاني</span></div>'+
      '<div class="ix-stat"><b>'+f1(etaII)+'%</b><span>كفاءة القانون الثاني η_II</span></div>'+
      '<div class="ix-stat '+(claus>0.002?'bad':'ok')+'"><b>'+(claus>0?'+':'')+f3(claus)+'</b><span>تكامل كلاوزيوس ∮δQ/T</span></div>';
    nt.innerHTML = mode==="he"
      ? 'المحرك الحراري يأخذ حرارة من الساخن ويحول جزءاً منها لشغل؛ وفق <b>كلاوزيوس</b>: ∮δQ/T = 0 للعكوس، &lt; 0 لغير العكوس، و &gt; 0 مستحيل!'
      : 'لاحظ أن <b>COP_HP = COP_R + 1</b> دائماً! وعندما يضيق فرق الحرارة (T_H − T_L) يرتفع معامل الأداء COP بشكل كبير (لهذا الثلاجة أكفأ شتاءً).';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      mode = b.dataset.m;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", x.dataset.m===mode); });
      if(mode==="he"){
        rth.min=350; rth.max=1200; rth.value=800; rtl.value=300;
        rcl.min=5; rcl.max=95; rcl.value=45; lcl.firstChild.textContent="الكفاءة المُدّعاة η ";
      } else {
        rth.min=280; rth.max=340; rth.value=300; rtl.value=265;
        rcl.min=10; rcl.max=140; rcl.value=45; lcl.firstChild.textContent="معامل الأداء المُدّعى COP ";
      }
      draw();
    };
  });
  rth.oninput = rtl.oninput = rcl.oninput = draw;
  draw();
};

/* =====================================================================
   11. THERMAL: Interactive T-s Isentropic Efficiency & Entropy Generation
   ===================================================================== */
VIZ["th-entropy-ts"] = function(host){
  var dev = "turb";
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">📈 مخطط T–s: المسار الأيزنتروبي المثالي مقابل الحقيقي</div><span class="ix-wbadge">غيّر الكفاءة η</span></div>'+
    '<div class="ix-tabs">'+
      '<button type="button" class="ix-tab on" data-d="turb">توربين أديباتي (Turbine)</button>'+
      '<button type="button" class="ix-tab" data-d="comp">ضاغط أديباتي (Compressor)</button>'+
    '</div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 225"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>نسبة الضغط P_high / P_low <span class="v-pr">8</span></label><input type="range" class="r-pr" min="2" max="15" step="1" value="8"></div>'+
      '<div class="ix-ctrl"><label>الكفاءة الأيزنتروبية η <span class="v-et">85%</span></label><input type="range" class="r-et" min="60" max="100" step="1" value="85"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rpr=host.querySelector(".r-pr"), ret=host.querySelector(".r-et");
  var vpr=host.querySelector(".v-pr"), vet=host.querySelector(".v-et"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");

  function draw(){
    var pr = +rpr.value, eta = +ret.value/100;
    vpr.textContent = pr; vet.textContent = Math.round(eta*100)+"%";
    var k = 1.4, cp = 1.005, R = 0.287, exp = (k-1)/k;
    var T1, T2s, T2a, ws, wa, sgen;
    if(dev === "turb"){
      T1 = 1000;
      T2s = T1 * Math.pow(1/pr, exp);
      T2a = T1 - eta*(T1 - T2s);
      ws = cp*(T1 - T2s); wa = cp*(T1 - T2a);
      sgen = cp*Math.log(T2a/T1) - R*Math.log(1/pr);
    } else {
      T1 = 300;
      T2s = T1 * Math.pow(pr, exp);
      T2a = T1 + (T2s - T1)/eta;
      ws = cp*(T2s - T1); wa = cp*(T2a - T1);
      sgen = cp*Math.log(T2a/T1) - R*Math.log(pr);
    }
    var yOf = function(T){ return 200 - ((T - 200)/900)*165; };
    var x1 = 210, x2a = x1 + clamp(sgen*520, 0, 210);
    var y1 = yOf(T1), y2s = yOf(T2s), y2a = yOf(T2a);

    svg.innerHTML =
      '<line x1="65" y1="202" x2="505" y2="202" stroke="#334155" stroke-width="2"/>'+
      '<line x1="65" y1="202" x2="65" y2="20" stroke="#334155" stroke-width="2"/>'+
      '<text x="500" y="218" text-anchor="end" font-size="12" font-weight="800" fill="#334155">Entropy s (kJ/kg·K) →</text>'+
      '<text x="52" y="28" text-anchor="end" font-size="12" font-weight="800" fill="#334155">T (K)</text>'+
      /* Isobars */
      '<path d="M95 '+f1(y1+22)+' Q210 '+f1(y1)+' 445 '+f1(Math.max(25,y1-45))+'" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>'+
      '<path d="M95 '+f1(y2s+22)+' Q210 '+f1(y2s)+' 445 '+f1(Math.max(25,y2s-45))+'" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>'+
      '<text x="100" y="'+f1(y1+14)+'" font-size="11" font-weight="700" fill="#64748b">P₁ = '+(dev==="turb"?"عالي":"منخفض")+'</text>'+
      '<text x="100" y="'+f1(y2s+14)+'" font-size="11" font-weight="700" fill="#64748b">P₂ = '+(dev==="turb"?"منخفض":"عالي")+'</text>'+
      /* Ideal vertical line 1 -> 2s */
      '<line x1="'+x1+'" y1="'+f1(y1)+'" x2="'+x1+'" y2="'+f1(y2s)+'" stroke="#15803d" stroke-width="3.2"/>'+
      /* Actual dashed curved path 1 -> 2a */
      '<path d="M'+x1+' '+f1(y1)+' Q'+f1((x1+x2a)/2+12)+' '+f1((y1+y2a)/2)+' '+f1(x2a)+' '+f1(y2a)+'" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 4"/>'+
      '<circle cx="'+x1+'" cy="'+f1(y1)+'" r="5" fill="#1565c0"/><text x="'+(x1-14)+'" y="'+f1(y1+4)+'" font-size="12" font-weight="800" fill="#1565c0">1</text>'+
      '<circle cx="'+x1+'" cy="'+f1(y2s)+'" r="5" fill="#15803d"/><text x="'+(x1-22)+'" y="'+f1(y2s+4)+'" font-size="12" font-weight="800" fill="#15803d">2s</text>'+
      '<circle cx="'+f1(x2a)+'" cy="'+f1(y2a)+'" r="5.5" fill="#dc2626"/><text x="'+f1(x2a+10)+'" y="'+f1(y2a+4)+'" font-size="12" font-weight="800" fill="#dc2626">2a (s_gen = +'+f3(sgen)+')</text>';

    ro.innerHTML =
      '<div class="ix-stat ok"><b>'+f1(T2s)+' K</b><span>خروج مثالي T_2s</span></div>'+
      '<div class="ix-stat warn"><b>'+f1(T2a)+' K</b><span>خروج فعلي T_2a</span></div>'+
      '<div class="ix-stat"><b>'+f1(wa)+' / '+f1(ws)+' kJ/kg</b><span>الشغل الفعلي / المثالي</span></div>'+
      '<div class="ix-stat '+(sgen>0.001?'warn':'ok')+'"><b>+'+f3(sgen)+' kJ/kg·K</b><span>الإنتروبي المتولدة s_gen</span></div>';
    nt.innerHTML = dev==="turb"
      ? 'في <b>التوربين الحقيقي</b> ينحرف المسار دائماً <b>لليمين</b> (s₂a &gt; s₁ بسبب اللاعكوسية)، فتخرج الحرارة أعلى (T₂a &gt; T₂s) والشغل الناتج <b>أقل</b> من المثالي: η_T = w_a / w_s.'
      : 'في <b>الضاغط الحقيقي</b> ينحرف المسار أيضاً <b>لليمين</b> (s₂a &gt; s₁)، فتخرج الحرارة أعلى (T₂a &gt; T₂s) والشغل المطلوب <b>أكبر</b> من المثالي: η_C = w_s / w_a.';
  }
  [].forEach.call(host.querySelectorAll(".ix-tab"), function(b){
    b.onclick = function(){
      dev = b.dataset.d;
      [].forEach.call(host.querySelectorAll(".ix-tab"), function(x){ x.classList.toggle("on", x.dataset.d===dev); });
      draw();
    };
  });
  rpr.oninput = ret.oninput = draw;
  draw();
};

/* =====================================================================
   12. THERMAL: Entropy Generation Through a Wall (Finite ΔT)
   ===================================================================== */
VIZ["th-sgen-wall"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🧱 توليد الإنتروبي عند انتقال الحرارة عبر جدار (Ṡ_gen = Q̇/T_L − Q̇/T_H)</div><span class="ix-wbadge">جرّب تقليل ΔT</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 185"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>حرارة الداخل T_H <span class="v-th">293 K (20°C)</span></label><input type="range" class="r-th" min="280" max="420" step="2" value="293"></div>'+
      '<div class="ix-ctrl"><label>حرارة الخارج T_L <span class="v-tl">278 K (5°C)</span></label><input type="range" class="r-tl" min="240" max="350" step="2" value="278"></div>'+
      '<div class="ix-ctrl"><label>معدل الحرارة المارة Q̇ <span class="v-q">900 W</span></label><input type="range" class="r-q" min="100" max="2000" step="50" value="900"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rth=host.querySelector(".r-th"), rtl=host.querySelector(".r-tl"), rq=host.querySelector(".r-q");
  var vth=host.querySelector(".v-th"), vtl=host.querySelector(".v-tl"), vq=host.querySelector(".v-q");
  var ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function draw(){
    var TH = +rth.value, TL = Math.min(+rtl.value, TH), Q = +rq.value;
    rtl.value = TL;
    vth.textContent = TH+" K ("+Math.round(TH-273.15)+"°C)";
    vtl.textContent = TL+" K ("+Math.round(TL-273.15)+"°C)";
    vq.textContent = Q+" W";
    var sIn = Q/TH, sOut = Q/TL, sGen = sOut - sIn;
    svg.innerHTML =
      '<defs><linearGradient id="ix-wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs>'+
      '<rect x="30" y="34" width="130" height="118" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>'+
      '<text x="95" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">الغرفة (ساخن)</text>'+
      '<text x="95" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">T_H = '+TH+' K</text>'+
      '<text x="95" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Ṡ_in = '+f3(sIn)+' W/K</text>'+
      '<rect x="195" y="26" width="170" height="134" rx="8" fill="url(#ix-wg)" fill-opacity="0.28" stroke="#475569" stroke-width="2.5"/>'+
      '<text x="280" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">الجدار (Steady State)</text>'+
      '<text x="280" y="102" text-anchor="middle" font-size="14" font-weight="900" fill="#ea580c">Q̇ = '+Q+' W →</text>'+
      '<text x="280" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">ΔṠ_wall = 0</text>'+
      '<rect x="400" y="34" width="130" height="118" rx="10" fill="#dbeafe" stroke="#1565c0" stroke-width="2"/>'+
      '<text x="465" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">الخارج (بارد)</text>'+
      '<text x="465" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#1565c0">T_L = '+TL+' K</text>'+
      '<text x="465" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Ṡ_out = '+f3(sOut)+' W/K</text>';
    ro.innerHTML =
      '<div class="ix-stat"><b>'+f3(sIn)+' W/K</b><span>إنتروبي داخلة Q̇/T_H</span></div>'+
      '<div class="ix-stat"><b>'+f3(sOut)+' W/K</b><span>إنتروبي خارجة Q̇/T_L</span></div>'+
      '<div class="ix-stat '+(sGen>0.0005?'warn':'ok')+'"><b>+'+f3(sGen)+' W/K</b><span>المتولدة Ṡ_gen = Ṡ_out − Ṡ_in</span></div>';
    nt.innerHTML = sGen < 0.0005
      ? 'عندما <b>T_H = T_L</b> تتلاشى الإنتروبي المتولدة (عملية عكوسة نظرياً). أي فرق حرارة محدود يولّد إنتروبي موجبة حتماً!'
      : 'لتقليل Ṡ_gen: قلّل معدل تسرب الحرارة Q̇ (بتحسين العزل الحراري أو زيادة سماكة الجدار) أو قلّل فرق الحرارة ΔT = '+(TH-TL)+' K.';
  }
  rth.oninput = rtl.oninput = rq.oninput = draw;
  draw();
};

/* =====================================================================
   13. THERMAL: Statistical Entropy & Boltzmann S = k ln W (Dr. Nabil 07_8)
   ===================================================================== */
VIZ["th-boltzmann"] = function(host){
  host.innerHTML =
    '<div class="ix-widget">'+
    '<div class="ix-whead"><div class="ix-wtitle">🎲 الإنتروبي الإحصائية لبولتزمان: S = k · ln(W) — توزيع الجزيئات في صندوقين</div><span class="ix-wbadge">محاضرات د. نبيل</span></div>'+
    '<div class="ix-svg-wrap" dir="ltr"><svg viewBox="0 0 560 215"></svg></div>'+
    '<div class="ix-ctrls">'+
      '<div class="ix-ctrl"><label>عدد الجزيئات الكلي N <span class="v-n">12</span></label><input type="range" class="r-n" min="4" max="16" step="2" value="12"></div>'+
      '<div class="ix-ctrl"><label>عدد الجزيئات في الصندوق A (N_A) <span class="v-a">6</span></label><input type="range" class="r-a" min="0" max="12" step="1" value="6"></div>'+
    '</div>'+
    '<div class="ix-readout"></div>'+
    '<div class="ix-note"></div>'+
    '</div>';
  var svg=host.querySelector("svg"), rn=host.querySelector(".r-n"), ra=host.querySelector(".r-a");
  var vn=host.querySelector(".v-n"), va=host.querySelector(".v-a"), ro=host.querySelector(".ix-readout"), nt=host.querySelector(".ix-note");
  function comb(n,k){ var r=1; for(var i=1;i<=k;i++) r=r*(n-i+1)/i; return Math.round(r); }
  function draw(){
    var N = +rn.value;
    ra.max = N;
    var NA = Math.min(+ra.value, N), NB = N - NA;
    ra.value = NA;
    vn.textContent = N; va.textContent = NA+" (و N_B = "+NB+")";
    var W = comb(N, NA), Wmax = comb(N, N/2), total = Math.pow(2, N);
    var prob = (W/total)*100;
    var lnW = Math.log(W);

    // Draw two boxes on left [25..245] + W distribution bars on right [285..540]
    var dots = "";
    for(var i=0;i<NA;i++){
      var cx = 46 + (i%4)*21, cy = 78 + Math.floor(i/4)*22;
      dots += '<circle cx="'+cx+'" cy="'+cy+'" r="6.5" fill="#1565c0"/>';
    }
    for(var j=0;j<NB;j++){
      var cx2 = 156 + (j%4)*21, cy2 = 78 + Math.floor(j/4)*22;
      dots += '<circle cx="'+cx2+'" cy="'+cy2+'" r="6.5" fill="#0f766e"/>';
    }
    var bars = "", bw = 230/(N+1);
    for(var k=0;k<=N;k++){
      var wk = comb(N, k), bh = Math.max(3, (wk/Wmax)*130);
      var bx = 290 + k*bw, by = 185 - bh;
      bars += '<rect x="'+f1(bx)+'" y="'+f1(by)+'" width="'+f1(Math.max(4,bw-3))+'" height="'+f1(bh)+'" rx="3" fill="'+(k===NA?'#dc2626':'#93c5fd')+'"/>';
    }
    svg.innerHTML =
      '<text x="135" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">الحالة العيانية (Macrostate: '+NA+' | '+NB+')</text>'+
      '<rect x="28" y="42" width="106" height="142" rx="10" fill="#dbeafe" fill-opacity="0.35" stroke="#1565c0" stroke-width="2.2"/>'+
      '<rect x="136" y="42" width="106" height="142" rx="10" fill="#ccfbf1" fill-opacity="0.35" stroke="#0f766e" stroke-width="2.2"/>'+
      '<text x="81" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1565c0">Box A ('+NA+')</text>'+
      '<text x="189" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">Box B ('+NB+')</text>'+
      dots+
      '<text x="410" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0d47a1">توزيع الاحتمال الترمودينامي W = N!/(N_A! N_B!)</text>'+
      '<line x1="285" y1="185" x2="538" y2="185" stroke="#334155" stroke-width="2"/>'+
      bars+
      '<text x="410" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">N_A = 0 ← التوازن (50/50) → N_A = '+N+'</text>';

    ro.innerHTML =
      '<div class="ix-stat '+(NA===N/2?'ok':'warn')+'"><b>W = '+W.toLocaleString()+'</b><span>عدد الحالات المجهرية (Microstates)</span></div>'+
      '<div class="ix-stat"><b>'+f2(lnW)+'</b><span>S / k = ln(W)</span></div>'+
      '<div class="ix-stat"><b>'+f1(prob)+'%</b><span>احتمال هذه الحالة (من '+total.toLocaleString()+')</span></div>';
    nt.innerHTML = NA===N/2
      ? '🎯 <b>أعلى إنتروبي (W_max)!</b> حالة التوزيع المتساوي (50/50) تمتلك أكبر عدد ممكن من الحالات المجهرية — لذلك يتجه الغاز تلقائياً نحو التوازن والانتشار (القانون الثاني إحصائياً).'
      : 'جرّب تحريك N_A إلى <b>'+(N/2)+'</b> (المنتصف) ولاحظ كيف تقفز قيمة W و S = k ln(W) إلى القمة الحادة، وكلما كبر N أصبحت القمة أشد حدة!';
  }
  rn.oninput = ra.oninput = draw;
  draw();
};

})();
