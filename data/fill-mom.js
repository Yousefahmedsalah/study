/* MDP212s — المواضيع 1–10. الاصطلاحات من Course context: العزم sagging موجب (على جهة الشد). الأرقام متحقق منها. */
(function(){
var r=String.raw;
window.FILL("mom",[
{id:"w1",title:"Loading Diagrams (N V M)",ar:"مخططات القوى والعزوم NVM",lec:"ملف الأسئلة 01",mins:90,
 explain:[
  {h:"الاصطلاح",p:r`<b>N</b> القوة المحورية (شد +) ، <b>V</b> قوة القص (تدور الجزء مع عقارب الساعة +) ، <b>M</b> العزم: sagging موجب وhogging سالب، ويُرسم على جهة الشد.<br>العلاقات: $$\frac{dV}{dx}=-w(x),\qquad\frac{dM}{dx}=V$$ فالقص = المساحة تحت منحنى الحمل، والعزم = المساحة تحت منحنى القص، وأقصى عزم عند $V=0$.`},
  {h:"الخطوات",p:r`① جد ردود الأفعال بالاتزان ($\sum F=0$ ، $\sum M=0$) ② قسّم الجسر عند كل حمل مركز أو تغير بالحمل الموزع ③ لكل مقطع اقطع واكتب $N,V,M$ بدلالة $x$ ④ ارسم، وتحقق من القفزات: قفزة $V$ = الحمل المركز، قفزة $M$ = العزم المطبق.`}
 ],
 summary:[r`$\dfrac{dV}{dx}=-w$ ، $\dfrac{dM}{dx}=V$`,"أقصى عزم حيث V = 0.","قفزة V عند حمل مركز."],
 examples:[
  {title:"Simply supported beam, point load",src:"Standard pattern (NVM diagrams)",problem:r`A simply supported beam of span $6\,\text{m}$ carries a $12\,\text{kN}$ point load at $2\,\text{m}$ from the left support $A$. Draw $V$ and $M$ and find the maximum moment.`,
   steps:[["① ردود",r`$R_B=\dfrac{12\cdot2}{6}=4\,\text{kN}$ ، $R_A=12-4=8\,\text{kN}$`],["② قص",r`$0\lt x<2$: $V=+8$ ؛ $2\lt x<6$: $V=8-12=-4\,\text{kN}$`],["③ عزم",r`$0\lt x<2$: $M=8x$ ؛ $M(2)=16\,\text{kN·m}$ ؛ $2\lt x<6$: $M=8x-12(x-2)$ ويصل صفر عند $x=6$`],["④ أقصى",r`$M_{max}=16\,\text{kN·m}$ عند الحمل (حيث يتغير $V$ من + إلى −)`]],answer:r`$R_A=8,\;R_B=4\,\text{kN};\;M_{max}=16\,\text{kN·m}$`},
  {title:"Simply supported beam, UDL",src:"Standard pattern (NVM diagrams)",problem:r`A simply supported beam of span $6\,\text{m}$ carries a uniformly distributed load $w=5\,\text{kN/m}$. Find $V(x)$, $M(x)$ and $M_{max}$.`,
   steps:[["① ردود",r`$R_A=R_B=\dfrac{wL}{2}=15\,\text{kN}$`],["② قص",r`$V=15-5x$ (خط مستقيم) ، $V=0$ عند $x=3\,\text{m}$`],["③ عزم",r`$M=15x-\dfrac{5x^2}{2}$ (قطع مكافئ)`],["④ أقصى",r`$M_{max}=M(3)=\dfrac{wL^2}{8}=22.5\,\text{kN·m}$`]],answer:r`$M_{max}=\dfrac{wL^2}{8}=22.5\,\text{kN·m}$ at midspan`}
 ],
 practice:[
  {q:r`A cantilever of length $2\,\text{m}$ carries a $4\,\text{kN}$ load at its free end. Find $V$ and $M$ at the fixed support.`,src:"Cantilever",ans:r`$V=4\,\text{kN},\;M=-8\,\text{kN·m}$ (hogging)`},
  {q:"Draw the NVM diagrams for the beams in the question file (01).",src:"Midterm style",ans:"راجع ملف الأسئلة 01."}
 ]},
{id:"w2",title:"Bending Stress & Transverse Shear",ar:"إجهاد الانحناء والقص المستعرض",lec:"ملف الأسئلة 02",mins:90,
 explain:[
  {h:"إجهاد الانحناء",p:r`$$\sigma=\frac{M\,y}{I}\qquad\sigma_{max}=\frac{M\,c}{I}=\frac{M}{S}$$ $y$ المسافة من المحور المحايد. للمقطع المستطيل $I=\dfrac{bh^3}{12}$ ، للدائري $I=\dfrac{\pi d^4}{64}$. الشد على جهة الـ sagging السفلي.`},
  {h:"القص المستعرض",p:r`$$\tau=\frac{V\,Q}{I\,b},\qquad Q=\bar y'A'$$ ($A'$ المساحة فوق مستوى القطع، $b$ العرض عنده). للمستطيل $\tau_{max}=1.5\dfrac{V}{A}$ عند المحور المحايد، وللدائري $\tau_{max}=\dfrac43\dfrac VA$.`}
 ],
 summary:[r`$\sigma=\dfrac{My}{I}$ ، $I_{rect}=\dfrac{bh^3}{12}$`,r`$\tau=\dfrac{VQ}{Ib}$`,"مستطيل: τmax = 1.5 V/A عند المحايد."],
 examples:[
  {title:"Rectangular section",src:"Standard pattern (Bending & shear)",problem:r`A rectangular section $100\times200\,\text{mm}$ ($b\times h$) is subjected to $M=16\,\text{kN·m}$ and $V=8\,\text{kN}$. Find the maximum bending stress and the maximum shear stress.`,
   steps:[["① I",r`$I=\dfrac{0.1\cdot0.2^3}{12}=6.667\times10^{-5}\,\text{m}^4$`],["② σ",r`$\sigma_{max}=\dfrac{16\times10^3\cdot0.1}{6.667\times10^{-5}}=24\,\text{MPa}$`],["③ τ",r`$\tau_{max}=1.5\dfrac{8000}{0.1\cdot0.2}=0.6\,\text{MPa}$`]],answer:r`$\sigma_{max}=24\,\text{MPa},\;\tau_{max}=0.6\,\text{MPa}$`}
 ],
 practice:[
  {q:"Where is the bending stress zero and where is the transverse shear stress maximum in a rectangular beam section?",src:"Concept",ans:"σ = 0 على المحور المحايد، وτ أقصى عند المحور المحايد."},
  {q:r`Compute $\sigma_{max}$ for a circular section of $d=60\,\text{mm}$ under $M=1\,\text{kN·m}$.`,src:"Circular",ans:r`$\sigma=\dfrac{32M}{\pi d^3}=47.2\,\text{MPa}$`}
 ]},
{id:"w3",title:"Torsion",ar:"الالتواء",lec:"ملف الأسئلة 03",mins:70,
 explain:[
  {h:"الأعمدة الدائرية",p:r`$$\tau=\frac{T\,r}{J},\quad\tau_{max}=\frac{16T}{\pi d^3}\ (\text{solid}),\quad J=\frac{\pi d^4}{32}$$ angle of twist $$\theta=\frac{TL}{GJ}$$ والقدرة $P=T\omega$ حيث $\omega=\dfrac{2\pi N}{60}$.`,tip:"للعمود الأجوف: J = π(d₀⁴ − dᵢ⁴)/32."}
 ],
 summary:[r`$\tau=\dfrac{Tr}{J}$ ، $J=\dfrac{\pi d^4}{32}$`,r`$\theta=\dfrac{TL}{GJ}$`,r`$P=T\omega$`],
 examples:[
  {title:"Solid shaft in torsion",src:"Standard pattern (Torsion)",problem:r`A solid steel shaft ($d=40\,\text{mm}$, $L=1\,\text{m}$, $G=80\,\text{GPa}$) transmits $T=500\,\text{N·m}$ at $1000\,\text{rpm}$. Find the maximum shear stress, the twist angle and the power.`,
   steps:[["① τ",r`$\tau=\dfrac{16\cdot500}{\pi(0.04)^3}=39.8\,\text{MPa}$`],["② θ",r`$J=\dfrac{\pi(0.04)^4}{32}=2.513\times10^{-7}\,\text{m}^4$ ⇒ $\theta=\dfrac{500\cdot1}{80\times10^9\cdot2.513\times10^{-7}}=0.0249\,\text{rad}=1.42^{\circ}$`],["③ قدرة",r`$P=T\omega=500\cdot104.7=52.4\,\text{kW}$`]],answer:r`$\tau=39.8\,\text{MPa},\;\theta=1.42^{\circ},\;P=52.4\,\text{kW}$`}
 ],
 practice:[
  {q:r`A pulley of $500\,\text{mm}$ diameter with belt tensions $10\,\text{kN}$ and $3\,\text{kN}$ drives a shaft at $1000\,\text{rpm}$. Find the transmitted power (see question file 03).`,src:"Midterm style",ans:r`$T=(10-3)(0.25)=1.75\,\text{kN·m}$ ، $P=T\omega=183\,\text{kW}$`}
 ]},
{id:"w4",title:"Combined Loading, Stress Transformation & Mohr's Circle",ar:"الأحمال المركبة وتحويل الإجهاد ودائرة مور",lec:"ملف الأسئلة 04",mins:100,
 explain:[
  {h:"الأحمال المركبة",p:r`اجمع تأثير كل حمل على نفس النقطة: $\sigma=\dfrac PA\pm\dfrac{My}{I}$ و $\tau=\dfrac{Tr}{J}$ (+ القص المستعرض إن وجد)، ثم حوّل الإجهادات.`},
  {h:"الإجهادات الرئيسية",p:r`$$\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm R,\qquad R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}=\tau_{max}$$ $$\tan2\theta_p=\frac{2\tau_{xy}}{\sigma_x-\sigma_y}$$ دائرة مور: المركز $\left(\dfrac{\sigma_x+\sigma_y}{2},0\right)$ ونصف القطر $R$.`,tip:"تحقق: σ₁ + σ₂ = σx + σy."}
 ],
 summary:[r`$\sigma_{1,2}=\sigma_{avg}\pm R$`,r`$\tau_{max}=R$ (بالمستوى)`,r`$\tan2\theta_p=\dfrac{2\tau_{xy}}{\sigma_x-\sigma_y}$`],
 examples:[
  {title:"Principal stresses",src:"Standard pattern (Mohr's circle)",problem:r`At a point: $\sigma_x=80\,\text{MPa}$, $\sigma_y=20\,\text{MPa}$, $\tau_{xy}=30\,\text{MPa}$. Find the principal stresses, the maximum shear stress and the principal angle.`,
   steps:[["① مركز",r`$\sigma_{avg}=\dfrac{80+20}{2}=50\,\text{MPa}$`],["② نصف قطر",r`$R=\sqrt{30^2+30^2}=42.43\,\text{MPa}$`],["③ رئيسية",r`$\sigma_1=92.43\,\text{MPa},\quad\sigma_2=7.57\,\text{MPa}$`],["④ زاوية",r`$\tan2\theta_p=\dfrac{60}{60}=1\Rightarrow\theta_p=22.5^{\circ}$`]],answer:r`$\sigma_1=92.43,\;\sigma_2=7.57,\;\tau_{max}=42.43\,\text{MPa};\;\theta_p=22.5^{\circ}$`}
 ],
 practice:[
  {q:r`For a shaft in pure torsion with $\tau=40\,\text{MPa}$, find the principal stresses.`,src:"Pure shear",ans:r`$\sigma_{1,2}=\pm40\,\text{MPa}$ at $45^{\circ}$`},
  {q:"Solve the combined-loading problems in the question file (04).",src:"Midterm style",ans:"راجع ملف الأسئلة 04."}
 ]},
{id:"w5",title:"Failure Theories & Cyclic Stresses",ar:"نظريات الفشل والإجهادات الدورية",lec:"ملف الأسئلة 05",mins:70,
 explain:[
  {h:"نظريات الفشل (ductile materials)",p:r`مع $\sigma_1\ge\sigma_2\ge\sigma_3$ ومعامل أمان $n$:<br>• <b>Max shear (Tresca)</b>: $\tau_{max}=\dfrac{\sigma_1-\sigma_3}{2}\le\dfrac{\sigma_y}{2n}$<br>• <b>von Mises</b>: $\sigma'=\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}\le\dfrac{\sigma_y}{n}$ (إجهاد مستوي)<br>لـ brittle materials: <b>Max normal</b>: $\sigma_1\le\dfrac{\sigma_u}{n}$.`},
  {h:"الإجهادات الدورية",p:r`$\sigma_m=\dfrac{\sigma_{max}+\sigma_{min}}{2}$ ، $\sigma_a=\dfrac{\sigma_{max}-\sigma_{min}}{2}$. معيار Goodman: $$\frac{\sigma_a}{S_e}+\frac{\sigma_m}{S_u}=\frac1n$$ حيث $S_e$ حد التحمل و$S_u$ مقاومة الشد القصوى.`,tip:"في المستوي: لا تنس σ₃ = 0 عند حساب Tresca."}
 ],
 summary:[r`Tresca: $\tau_{max}\le\dfrac{\sigma_y}{2n}$`,r`von Mises: $\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}\le\dfrac{\sigma_y}{n}$`,r`Goodman: $\dfrac{\sigma_a}{S_e}+\dfrac{\sigma_m}{S_u}=\dfrac1n$`],
 examples:[
  {title:"Safety factor by Tresca and von Mises",src:"Standard pattern (Failure theories)",problem:r`A point has principal stresses $\sigma_1=92.4\,\text{MPa}$, $\sigma_2=7.6\,\text{MPa}$ ($\sigma_3=0$). The yield strength is $250\,\text{MPa}$. Find the safety factor by (a) the max shear theory (b) the von Mises theory.`,
   steps:[["① Tresca",r`$\tau_{max}=\dfrac{92.4-0}{2}=46.2$ ⇒ $n=\dfrac{\sigma_y/2}{\tau_{max}}=\dfrac{125}{46.2}=2.70$`],["② von Mises",r`$\sigma'=\sqrt{92.4^2-92.4\cdot7.6+7.6^2}=88.9\,\text{MPa}$ ⇒ $n=\dfrac{250}{88.9}=2.81$`]],answer:r`$n_{Tresca}=2.70,\;n_{vM}=2.81$`},
  {title:"Goodman line",src:"Standard pattern (Cyclic stresses)",problem:r`A part is subjected to $\sigma_{max}=200\,\text{MPa}$ and $\sigma_{min}=-50\,\text{MPa}$. Given $S_e=200\,\text{MPa}$ and $S_u=500\,\text{MPa}$, find the safety factor by Goodman.`,
   steps:[["① m,a",r`$\sigma_m=75\,\text{MPa}$ ، $\sigma_a=125\,\text{MPa}$`],["② Goodman",r`$\dfrac{125}{200}+\dfrac{75}{500}=0.775=\dfrac1n$`],["③ n",r`$n=1.29$`]],answer:r`$n=1.29$`}
 ],
 practice:[
  {q:"When is the max normal stress theory appropriate rather than Tresca or von Mises?",src:"Concept",ans:"للـ brittle materials مثل cast iron."},
  {q:"Solve the failure-theory problems in the question file (05).",src:"Midterm style",ans:"راجع ملف الأسئلة 05."}
 ]},
{id:"w6",title:"Transmission Shaft Design",ar:"تصميم أعمدة النقل",lec:"ملف الأسئلة 06",mins:100,
 explain:[
  {h:"معادلة التصميم (نظرية أقصى إجهاد قص)",p:r`حسب Course context: $$\tau_{max}=\sqrt{\left(\frac\sigma2\right)^2+\tau^2}\le\frac{\sigma_y}{2n},\qquad\sigma=K_b\frac{32M}{\pi d^3}\;(+\text{axial}),\;\;\tau=K_t\frac{16T}{\pi d^3}$$ ومنها: $$d^3=\frac{32\,n}{\pi\sigma_y}\sqrt{(K_bM)^2+(K_tT)^2}$$ عند الحمل بمستويين (رأسي وأفقي): $M=\sqrt{M_v^2+M_h^2}$. افحص كل نقطة تحميل أو دعم.`,tip:"Kb وKt عوامل الصدمة والتعب. إذا ما انذكرت اعتبرها 1."},
  {h:"السيور والتروس",p:r`السير: $\dfrac{F_1}{F_2}=e^{\mu\theta}$ ، $(F_1-F_2)\,r=T$ ، والحمل على العمود $F_1+F_2$ (مع وزن البكرة).<br>التروس: القوة المماسية $F_t=\dfrac{T}{r}$ والشعاعية $F_r=F_t\tan\phi$.`}
 ],
 summary:[r`$d^3=\dfrac{32n}{\pi\sigma_y}\sqrt{(K_bM)^2+(K_tT)^2}$`,r`$M=\sqrt{M_v^2+M_h^2}$`,r`$\dfrac{F_1}{F_2}=e^{\mu\theta}$`],
 examples:[
  {title:"Belt tensions",src:"Standard pattern (Shaft design)",problem:r`A pulley of radius $0.25\,\text{m}$ transmits $20\,\text{kW}$ at $1000\,\text{rpm}$ with $\mu=0.3$ and wrap angle $\pi$. Find the torque and the belt tensions.`,
   steps:[["① عزم",r`$T=\dfrac{P}{\omega}=\dfrac{20000}{104.7}=191\,\text{N·m}$`],["② فرق",r`$F_1-F_2=\dfrac Tr=764\,\text{N}$`],["③ نسبة",r`$\dfrac{F_1}{F_2}=e^{0.3\pi}=2.566$`],["④ شد",r`$F_2=\dfrac{764}{1.566}=488\,\text{N}$ ، $F_1=1252\,\text{N}$`]],answer:r`$T=191\,\text{N·m},\;F_1=1252\,\text{N},\;F_2=488\,\text{N}$`},
  {title:"Shaft diameter",src:"Standard pattern (Shaft design)",problem:r`A shaft carries $M_v=200\,\text{N·m}$, $M_h=150\,\text{N·m}$ at the critical section and transmits $T=191\,\text{N·m}$. Take $K_b=1.5$, $K_t=1.0$, $\sigma_y=350\,\text{MPa}$ and $n=2$. Find the minimum diameter (max shear stress theory).`,
   steps:[["① عزم محصل",r`$M=\sqrt{200^2+150^2}=250\,\text{N·m}$`],["② معادلة",r`$d^3=\dfrac{32\cdot2}{\pi\cdot350\times10^6}\sqrt{(1.5\cdot250)^2+191^2}$`],["③ حساب",r`$=5.82\times10^{-8}\cdot420.8=2.45\times10^{-5}\,\text{m}^3\Rightarrow d=29.0\,\text{mm}$`],["④ تقريب","نختار قطر قياسي أكبر: $d=30\\,\\text{mm}$"]],answer:r`$d_{min}=29.0\,\text{mm}\Rightarrow d=30\,\text{mm}$`}
 ],
 practice:[
  {q:"Design the shaft in the question file (06): find the support reactions in both planes and the diameter at each critical section.",src:"Midterm style",ans:"راجع ملف الأسئلة 06 (طريقة الخطوات: ردود، Mv وMh، M المحصل، ثم d)."}
 ]},
{id:"w7",title:"Deflection (Double Integration & Virtual Work)",ar:"الانحراف (التكامل المزدوج والشغل الافتراضي)",lec:"ملف الأسئلة 07",mins:90,
 explain:[
  {h:"التكامل المزدوج",p:r`$$EI\,\frac{d^2y}{dx^2}=M(x)$$ كامل مرتين وعيّن ثابتي التكامل من شروط الحدود (مسند: $y=0$ ، مثبت: $y=0,\;y'=0$). منحنى الميل $\theta=\dfrac{dy}{dx}$.`},
  {h:"الشغل الافتراضي (طريقة الحمل الوحدة)",p:r`للانحراف عند نقطة: $$\delta=\int\frac{M\,m}{EI}\,dx$$ حيث $M$ العزم من الأحمال الفعلية و$m$ العزم من حمل وحدة بالنقطة والاتجاه المطلوبين.`},
  {h:"نتائج جاهزة",p:r`• كابولي حمل نهاية: $\delta=\dfrac{PL^3}{3EI}$<br>• مسند بسيط، حمل وسط: $\delta=\dfrac{PL^3}{48EI}$<br>• مسند بسيط، موزع: $\delta=\dfrac{5wL^4}{384EI}$`}
 ],
 summary:[r`$EIy''=M$`,"شروط الحدود لتعيين الثوابت.",r`$\delta=\int\dfrac{Mm}{EI}dx$`],
 examples:[
  {title:"Cantilever tip deflection",src:"Standard pattern (Deflection)",problem:r`A steel cantilever ($L=2\,\text{m}$, $E=200\,\text{GPa}$, $I=8\times10^{-6}\,\text{m}^4$) carries a $3\,\text{kN}$ load at its free end. Find the tip deflection.`,
   steps:[["① معادلة",r`$EIy''=-P(L-x)$ ، $y(0)=0,\;y'(0)=0$`],["② نتيجة",r`$\delta=\dfrac{PL^3}{3EI}=\dfrac{3000\cdot8}{3\cdot200\times10^9\cdot8\times10^{-6}}$`],["③ حساب",r`$\delta=5\,\text{mm}$`]],answer:r`$\delta=5\,\text{mm}$`},
  {title:"Simply supported beam with UDL",src:"Standard pattern (Deflection)",problem:r`A simply supported beam ($L=4\,\text{m}$, $E=200\,\text{GPa}$, $I=10^{-4}\,\text{m}^4$) carries $w=10\,\text{kN/m}$. Find the maximum deflection.`,
   steps:[["① صيغة",r`$\delta_{max}=\dfrac{5wL^4}{384EI}$ عند منتصف البحر`],["② حساب",r`$=\dfrac{5\cdot10^4\cdot256}{384\cdot200\times10^9\cdot10^{-4}}=1.667\times10^{-3}\,\text{m}$`]],answer:r`$\delta_{max}=1.67\,\text{mm}$`}
 ],
 practice:[
  {q:"Use double integration to derive the maximum deflection of a simply supported beam with a central point load.",src:"Derivation",ans:r`$\delta=\dfrac{PL^3}{48EI}$`},
  {q:"Find the deflection at the free end of a cantilever with a UDL using virtual work (see question file 07).",src:"Midterm style",ans:r`$\delta=\dfrac{wL^4}{8EI}$`}
 ]},
{id:"w8",title:"Buckling of Columns",ar:"انبعاج الأعمدة",lec:"ملف الأسئلة 08",mins:70,
 explain:[
  {h:"حمل أويلر",p:r`$$P_{cr}=\frac{\pi^2EI}{(KL)^2}$$ $K$ معامل الطول الفعال: مسند-مسند $1$ ، مثبت-حر $2$ ، مثبت-مسند $0.7$ ، مثبت-مثبت $0.5$. الإجهاد الحرج $\sigma_{cr}=\dfrac{\pi^2E}{(KL/r)^2}$ حيث $r=\sqrt{I/A}$ ونسبة النحافة $\lambda=\dfrac{KL}{r}$.`,tip:"أويلر صالح فقط للأعمدة النحيفة (λ أكبر من القيمة الحرجة) وإلا استعمل Johnson أو نظرية الإجهاد."},
  {h:"المعامل",p:r`العمود ينبعج حول المحور ذي أصغر $I$. الحمل المسموح $P_{all}=\dfrac{P_{cr}}{n}$.`}
 ],
 summary:[r`$P_{cr}=\dfrac{\pi^2EI}{(KL)^2}$`,r`$K$: 1، 2، 0.7، 0.5`,r`$\lambda=\dfrac{KL}{r}$`],
 examples:[
  {title:"Euler critical load",src:"Standard pattern (Buckling)",problem:r`A steel column ($E=200\,\text{GPa}$), circular $d=50\,\text{mm}$, length $2\,\text{m}$, is pinned at both ends. Find the Euler critical load and the slenderness ratio. What if one end is fixed and the other free?`,
   steps:[["① I و r`,r`$I=\dfrac{\pi(0.05)^4}{64}=3.068\times10^{-7}\,\text{m}^4$ ، $r=\dfrac d4=12.5\,\text{mm}$`],[`② مسند-مسند",r`$P_{cr}=\dfrac{\pi^2\cdot200\times10^9\cdot3.068\times10^{-7}}{(1\cdot2)^2}=151.4\,\text{kN}$ ، $\lambda=\dfrac{2}{0.0125}=160$`],["③ مثبت-حر",r`$K=2\Rightarrow P_{cr}=\dfrac{151.4}{4}=37.8\,\text{kN}$`]],answer:r`$P_{cr}=151.4\,\text{kN},\;\lambda=160;\;\text{fixed-free: }37.8\,\text{kN}$`}
 ],
 practice:[
  {q:"How does the critical load change when the effective length is doubled?",src:"Concept",ans:"ينقص إلى الربع (P ∝ 1/L²)."},
  {q:"Solve the buckling problems in the question file (08).",src:"Midterm style",ans:"راجع ملف الأسئلة 08."}
 ]},
{id:"w9",title:"Thin & Thick Pressure Vessels",ar:"الأوعية الرقيقة والسميكة",lec:"ملف الأسئلة 09",mins:80,
 explain:[
  {h:"الأوعية الرقيقة ($t\\lt r/10$)",p:r`اسطوانة: $$\sigma_h=\frac{p\,r}{t},\qquad\sigma_L=\frac{p\,r}{2t}$$ كرة: $\sigma=\dfrac{pr}{2t}$ (بالاتجاهين). وإجهاد القص الأقصى للاسطوانة $\tau_{max}=\dfrac{\sigma_h}{2}$ بالمستوي وأكبر خارج المستوي حسب الحالة.`},
  {h:"الاسطوانات السميكة (Lamé)",p:r`$$\sigma_r=A-\frac{B}{r^2},\qquad\sigma_\theta=A+\frac{B}{r^2}$$ $$A=\frac{p_ir_i^2-p_or_o^2}{r_o^2-r_i^2},\qquad B=\frac{r_i^2r_o^2\,(p_i-p_o)}{r_o^2-r_i^2}$$ أقصى إجهاد حلقي عند السطح الداخلي.`}
 ],
 summary:[r`اسطوانة رقيقة: $\sigma_h=\dfrac{pr}{t}$ ، $\sigma_L=\dfrac{pr}{2t}$`,r`كرة: $\sigma=\dfrac{pr}{2t}$`,r`Lamé: $\sigma_\theta=A+\dfrac B{r^2}$`],
 examples:[
  {title:"Thin cylinder",src:"Standard pattern (Pressure vessels)",problem:r`A thin cylindrical vessel of diameter $1\,\text{m}$ and wall thickness $10\,\text{mm}$ carries an internal pressure of $2\,\text{MPa}$. Find the hoop and longitudinal stresses.`,
   steps:[["① r`,r`$r=0.5\,\text{m}$`],[`② إجهادات",r`$\sigma_h=\dfrac{2\cdot0.5}{0.01}=100\,\text{MPa}$ ، $\sigma_L=50\,\text{MPa}$`]],answer:r`$\sigma_h=100\,\text{MPa},\;\sigma_L=50\,\text{MPa}$`},
  {title:"Thick cylinder (Lamé)",src:"Standard pattern (Pressure vessels)",problem:r`A thick cylinder has $r_i=50\,\text{mm}$, $r_o=100\,\text{mm}$, internal pressure $100\,\text{MPa}$ and zero external pressure. Find $\sigma_\theta$ and $\sigma_r$ at the inner and outer surfaces.`,
   steps:[["① ثوابت",r`$A=\dfrac{100\cdot2500}{10000-2500}=33.33$ ، $B=\dfrac{2500\cdot10000\cdot100}{7500}=3.333\times10^5$`],["② داخلي",r`$\sigma_\theta=33.33+\dfrac{333333}{2500}=166.7$ ، $\sigma_r=33.33-133.33=-100\,\text{MPa}$`],["③ خارجي",r`$\sigma_\theta=33.33+\dfrac{333333}{10000}=66.7\,\text{MPa}$ ، $\sigma_r=0$ ✓`]],answer:r`Inner: $\sigma_\theta=166.7,\;\sigma_r=-100$ ؛ outer: $\sigma_\theta=66.7,\;\sigma_r=0\;(\text{MPa})$`}
 ],
 practice:[
  {q:r`A thin spherical vessel has $r=0.5\,\text{m}$, $t=5\,\text{mm}$, $p=1\,\text{MPa}$. Find the stress.`,src:"Sphere",ans:r`$\sigma=\dfrac{pr}{2t}=50\,\text{MPa}$`},
  {q:"Solve the vessel problems in the question file (09).",src:"Midterm style",ans:"راجع ملف الأسئلة 09."}
 ]},
{id:"w10",title:"Thermal Stresses",ar:"الإجهادات الحرارية",lec:"ملف الأسئلة 10",mins:60,
 explain:[
  {h:"التمدد الحراري",p:r`الاستطالة الحرة: $\delta_T=\alpha\,\Delta T\,L$ والانفعال $\varepsilon_T=\alpha\Delta T$. إذا منع التمدد كلياً: $$\sigma=-E\,\alpha\,\Delta T$$ (ضغط عند التسخين).`},
  {h:"التمدد الجزئي والمواد المركبة",p:r`① احسب $\delta_T$ الحر ② اطرح المسافة المسموحة (فجوة) أو استطالة العناصر الأخرى ③ الانفعال المتبقي $\varepsilon=\dfrac{\delta_T-\text{gap}}{L}$ فـ $\sigma=-E\varepsilon$. للأجزاء المتعددة: اتزان القوى + توافق الاستطالات.`}
 ],
 summary:[r`$\delta_T=\alpha\Delta TL$`,r`مقيد كلياً: $\sigma=-E\alpha\Delta T$`,"فجوة: اطرحها من التمدد الحر."],
 examples:[
  {title:"Constrained bar and bar with a gap",src:"Standard pattern (Thermal stresses)",problem:r`A steel bar ($L=1\,\text{m}$, $\alpha=12\times10^{-6}/^{\circ}\text{C}$, $E=200\,\text{GPa}$) is heated by $\Delta T=50^{\circ}\text{C}$. Find the stress (a) if fully constrained (b) if there is a $0.3\,\text{mm}$ gap before it touches a rigid wall.`,
   steps:[["① تمدد حر",r`$\delta_T=12\times10^{-6}\cdot50\cdot1=0.6\,\text{mm}$`],["② مقيد كلياً",r`$\sigma=-200\times10^9\cdot12\times10^{-6}\cdot50=-120\,\text{MPa}$`],["③ بفجوة",r`الانفعال المقيّد $=\dfrac{0.6-0.3}{1000}=3\times10^{-4}$ ⇒ $\sigma=-200\times10^9\cdot3\times10^{-4}=-60\,\text{MPa}$`]],answer:r`(a) $-120\,\text{MPa}$ ؛ (b) $-60\,\text{MPa}$ (ضغط)`}
 ],
 practice:[
  {q:r`An aluminum rod ($\alpha=23\times10^{-6}$, $E=70\,\text{GPa}$) is fixed between two walls and heated by $40^{\circ}\text{C}$. Find the stress.`,src:"Constrained",ans:r`$\sigma=-70\times10^9\cdot23\times10^{-6}\cdot40=-64.4\,\text{MPa}$`},
  {q:"Solve the thermal-stress problems in the question file (10).",src:"Midterm style",ans:"راجع ملف الأسئلة 10."}
 ]}
]);
})();
