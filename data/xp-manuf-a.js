/* شرح التصنيع (Manufacturing) — طبقة جديدة */
(function(){
var r=String.raw;
window.XP("manuf",[
{id:"m1",
 explain:[
  {h:r`الأداة = سكينة ليها وشّين`,p:r`حجر حاد بتقشر بيه خشبة. ده الشبه.<br>الأداة بتقص وبتطلع <b>chip</b> (رايش).<br>الرايش بيمشي على وش اسمه <b>rake face</b>.<br>الوش اللي بيبص للقطعة اسمه <b>flank</b>.<br>الـ <b>rake</b> = ميل وش الرايش. الـ <b>clearance</b> = الفتحة بين الـ flank والقطعة.`,tip:r`ما تخلطش rake مع clearance: الـ rake للرايش، والـ clearance عشان الـ flank ما يحكّش.`},
  {h:r`Rake angle: طريق الرايش`,p:r`ميل حجر: كل ما الميل أكبر، الرايش يزحلق بسهولة.<br>الـ <b>rake</b> بيوجّه الـ chip بعيد عن منطقة القطع.<br>معدن مطيلي طري زي Al → rake <b>كبير / positive</b>.<br>rake موجب = القطع أسهل.<br>قرص الـ Al (op 2): الأداة "has positive rake angle".`,tip:r`لو الاختيارات فيها zero/negative clearance و positive rake → اختار positive rake على طول.`},
  {h:r`Clearance angle: لازم موجب، بس مش كتير`,p:r`إزميل لو ضهره لازق في الحجر، بيحكّ وبيسخن. لو نحفته أوي، طرفه يتكسر.<br>الـ <b>clearance</b> بيمنع الـ flank يحكّ في القطعة (rubbing).<br>عشان كده <b>عمره ما يكون صفر ولا سالب</b>.<br>clearance كتير أوي → الحد (cutting edge) يبقى رفيع وضعيف.<br>الحد الضعيف يتشظى (chipping) → tool life يقل.<br>المطلوب في الرسم: أداة بزاوية clearance كبيرة وحد رفيع مكسور.`,tip:r`سؤال Q5 بيلعب بالكلمات: "negative clearance للألومنيوم" غلط. اللي بيكبر للـ Al هو الـ rake مش الـ clearance.`},
  {h:r`HSS والـ resharpening`,p:r`قلم رصاص: كل ما تبريه يقصر.<br>الحد بيتآكل (wear) → بنعيد سنّه (resharpening).<br>كل سنّة بتشيل معدن من الأداة.<br>يبقى الطول الكلي (overall length) <b>بيقل</b> مع كل مرة.`,tip:r`أي جملة "الطول ثابت ولا يتأثر بالسنّ" = False.`},
  {h:r`Feed والتشطيب (surface roughness)`,p:r`بتمشط شعر بمشط سنانه بعيدة: يطلع خطوط واضحة. سنان قريبة: ناعم.<br>الـ feed = المسافة اللي الأداة بتتقدمها كل لفة.<br>feed أكبر → علامات الأداة على السطح أبعد وأعمق.<br>يعني <b>roughness بتزيد مع الـ feed</b> (عند نفس depth of cut).<br>تشطيب ناعم = feed صغير.`,tip:r`الجملة "roughness decreases with increase of feed" = False.`},
  {h:r`اختيار الماكينة: الشكل + التشطيب`,p:r`عايز عصاية مدورة؟ تلفّها على حجر. عايز لوح مسطح؟ تحكّه رايح جاي. الشكل بيختار الأداة.<br>سطح <b>cylindrical</b> → lathe. سطح <b>flat</b> → shaper / planer / milling.<br><b>holes</b> → drilling. <b>internal slots</b> → slotter.<br>roughing → turning / milling / shaping. finishing (تشطيب عالي) → grinding / reaming.<br>اكتب مثال واحد لكل نقطة عشان تاخد الـ 3 marks.`,tip:r`الإجابة لازم تغطي الاتنين: geometry و surface finish، مش واحد بس.`},
  {h:r`ربط بالأسئلة`,p:r`Q1 (excessive clearance) → سلايد 3.<br>Q2 (positive rake للـ Al) → سلايد 2.<br>Q3 (طول HSS) → سلايد 4.<br>Q4 (feed و roughness) → سلايد 5.<br>Q5 (negative clearance) → سلايد 3.<br>Q6 (اختيار الماكينة) → سلايد 6.`,tip:r`Q1 اتسأل 6 مرات: احفظ الجملة "too much clearance weakens the edge → chipping → tool life drops".`}
 ],
 summary:[
  r`Rake = طريق الرايش. Al (مطيلي) → rake كبير / positive.`,
  r`Clearance = يمنع احتكاك الـ flank → دايمًا موجب، عمره ما يكون صفر أو سالب.`,
  r`Clearance كتير → حد ضعيف → chipping → tool life يقل.`,
  r`HSS: الطول بيقل مع كل resharpening.`,
  r`Feed أكبر → roughness أكبر.`,
  r`الماكينة بتتحدد بشكل السطح (lathe / milling / drilling / slotter) وبالتشطيب (grinding / reaming للتشطيب).`
 ]},
{id:"m2",
 explain:[
  {h:r`المخرطة = القطعة بتلف، الأداة بتمشي`,p:r`بتلف جذع شجرة على النار وبتمرّر حجر حاد على طوله: الجذع بيلف (سرعة القطع)، الحجر بيمشي (التغذية).<br>القطعة (WP) بتلف في الـ spindle → دي <b>cutting speed</b>.<br>الأداة بتمشي على طول القطعة → دي <b>feed</b>. اللي شايل الأداة ويمشي بيها = <b>carriage</b>.<br>الـ cross slide = بيدخّل الأداة لجوه (depth of cut).<br>الـ boring على المخرطة: الـ carriage بيمشي بالـ boring tool جوه الثقب.`,tip:r`في الـ boring (op 2) الـ feed من الـ carriage، مش spindle ولا knee ولا table (دول بتوع الـ milling).`},
  {h:r`أجزاء المخرطة: مين بيعمل إيه`,p:r`حبل بيشد من بعيد (feed rod) لازم يدخل في "علبة" (apron) عشان يحرك العربية (carriage).<br><b>feed rod</b> → <b>apron</b> → carriage (مش الـ feed gearbox).<br><b>compound slide</b> → للـ taper turning (بيتلف بزاوية).<br><b>cross slide</b> → حركة عمودية على المحور (facing / depth).<br><b>tool post</b> → بيمسك أدوات القطع، ومنها أداة الـ knurling.<br><b>tailstock + quill</b> → بيشيل الـ centre.`,tip:r`الـ feed gearbox بيغيّر قيم الـ feed، لكن اللي بيوصّل الحركة للـ carriage هو الـ apron.`},
  {h:r`الـ Tailstock والـ live centre`,p:r`عصاية مزروقة في جحر: علشان تطلّعها، اسحب الجحر لورا لحد ما يزقها لبرّه.<br>الـ live centre داخل في الـ taper hole بتاع الـ quill.<br>تلف الـ handwheel عشان الـ quill <b>يرجع لورا</b>.<br>في آخر الرجوع الـ centre بيتزق لبرّه.`,tip:r`"moved forward" = False.`},
  {h:r`مسك القطعة (work-holding)`,p:r`إيد بتلات صوابع مربوطة ببعض (3-jaw) بتمسك حاجة مدورة في النص بس. إيد بأربع صوابع كل واحد لوحده (4-jaw) تمسك أي شكل وفي أي مكان.<br><b>3-jaw (dependent / self-centering)</b> → قطع مدورة أو سداسي، في المركز.<br><b>4-jaw (independent)</b> → كل فك لوحده → square أو <b>eccentric</b> (بعيد عن المحور).<br><b>between centres</b> → قطعة طويلة رفيعة (slender).<br><b>mandrel</b> → قطعة مجوفة (hollow) عشان نخرط الـ OD كله.`,tip:r`eccentric أو ثقب مش في مركز القرص → 4-jaw independent، مش 3-jaw.`},
  {h:r`ليه الـ slender يتمسك من الطرفين؟`,p:r`عصاية طويلة ماسكها من طرف واحد وتضغط عليها؟ بتتني. امسكها من الطرفين؟ ثابتة.<br>slender = طويل ورفيع.<br>من طرف واحد → يتني تحت <b>وزنه + قوة القطع</b>.<br>الحل: بين <b>two centres</b> (+ rests لو طويل جدًا).<br>النتيجة: مفيش bending → المقاس مضبوط.`,tip:r`اذكر السببين (الوزن وقوة القطع) في الإجابة.`},
  {h:r`مواصفات المخرطة: أنهي مواصفة تهم؟`,p:r`عايز تقطع حتت صغيرة من عصاية طويلة؟ المهم إن العصاية تعدّي من فتحة الكهف (spindle hole)، مش طول الكهف.<br>بار خام 1000 mm بيتقطع منه parting off 100 mm.<br>البار بيدخل جوه <b>spindle hole</b> ويطلع شوية بشوية.<br>يبقى المواصفة الأهم = <b>spindle-hole diameter (bar capacity)</b>.<br>length between centres يهم لما القطعة نفسها طويلة بين centres.`,tip:r`ما تتخدعش بالرقم 1000: البار مش متمسك بين centres.`},
  {h:r`قرص الـ Al: ثقوب و threads على المخرطة`,p:r`لو أكبر سن حفر عندك 10 وعايز جحر 30؟ تحفر صغير وبعدين توسّعه بسكينة من جوه (boring).<br>op 1 (ثقب مش في المركز): drilling m/c أو <b>lathe + 4-jaw independent chuck</b>.<br>op 2: قطر 30 > أكبر drill (10) → <b>boring tool</b>. الـ feed وقت الـ boring → <b>carriage</b>.<br>قطع thread: الـ feed لازم = الـ pitch.<br>$M16\times2 \Rightarrow f = p = 2\ \text{mm/rev}$`,tip:r`في Mdxp الرقم التاني هو الـ pitch: M16x2 → 2 mm/rev، مش 16.`},
  {h:r`ربط بالأسئلة`,p:r`Q1, Q5, Q10 → سلايد 4 (chucks و mandrel).<br>Q2, Q3, Q12 → سلايد 7 و 1.<br>Q4 → سلايد 5.<br>Q6 → سلايد 3.<br>Q7, Q8, Q11 → سلايد 2.<br>Q9 → سلايد 6.`,tip:r`كل أسئلة Su23 الـ T/F هنا الإجابة False: اعرف الكلمة الصح اللي بتصلّحها.`}
 ],
 summary:[
  r`القطعة بتلف = cutting speed. الـ carriage بيمشي = feed.`,
  r`feed rod → apron → carriage. Taper → compound slide. Knurling → tool post.`,
  r`3-jaw: مدور في المركز. 4-jaw independent: eccentric / square. Hollow → mandrel. Slender → between centres.`,
  r`لفك الـ live centre: الـ quill يرجع لورا.`,
  r`Parting off من بار طويل → spindle-hole diameter.`,
  r`Thread: $f = p$ (M16x2 → 2 mm/rev). ثقب أكبر من أكبر drill → boring tool.`
 ]},
{id:"m3",
 explain:[
  {h:r`الـ milling = الأداة بتلف، القطعة بتمشي`,p:r`عجلة فيها سنان حجر بتلف، وانت بتزق الخشبة تحتها.<br>الـ cutter بيلف → <b>cutting speed</b>.<br>القطعة على الـ table بتتحرك → <b>feed</b>.<br>الـ table: longitudinal. الـ saddle: transverse. الـ knee: vertical.<br>يعني القطعة بتتحرك في <b>3 اتجاهات</b>.<br>الـ depth of cut بيجي من تحريك القطعة (table / knee).`,tip:r`في الـ milling "strokes by WP" مش by tool، لأن القطعة هي اللي بتتحرك.`},
  {h:r`horizontal ولا vertical؟`,p:r`horizontal = عجلة نايمة على عصاية (زي بكرة). vertical = مثقاب واقف بيلف ونازل.<br><b>Horizontal</b>: cutter على <b>arbor</b> أفقي، وينفع كذا cutter على نفس الـ arbor.<br><b>Vertical</b>: <b>end mill</b> في <b>collet chuck</b>.<br>circular slot أو blind keyway → vertical (+ rotary table للدايري).<br>سطحين متوازيين مع بعض → horizontal.`,tip:r`arbor = horizontal (side cutters). collet chuck = vertical (end mill). ما تبدّلهمش.`},
  {h:r`تثبيت الـ cutter على الـ horizontal (الرسمة)`,p:r`عصاية طويلة مزروقة في الحيط من طرف، وطرفها التاني لو سايب هيتهز، فبتسنده بعمود (arbor support) وبتربط العمود في الأرض (front brace).<br><b>arbor</b> (taper shank) في الـ spindle، ماسكه <b>draw bar</b>.<br>الـ cutter مركّب بـ key على الـ arbor.<br>مكانه بيتظبط بـ <b>spacing collars</b> ويتربط بـ <b>nut</b>.<br>طرف الـ arbor التاني على <b>arbor support</b> في الـ <b>over arm</b>.<br><b>front brace</b> بيربط الـ over arm بالـ knee → stiffness أعلى، vibration أقل.`,tip:r`الـ front brace بيقوّي الـ over arm ضد الـ deflection والـ vibration.`},
  {h:r`أكتر من عملية مرة واحدة`,p:r`بدل سكينة واحدة، تربط سكينتين على نفس العصاية: يقصوا الجنبين مع بعض.<br>كذا cutter على arbor واحد بينهم collars.<br><b>straddle milling</b> = 2 side cutters → سطحين متوازيين مرة واحدة.<br><b>gang milling</b> = كتير cutters → كذا سطح في pass واحد.<br>السطحين C في القرص → straddle على horizontal، القطعة في vice.`,tip:r`السبب دايمًا "several cutters on one arbor"، مش سرعة الماكينة.`},
  {h:r`حساب عدد الـ strokes (Q5)`,p:r`عندك 5 mm طين على كل جنب، وكل كحتة بتشيل 2.5 بس → كحتتين لكل جنب.<br>القطر الأصلي 100، المسافة المطلوبة 90.<br>المعدن المتشال لكل جنب: $$\frac{100-90}{2}=5\ \text{mm}$$<br>عدد الـ passes لكل جنب: $$\frac{5}{2.5}=2$$<br>الـ depth بيتاخد بتحريك القطعة → <b>two strokes by WP</b>.`,tip:r`ما تقسمش 10 على 2.5 = 4: السؤال بيقول per side.`},
  {h:r`سطح مايل و keyway`,p:r`عايز تقطع منحدر؟ يا تميّل السكينة، يا تميّل الحجر.<br>inclined surface على vertical: الـ <b>head بيتلف بزاوية</b> أو <b>angular vise</b>.<br>external keyway (1): horizontal + side-milling cutter، العمود على V-blocks أو dividing head.<br>(2): vertical + end mill في collet → blind keyway.<br>(3): shaper → open keyway. internal keyway → slotter.<br>في كل رسمة حط v (cutting speed)، s (feed)، a (depth).`,tip:r`Q11 مطلوب فيه "all possible methods" واسم الماكينة والـ cutting variables على كل رسمة.`},
  {h:r`ربط بالأسئلة`,p:r`Q1, Q8 → سلايد 3.<br>Q2, Q3, Q4, Q9 → سلايد 2 و 4.<br>Q5 → سلايد 5. Q7 → سلايد 1.<br>Q6 → سلايد 2.<br>Q10, Q11 → سلايد 6.`,tip:r`أسئلة القرص (op 3, op 5) اتكررت 3 مرات: احفظ الطقم: op 3 = horizontal + arbor + vice، op 5 = vertical + end mill + rotary table.`}
 ],
 summary:[
  r`Milling: الأداة بتلف (v)، القطعة بتتحرك (feed + depth) في 3 اتجاهات.`,
  r`Horizontal: arbor + collars + arbor support + front brace. Vertical: end mill في collet.`,
  r`كذا cutter على arbor → straddle / gang milling → كذا عملية مرة واحدة.`,
  r`سطحين متوازيين → horizontal + vice. circular slot → vertical + rotary table.`,
  r`strokes per side $= \dfrac{(100-90)/2}{2.5}=2$ by WP.`,
  r`Inclined surface: لفّ الـ head أو angular vise.`
 ]},
{id:"m4",
 explain:[
  {h:r`العجلة = ملايين سكاكين صغيرة`,p:r`حجر رملي: كل حبة رمل سكينة صغيرة، والطين اللي لازقهم = bond، والفراغات بينهم = مكان للرايش.<br>abrasive grains = حواف القطع.<br><b>bond</b> = الغرا اللي ماسك الحبيبات. <b>pores</b> = فراغات بتشيل الرايش.<br>العجلة بتلف بسرعة عالية جدًا → هي اللي بتعمل الـ <b>cutting speed</b>.<br>الـ depth of cut صغير جدًا → رايش صغير جدًا، والحرارة كلها فيه → بيتأكسد ويطلع شرار (burnt chip).`,tip:r`Q2 الإجابة a&b: سرعة عالية + depth صغير مع بعض.`},
  {h:r`قراءة كود العجلة`,p:r`كود العجلة زي ورقة تعريف: نوع الحجر، حجم الحبة، قد إيه الطين ماسك، قد إيه فراغات، نوع الطين.<br>الحرف الأول: <b>A = Al2O3</b> (للـ steels و HSS)، <b>C = SiC</b>.<br>الرقم بعده = <b>grain size</b> (36 خشن، 60 أنعم).<br>الحرف بعده = <b>grade</b> (صلابة الـ bond): H أطرى من T.<br>الرقم بعده = <b>structure</b> (dense أو open). الحرف الأخير = <b>bond type</b>.<br>مثال: A36H8R → Al2O3، grain 36، grade H، structure 8.`,tip:r`A36H8R مناسبة لـ HSS بسبب الـ A (Al2O3)، مش لأن الـ grade hard (H مش hard).`},
  {h:r`القاعدة الذهبية: عكس بعض`,p:r`حجر صلب بيبهّت الحبيبات بسرعة → عايز طين طري يسيب الحبة الباهتة تقع وتطلع حبة جديدة حادة.<br><b>Hard WP</b> → soft grade + fine grain + dense structure.<br><b>Soft WP</b> → hard grade + coarse grain + open structure.<br>Q8: hard WP → <b>51A60H8V23</b> (H طري، 60 ناعم).<br>Q8: soft WP → <b>51A36T8V23</b> (T جامد، 36 خشن).<br>الـ structure 8 واحد في الأربعة، فالفرق في الـ grade والـ grain.`,tip:r`الـ grade = صلابة الـ bond، مش صلابة الحبيبات.`},
  {h:r`العجلة الباهتة: glazing و loading`,p:r`glazing = سنان المشط اتبرت بقت ناعمة. loading = المشط اتسد بالشعر.<br><b>Glazing</b>: حبيبات باهتة flat والـ bond جامد مش بيسيبها (عجلة hard، سرعة عالية، WP hard).<br><b>Loading</b>: الرايش سادد الـ pores (WP طري ductile، structure dense).<br><b>Dressing</b> = dresser أو diamond يشيل الطبقة الباهتة/المسدودة → حبيبات حادة. <b>Truing</b> = يرجّع الشكل والاستدارة.<br>الوقاية: grade صح + open structure للطري + coolant.<br>الرسمة: قطاع فيه حبيبات مفلطحة و pores مليانة رايش جنب عجلة حادة.`,tip:r`dressing = حدّة، truing = شكل. ما تقولش واحدة بس.`},
  {h:r`اتجاه اللف (external vs internal)`,p:r`إيدين بتحكّ في بعض: لو الاتنين رايحين عكس بعض عند نقطة اللمس، الاحتكاك أقوى.<br>الهدف: عند نقطة التلامس السطحين يتحركوا <b>عكس بعض</b> → أكبر relative speed.<br><b>External</b> cylindrical: العجلة والقطعة بيلفوا <b>نفس الاتجاه</b>.<br><b>Internal</b>: العجلة جوه الثقب → بيلفوا <b>عكس بعض</b>.<br>Q6 الإجابة: to maximize the relative tangential speed.`,tip:r`"same direction" صح للـ external بس. للـ internal = False.`},
  {h:r`مسك القطعة وشكل العجلة`,p:r`مغناطيس بيمسك حديد بس؛ ألومنيوم بيقع.<br>قطعة cylindrical بين centres → <b>driving plate & dog</b>.<br><b>magnetic table</b> للـ steel بس. <b>Al</b> مش مغناطيسي → <b>vise</b>.<br>horizontal spindle → disc wheel بتجلخ بمحيطها. vertical spindle → <b>cup / segmental</b> بتجلخ <b>بوشها</b>.<br>رسمة Q13: spindle رأسي + flange + nut + cup wheel + WP على magnetic table.<br>slot يتشطّب على surface grinder.`,tip:r`"disc wheel على vertical spindle" = False.`},
  {h:r`سن الأدوات: cutter grinder vs bench grinder`,p:r`تسن سكينة واحدة بإيدك على حجر = ماشي. تسن 20 سنة في منشار كلهم بنفس الزاوية؟ مستحيل، محتاج جهاز يثبّتها.<br><b>Bench grinder</b>: يدوي، خشن، لـ single-point tools بس.<br><b>Tool & cutter grinder</b>: الـ cutter بين centres أو على mandrel.<br>فيه indexing (tooth-rest) finger و heads بتتلف.<br>النتيجة: كل سنة بنفس rake و clearance ونفس الارتفاع.`,tip:r`milling cutter = cutter grinder دايمًا.`},
  {h:r`ربط بالأسئلة`,p:r`Q1 → سلايد 4 و 3.<br>Q2 → سلايد 1. Q3, Q8 → سلايد 2 و 3.<br>Q4, Q7, Q9, Q12, Q13 → سلايد 6.<br>Q5, Q10 → سلايد 7.<br>Q6, Q11 → سلايد 5.`,tip:r`Q1 لازم فيه الرسمة + السبب + العلاج.`}
 ],
 summary:[
  r`العجلة بتعمل الـ cutting speed؛ الرايش بيتحرق بسبب سرعة عالية + depth صغير (a&b).`,
  r`كود العجلة: A=Al2O3 / C=SiC، رقم = grain size، حرف = grade (H أطرى من T)، structure، bond.`,
  r`Hard WP → soft grade + fine grain. Soft WP → hard grade + coarse grain.`,
  r`Dull: glazing / loading → dressing (حدة) + truing (شكل).`,
  r`External: نفس اتجاه اللف. Internal: عكس. الهدف أكبر relative speed.`,
  r`Vertical spindle → cup wheel. Al → vise مش magnetic table. Cylindrical → driving plate & dog.`
 ]},
{id:"m5",
 explain:[
  {h:r`رايح جاي: shaper و planer و slotter`,p:r`بتكحت جلد بحجر: تزقه لقدام يقطع، ترجّعه فاضي.<br>الحركة <b>reciprocating</b>: شوط قطع + شوط رجوع فاضي.<br><b>Shaper</b>: الأداة (على الـ ram) بتتحرك، القطعة ثابتة، قطع صغيرة.<br><b>Planer</b>: القطعة على الـ table بتتحرك، للقطع الكبيرة.<br><b>Slotter</b>: shaper رأسي، الأداة بتطلع وتنزل → <b>internal slots</b>.<br>أداة single-point.`,tip:r`internal slot (زي slot D في القرص) = slotter، مش shaper ولا milling.`},
  {h:r`Quick return: الرجوع أسرع`,p:r`بتقطع ببطء وتركيز، وبترجّع إيدك بسرعة لأنك مش بتعمل حاجة.<br><b>crank & slotted link</b>: bull gear + crank pin بيزحلق في slotted lever + pivot + ram.<br>الـ crank بيلف 220° وقت القطع و 140° وقت الرجوع.<br>$$\frac{t_c}{t_r}=\frac{220}{140}\approx\frac{3}{2}$$<br>نفس المسافة في زمن أقل → $V_r > V_c$.<br>الفايدة: idle time أقل → productivity أعلى.`,tip:r`"cutting و return speeds متساويين في كل الـ shapers" = False.`},
  {h:r`طول الشوط vs زمن الشوط`,p:r`رايح البير وراجع: المسافة هي هي، بس الرجوع بتجري.<br>الـ ram بيروح ويرجع <b>نفس المسافة</b> L.<br>نسبة الأطوال = <b>1 : 1</b>.<br>اللي مختلف = الأزمنة (≈ 3/2 : 1).<br>$V_c = L/t_c < V_r = L/t_r$`,tip:r`لو السؤال قال "lengths" → 1:1. لو قال "times" → 3/2 : 1.`},
  {h:r`hydraulic vs mechanical والتشطيب`,p:r`مرجيحة: بطيئة عند الطرفين وأسرع في النص (mechanical). عربية ماشية بسرعة ثابتة (hydraulic).<br><b>Mechanical</b> (crank): سرعة الـ ram صفر عند الأطراف، أقصى في النص.<br>v بتتغير → التشطيب <b>مش منتظم</b> على طول الـ slot.<br><b>Hydraulic</b>: سرعة قطع <b>ثابتة</b> طول الشوط + رجوع ناعم.<br>→ roughness <b>ثابتة</b> على طول الـ U-slot.`,tip:r`نفس السؤال بيجي "constant" للـ hydraulic و "not constant" للـ shaper العادي: السبب واحد: ثبات أو تغيّر السرعة.`},
  {h:r`أجزاء الـ shaper ومادة الأداة`,p:r`كل شوط بداية الأداة بتخبط في المعدن زي فاس في جذع: محتاج حاجة متينة متتكسرش (tough) مش بس صلبة.<br>القطع متقطع → صدمة في أول كل شوط.<br>الأداة لازم <b>tough</b> → <b>HSS</b>. الـ carbide صلب جدًا بس <b>هش</b>.<br><b>vertical guide ways</b> في الـ frame → بتوجّه حركة الـ <b>cross rail</b> (اللي شايل الـ table) لفوق وتحت.`,tip:r`Q9 الاختيارات كلها فيها "withstand dynamic force"؛ الكلمة الصح toughness مش hardness ولا red hardness.`},
  {h:r`قرص الـ Al op 4 على الـ slotter + الـ grinding بعد الـ shaping`,p:r`عايز تحفر قناتين قصاد بعض في دايرة؟ احفر واحدة، لف الحجر نص لفة، احفر التانية.<br>slots D داخلية (8 عرض × 30 طول) → <b>slotter</b>.<br>القطعة على <b>rotary table</b> → تلف 180° للـ slot التاني.<br>الأداة هي اللي بتتحرك → <b>tool stroke > 30 mm</b> (طول الـ slot).<br>shaping ممكن (<b>may</b>) يتبعه grinding لو عايز تشطيب أو دقة أعلى، مش لازم (must).`,tip:r`الـ stroke بيتقارن بطول الـ slot (30)، مش عرضه (8).`},
  {h:r`عيوب الـ shaper + ربط بالأسئلة`,p:r`idle return stroke → productivity قليلة.<br>single-point وسطح واحد في المرة.<br>stroke محدود.<br>سرعة متغيرة (mechanical) → تشطيب مش منتظم.<br>صدمة كل شوط؛ flat و slots بس.<br>Q1, Q11 → سلايد 4. Q2, Q8 → سلايد 2. Q6 → سلايد 3. Q3, Q4, Q5, Q7 → سلايد 6. Q9, Q10 → سلايد 5. Q12 → هنا.`,tip:r`في الـ "mention in points" اكتب كل عيب في سطر لوحده.`}
 ],
 summary:[
  r`Shaper: الأداة بتتحرك. Planer: القطعة بتتحرك. Slotter: رأسي للـ internal slots.`,
  r`Crank & slotted link → quick return: 220° قطع : 140° رجوع، $t_c/t_r\approx3/2$، $V_r>V_c$.`,
  r`طول شوط القطع = طول شوط الرجوع (1:1)؛ الأزمنة بس اللي مختلفة.`,
  r`Mechanical: سرعة متغيرة → تشطيب مش منتظم. Hydraulic: سرعة ثابتة → roughness ثابتة.`,
  r`أداة الـ shaping: HSS لأنها tough (صدمات). Vertical guide ways → cross rail.`,
  r`Slot داخلي في القرص: slotter + rotary table + tool stroke > 30 mm.`
 ]},
{id:"m6",
 explain:[
  {h:r`الـ drilling = الأداة بتلف وتنزل`,p:r`بتحفر خشبة بعصاية بتفركها بين إيديك وبتضغط لتحت.<br>الأداة (drill / counterbore / tap) <b>بتلف</b> → <b>cutting speed</b>.<br>الأداة <b>بتنزل</b> → <b>feed</b>.<br>القطعة ثابتة على الـ table.<br>ثقب نافذ: travel = طول الثقب + <b>run in + run out</b>.`,tip:r`Q10: ثقب 15 mm → 15 + run in + run out، مش 15 بس.`},
  {h:r`الـ drive في الـ bench drill (الرسمة)`,p:r`حبل على بكرتين متدرجين: تنقل الحبل لدرجة تانية → اللف أسرع أو أبطأ. أما النزول لتحت فبإيدك (ذراع).<br>motor + <b>step cone pulley</b> + belt + cone pulley <b>مقلوب</b> على الـ spindle.<br>تنقل الـ belt بين الدرجات → <b>spindle speed</b> بتتغير.<br>الـ spindle بيلف جوه <b>sleeve</b> مش بيلف (على 2 bearings).<br>الـ sleeve عليه <b>rack</b>، و <b>pinion + handle</b> → الـ feed الرأسي اليدوي.<br>Labels: motor, cone pulleys, belt, spindle, sleeve, rack & pinion, drill chuck, table.`,tip:r`cone pulleys = سرعة بس. الـ feed (حتى feed الـ tap) = rack & pinion.`},
  {h:r`مسك الأداة: Morse taper و sleeve و drift`,p:r`وتد مخروطي في جحر مخروطي: بيمسك بالاحتكاك. عشان تطلّعه، تدخل خابور من شق جانبي وتخبط.<br>الـ spindle nose فيه <b>Morse-taper hole</b>.<br>Morse taper no. بيحدد أنهي <b>drill chuck</b> / sleeve / أداة تركب.<br><b>sleeve / socket</b>: لما الـ taper shank أصغر من taper الـ spindle.<br><b>rectangular slot</b> في الـ spindle → مكان الـ <b>drift</b>، والـ drift بيطلّع الـ <b>taper-shank</b> tools والـ sleeves.<br><b>straight-shank</b> → في <b>chuck</b>.`,tip:r`drift مع straight shank = False.`},
  {h:r`Counterbore و الـ pilot`,p:r`عايز توسّع جحر بالظبط حوالين جحر قديم؟ تحط عصاية رفيعة في القديم (pilot) تمشي عليها.<br><b>counterbore</b> = توسيع بقاع flat (مش countersink المخروطي).<br>الـ <b>pilot</b> بيدخل الثقب الصغير → الكبير يطلع <b>concentric</b>.<br>stepped hole = <b>2 steps</b>: drill + counterbore.<br>counterbored <b>threaded</b> hole = <b>3 steps</b>: tap drill + counterbore + tap.<br>tap drill ≈ D - p (M8x1.25 → 6.75 ≈ φ6.8).`,tip:r`الـ centering من الـ pilot مش من الـ shank. واقرأ كويس: threaded ولا لأ (2 ولا 3).`},
  {h:r`الـ hand taps والـ reamer`,p:r`بتحفر قناة على 3 مرات: خربشة خفيفة، بعدين أعمق، بعدين للقاع. لو حفرتها مرة وحدة العصاية تتكسر.<br>الترتيب: <b>taper → plug → bottoming</b>.<br>عمق الـ thread بيتقطع على <b>3 steps</b>.<br>الفايدة: torque أقل، الـ tap ما يتكسرش، و blind hole يتسنن للقاع.<br><b>reamer</b>: تشطيب + <b>sizing دقيق</b> (الاتنين).`,tip:r`"plug, taper, bottoming" = False. "تشطيب بس" للـ reamer = False.`},
  {h:r`إيه اللي يتعمل باليد؟`,p:r`تبرم مفتاح بإيدك ببطء = ماشي. تحفر حديد بإيدك بسرعة عالية = مستحيل.<br><b>reaming و tapping</b>: سرعة قليلة + إزالة قليلة.<br>الأداة ليها <b>square head</b> تتمسك بـ wrench.<br>→ ممكن يتعملوا يدوي.<br>drilling محتاج سرعة وإزالة كبيرة → حسب المفتاح هو False (مش يدوي).`,tip:r`Q6 = False: drilling مش يدوي.`},
  {h:r`الـ radial drill والـ column وقطر الأداة`,p:r`حجر تقيل مش هتحركه؟ حرّك الحفّار فوقه بذراع بيلف.<br><b>radial arm</b>: يلف 360° حوالين الـ column + يطلع وينزل، والـ head يمشي عليه.<br>→ يوصل لأي ثقب في قطعة كبيرة تقيلة من غير ما تتحرك.<br><b>column دايري</b>: الـ table (والـ arm) بيتظبطوا بالدوران حوالينه ورأسيًا.<br>قطر الأداة بيأثر لو الأداة بتعمل المقاس مباشرة (drill، end mill لـ slot).<br>ما يأثرش للـ single-point tool ولا لنصف قطر rotary table.`,tip:r`Q5 جاوب بـ yes/no + السبب حسب نوع الأداة في العملية المذكورة.`},
  {h:r`ربط بالأسئلة`,p:r`Q4, Q10 → سلايد 1. Q2, Q13, Q15 → سلايد 2.<br>Q8, Q14, Q16 → سلايد 3.<br>Q1, Q3, Q19 → سلايد 4.<br>Q11, Q12, Q17, Q18 → سلايد 5.<br>Q6, Q7 → سلايد 6. Q5, Q9, Q20 → سلايد 7.`,tip:r`رسمة الـ cone pulleys (Q2) اتسألت 5 مرات: احفظ الـ labels.`}
 ],
 summary:[
  r`Drilling: الأداة بتلف (v) وبتنزل (feed). Travel = L + run in + run out.`,
  r`Cone pulleys → spindle speed. Rack & pinion → feed.`,
  r`Morse taper → اختيار الـ chuck. Drift + rectangular slot → taper-shank بس. Straight shank → chuck.`,
  r`Counterbore: الـ pilot = concentric. Threaded counterbored hole = 3 steps.`,
  r`Hand taps: taper → plug → bottoming (العمق على 3 خطوات). Reamer = finish + size.`,
  r`Reaming و tapping ممكن يدوي. Radial arm → يوصل لأي ثقب في قطعة تقيلة.`
 ]},
{id:"m7",
 explain:[
  {h:r`التشكيل = بتغيّر الشكل من غير ما تشيل معدن`,p:r`طين: بتعجنه وتضغطه لشكل جديد، مش بتنحته. الحجم هو هو.<br>forming = تشوّه لدن (plastic) للمعدن، من غير رايش.<br>أهم العائلات: rolling، forging، extrusion، drawing، sheet forming.<br>forging سطحه <b>أسوأ</b> من الـ machining (True).<br>الـ machining أدق وأنعم.`,tip:r`Q4 = True. ما تتلخبطش بقوة الـ forging الميكانيكية.`},
  {h:r`Hot vs Cold working`,p:r`عصاية حديد سخنة على النار تتني بسهولة بس سطحها يسود ويتقشر. باردة؟ محتاجة عضلات أكتر بس تطلع نضيفة ومظبوطة.<br>الحد الفاصل = <b>recrystallisation temperature</b> (مش room temperature).<br><b>Hot</b>: yield stress أقل → force أقل، وبيقفل/يلحم الشروخ الداخلية.<br><b>Hot</b>: decarburisation + surface ودقة أبعاد أسوأ.<br><b>Cold</b>: surface ودقة أحسن، بس force أكبر.<br>yield stress بيقل مع الحرارة → <b>True</b>.`,tip:r`"cold forming = room temperature" = False؛ cold = تحت الـ recrystallisation.`},
  {h:r`المنتج → العملية (sheet)`,p:r`تزق لوح جلد جوه حفرة بقبضتك → يبقى طاسة (deep drawing).<br>Kitchen basin / sink → <b>deep drawing</b> (stainless steel). رسمة: punch + die + blank holder.<br>Restaurant chimney → <b>roll bending</b> + seam (stainless / galvanised).<br>Beverage can → blanking + deep drawing + ironing (Al).<br>Car roof / aircraft skin → <b>stretch forming</b> (أو deep drawing للعربيات).<br>Satellite dish / cooking pan / gas bottle → spinning أو deep drawing (+ welding للـ bottle).`,tip:r`Q6 kitchen basin = deep drawing، مش forging ولا extrusion.`},
  {h:r`المنتج → العملية (bulk 1)`,p:r`معجون أسنان بتعصره من فتحة → عصاية بنفس الشكل (extrusion). عجين بتفرده بنشابة → لوح (rolling).<br>Curtain tubes، Al / Cu sections → <b>extrusion</b>.<br>Steel I-section، rails، corrugated sheets → <b>shape rolling</b> (hot).<br>Crankshaft، connecting rod، coins → <b>closed-die forging</b> (coining للعملات).<br>High-tensile bolt → head بـ cold heading (forging) + thread rolling.`,tip:r`Q1 هنا: اسم العملية + المادة + الرسمة.`},
  {h:r`المنتج → العملية (bulk 2)`,p:r`Seamless tube → tube rolling (piercing) أو extrusion بـ mandrel.<br>Seamed tube → roll forming + welding.<br>Al foil → cold rolling (cluster / Sendzimir mill).<br>Thin wire → wire drawing.<br>Oil pipelines = <b>A&B</b> (rolling + welding، أو seamless بالـ extrusion / rolling).`,tip:r`Oil pipelines = A&B: اختار الاتنين.`},
  {h:r`T/F السريعة (مفتاح الإجابة)`,p:r`Blanking: الجزء المقصوص (punched-out) هو المنتج.<br><b>Flash</b> متصمم مسبقًا: مش defect ومش لزيادة الإنتاجية (الطين اللي طالع من جنب القالب).<br><b>Piping</b> = عيب extrusion، مش rolling.<br>Rolling بيعمل sheets → True. الرمل ممكن lubricant في hot forging → True.<br>Bending force بتقل لما الـ radius يكبر.<br>Cold forming ≠ room temperature.`,tip:r`piping مع rolling = False.`},
  {h:r`اختيار العملية وتقوية المعدن`,p:r`قبل ما تختار طريقة الصيد: الفريسة إيه، حجمها، قد إيه لازم تكون دقيق، كام واحدة، وقد إيه هتتعب.<br>7 مبادئ: <b>material، shape & size، tolerance، life expectancy، batch size، automation، cost</b>.<br>مثال tolerance: ±0.01 cm يلغي hot forming، ±0.001 cm يلغي forming.<br>تقوية المعدن 3 طرق: <b>alloying، heat treatment، cold working</b>.<br>heat treatment بيبقى آخر خطوة (ممكن يخلي القطعة brittle).<br>cold working بيقوّي بالـ dislocations.`,tip:r`احفظ السبعة كلمة كلمة: بيتسألوا "list" من غير شرح.`},
  {h:r`ربط بالأسئلة`,p:r`Q1 (7 مرات!) → سلايد 3، 4، 5 + الرسمة.<br>Q2, Q3 → سلايد 2. Q4 → سلايد 1.<br>Q5 → سلايد 6.<br>Q6 → سلايد 3. Q8 → سلايد 5.<br>Q7, Q9 → سلايد 7.`,tip:r`في Q1 لازم التلاتة: اسم العملية + رسمة + المادة.`}
 ],
 summary:[
  r`Forming = تشوّه لدن من غير رايش؛ forging سطحه أسوأ من الـ machining.`,
  r`Hot: force أقل، yield أقل، surface ودقة أسوأ. Cold (تحت الـ recrystallisation): surface ودقة أحسن، force أكبر.`,
  r`Kitchen basin → deep drawing. Chimney → roll bending. Curtain tubes → extrusion. Crankshaft → closed-die forging.`,
  r`Al foil → cold rolling. Thin wire → wire drawing. Oil pipelines → A&B.`,
  r`Flash متصمم مسبقًا؛ piping عيب extrusion.`,
  r`7 مبادئ: material، shape & size، tolerance، life، batch size، automation، cost. تقوية: alloying، heat treatment، cold working.`
 ]}
]);
})();
