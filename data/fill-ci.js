/* EPM214s — المواضيع 1–10 (دوائر + آلات). الأرقام متحقق منها. الشرح بالأساليب القياسية، راجع محاضرات الدكتور للتسميات. */
(function(){
var r=String.raw;
window.FILL("elec",[
{id:"e1",title:"Basic Laws, KCL/KVL & Circuit Reduction",ar:"القوانين الأساسية والاختزال",lec:"ملف الأسئلة 01",mins:70,
 explain:[
  {h:"القوانين",p:r`• <b>Ohm</b>: $v=iR$<br>• <b>KCL</b>: مجموع التيارات الداخلة لعقدة = صفر ($\sum i=0$)<br>• <b>KVL</b>: مجموع الجهود حول حلقة = صفر ($\sum v=0$)<br>• القدرة: $p=vi=i^2R=\dfrac{v^2}{R}$. <b>الاصطلاح</b>: إذا التيار يدخل من الطرف الموجب فالعنصر يمتص قدرة (+) ، وإلا يعطي قدرة.`},
  {h:"الاختزال",p:r`توالي: $R_{eq}=R_1+R_2+\cdots$ ، توازي: $\dfrac1{R_{eq}}=\dfrac1{R_1}+\dfrac1{R_2}+\cdots$ (لمقاومتين $\dfrac{R_1R_2}{R_1+R_2}$).<br><b>مقسم الجهد</b>: $v_k=v\dfrac{R_k}{\sum R}$ ، <b>مقسم التيار</b> (توازي): $i_1=i\dfrac{R_2}{R_1+R_2}$.<br><b>Δ→Y</b>: $R_a=\dfrac{R_{12}R_{13}}{R_{12}+R_{13}+R_{23}}$ ؛ لو الثلاث متساوية $R_Y=\dfrac{R_\Delta}{3}$.`,tip:"اختزل من الطرف البعيد عن المصدر باتجاه المصدر، ثم ارجع بمقسمات الجهد والتيار."}
 ],
 summary:[r`$\sum i=0$ عند العقدة ، $\sum v=0$ بالحلقة`,"توالي: جمع. توازي: جمع المقلوب.",r`توازن القدرة: المُعطاة = الممتصة.`],
 examples:[
  {title:"Circuit reduction and power balance",src:"Standard pattern (Basic laws)",problem:r`A $24\,\text{V}$ source is connected to a $4\,\Omega$ resistor in series with a parallel combination of $12\,\Omega$ and $6\,\Omega$. Find the source current, the current in each parallel resistor, and verify the power balance.`,
   steps:[["① اختزال",r`$12\,\Omega\parallel6\,\Omega=\dfrac{12\cdot6}{18}=4\,\Omega$ ⇒ $R_{eq}=4+4=8\,\Omega$`],["② تيار",r`$I=\dfrac{24}{8}=3\,\text{A}$ ؛ جهد التوازي $V=3\cdot4=12\,\text{V}$`],["③ فروع",r`$I_{12}=\dfrac{12}{12}=1\,\text{A}$ ، $I_6=\dfrac{12}{6}=2\,\text{A}$`],["④ قدرة",r`$P_{src}=24\cdot3=72\,\text{W}$ ؛ $P_{4\Omega}=36$ ، $P_{12}=12$ ، $P_6=24$ ⇒ المجموع $72\,\text{W}$ ✓`]],answer:r`$I=3\,\text{A};\;I_{12}=1\,\text{A},\;I_6=2\,\text{A};\;P=72\,\text{W}$`},
  {title:"Delta to Wye",src:"Standard pattern (Circuit reduction)",problem:r`A delta of three $30\,\Omega$ resistors is converted to a Y. Find the Y resistors and the equivalent resistance seen between two terminals.`,
   steps:[["① تحويل",r`$R_Y=\dfrac{30\cdot30}{90}=10\,\Omega$`],["② بين طرفين",r`$R_{ab}=10+10=20\,\Omega$ (وللتحقق: $30\parallel60=20\,\Omega$ ✓)`]],answer:r`$R_Y=10\,\Omega,\;R_{ab}=20\,\Omega$`}
 ],
 practice:[
  {q:r`Find the equivalent resistance of $6\,\Omega$ in series with ($3\,\Omega\parallel6\,\Omega$).`,src:"Reduction",ans:r`$6+2=8\,\Omega$`},
  {q:r`A $12\,\text{V}$ source feeds $2\,\Omega$ in series with $4\,\Omega$. Find the voltage across the $4\,\Omega$ resistor and the power it absorbs.`,src:"Voltage divider",ans:r`$8\,\text{V}$ ؛ $16\,\text{W}$`},
  {q:r`For the circuit shown, $I_o=2\,\text{mA}$. Find $V_A$ using KCL and KVL.`,src:"Midterm Spring 2025",ans:r`خذ السلك السفلي أرضي. $I_o=2\,\text{mA}$ في الـ $1\,\text{k}\Omega$ اليسار ⇒ العقدة اليسار $=2\,\text{V}$، ومصدر $6\,\text{V}$ يعطي المنتصف $=8\,\text{V}$. KCL عند العقدة العلوية والعقدة اليمين: $V_R=-12\,\text{V}$ ، $V_T=-38\,\text{V}$ ⇒ $V_A=V_T-8=-46\,\text{V}$ (تفاصيل الحل بملف الأسئلة 01).`}
 ]},
{id:"e2",title:"Source Transformation",ar:"تحويل المصادر",lec:"ملف الأسئلة 02",mins:50,
 explain:[
  {h:"القاعدة",p:r`مصدر جهد $V_s$ على التوالي مع $R$ يكافئ مصدر تيار $I_s=\dfrac{V_s}{R}$ على التوازي مع نفس $R$ (والعكس). اتجاه التيار نحو الطرف الموجب للجهد.`,tip:"مقاومة على التوازي مع مصدر جهد، أو على التوالي مع مصدر تيار، لا تؤثر على بقية الدائرة (تُهمل عند الحساب الخارجي)."},
  {h:"الاستراتيجية",p:r`حوّل المصادر بحيث تصير كلها تياراً على التوازي (أو جهداً على التوالي)، اجمع المصادر والمقاومات، ثم استعمل مقسم الجهد/التيار على الحمل.`}
 ],
 summary:[r`$V_s,R\leftrightarrow I_s=\dfrac{V_s}{R},R$`,"اجمع مصادر التيار المتوازية جبرياً.","انتبه للاتجاه."],
 examples:[
  {title:"Find the load current by source transformation",src:"Standard pattern (Source transformation)",problem:r`A $12\,\text{V}$ source in series with $3\,\Omega$ is connected in parallel with a $2\,\text{A}$ current source (both feeding the same top node) and a $6\,\Omega$ resistor. A $4\,\Omega$ load is connected across this node and ground. Find the load voltage and current.`,
   steps:[["① تحويل",r`$12\,\text{V}$ مع $3\,\Omega$ ⇒ $\dfrac{12}{3}=4\,\text{A}$ على التوازي مع $3\,\Omega$`],["② جمع",r`المصادر: $4+2=6\,\text{A}$ ؛ المقاومات: $3\parallel6=2\,\Omega$`],["③ الحمل",r`$6\,\text{A}$ على $2\,\Omega\parallel4\,\Omega=\dfrac43\,\Omega$`],["④ جهد",r`$V=6\cdot\dfrac43=8\,\text{V}$ ⇒ $I_{4\Omega}=\dfrac84=2\,\text{A}$`]],answer:r`$V_L=8\,\text{V},\;I_L=2\,\text{A}$`}
 ],
 practice:[
  {q:r`Convert a $10\,\text{V}$ source in series with $5\,\Omega$ to a current-source equivalent.`,src:"Basic",ans:r`$2\,\text{A}$ in parallel with $5\,\Omega$`},
  {q:r`For the circuit shown, find the current $I_o$ using source transformation.`,src:"Midterm (question file 02, Q1)",ans:r`$6\,\text{V}+2\,\Omega\to3\,\text{A}\parallel2\,\Omega$ ، $4\,\text{V}+6\,\Omega\to\tfrac23\,\text{A}\parallel6\,\Omega$ ، ثم اجمع واختزل ⇒ $I_o=\tfrac{15}{7}\approx2.14\,\text{A}$ (تفاصيل الحل بملف الأسئلة 02).`}
 ]},
{id:"e3",title:"Nodal Analysis",ar:"التحليل العقدي",lec:"ملف الأسئلة 03",mins:70,
 explain:[
  {h:"الخطوات",p:r`① اختر عقدة مرجعية (Ground) ② سمّ جهود العقد الباقية ③ طبّق KCL عند كل عقدة (مجموع التيارات الخارجة = 0) مع $i=\dfrac{V_a-V_b}{R}$ ④ حل النظام. <br>مصدر جهد بين عقدتين = <b>supernode</b>: معادلة KCL للعقدة الكبرى + معادلة $V_a-V_b=V_s$.`}
 ],
 summary:["عقدة مرجعية ثم جهود العقد.",r`KCL: $\sum\dfrac{V_i-V_j}{R}=$ مصدر التيار`,"مصدر جهد بين عقدتين ⇒ supernode."],
 examples:[
  {title:"Two-node nodal analysis",src:"Standard pattern (Nodal)",problem:r`A $5\,\text{A}$ source feeds node 1. Node 1 has a $2\,\Omega$ resistor to ground and a $4\,\Omega$ resistor to node 2. Node 2 has a $4\,\Omega$ resistor to ground and a $2\,\text{A}$ source drawing current out of it to ground. Find $V_1$ and $V_2$.`,
   steps:[["① عقدة 1",r`$\dfrac{V_1}{2}+\dfrac{V_1-V_2}{4}=5\Rightarrow0.75V_1-0.25V_2=5$`],["② عقدة 2",r`$\dfrac{V_2-V_1}{4}+\dfrac{V_2}{4}+2=0\Rightarrow-0.25V_1+0.5V_2=-2$`],["③ حل",r`$V_1=6.4\,\text{V},\quad V_2=-0.8\,\text{V}$`]],answer:r`$V_1=6.4\,\text{V},\;V_2=-0.8\,\text{V}$`}
 ],
 practice:[
  {q:r`Write the nodal equation for a node connected to $V_a$ through $3\,\Omega$, to ground through $6\,\Omega$, with a $2\,\text{A}$ source entering it.`,src:"Setup",ans:r`$\dfrac{V-V_a}{3}+\dfrac V6=2$`},
  {q:r`For the circuit shown, find the value of $V_0$ using nodal analysis.`,src:"Midterm (question file 03, Q2)",ans:r`مصدر $6\,\text{V}$ يثبّت $V_A=6\,\text{V}$، ومصدر $12\,\text{V}$ يعمل supernode: $V_C=V_B+12$. حل معادلتي KCL ⇒ $V_B=2.4\,\text{V}$ ⇒ $V_0=V_C=14.4\,\text{V}$.`}
 ]},
{id:"e4",title:"Mesh Analysis",ar:"تحليل الحلقات",lec:"ملف الأسئلة 04",mins:60,
 explain:[
  {h:"الخطوات",p:r`① سمّ تيار حلقة لكل حلقة (باتجاه دوران واحد، غالباً مع عقارب الساعة) ② طبّق KVL: مجموع $(R\cdot i)$ في الحلقة (والمقاومة المشتركة تضرب فرق التيارين) = مجموع مصادر الجهد ③ حل النظام. مصدر تيار بين حلقتين = <b>supermesh</b>.`}
 ],
 summary:["تيار حلقة لكل حلقة.","KVL: Σ R·(تياري الحلقة) = Σ V.","مصدر تيار مشترك ⇒ supermesh."],
 examples:[
  {title:"Two-mesh analysis",src:"Standard pattern (Mesh)",problem:r`Mesh 1 contains a $10\,\text{V}$ source and $2\,\Omega$; mesh 2 contains a $6\,\Omega$ resistor and a $4\,\text{V}$ source opposing the loop current; they share a $4\,\Omega$ resistor. Find the mesh currents and the current in the shared resistor.`,
   steps:[["① حلقة 1",r`$(2+4)I_1-4I_2=10$`],["② حلقة 2",r`$-4I_1+(4+6)I_2=-4$`],["③ حل",r`$I_1=1.909\,\text{A},\quad I_2=0.364\,\text{A}$`],["④ مشتركة",r`$I_{4\Omega}=I_1-I_2=1.545\,\text{A}$`]],answer:r`$I_1=1.909\,\text{A},\;I_2=0.364\,\text{A},\;I_{4\Omega}=1.545\,\text{A}$`}
 ],
 practice:[
  {q:r`For the circuit shown, find the value of $V_0$ using mesh analysis.`,src:"Midterm (question file 04, Q1)",ans:r`مصدر الـ $2\,\text{mA}$ مشترك بين حلقتين (supermesh أو تيار حلقة $=2\,\text{mA}$). حل معادلات KVL ⇒ طرفا الـ $2\,\text{k}\Omega$ بالنص: $9.33\,\text{V}$ و $6.67\,\text{V}$ ⇒ $V_0=\tfrac83\approx2.67\,\text{V}$.`}
 ]},
{id:"e5",title:"Superposition & Norton",ar:"التراكب ونورتن",lec:"ملف الأسئلة 05",mins:60,
 explain:[
  {h:"التراكب",p:r`في دائرة خطية بعدة مصادر مستقلة: أي جهد/تيار = مجموع مساهمة كل مصدر لوحده. أطفئ باقي المصادر: <b>جهد → دائرة قصر</b> ، <b>تيار → دائرة مفتوحة</b> (المقاومات الداخلية تبقى).`,tip:"القدرة لا تخضع للتراكب (لأنها تربيعية)."},
  {h:"ثيفنن ونورتن",p:r`أي شبكة خطية من طرفين: <b>Thevenin</b> مصدر $V_{th}$ على التوالي مع $R_{th}$ ، <b>Norton</b> مصدر $I_N$ على التوازي مع $R_{th}$.<br>$V_{th}$ = جهد الدائرة المفتوحة ، $I_N$ = تيار القصر ، $R_{th}=\dfrac{V_{th}}{I_N}$ (أو بمقاومة الطرفين بعد إطفاء المصادر).`}
 ],
 summary:["تراكب: اجمع مساهمات المصادر لكل لوحده.","ثيفنن: V_oc و R_th.",r`$R_{th}=\dfrac{V_{oc}}{I_{sc}}$`],
 examples:[
  {title:"Superposition",src:"Standard pattern (Superposition)",problem:r`A $12\,\text{V}$ source with $4\,\Omega$ in series feeds a node that has a $6\,\Omega$ resistor to ground and a $2\,\text{A}$ current source entering the node. Find the node voltage by superposition.`,
   steps:[["① مصدر الجهد فقط",r`(التيار مفتوح) $V'=12\cdot\dfrac{6}{4+6}=7.2\,\text{V}$`],["② مصدر التيار فقط",r`(الجهد قصر) $V''=2\cdot(4\parallel6)=2\cdot2.4=4.8\,\text{V}$`],["③ مجموع",r`$V=7.2+4.8=12\,\text{V}$`]],answer:r`$V=12\,\text{V}$`},
  {title:"Thevenin equivalent",src:"Standard pattern (Thevenin/Norton)",problem:r`A $24\,\text{V}$ source with $6\,\Omega$ in series has a $12\,\Omega$ resistor across terminals $a$–$b$. Find $V_{th}$, $R_{th}$ and $I_N$ seen by a load connected at $a$–$b$.`,
   steps:[["① V_th",r`$V_{th}=24\cdot\dfrac{12}{18}=16\,\text{V}$`],["② R_th",r`(المصدر قصر) $R_{th}=6\parallel12=4\,\Omega$`],["③ Norton",r`$I_N=\dfrac{16}{4}=4\,\text{A}$`]],answer:r`$V_{th}=16\,\text{V},\;R_{th}=4\,\Omega,\;I_N=4\,\text{A}$`}
 ],
 practice:[
  {q:"How do you turn off an ideal voltage source and an ideal current source when applying superposition?",src:"Theory",ans:"الجهد: قصر. التيار: مفتوح."},
  {q:r`Find the Norton equivalent of $V_{th}=10\,\text{V}$, $R_{th}=5\,\Omega$.`,src:"Conversion",ans:r`$I_N=2\,\text{A}$ in parallel with $5\,\Omega$`}
 ]},
{id:"e6",title:"AC Circuits & Max Power Transfer",ar:"التيار المتردد وأقصى نقل للقدرة",lec:"ملف الأسئلة 06",mins:80,
 explain:[
  {h:"الطور (Phasor) والممانعة",p:r`$v=V_m\cos(\omega t+\theta)\leftrightarrow\mathbf V=V\angle\theta$ (قيمة فعالة rms = $V_m/\sqrt2$).<br>$Z_R=R$ ، $Z_L=j\omega L$ ، $Z_C=\dfrac{1}{j\omega C}=-\dfrac{j}{\omega C}$ ، والتحليل بنفس قوانين DC لكن بالأعداد المركبة: $\mathbf V=\mathbf I\,\mathbf Z$.`},
  {h:"القدرة في AC",p:r`$$P=V_{rms}I_{rms}\cos\varphi=I^2R\;[\text{W}],\quad Q=VI\sin\varphi\;[\text{var}],\quad S=VI\;[\text{VA}]$$ $S^2=P^2+Q^2$ ، عامل القدرة $pf=\cos\varphi$ (متأخر لو الحمل حثي).`},
  {h:"أقصى نقل للقدرة",p:r`• DC: $R_L=R_{th}$ ⇒ $P_{max}=\dfrac{V_{th}^2}{4R_{th}}$<br>• AC: $Z_L=Z_{th}^{*}$ (المرافق) ⇒ $P_{max}=\dfrac{V_{th}^2}{4R_{th}}$ (rms).`}
 ],
 summary:[r`$Z_L=j\omega L$ ، $Z_C=\dfrac{1}{j\omega C}$`,r`$P=VI\cos\varphi$ ، $S^2=P^2+Q^2$`,r`أقصى قدرة: $R_L=R_{th}$ ، $P_{max}=\dfrac{V_{th}^2}{4R_{th}}$`],
 examples:[
  {title:"Series RLC",src:"Standard pattern (AC power)",problem:r`A $120\,\text{V}$ (rms) source feeds a series circuit with $R=30\,\Omega$, $X_L=60\,\Omega$ and $X_C=20\,\Omega$. Find the current, $P$, $Q$, $S$ and the power factor.`,
   steps:[["① Z",r`$Z=30+j(60-20)=30+j40=50\angle53.13^{\circ}\,\Omega$`],["② تيار",r`$I=\dfrac{120}{50}=2.4\,\text{A}$ (متأخر $53.13^{\circ}$)`],["③ قدرة",r`$P=I^2R=172.8\,\text{W}$ ، $Q=I^2X=230.4\,\text{var}$ ، $S=VI=288\,\text{VA}$`],["④ pf",r`$pf=\cos53.13^{\circ}=0.6$ lagging`]],answer:r`$I=2.4\,\text{A},\;P=172.8\,\text{W},\;Q=230.4\,\text{var},\;S=288\,\text{VA},\;pf=0.6$ lagging`},
  {title:"Maximum power transfer",src:"Standard pattern (Max power transfer)",problem:r`A source network has $V_{th}=16\,\text{V}$ and $R_{th}=4\,\Omega$. Find the load resistance for maximum power and that power.`,
   steps:[["① شرط",r`$R_L=R_{th}=4\,\Omega$`],["② قدرة",r`$P_{max}=\dfrac{V_{th}^2}{4R_{th}}=\dfrac{256}{16}=16\,\text{W}$`]],answer:r`$R_L=4\,\Omega,\;P_{max}=16\,\text{W}$`}
 ],
 practice:[
  {q:r`For $Z_{th}=3+j4\,\Omega$, what load impedance gives maximum power transfer?`,src:"AC max power",ans:r`$Z_L=3-j4\,\Omega$`},
  {q:"Define the power factor and explain leading vs lagging.",src:"Theory",ans:r`$pf=\cos\varphi$ ؛ حمل حثي: التيار متأخر (lagging) ، سعوي: متقدم.`}
 ]},
{id:"e7",title:"Magnetic Circuits & Electromechanical Energy Conversion",ar:"الدوائر المغناطيسية وتحويل الطاقة",lec:"ملف الأسئلة 07",mins:80,
 explain:[
  {h:"الدائرة المغناطيسية",p:r`قياس مماثل لدائرة كهربائية: $$\mathcal F=NI=\Phi\,\mathcal R,\qquad\mathcal R=\frac{l}{\mu A}=\frac{l}{\mu_0\mu_rA}$$ $B=\dfrac{\Phi}{A}$ ، $H=\dfrac{B}{\mu}$ ، $\mathcal F=\sum Hl$. المحاثة $L=\dfrac{N^2}{\mathcal R}$ ، $\lambda=N\Phi=Li$.`},
  {h:"الطاقة والقوة",p:r`الطاقة المخزنة $W=\tfrac12Li^2$ ، والقوة/العزم من تغير الطاقة: $f=\dfrac{\partial W}{\partial x}$ بتيار ثابت (أو $-\dfrac{\partial W}{\partial x}$ للطاقة بشدة ثابتة). الفجوة الهوائية: $\mathcal R_g=\dfrac{g}{\mu_0A}$ وتُجمع على التوالي مع $\mathcal R$ القلب.`}
 ],
 summary:[r`$\mathcal F=NI=\Phi\mathcal R$ ، $\mathcal R=\dfrac{l}{\mu A}$`,r`$L=\dfrac{N^2}{\mathcal R}$ ، $W=\tfrac12Li^2$`,"فجوة هوائية: مقاومة مغناطيسية على التوالي."],
 examples:[
  {title:"Core flux",src:"Standard pattern (Magnetic circuits)",problem:r`A core has mean length $0.4\,\text{m}$, area $4\,\text{cm}^2$, $\mu_r=2000$ and a $500$-turn coil carrying $0.5\,\text{A}$. Find the reluctance, flux, flux density and inductance.`,
   steps:[["① مقاومة",r`$\mathcal R=\dfrac{0.4}{4\pi\times10^{-7}\cdot2000\cdot4\times10^{-4}}=3.98\times10^{5}\,\text{A/Wb}$`],["② فيض",r`$\Phi=\dfrac{NI}{\mathcal R}=\dfrac{250}{3.98\times10^{5}}=6.28\times10^{-4}\,\text{Wb}$`],["③ كثافة",r`$B=\dfrac{\Phi}{A}=1.57\,\text{T}$`],["④ محاثة",r`$L=\dfrac{N^2}{\mathcal R}=0.628\,\text{H}$`]],answer:r`$\mathcal R=3.98\times10^5,\;\Phi=0.628\,\text{mWb},\;B=1.57\,\text{T},\;L=0.628\,\text{H}$`}
 ],
 practice:[
  {q:"What is the effect of adding an air gap to a magnetic core on the reluctance and the flux for a fixed mmf?",src:"Concept",ans:"الفجوة تزيد المقاومة المغناطيسية كثيراً (μ₀ صغير) فيقل الفيض."},
  {q:r`A coil of $N=200$ turns has $L=0.1\,\text{H}$. Find the stored energy at $2\,\text{A}$.`,src:"Energy",ans:r`$W=\tfrac12(0.1)(4)=0.2\,\text{J}$`}
 ]},
{id:"e8",title:"Single-Phase Transformer",ar:"المحول أحادي الطور",lec:"ملف الأسئلة 08",mins:80,
 explain:[
  {h:"المحول المثالي",p:r`$$\frac{V_1}{V_2}=\frac{N_1}{N_2}=a,\qquad\frac{I_1}{I_2}=\frac{N_2}{N_1}=\frac1a,\qquad S=V_1I_1=V_2I_2$$ الممانعة المنعكسة للابتدائي: $Z_1=a^2Z_2$.`},
  {h:"المحول الحقيقي",p:r`خسائر: <b>نحاسية</b> $I^2R$ (تتغير مع الحمل) و<b>قلب</b> (حديد، ثابتة). $$\eta=\frac{P_{out}}{P_{out}+P_{cu}+P_{core}},\qquad VR=\frac{V_{NL}-V_{FL}}{V_{FL}}\times100\%$$ الكفاءة العظمى عند $P_{cu}=P_{core}$.`}
 ],
 summary:[r`$\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$`,r`$Z_1=a^2Z_2$`,"η = خرج ÷ (خرج + نحاس + قلب)."],
 examples:[
  {title:"Rated currents and efficiency",src:"Standard pattern (Transformers)",problem:r`A $10\,\text{kVA}$, $2400/240\,\text{V}$ transformer has copper loss $200\,\text{W}$ and core loss $100\,\text{W}$ at full load. Find the rated currents and the efficiency at full load, $0.8$ power factor.`,
   steps:[["① تيارات",r`$I_1=\dfrac{10000}{2400}=4.17\,\text{A}$ ، $I_2=\dfrac{10000}{240}=41.7\,\text{A}$`],["② خرج",r`$P_{out}=10\cdot0.8=8\,\text{kW}$`],["③ كفاءة",r`$\eta=\dfrac{8}{8+0.2+0.1}=96.4\%$`]],answer:r`$I_1=4.17\,\text{A},\;I_2=41.7\,\text{A},\;\eta=96.4\%$`}
 ],
 practice:[
  {q:r`A transformer has $N_1=1000$, $N_2=100$ and a $10\,\Omega$ load on the secondary. Find the impedance seen from the primary.`,src:"Reflected impedance",ans:r`$a=10\Rightarrow Z_1=a^2Z_2=1000\,\Omega$`},
  {q:"At what load does a transformer reach maximum efficiency?",src:"Concept",ans:"عندما تتساوى الخسائر النحاسية مع خسائر القلب."}
 ]},
{id:"e9",title:"DC Machines",ar:"آلات التيار المستمر",lec:"ملف الأسئلة 09",mins:80,
 explain:[
  {h:"المعادلات الأساسية",p:r`القوة الدافعة المعاكسة: $E_a=K\phi\,\omega$ ، العزم: $T=K\phi\,I_a$ ، القدرة المتحولة: $P=E_aI_a=T\omega$.<br><b>مولد</b>: $E_a=V+I_aR_a$ ، <b>محرك</b>: $V=E_a+I_aR_a$.`},
  {h:"السرعة",p:r`للمحرك: $\omega\propto\dfrac{E_a}{\phi}$ ⇒ $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}\cdot\dfrac{\phi_1}{\phi_2}$. في محرك التوازي (shunt) الفيض شبه ثابت، فالسرعة تنخفض قليلاً مع الحمل. محرك التوالي: العزم العالي عند البدء.`,tip:"تحويل: ω = 2πN/60 مع N بوحدة rpm."}
 ],
 summary:[r`$E_a=K\phi\omega$ ، $T=K\phi I_a$`,"محرك: V = Ea + Ia·Ra. مولد: Ea = V + Ia·Ra.",r`$\dfrac{N_2}{N_1}=\dfrac{E_2}{E_1}$ لفيض ثابت`],
 examples:[
  {title:"Shunt motor speed and torque",src:"Standard pattern (DC machines)",problem:r`A $240\,\text{V}$ shunt motor has $R_a=0.5\,\Omega$ and runs at $1200\,\text{rpm}$ with $I_a=40\,\text{A}$. Find $E_a$, the developed torque, and the speed when $I_a$ drops to $20\,\text{A}$ (constant flux).`,
   steps:[["① Ea",r`$E_a=240-40\cdot0.5=220\,\text{V}$`],["② عزم",r`$\omega=\dfrac{2\pi\cdot1200}{60}=125.7\,\text{rad/s}$ ⇒ $T=\dfrac{E_aI_a}{\omega}=\dfrac{220\cdot40}{125.7}=70.0\,\text{N·m}$`],["③ سرعة",r`$E_{a2}=240-20\cdot0.5=230\,\text{V}$ ⇒ $N_2=1200\cdot\dfrac{230}{220}=1254.5\,\text{rpm}$`]],answer:r`$E_a=220\,\text{V},\;T=70.0\,\text{N·m},\;N_2=1254.5\,\text{rpm}$`}
 ],
 practice:[
  {q:r`A DC generator delivers $50\,\text{A}$ at $200\,\text{V}$ with $R_a=0.2\,\Omega$. Find the generated emf.`,src:"Generator",ans:r`$E_a=200+50\cdot0.2=210\,\text{V}$`},
  {q:"Why does a DC motor draw a very large current if started directly on the supply?",src:"Concept",ans:"عند البدء ω = 0 ⇒ Ea = 0 ⇒ I = V/Ra كبير جداً."}
 ]},
{id:"e10",title:"Induction Motors & Three-Phase",ar:"آلات الحث والثلاثي الطور",lec:"ملف الأسئلة 10",mins:80,
 explain:[
  {h:"الثلاثي الطور المتزن",p:r`<b>Y</b>: $V_L=\sqrt3\,V_p$ ، $I_L=I_p$ ؛ <b>Δ</b>: $V_L=V_p$ ، $I_L=\sqrt3\,I_p$.<br>القدرة الكلية: $$P=\sqrt3\,V_LI_L\cos\varphi=3\,V_pI_p\cos\varphi$$ حلل دائرة طور واحد (single-phase equivalent) ثم اضرب بـ 3.`},
  {h:"محرك الحث",p:r`السرعة المتزامنة $N_s=\dfrac{120f}{p}$ ، الانزلاق $s=\dfrac{N_s-N}{N_s}$ ، تردد الدوار $f_r=sf$.<br>$P_{ag}$ (فجوة الهواء) ، $P_{cu,r}=s\,P_{ag}$ ، $P_{conv}=(1-s)P_{ag}$ ، العزم $T=\dfrac{P_{conv}}{\omega_m}=\dfrac{P_{ag}}{\omega_s}$.`}
 ],
 summary:[r`Y: $V_L=\sqrt3V_p$ ؛ Δ: $I_L=\sqrt3I_p$`,r`$P=\sqrt3V_LI_L\cos\varphi$`,r`$N_s=\dfrac{120f}{p}$ ، $s=\dfrac{N_s-N}{N_s}$`],
 examples:[
  {title:"Balanced Y load",src:"Standard pattern (Three-phase)",problem:r`A balanced Y load of $Z=8+j6\,\Omega$ per phase is supplied from a $400\,\text{V}$ (line) three-phase source. Find the line current, the total power and the power factor.`,
   steps:[["① طور",r`$V_p=\dfrac{400}{\sqrt3}=230.9\,\text{V}$ ، $|Z|=10\,\Omega$`],["② تيار",r`$I_L=I_p=\dfrac{230.9}{10}=23.1\,\text{A}$`],["③ قدرة",r`$P=3I^2R=3(23.09)^2(8)=12.8\,\text{kW}$`],["④ pf",r`$\cos\varphi=\dfrac{8}{10}=0.8$ lagging`]],answer:r`$I_L=23.1\,\text{A},\;P=12.8\,\text{kW},\;pf=0.8$`},
  {title:"Slip and rotor frequency",src:"Standard pattern (Induction motors)",problem:r`A 4-pole, $50\,\text{Hz}$ induction motor runs at $1440\,\text{rpm}$. Find the synchronous speed, the slip and the rotor frequency.`,
   steps:[["① Ns",r`$N_s=\dfrac{120\cdot50}{4}=1500\,\text{rpm}$`],["② s",r`$s=\dfrac{1500-1440}{1500}=0.04$`],["③ f_r",r`$f_r=sf=0.04\cdot50=2\,\text{Hz}$`]],answer:r`$N_s=1500\,\text{rpm},\;s=4\%,\;f_r=2\,\text{Hz}$`}
 ],
 practice:[
  {q:r`A balanced Δ load draws $10\,\text{A}$ per phase from a $380\,\text{V}$ line. Find the line current.`,src:"Delta",ans:r`$I_L=\sqrt3\cdot10=17.3\,\text{A}$`},
  {q:r`A 6-pole, $60\,\text{Hz}$ motor has slip $3\%$. Find the rotor speed.`,src:"Induction",ans:r`$N_s=1200\Rightarrow N=1200(1-0.03)=1164\,\text{rpm}$`}
 ]}
]);
})();
