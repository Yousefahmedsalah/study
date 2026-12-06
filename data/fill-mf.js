/* MDP281s — المواضيع 1–13. القسم الأول تشغيل (Machining) والثاني تشكيل (Forming). الأسئلة غالباً مفاهيمية. حسابات زمن الورشة ليست بالامتحان حسب الـCourse context. */
(function(){
var r=String.raw;
window.FILL("manuf",[
{id:"m1",title:"Introduction & Cutting Tools",ar:"مقدمة وأدوات القطع",lec:"ملف الأسئلة 01",mins:60,
 explain:[
  {h:"سرعة القطع",p:r`$$V=\frac{\pi D N}{1000}\;\text{m/min}$$ $D$ بالـmm و$N$ بالـrpm. زمن تشغيل بسيط = المسافة ÷ (التغذية × السرعة الدورانية).`},
  {h:"مواد أدوات القطع",p:r`<b>HSS</b> (فولاذ سريع): مقاوم للصدمات ويقبل الشحذ لكنه يفقد hardness عند حرارة منخفضة نسبياً.<br><b>Carbide</b> (كربيد): harder ويتحمل حرارة أعلى وسرعات أعلى لكنه brittle (discontinuous، لا يناسب القطع المتقطع بدون عناية).<br><b>الشرط</b>: حرارة القطع يجب أن تبقى أقل من حرارة الـhardness الحرجة للأداة (hot hardness).`},
  {h:"chips وعمر الأداة",p:r`أنواع chips: <b>continuous</b> (ductile materials، سرعة عالية)، <b>discontinuous</b> (brittle materials)، <b>built-up edge</b> (حافة متراكمة بسرعة منخفضة).<br>معادلة تايلور: $$V\,T^{\,n}=C$$ ($n\approx0.1\text{–}0.15$ لـHSS ، $0.2\text{–}0.5$ للكربيد). positive rake angle تقلل قوة القطع وزاوية الـclearance تمنع الاحتكاك.`}
 ],
 summary:[r`$V=\dfrac{\pi DN}{1000}$ m/min`,r`تايلور: $VT^n=C$`,"الكربيد harder وأسرع من HSS لكن أكثر brittle."],
 examples:[
  {title:"Taylor tool life",src:"Standard pattern (Cutting tools)",problem:r`A tool lasts $60\,\text{min}$ at a cutting speed of $100\,\text{m/min}$. With $n=0.25$, find the tool life at $80\,\text{m/min}$.`,
   steps:[["① معادلة",r`$V_1T_1^n=V_2T_2^n\Rightarrow T_2=T_1\left(\dfrac{V_1}{V_2}\right)^{1/n}$`],["② حساب",r`$T_2=60\cdot(1.25)^4=146.5\,\text{min}$`]],answer:r`$T_2\approx146.5\,\text{min}$`}
 ],
 practice:[
  {q:"Explain why the cutting temperature must be lower than the critical (hot-hardness) temperature of the tool material.",src:"Concept (past midterm)",ans:"فوق هذه الحرارة تفقد الأداة hardnessا وتبلى بسرعة."},
  {q:"Compare HSS and carbide tools in hardness, toughness and cutting speed.",src:"Concept",ans:"الكربيد harder وأسرع وأكثر brittle؛ HSS أقل hardness وأكثر tough وأرخص."}
 ]},
{id:"m2",title:"Center Lathe",ar:"المخرطة (Center Lathe)",lec:"ملف الأسئلة 02",mins:80,
 explain:[
  {h:"الأجزاء والعمليات",p:r`الأجزاء: bed، headstock، tailstock، carriage (saddle + cross slide + compound rest)، tool post، lead screw، feed rod، apron. تُثبّت القطعة بين مركزين أو بفكّ (3-jaw self-centering للقطع الدائرية، 4-jaw independent للقطع غير الدائرية)، أو بـface plate.<br>العمليات: facing، turning، taper turning، threading، drilling، boring، knurling، parting-off.`},
  {h:"الحسابات",p:r`$V=\dfrac{\pi DN}{1000}$ ، زمن الخراطة $t=\dfrac{L}{f\,N}$ ، معدل إزالة المعدن $MRR=V\,f\,d$ (بوحدات متوافقة). <b>خراطة المخروط</b>: بالـ compound rest، أو بإزاحة الـ tailstock (للمخاريط الطويلة الخفيفة)، أو taper attachment.`,tip:"الخيط: يُقطع بتزامن lead screw مع الدوران، والتغذية = خطوة الخيط."}
 ],
 summary:["مخرطة: bed + headstock + tailstock + carriage.",r`$t=\dfrac{L}{fN}$`,"مخروط: compound / tailstock offset / attachment."],
 examples:[
  {title:"Turning speed and time",src:"Standard pattern (Lathe)",problem:r`A $50\,\text{mm}$ diameter bar is turned over $200\,\text{mm}$ at $400\,\text{rpm}$ with feed $0.2\,\text{mm/rev}$. Find the cutting speed and the machining time.`,
   steps:[["① سرعة",r`$V=\dfrac{\pi\cdot50\cdot400}{1000}=62.8\,\text{m/min}$`],["② زمن",r`$t=\dfrac{200}{0.2\cdot400}=2.5\,\text{min}$`]],answer:r`$V=62.8\,\text{m/min},\;t=2.5\,\text{min}$`}
 ],
 practice:[
  {q:"Illustrate with neat sketches how a workpiece is fixed on a center lathe using a 3-jaw chuck in different manners.",src:"Past midterm (Spring 2023)",ans:"ارسم: فك بوضع عادي وبالوضع المعكوس (reversed jaws) وبحلقة (ring) مع توضيح اتجاه قوة التثبيت."},
  {q:"Give reasons: a center lathe is equipped with feed gearbox.",src:"Past midterm",ans:"لتغيير سرعة التغذية (feed) بنسب مختلفة حسب العملية ونوع المادة."},
  {q:"What is the main use of a steady rest and of a follower rest?",src:"Concept",ans:"لإسناد الأعمدة الطويلة النحيفة ومنع الانحناء (steady rest ثابت، follower rest يتحرك مع الأداة)."}
 ]},
{id:"m3",title:"Milling Machines",ar:"ماكينات الفريزة",lec:"ملف الأسئلة 03",mins:80,
 explain:[
  {h:"الأنواع والعمليات",p:r`Horizontal / vertical / universal. العمليات: slab (plain) milling، face milling، end milling، slotting، gang milling، gear cutting (بالـ dividing head). التثبيت: vise، T-slots، dividing head.`},
  {h:"الحسابات",p:r`$V=\dfrac{\pi DN}{1000}$ ، تغذية الطاولة $F=f_z\,z\,N$ (mm/min) ، $MRR=w\,d\,F$.<br><b>Up milling</b> (conventional): دوران القاطع عكس اتجاه التغذية، chips يبدأ رقيقاً ويكبر. <b>Down milling</b> (climb): بنفس الاتجاه، يحتاج ماكينة بلا clearance (backlash).`},
  {h:"التقسيم البسيط (Simple indexing)",p:r`لتقسيم $N$ أجزاء: عدد لفات المقبض $=\dfrac{40}{N}$ (نسبة الدودة 40:1) ويُحوّل الكسر لثقوب على قرص التقسيم.`}
 ],
 summary:[r`$F=f_zzN$ ، $MRR=wdF$`,r`Simple indexing: $\dfrac{40}{N}$ لفة`,"Up milling مقابل down milling."],
 examples:[
  {title:"Table feed, MRR and indexing",src:"Standard pattern (Milling)",problem:r`A $100\,\text{mm}$ cutter with $8$ teeth runs at $300\,\text{rpm}$ with $f_z=0.1\,\text{mm/tooth}$ and cuts $50\,\text{mm}$ wide, $3\,\text{mm}$ deep. Find the cutting speed, the table feed and the MRR. Also find the indexing for $12$ divisions.`,
   steps:[["① سرعة",r`$V=\dfrac{\pi\cdot100\cdot300}{1000}=94.2\,\text{m/min}$`],["② تغذية",r`$F=0.1\cdot8\cdot300=240\,\text{mm/min}$`],["③ MRR",r`$50\cdot3\cdot240=36000\,\text{mm}^3/\text{min}$`],["④ تقسيم",r`$\dfrac{40}{12}=3\dfrac13$ ⇒ 3 لفات + $\dfrac{6}{18}$ (6 ثقوب بقرص 18 ثقب)`]],answer:r`$V=94.2\,\text{m/min},\;F=240\,\text{mm/min},\;MRR=36\,000\,\text{mm}^3/\text{min};\;3+\tfrac{6}{18}$`}
 ],
 practice:[
  {q:"Illustrate with neat sketches how the milling cutter is clamped and rotated on the horizontal milling machine.",src:"Past midterm (Summer 2023)",ans:"ارسم arbor مع spacers وcutter ومفتاح (key) وصامولة ربط ودعم arbor."},
  {q:"Compare up milling and down milling.",src:"Concept",ans:"Up: chip رقيق ثم سميك، القوة ترفع القطعة. Down: chip سميك ثم رقيق، يضغط القطعة للأسفل، يحتاج بلا backlash."}
 ]},
{id:"m4",title:"Grinding Machines",ar:"ماكينات التجليخ",lec:"ملف الأسئلة 04",mins:70,
 explain:[
  {h:"عجلة التجليخ",p:r`مواصفاتها: نوع الحبيبات (Al₂O₃ للفولاذ، SiC للحديد الزهر)، حجم الحبيبات، <b>الدرجة (grade)</b> أي صلابة الرباط، البنية، نوع الرباط. قاعدة: <b>عجلة لينة للمواد الصلبة وعجلة صلبة للمواد اللينة</b>.<br>سرعة العجلة $V_s=\dfrac{\pi D N}{60}$ (m/s إذا $D$ بالمتر).`},
  {h:"الأنواع والصيانة",p:r`Surface grinding، cylindrical، centerless، internal. <b>Dressing</b> تعيد حدة العجلة وشكلها، و<b>Truing</b> تعيد استدارتها. السبب الرئيسي لتقليل التشغيل: تجليخ للتشطيب العالي والأبعاد الدقيقة والمواد الصلبة.`}
 ],
 summary:["عجلة لينة للمواد الصلبة.",r`$V_s=\dfrac{\pi DN}{60}$ m/s`,"Dressing تجدد الحبيبات."],
 examples:[
  {title:"Wheel speed",src:"Standard pattern (Grinding)",problem:r`A grinding wheel of $300\,\text{mm}$ diameter runs at $1800\,\text{rpm}$. Find its surface speed.`,
   steps:[["① حساب",r`$V_s=\dfrac{\pi\cdot0.3\cdot1800}{60}=28.3\,\text{m/s}$`]],answer:r`$V_s=28.3\,\text{m/s}$`}
 ],
 practice:[
  {q:"Why is a soft grade wheel used for hard materials?",src:"Concept",ans:"لأن الحبيبات تتفتت سريعاً وتنكشف حبيبات جديدة حادة بدل أن تصبح مسطحة."},
  {q:"Distinguish between dressing and truing a grinding wheel.",src:"Concept",ans:"Dressing: كشف حبيبات حادة وتنظيف. Truing: إعادة الشكل والاستدارة."}
 ]},
{id:"m5",title:"Shaper, Planer & Slotter",ar:"الشيبر والبلانر والسلوتر",lec:"ملف الأسئلة 05",mins:60,
 explain:[
  {h:"الفكرة",p:r`ماكينات ذات حركة ترددية: <b>Shaper</b> (الأداة تتحرك والقطعة ثابتة، للقطع الصغيرة)، <b>Planer</b> (القطعة تتحرك على الطاولة والأداة ثابتة، للقطع الكبيرة)، <b>Slotter</b> (شيبر رأسي لقطع المجاري الداخلية). القطع بشوط واحد فقط (الشوط الراجع بلا قطع).`},
  {h:"آلية الرجوع السريع",p:r`مفصل Whitworth أو crank-slotted link يجعل الشوط الراجع أسرع. إذا $k=\dfrac{t_{return}}{t_{cut}}$: متوسط سرعة القطع $$V_c=\frac{L\,N\,(1+k)}{1000}\;\text{m/min}$$ ($L$ طول الشوط بالـmm و$N$ أشواط/دقيقة).`}
 ],
 summary:["ترددية: قطع بشوط واحد.","Shaper: أداة تتحرك. Planer: قطعة تتحرك.",r`$V_c=LN(1+k)/1000$`],
 examples:[
  {title:"Shaper cutting speed and time",src:"Standard pattern (Shaper)",problem:r`A shaper has a stroke length $250\,\text{mm}$, $40$ strokes/min and a return-to-cut time ratio of $0.6$. Find the average cutting speed, and the time to machine a $100\,\text{mm}$ wide surface with $0.5\,\text{mm}$ feed per stroke.`,
   steps:[["① سرعة",r`$V_c=\dfrac{250\cdot40\cdot1.6}{1000}=16\,\text{m/min}$`],["② عدد أشواط",r`$\dfrac{100}{0.5}=200$ شوط`],["③ زمن",r`$t=\dfrac{200}{40}=5\,\text{min}$`]],answer:r`$V_c=16\,\text{m/min},\;t=5\,\text{min}$`}
 ],
 practice:[
  {q:"Differentiate between a shaper and a planer.",src:"Concept",ans:"الشيبر: أداة تتحرك وللقطع الصغيرة. البلانر: القطعة تتحرك وللقطع الكبيرة."},
  {q:"What is the purpose of the quick-return mechanism?",src:"Concept",ans:"تقليل زمن الشوط الراجع غير المنتج وزيادة الإنتاجية."}
 ]},
{id:"m6",title:"Drilling Machines",ar:"ماكينات الثقب",lec:"ملف الأسئلة 06",mins:60,
 explain:[
  {h:"المثقاب والعمليات",p:r`Twist drill: point angle عادة $118^{\circ}$ ، ثقب الحلزون للchip. العمليات: drilling، reaming (تشطيب)، boring، counterboring، countersinking، spot facing، tapping.`},
  {h:"الحسابات",p:r`$V=\dfrac{\pi DN}{1000}$ ، $MRR=\dfrac{\pi D^2}{4}\,f\,N$ ، زمن الثقب $t=\dfrac{L+0.3D}{f\,N}$ حيث $0.3D$ مسافة الاقتراب (طرف المثقاب).`,tip:"في الثقب العميق استعمل سائل تبريد وأخرج المثقاب دورياً (peck drilling)."}
 ],
 summary:["point angle 118°.",r`$t=\dfrac{L+0.3D}{fN}$`,"Reaming للتشطيب والدقة."],
 examples:[
  {title:"Drilling time and MRR",src:"Standard pattern (Drilling)",problem:r`A $12\,\text{mm}$ drill runs at $500\,\text{rpm}$ with feed $0.15\,\text{mm/rev}$ to drill a $30\,\text{mm}$ deep hole. Find the cutting speed, the time and the MRR.`,
   steps:[["① سرعة",r`$V=\dfrac{\pi\cdot12\cdot500}{1000}=18.85\,\text{m/min}$`],["② زمن",r`$t=\dfrac{30+3.6}{0.15\cdot500}=0.448\,\text{min}$`],["③ MRR",r`$\dfrac{\pi\cdot12^2}{4}\cdot0.15\cdot500=8482\,\text{mm}^3/\text{min}$`]],answer:r`$V=18.85\,\text{m/min},\;t=0.448\,\text{min},\;MRR=8482\,\text{mm}^3/\text{min}$`}
 ],
 practice:[
  {q:"Distinguish between reaming, boring and counterboring.",src:"Concept",ans:"Reaming: تشطيب وتكبير طفيف بدقة. Boring: تكبير بأداة نقطة واحدة. Counterboring: توسيع الفم لرأس برغي."},
  {q:"Solve the drilling questions in the question file (06).",src:"Past midterm",ans:"راجع ملف الأسئلة 06."}
 ]},
{id:"m7",title:"Forming Fundamentals",ar:"أساسيات التشكيل (Flow Stress)",lec:"ملف الأسئلة 07",mins:70,
 explain:[
  {h:"الإجهاد والانفعال الحقيقيان",p:r`$$\sigma=\frac{F}{A},\qquad\varepsilon=\ln\frac{l}{l_0}=\ln\frac{A_0}{A}$$ حجم المعدن ثابت أثناء التشكيل ($A_0l_0=Al$).`},
  {h:"إجهاد الانسياب (Flow stress)",p:r`في الشغل البارد: $$\sigma_f=K\,\varepsilon^{\,n}$$ $K$ معامل المقاومة و$n$ strain-hardening exponent. متوسط الإجهاد خلال التشوه: $\bar Y_f=\dfrac{K\varepsilon^n}{1+n}$. في الشغل الساخن: $\sigma_f=C\,\dot\varepsilon^{\,m}$ ($m$ حساسية معدل الانفعال).<br>الشغل البارد أقل من حرارة إعادة التبلور (حوالي $0.3\text{–}0.5\,T_m$) فيحدث work hardening وزيادة قوة ودقة أبعاد، والساخن فوقها بلا work hardening وبقوى أقل.`}
 ],
 summary:[r`$\varepsilon=\ln\dfrac{A_0}{A}$`,r`$\sigma_f=K\varepsilon^n$`,"بارد: work hardening ودقة. ساخن: قوى أقل."],
 examples:[
  {title:"Flow stress",src:"Standard pattern (Flow stress)",problem:r`A metal has $K=500\,\text{MPa}$ and $n=0.2$. Find the flow stress and the average flow stress for a true strain of $0.5$. Also find the true strain for reducing a $20\,\text{mm}$ rod to $15\,\text{mm}$ diameter.`,
   steps:[["① انسياب",r`$\sigma_f=500(0.5)^{0.2}=435\,\text{MPa}$`],["② متوسط",r`$\bar Y_f=\dfrac{435.3}{1.2}=363\,\text{MPa}$`],["③ انفعال",r`$\varepsilon=\ln\left(\dfrac{20}{15}\right)^2=0.575$`]],answer:r`$\sigma_f=435\,\text{MPa},\;\bar Y_f=363\,\text{MPa},\;\varepsilon=0.575$`}
 ],
 practice:[
  {q:"Distinguish between hot working and cold working.",src:"Concept (frequent)",ans:"حسب الحرارة بالنسبة لإعادة التبلور: بارد تحتها مع work hardening، ساخن فوقها بلا work hardening."},
  {q:"What does the strain-hardening exponent n represent?",src:"Concept",ans:"ميل منحنى الإجهاد الحقيقي-الانفعال الحقيقي على مقياس لوغاريتمي؛ كلما زاد زاد strain hardening."}
 ]},
{id:"m8",title:"Forging",ar:"الطرق (Forging)",lec:"ملف الأسئلة 08",mins:70,
 explain:[
  {h:"أنواع الطرق",p:r`<b>Open-die</b> (قوالب مفتوحة، قطع كبيرة)، <b>Closed-die / impression</b> (قالب بتجويف، يظهر flash)، <b>Upset forging</b> (تضخيم الرأس)، <b>Rolled/ swaging</b>. يُستعمل الطرق الساخن غالباً لتحسين البنية وتشكيل أشكال معقدة بقوى أقل.`},
  {h:"قوة الطرق (قطعة اسطوانية)",p:r`مع الاحتكاك: $$F=\bar Y_f\,\pi r^2\left(1+\frac{2\mu r}{3h}\right)$$ $r$ نصف القطر اللحظي و$h$ الارتفاع اللحظي. بدون احتكاك: $F=\bar Y_f\,A$. حجم المعدن ثابت: $r^2h=r_0^2h_0$.`}
 ],
 summary:["Open-die: بلا تجويف. Closed-die: flash.",r`$F=\bar Y_f\pi r^2(1+\dfrac{2\mu r}{3h})$`,r`$r^2h=$ ثابت.`],
 examples:[
  {title:"Open-die forging force",src:"Standard pattern (Forging)",problem:r`A cylinder $100\,\text{mm}$ in diameter and $100\,\text{mm}$ high is upset to $50\,\text{mm}$. Flow stress $300\,\text{MPa}$, $\mu=0.2$. Find the final radius and the final forging force.`,
   steps:[["① نصف قطر",r`$r^2=\dfrac{50^2\cdot100}{50}=5000\Rightarrow r=70.7\,\text{mm}$`],["② قوة",r`$F=300\cdot\pi\cdot70.7^2\left(1+\dfrac{2\cdot0.2\cdot70.7}{3\cdot50}\right)=300\cdot15708\cdot1.1885$`],["③ نتيجة",r`$F\approx5.6\,\text{MN}$`]],answer:r`$r=70.7\,\text{mm},\;F\approx5.6\,\text{MN}$`}
 ],
 practice:[
  {q:"What is flash in closed-die forging and what is its function?",src:"Concept",ans:"المعدن الزائد الذي يخرج بين نصفي القالب؛ يملأ التجويف ويزيد الضغط الداخلي."},
  {q:"Why is forging force larger with friction?",src:"Concept",ans:"الاحتكاك يمنع تمدد السطح ويزيد الضغط (تأثير friction hill)."}
 ]},
{id:"m9",title:"Rolling",ar:"الدرفلة (Rolling)",lec:"ملف الأسئلة 09",mins:80,
 explain:[
  {h:"المعادلات",p:r`الـ draft: $\Delta h=h_0-h_f$ ، طول التلامس $L=\sqrt{R\,\Delta h}$ ، أقصى draft ممكن $\Delta h_{max}=\mu^2R$ (احتكاك كافٍ لسحب الشغلة).<br>قوة الدرفلة $F=\bar Y_f\,w\,L$. القدرة الكلية لزوج اسطوانات: $$P=F\,L\,\omega=F\,L\,\frac{2\pi N}{60}$$ (يفترض أن القوة محصلتها على نصف طول التلامس).`},
  {h:"نقاط",p:r`<b>Spread</b> (اتساع عرض)، <b>forward slip</b>، المنتجات: plate / sheet / strip. تحسين: ملء عالٍ بـ <b>back tension</b>، أو أسطوانات صغيرة مع دعم (cluster mill) لتقليل القوة.`}
 ],
 summary:[r`$L=\sqrt{R\Delta h}$ ، $\Delta h_{max}=\mu^2R$`,r`$F=\bar Y_fwL$`,r`$P=FL\omega$`],
 examples:[
  {title:"Rolling force and power",src:"Standard pattern (Rolling)",problem:r`A plate is rolled from $25\,\text{mm}$ to $20\,\text{mm}$ with rolls of radius $300\,\text{mm}$, width $200\,\text{mm}$, $\bar Y_f=200\,\text{MPa}$ at $100\,\text{rpm}$, $\mu=0.1$. Find the contact length, the force, the power and whether the draft is possible.`,
   steps:[["① تلامس",r`$\Delta h=5\,\text{mm}$ ⇒ $L=\sqrt{300\cdot5}=38.7\,\text{mm}$`],["② قوة",r`$F=200\cdot200\cdot38.7=1.55\,\text{MN}$`],["③ قدرة",r`$P=FL\omega=1.55\times10^6\cdot0.0387\cdot10.47=628\,\text{kW}$`],["④ جدوى",r`$\Delta h_{max}=0.1^2\cdot300=3\,\text{mm}<5\,\text{mm}$ ⇒ غير ممكن بمرور واحد (يلزم مروران)`]],answer:r`$L=38.7\,\text{mm},\;F=1.55\,\text{MN},\;P=628\,\text{kW}$ ؛ draft = 5 mm غير ممكن (max 3 mm)`}
 ],
 practice:[
  {q:"How can the rolling force be reduced?",src:"Concept (frequent)",ans:"أسطوانات أصغر، تسخين، تشحيم، سحب خلفي/أمامي (tension)، تخفيض الـ draft."},
  {q:"Solve the rolling problems in the question file (09).",src:"Past exams",ans:"راجع ملف الأسئلة 09."}
 ]},
{id:"m10",title:"Extrusion",ar:"البثق (Extrusion)",lec:"ملف الأسئلة 10",mins:70,
 explain:[
  {h:"النسبة والضغط",p:r`نسبة البثق $r_x=\dfrac{A_0}{A_f}$ والانفعال $\varepsilon=\ln r_x$. الضغط المثالي: $p=\bar Y_f\ln r_x$ وبمعادلة جونسون (مع الاحتكاك): $$p=\bar Y_f\,(a+b\ln r_x)$$ ($a\approx0.8$ ، $b\approx1.2\text{–}1.5$). القوة $F=p\,A_0$.`},
  {h:"الأنواع",p:r`<b>Direct</b> (القالب ثابت والمكبس يدفع، احتكاك الحاوية)، <b>Indirect</b> (القالب متحرك، احتكاك أقل)، hot extrusion (للألمنيوم والنحاس) وcold extrusion. العيوب: surface cracking، pipe، central burst.`}
 ],
 summary:[r`$r_x=\dfrac{A_0}{A_f}$ ، $\varepsilon=\ln r_x$`,r`$p=\bar Y_f(a+b\ln r_x)$`,"Indirect: احتكاك أقل."],
 examples:[
  {title:"Extrusion pressure",src:"Standard pattern (Extrusion)",problem:r`A $100\,\text{mm}$ billet is extruded through a $40\,\text{mm}$ die. $\bar Y_f=150\,\text{MPa}$. Find the extrusion ratio, the ideal pressure and force, and the pressure by Johnson with $a=0.8$, $b=1.4$.`,
   steps:[["① نسبة",r`$r_x=\left(\dfrac{100}{40}\right)^2=6.25$ ، $\varepsilon=\ln6.25=1.833$`],["② مثالي",r`$p=150\cdot1.833=275\,\text{MPa}$ ، $F=275\cdot7854=2.16\,\text{MN}$`],["③ جونسون",r`$p=150(0.8+1.4\cdot1.833)=505\,\text{MPa}$`]],answer:r`$r_x=6.25,\;p_{ideal}=275\,\text{MPa},\;F=2.16\,\text{MN},\;p_{Johnson}=505\,\text{MPa}$`}
 ],
 practice:[
  {q:"Compare direct and indirect extrusion.",src:"Concept (frequent)",ans:"المباشر: احتكاك مع الحاوية وقوة أكبر. غير المباشر: قوة أقل لكن تعقيد أكبر."},
  {q:"List common extrusion defects.",src:"Concept",ans:"surface cracking، pipe (shrinkage)، central burst (chevron cracks)."}
 ]},
{id:"m11",title:"Wire, Rod & Tube Drawing",ar:"سحب الأسلاك والقضبان والأنابيب",lec:"ملف الأسئلة 11",mins:50,
 explain:[
  {h:"النسبة والإجهاد",p:r`نسبة التخفيض $r=\dfrac{A_0-A_f}{A_0}$. إجهاد السحب المثالي: $$\sigma_d=\bar Y_f\ln\frac{A_0}{A_f}$$ ومع الاحتكاك وdie angle $\alpha$: $\sigma_d=\bar Y_f\left(1+\dfrac{\mu}{\tan\alpha}\right)\ln\dfrac{A_0}{A_f}$. قوة السحب $F=\sigma_d\,A_f$.`,tip:"أقصى تخفيض مثالي لمرور واحد: σd = Yf ⇒ r = 1 − 1/e = 63%."},
  {h:"الأنابيب",p:r`تُسحب بـ fixed plug أو floating plug أو mandrel أو sinking (بلا داعم داخلي، فيقل السمك قليلاً).`}
 ],
 summary:[r`$r=\dfrac{A_0-A_f}{A_0}$`,r`$\sigma_d=\bar Y_f\ln\dfrac{A_0}{A_f}$`,"أقصى تخفيض مثالي 63%."],
 examples:[
  {title:"Wire drawing",src:"Standard pattern (Wire drawing)",problem:r`A wire is drawn from $10\,\text{mm}$ to $8\,\text{mm}$ with $\bar Y_f=300\,\text{MPa}$. Find the area reduction, the ideal draw stress and the draw force.`,
   steps:[["① تخفيض",r`$r=1-\dfrac{64}{100}=0.36$`],["② إجهاد",r`$\sigma_d=300\ln\dfrac{100}{64}=134\,\text{MPa}$`],["③ قوة",r`$F=134\cdot50.27=6.73\,\text{kN}$`]],answer:r`$r=36\%,\;\sigma_d=134\,\text{MPa},\;F=6.73\,\text{kN}$`}
 ],
 practice:[
  {q:"What limits the maximum reduction per pass in wire drawing?",src:"Concept",ans:"عندما يصل إجهاد السحب إلى إجهاد الانسياب للسلك الخارج فيقطع (حوالي 63% نظرياً)."},
  {q:"Name the drawing methods for tubes.",src:"Concept",ans:"fixed plug، floating plug، moving mandrel، tube sinking."}
 ]},
{id:"m12",title:"Sheet Metal Forming",ar:"تشكيل الصفائح",lec:"ملف الأسئلة 12",mins:70,
 explain:[
  {h:"القص (Blanking / Punching)",p:r`die clearance حوالي $5\text{–}10\%$ من السمك. قوة القص $$F=\tau\,\pi D\,t\;(\text{للثقب الدائري}),\qquad F=\tau\,L\,t$$ <b>Blanking</b>: القطعة المقطوعة هي المنتج (المقاس يتبع الـ die). <b>Punching</b>: الثقب هو المنتج (المقاس يتبع الـ punch).`},
  {h:"الثني",p:r`سماح الثني (Bend allowance) $BA=\alpha\,(R+K\,t)$ ($\alpha$ بالراديان ، $K\approx0.33\text{–}0.5$). <b>Springback</b> رجوع مرن بعد الثني، يُعالج بالثني الزائد. أصغر نصف انحناء يتناسب مع السمك.`},
  {h:"السحب العميق (Deep drawing)",p:r`قطر القرص لكأس: $D=\sqrt{d^2+4dh}$ ، نسبة السحب $DR=\dfrac{D}{d}\le2$ لمرور واحد (وإلا redraw). العيوب: wrinkling و tearing. يُستعمل blank holder لمنع التجعد.`}
 ],
 summary:[r`$F=\tau\pi Dt$`,"BA = α (R + K t)",r`$D=\sqrt{d^2+4dh}$ ، $DR\le2$`],
 examples:[
  {title:"Punching force and bend allowance",src:"Standard pattern (Sheet metal)",problem:r`Find the force to punch a $20\,\text{mm}$ hole in a $2\,\text{mm}$ steel sheet ($\tau=300\,\text{MPa}$). Also find the bend allowance of a $90^{\circ}$ bend with $R=5\,\text{mm}$, $t=2\,\text{mm}$, $K=0.33$.`,
   steps:[["① قوة",r`$F=300\cdot\pi\cdot20\cdot2=37.7\,\text{kN}$`],["② ثني",r`$BA=\dfrac{\pi}{2}(5+0.33\cdot2)=8.89\,\text{mm}$`]],answer:r`$F=37.7\,\text{kN},\;BA=8.89\,\text{mm}$`},
  {title:"Deep drawing blank diameter",src:"Standard pattern (Deep drawing)",problem:r`Find the blank diameter for a cup of $d=50\,\text{mm}$ and $h=40\,\text{mm}$ and check the draw ratio.`,
   steps:[["① قرص",r`$D=\sqrt{50^2+4\cdot50\cdot40}=102.5\,\text{mm}$`],["② نسبة",r`$DR=\dfrac{102.5}{50}=2.05>2$ ⇒ يلزم redraw (مرحلتين)`]],answer:r`$D=102.5\,\text{mm},\;DR=2.05$ ⇒ two-stage drawing`}
 ],
 practice:[
  {q:"What is springback and how is it compensated?",src:"Concept",ans:"رجوع مرن جزئي بعد رفع الحمل؛ يُعالج بالثني الزائد (overbending) أو التشكيل الأعمق."},
  {q:"Differentiate between blanking and punching.",src:"Concept",ans:"Blanking: المنتج هو القطعة المقطوعة. Punching: المنتج هو الصفيحة ذات الثقب."}
 ]},
{id:"m13",title:"Mixed & Process Planning",ar:"أسئلة مختلطة وتخطيط العمليات",lec:"ملف الأسئلة 13",mins:60,
 explain:[
  {h:"اختيار العملية",p:r`اختر حسب: الشكل، المادة، الكمية، الدقة، وسطح التشطيب. للكميات الكبيرة: التشكيل (forging، rolling، extrusion، deep drawing) يوفر مادة ووقتاً ويحسن الخواص. للكميات الصغيرة أو الدقة العالية: التشغيل (machining).`},
  {h:"تسلسل عمليات التشغيل",p:r`① تثبيت وتجهيز (facing وcentering) ② تشغيل خشن (roughing) بتغذية كبيرة ③ تشغيل ناعم (finishing) بتغذية وعمق صغيرين ④ عمليات خاصة (ثقب، تسنين، مجاري) ⑤ قطع (parting-off). عند الحاجة لتركيز عالٍ: اتبع «تثبيت واحد» لأكبر عدد من العمليات.`}
 ],
 summary:["الكمية الكبيرة ⇒ تشكيل. الدقة العالية ⇒ تشغيل.","خشن ثم ناعم ثم عمليات خاصة ثم قطع.","التثبيت الواحد يزيد الدقة."],
 examples:[
  {title:"Process selection",src:"Standard pattern (Process planning)",problem:r`Choose a suitable process for $10\,000$ steel bolts and justify.`,
   steps:[["① تحليل","كمية كبيرة، شكل بسيط، مادة فولاذ."],["② اختيار","طرق بارد (cold heading) للرأس + درفلة خيوط (thread rolling)."],["③ تبرير","لا هدر مادة تقريباً، ألياف مستمرة وقوة أعلى، إنتاج سريع، مقارنة بالخراطة بزمن وهدر أكبر."]],answer:"Cold heading + thread rolling"}
 ],
 practice:[
  {q:"A shaft is required to have a keyway slot of $8\times4\,\text{mm}$ and $400\,\text{mm}$ length. Which machine do you choose and why? (see Spring 2023 midterm)",src:"Past midterm (Spring 2023)",ans:"فريزة أفقية بقاطع جانبي ووجهي أو فريزة رأسية بـ end mill؛ والقطعة تُثبّت بين مركزين أو بـ vise على الطاولة."},
  {q:"Solve the mixed questions in the question file (13).",src:"Past exams",ans:"راجع ملف الأسئلة 13."}
 ]}
]);
})();
