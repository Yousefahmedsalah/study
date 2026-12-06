window.COURSES = window.COURSES || {};
var DRV="https://drive.google.com/drive/folders/";
function P(id,title,ar,lec,mins){ return {id:id,title:title,ar:ar,lec:lec,mins:mins||70,pending:true}; }
/* ===== الثيرمال: مواضيع إضافية من ملفات الدرايف (Thermo_06 Second Law, Thermo_07 Entropy, Sheets 1-2) ===== */
(function(){ var T=window.COURSES.thermal; if(!T) return;
  T.drive=DRV+"1wL5ryP4HX9tvbnVbTsmEuSVYafRupHgU";
  T.topics.push(P("t7","Second Law & Heat Engines","القانون الثاني والمحركات الحرارية","Second law folder",80),
                P("t8","Irreversibility, Temperature Scale & Entropy","اللاعكوسية وسلم الحرارة والإنتروبي","Thermo_06–07 · Sheet 1–2",90),
                P("t9","Gas Mixtures","خلائط الغازات","Final scope (ليس بالميدتيرم)",70)); })();
window.COURSES.manuf = {id:"manuf",code:"MDP281s",name:"Manufacturing Technology",ar:"تكنولوجيا التصنيع",exam:"2027-01-11",period:"الفترة الثانية",color:"#7A5AA6",
 drive:DRV+"14KUxh2QKGVXEW09bfWyz8o_mlFJBDMvd",
 method:"المادة نصفين: تشكيل Forming (د. تيسير) وماكينات Machining (م. باسم). الأسئلة غالباً مفاهيمية. حسابات زمن التشغيل بالورشة مش بالامتحان.",
 sources:["Course context (Drive)","Lecture slides: Forming، Forging، Extrusion، Shaping Machines"],
 topics:[P("m1","Introduction & Cutting Tools","مقدمة وأدوات القطع","Machining",60),P("m2","Center Lathe","المخرطة (Center Lathe)","Machining",80),P("m3","Milling Machines","ماكينات الفريزة","Machining",80),P("m4","Grinding Machines","ماكينات التجليخ","Machining",70),P("m5","Shaper, Planer & Slotter","الشيبر والبلانر والسلوتر","Machining",60),P("m6","Drilling Machines","ماكينات الثقب","Machining",60),
  P("m7","Forming Fundamentals","أساسيات التشكيل","Forming",70),P("m8","Forging","الطرق (Forging)","Forming",70),P("m9","Rolling","الدرفلة (Rolling)","Forming",80),P("m10","Extrusion","البثق (Extrusion)","Forming",70),P("m11","Wire, Rod & Tube Drawing","سحب الأسلاك والقضبان والأنابيب","Forming",50),P("m12","Sheet Metal Forming","تشكيل الصفائح","Forming",70),P("m13","Mixed & Process Planning","أسئلة مختلطة وتخطيط العمليات","Mixed",60)]};
window.COURSES.elec = {id:"elec",code:"EPM214s",name:"Electrical Circuits & Machines",ar:"الدوائر والآلات الكهربائية",exam:"2027-01-17",period:"الفترة الأولى",color:"#B07A12",
 drive:DRV+"1sgzAP2EgPqvXzJcL-yW2ZwlS53HhOYiF",
 method:"الدوائر: ارسم، سمّي العقد والحلقات، طبّق قانون (KCL/KVL) أو التحليل المناسب. الآلات: محاضرات Machines (3-phase، EM circuits، transformer، DC، induction).",
 sources:["Course context (Drive)","Lecture slides (Machines 1–7)"],
 topics:[P("e1","Basic Laws, KCL/KVL & Circuit Reduction","القوانين الأساسية والاختزال","Circuits",70),P("e2","Source Transformation","تحويل المصادر","Circuits",50),P("e3","Nodal Analysis","التحليل العقدي","Circuits",70),P("e4","Mesh Analysis","تحليل الحلقات","Circuits",60),P("e5","Superposition & Norton","التراكب ونورتن","Circuits",60),P("e6","AC Circuits & Max Power Transfer","التيار المتردد وأقصى نقل للقدرة","Circuits",80),
  P("e7","Magnetic Circuits & Electromechanical Energy Conversion","الدوائر المغناطيسية وتحويل الطاقة","Machines",80),P("e8","Transformers","المحولات","Machines",80),P("e9","DC Machines","آلات التيار المستمر","Machines",80),P("e10","Induction Motors & Three-Phase","آلات الحث والثلاثي الطور","Machines",80)]};
window.COURSES.mom = {id:"mom",code:"MDP212s",name:"Mechanics of Materials",ar:"ميكانيكا المواد",exam:"2027-01-22",period:"الفترة الأولى",color:"#2E8B57",
 drive:DRV+"1eJ3avqYe_zpNggsqwgvDOLBe9Ei9tvV0",
 method:"قواعد المادة: العزم sagging موجب وhogging سالب (على جهة الشد). تصميم العمود بنظرية أقصى إجهاد قص: τmax = √((σ/2)²+τ²) ≤ σy/2n مع σ = Kb·32M/πd³ (+محوري) و τ = Kt·16T/πd³. عند الحمل بمستويين: M = √(Mv²+Mh²). السير: F1/F2 = e^(μθ) و (F1−F2)r = T.",
 sources:["Course context (Drive)","Lecture slides (Dr Wagdy El-Desouky)"],
 topics:[P("w1","Loading Diagrams (N V M)","مخططات القوى والعزوم NVM","ملف الأسئلة 01",90),P("w2","Bending Stress & Transverse Shear","إجهاد الانحناء والقص المستعرض","ملف الأسئلة 02",90),P("w3","Torsion","الالتواء","ملف الأسئلة 03",70),P("w4","Combined Loading, Stress Transformation & Mohr's Circle","الأحمال المركبة وتحويل الإجهاد ودائرة مور","ملف الأسئلة 04",100),
  P("w5","Failure Theories & Cyclic Stresses","نظريات الفشل والإجهادات الدورية","ملف الأسئلة 05",70),P("w6","Transmission Shaft Design","تصميم أعمدة النقل (سيور، تروس، مستويان)","ملف الأسئلة 06",100),P("w7","Deflection (Double Integration & Virtual Work)","الانحراف (التكامل المزدوج والشغل الافتراضي)","ملف الأسئلة 07",90),P("w8","Buckling of Columns","انبعاج الأعمدة","ملف الأسئلة 08",70),
  P("w9","Thin & Thick Pressure Vessels","الأوعية الرقيقة والسميكة","ملف الأسئلة 09",80),P("w10","Thermal Stresses","الإجهادات الحرارية","ملف الأسئلة 10",60)]};

window.FILL=function(c,arr){ var C=window.COURSES[c]; if(!C) return; arr.forEach(function(t){ var i=C.topics.map(function(x){return x.id;}).indexOf(t.id); if(i>=0){ var old=C.topics[i]; var n={}; for(var k in old) n[k]=old[k]; for(var k2 in t) n[k2]=t[k2]; n.pending=false; C.topics[i]=n; } else { C.topics.push(t); } }); };
