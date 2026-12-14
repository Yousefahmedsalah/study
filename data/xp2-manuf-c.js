/* شرح manuf (SPEC2): m9..m13، من الـ briefs فقط */
(function(){
var r=String.raw;

window.XP("manuf",[
{id:"m13",
 explain:[
  {h:r`فكرة تخطيط العمليات`,
   p:r`تخيّل بدك تعمل رمح: أول تقشر العصا، بعدين تبري الراس، بعدين تحفر حز للحبل.<br>كل شغلة إلها أداة، وبدك أقل عدد أدوات وتنقلات.<br>لكل عملية اكتب جدول: الماكينة، الأداة، holding للقطعة، ومين بياخد السرعة والتغذية والعمق.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`جاوب كل نسخة من السؤال بالجدول، حتى لو الـ MCQ «complete the sentence».`},

  {h:r`الخراطة والثقب`,
   p:r`الخراطة (lathe) الحجر هو اللي بيلف والسكين واقفة.<br>القطعة بتلف، والأداة بتتحرك على الـ carriage، والعمق من الـ cross slide.<br>الثقب (drilling) السكينة هي اللي بتلف وبتنزل، وعمق القطع $a=D/2$.<br>ثقب أكبر من أكبر drill بيتعمل بالـ boring، مش بالـ drill.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`بالخراطة السرعة من القطعة، وبالثقب السرعة والتغذية الاتنين من الأداة.`},

  {h:r`تثبيت القطعة`,
   p:r`القطعة الدائرية أو السداسية بتتمسك بـ 3-jaw، والمربعة أو اللامركزية بـ 4-jaw independent.<br>القطعة الطويلة بتتحط between centres، والمجوفة بتتركب على mandrel.<br>الثقب بيتمسك بـ vise أو V-block أو clamps.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`القطعة المجوفة بالخراطة بتتركب على mandrel، مش على الـ chuck.`},

  {h:r`الفريزة (milling)`,
   p:r`الفريزة حجر مسنن بيلف وبياكل المعدن.<br>سطحين متوازيين بيتعملوا بـ horizontal milling، ومع straddle milling بـ 2 side cutters على arbor.<br>الـ slot والزوايا المدورة بتتعمل بـ vertical milling وend mill بـ collet.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`بالفريزة الأفقية السرعة من القاطع، والتغذية والعمق من القطعة. بالعمودية التغذية من الـ table والعمق من الـ knee.`},

  {h:r`slotter و shaper و grinder`,
   p:r`الـ slotter بيعمل الحز الداخلي، والأداة رايحة جاية عمودي، والـ stroke لازم يكون أطول من الحز.<br>الـ shaper بيعمل flat أو slot مفتوح، والـ planer للقطع الطويلة والتقيلة.<br>الـ surface grinder للتشطيب، والقطعة على magnetic table إذا steel.<br>إذا Al بتتمسك بالـ vise، لأنه مش مغناطيسي.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`Al مش مغناطيسي، فبالـ grinder بنستعمل vise مش magnetic table.`},

  {h:r`قواعد الثقوب المدرجة`,
   p:r`الثقب الملولب اللي فوقه counterbore بيحتاج 3 خطوات: tap drill، counterbore، وtap.<br>$$d_{tap}=D-p$$<br>• $D$ = القطر الكبير للملولب، و$p$ = الخطوة (pitch)، وحدتهم mm.<br>مثال M8×1.25 بيعطي tap drill 6.75 mm. الثقب المدرج (stepped) بيحتاج خطوتين فقط.<br>بتحتاجه بسؤال Q1 وQ2.`,
   tip:r`Passes لكل جهة = stock per side ÷ $a_{max}$، ولازم تقرّب لفوق.`},

  {h:r`أبعاد الأداة والـ Al disc`,
   p:r`إذا الأداة بتعمل المقاس مباشرة، زي الـ drill أو الـ end mill، أبعادها بتأثر بالمقاس.<br>الـ single-point tool ما بتأثر، ولا نصف قطر الـ rotary table.<br>Al disc: العملية 1 ثقب، والعملية 2 خراطة أو boring للثقب R15 الأكبر من drill 10 mm.<br>العملية 3 فريزة أفقية للأوجه، والعملية 4 slotter للحز الداخلي، والعملية 5 فريزة عمودية مع rotary table.<br>بتحتاجه بسؤال Q2.`,
   tip:r`الرسمة مش بالـ PDF، فالترتيب النهائي وأقل عدد ماكينات بيجوا من رسمة الامتحان. اكتب طريقة التجميع.`},

  {h:r`HERF و SOD`,
   p:r`الـ explosive forming: نار تحت الماي بتعمل موجة بتدفش الصفيحة جوا الحفرة.<br>HERF بيشمل explosive و electro-hydraulic و electromagnetic.<br>SOD هي المسافة بين الشحنة بالماي والقالب المفرّغ (stand-off distance).<br>SOD أكبر بيعطي ضغط أقصى أقل، بس تحميل أوسع وأنتظم، وهذا جواب مقترح مش من المفتاح.<br>بتحتاجه بسؤال Q4 وQ5.`,
   tip:r`هدول انسألوا مرة وحدة (Su25)، وجواب SOD مش من السلايدات، فراجعه مع الدكتور.`},

  {h:r`Powder metallurgy والـ continuous casting`,
   p:r`خطوات الـ powder metallurgy بالترتيب: إنتاج المسحوق (powder production)، بعدين خلط (blending)، بعدين ضغط (compaction).<br>بعدين تلحيم بالحرارة (sintering)، وأخيرًا عمليات ثانوية وتقييس (sizing).<br>المصهور بيتصب بـ continuous caster، وبعدين يمر على hot-rolling stands بخط وحد.<br>بتحتاجه بسؤال Q3 وQ6.`,
   tip:r`جواب PM مش من السلايدات، فراجعه مع الدكتور، ومثله جواب الـ continuous casting.`},

  {h:r`قوانين الماكينات (أولوية منخفضة)`,
   p:r`عجلة بتلف: كل ما كبر قطرها، لفاتها تقل لنفس السرعة.<br>$$n=\dfrac{1000\,v}{\pi D}$$<br>• $n$ = عدد الدورات بالدقيقة، و$v$ = سرعة القطع، وحدتها m/min.<br>• $D$ = القطر، وحدته mm.<br>بتحتاجه بسؤال Q8 بس أولوية منخفضة.`,
   tip:r`Q8 ما انسألت بالسلايدات، والـ CNC والـ 3D printing ما إجوا بالفاينل، فبس التعريفات.`}
 ],
 summary:[
  r`$v,\ s,\ a$<br>سرعة القطع والتغذية وعمق القطع، ومين بياخدهم: الأداة أو القطعة.`,
  r`$\text{slot}\rightarrow\text{end mill}$<br>الفلاتات المتوازية بالفريزة الأفقية، والـ slot بالعمودية، والداخلي بالـ slotter.`,
  r`$D_{hole}>D_{drill,max}$<br>ثقب أكبر من أكبر drill بيتعمل بالـ boring.`,
  r`$d_{tap}=D-p$<br>الثقب الملولب مع counterbore بيحتاج 3 خطوات، والمدرج خطوتين.`,
  r`$\text{HERF}$<br>explosive و electro-hydraulic و electromagnetic.`
 ]}
]);

})();
