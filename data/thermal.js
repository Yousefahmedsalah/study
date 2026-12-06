/* MEP211s Thermal Physics — المحتوى مبني على ملفات الدرايف: Thermal Formula Sheet، Question Bank (Workbook + Answers)،
   Lec 1–6B، امتحانات SIS السابقة. طريقة الحل: 6-STEP SOLUTION SYSTEM. الرياضيات بصيغة LaTeX (تُعرض بـ MathJax). */
window.COURSES = window.COURSES || {};
(function(){
var r=String.raw;
window.COURSES.thermal = {
  id:"thermal", code:"MEP211s", name:"Thermal Physics", ar:"الفيزياء الحرارية",
  exam:"2027-01-02", period:"الفترة الأولى", color:"#C8553D",
  method:r`كل حل بالمادة بيمشي على 6 خطوات: ① System (مغلق / مفتوح / دورة) ② جدول الحالات (P, T, v, x, u أو h) ③ Process (شو ثابت) ④ Equation (اشطب الأصفار مع السبب) ⑤ Numbers (جدول + interpolation + وحدات) ⑥ Answer (مربع + وحدات + معنى الإشارة).`,
  sources:["Thermal Formula Sheet (Drive)","Thermal Question Bank — Workbook + Answers (Drive)","Lec 1–6B slides","SIS past midterms & finals"],
  topics:[
  {id:"t1", title:"Basics: Systems, Properties, Pressure", ar:"الأساسيات: الأنظمة والخصائص والضغط", lec:"Lec 1–2", mins:60,
   explain:[
    {h:"النظام (System)", p:r`النظام هو الجزء اللي بنختاره للدراسة، واللي برّاه <b>surroundings</b> والحد الفاصل <b>boundary</b>.<br><b>Closed system</b>: ما في كتلة بتعبر الحد بس الطاقة بتعبر.<br><b>Open system (control volume)</b>: الكتلة بتعبر (توربين، كمبرسور).<br><b>Isolated</b>: لا كتلة ولا طاقة.`},
    {h:"الخصائص (Properties)", p:r`<b>Intensive</b> ما بتعتمد على الكتلة ($T,\;P,\;\rho$). <b>Extensive</b> بتعتمد ($V,\;U,\;H,\;S$).<br>حالة المادة البسيطة بتتحدد بخاصيتين intensive مستقلتين.<br>الحرارة والشغل ليسا خصائص، هما <b>path functions</b> بيظهروا عند الحد فقط.`},
    {h:"الضغط", p:r`$$P_{\text{gage}}=P_{\text{abs}}-P_{\text{atm}},\qquad P_{\text{vac}}=P_{\text{atm}}-P_{\text{abs}}$$ بالسوائل: $$P_{\text{bottom}}=P_{\text{top}}+\rho g h$$ بالمانومتر: لما تنزل بالسائل $+\rho g h$ ولما تطلع $-\rho g h$.`, tip:"قوانين الغاز والجداول دايماً بضغط مطلق (absolute) وحرارة كلفن."},
    {h:"ثوابت لازم تحفظها", p:r`$1\,\text{atm}=101.325\,\text{kPa}$ ، $1\,\text{bar}=100\,\text{kPa}$<br>$\rho_{\text{water}}=1000$ ، $\rho_{\text{sea}}=1030$ ، $\rho_{\text{Hg}}=13600\;\text{kg/m}^3$<br>$g=9.81\;\text{m/s}^2$ ، $T(\text{K})=T(^{\circ}\text{C})+273$`}
   ],
   summary:["Closed = كتلة ثابتة، Open = كتلة بتعبر.", r`Gage = Abs − Atm. بالقوانين استعمل Abs وKelvin.`, "الحرارة والشغل عند الحد فقط، مش خصائص.", "حالة المادة البسيطة = خاصيتين intensive مستقلتين."],
   examples:[
    {title:"Diver: depth of zero gauge pressure", src:"Midterm Fall 2022 Q20 · Spring 2025 Q19 · Spring 2023 Q18",
     problem:r`When a diver is $8\,\text{m}$ below the surface, the pressure gauge on the air tank reads $60\,\text{kPa}$. At what depth will the gauge read zero? ($P_{\text{atm}}=100\,\text{kPa}$, $g=9.81$, $\rho_{\text{sea}}=1030$).`,
     steps:[
      ["① System", r`خزان الهواء مغلق. المقياس بيقرأ الفرق بين ضغط الخزان وضغط الماء المحيط.`],
      ["② الحالات", r`عند $8\,\text{m}$: $P_{\text{water}}=100+\dfrac{1030\cdot9.81\cdot 8}{1000}=180.83\,\text{kPa}$. القراءة $60$ ⇒ $P_{\text{tank}}=180.83+60=240.83\,\text{kPa}$.`],
      ["③ Process", "ضغط الخزان ثابت. المتغير هو العمق فقط."],
      ["④ Equation", r`المقياس صفر لما $P_{\text{water}}=P_{\text{tank}}$ ⇒ $100+\rho g h=240.83$`],
      ["⑤ Numbers", r`$h=\dfrac{240.83-100}{1030\cdot 9.81/1000}=\dfrac{140.83}{10.104}$`],
      ["⑥ Answer", r`$h\approx 13.94\,\text{m}$ (الخيار A)`]],
     answer:r`$h\approx 13.94\,\text{m}$`},
    {title:"Gage to absolute pressure", src:"Lec 1 slides p.23",
     problem:r`A gauge reads $250\,\text{kPa}$ (gage) and atmospheric pressure is $100\,\text{kPa}$. Find the absolute pressure. If a vacuum gauge reads $30\,\text{kPa}$, what is the absolute pressure?`,
     steps:[["① System","غاز محبوس بخزان."],["④ Equation",r`$P_{\text{abs}}=P_{\text{gage}}+P_{\text{atm}}$ ، وبالفراغ $P_{\text{abs}}=P_{\text{atm}}-P_{\text{vac}}$`],["⑤ Numbers",r`$250+100=350$ ؛ $100-30=70$`],["⑥ Answer",r`$350\,\text{kPa}$ و $70\,\text{kPa}$ (absolute)`]],
     answer:r`$350\,\text{kPa}$ ؛ $70\,\text{kPa}$`}
   ],
   practice:[
    {q:r`Complete: $P_{\text{absolute}}=\_\_\_\_+P_{\text{gauge}}$. A negative gauge pressure is called ____.`, src:"Classmate · Lec 1 p.23", ans:r`$P_{\text{atm}}$ ؛ vacuum`},
    {q:r`State the three assumptions of an ideal gas. Under what conditions do most gases behave as ideal gases?`, src:"Lec 1 p.12 · Lec 2 p.7", ans:"تصادمات مرنة، حجم الجزيئات مهمل، قوى بين الجزيئات مهملة. ضغط منخفض وحرارة عالية."},
    {q:r`True or false: Air is a pure substance as long as the mixture is homogeneous, and a mixture of ice and liquid water is also a pure substance.`, src:"Lec 1 p.12 · Lec 3A p.3", ans:"صح"},
    {q:r`A tank of air is at an altitude where atmospheric pressure is $90\,\text{kPa}$. A multifluid manometer is connected to it (water $h_1=150$ mm, oil SG=0.85 $h_2=250$ mm, mercury SG=13.6 $h_3=400$ mm). Find the absolute pressure of the air (figure in Question Bank A59 on the Drive).`, src:"Midterm Fall 2022 Q10 · Spring 2025 Q9 · Sheet 3 Q12", ans:"راجع الشكل في Question Bank A59 ثم تحقق من جوابك."}
   ]},
  {id:"t2", title:"Pure Substance & Steam Tables", ar:"المادة النقية وجداول البخار", lec:"Lec 3A", mins:90,
   explain:[
    {h:"قاعدة تحديد المنطقة (Region)", p:r`إذا أعطوك $P$ و$T$: دوّر على $T_{\text{sat}}$ عند $P$ (جدول A-5):<br>• $T\lt T_{\text{sat}}$ ⇒ <b>compressed liquid</b><br>• $T=T_{\text{sat}}$ ⇒ <b>saturated mixture</b> (بدك $x$ أو $v$)<br>• $T>T_{\text{sat}}$ ⇒ <b>superheated</b> (جدول A-6)<br>إذا أعطوك $P$ أو $T$ مع خاصية $y$: $y\lt y_f$ مضغوط ، $y_f\le y\le y_g$ خليط ، $y>y_g$ محمّص.`},
    {h:"الجودة (Quality)", p:r`$$x=\frac{m_g}{m_f+m_g}\qquad(\text{سائل مشبع }x=0\;،\;\text{بخار مشبع }x=1)$$ $$y=y_f+x\,y_{fg}\;\Longrightarrow\;x=\frac{y-y_f}{y_{fg}},\qquad y_{fg}=y_g-y_f\quad(y=v,u,h,s)$$`},
    {h:"نقاط مهمة", p:r`• سائل مضغوط ولا يوجد جدول: $y\approx y_f$ عند نفس $T$.<br>• كل ما $P\uparrow$ ⇒ $T_{\text{sat}}\uparrow$ و $h_{fg}\downarrow$. عند النقطة الحرجة $h_{fg}=0$.<br>• Triple point: $0.01^{\circ}\text{C}$ و $0.6117\,\text{kPa}$.<br>• Interpolation: $$y=y_1+\frac{x-x_1}{x_2-x_1}\,(y_2-y_1)$$`}
   ],
   summary:["حدّد المنطقة أولاً: مضغوط / خليط / محمّص.", r`داخل الخليط: $y=y_f+x\,y_{fg}$`, r`$P\uparrow\Rightarrow T_{\text{sat}}\uparrow$ و $h_{fg}\downarrow$`, "سائل مضغوط ≈ سائل مشبع عند نفس الحرارة."],
   examples:[
    {title:"Rigid tank with liquid and vapor", src:"Lec 3A Example 3 · Sheet 4 Q1 · Final Spring 2025 Q29",
     problem:r`A $1.8\,\text{m}^3$ rigid tank contains steam at $220^{\circ}\text{C}$. One third of the volume is in the liquid phase and the rest is vapor. Determine (a) the pressure (b) the quality $x$ (c) the density of the mixture.`,
     steps:[
      ["① System","closed، خزان صلب (V ثابت)."],
      ["② الحالات", r`سائل وبخار معاً ⇒ saturated mixture. جدول A-4 عند $220^{\circ}\text{C}$: $P_{\text{sat}}=2318\,\text{kPa}$ ، $v_f=0.001190$ ، $v_g=0.08609\;\text{m}^3/\text{kg}$ (تحقق من جدولك).`],
      ["③ Process","V ثابت، كتلة ثابتة."],
      ["④ Equation", r`$m_f=\dfrac{V_f}{v_f}\;،\;m_g=\dfrac{V_g}{v_g}\;،\;x=\dfrac{m_g}{m_f+m_g}\;،\;\rho=\dfrac{m}{V}$`],
      ["⑤ Numbers", r`$m_f=\dfrac{0.6}{0.001190}=504.2$ ؛ $m_g=\dfrac{1.2}{0.08609}=13.94$ ؛ $m=518.1\,\text{kg}$<br>$x=\dfrac{13.94}{518.1}=0.0269$ ؛ $\rho=\dfrac{518.1}{1.8}=287.8\;\text{kg/m}^3$`],
      ["⑥ Answer", r`(a) $2318\,\text{kPa}$ (b) $x\approx0.027$ (c) $\rho\approx288\,\text{kg/m}^3$. الجودة قليلة رغم أن البخار ثلثا الحجم لأن $v_g$ كبير.`]],
     answer:r`$P=2318\,\text{kPa}$ ، $x=0.0269$ ، $\rho=287.8\,\text{kg/m}^3$`},
    {title:"Quality from specific volume", src:"Frequent exam pattern (Lec 3A)",
     problem:r`Steam at $1\,\text{MPa}$ has a specific volume $v=0.1\,\text{m}^3/\text{kg}$. What is its state and what is the quality? (At $1\,\text{MPa}$: $v_f=0.001127$, $v_g=0.19436$).`,
     steps:[["② الحالات",r`$v_f\lt v\lt v_g$ ⇒ saturated mixture.`],["④ Equation",r`$x=\dfrac{v-v_f}{v_g-v_f}$`],["⑤ Numbers",r`$x=\dfrac{0.1-0.001127}{0.19436-0.001127}=\dfrac{0.09887}{0.19323}$`],["⑥ Answer",r`$x\approx0.512$`]],
     answer:r`$x\approx0.512$`}
   ],
   practice:[
    {q:r`Superheated water vapor at $10\,\text{bar}$ and $250^{\circ}\text{C}$ is cooled at constant pressure until its quality is $0.90$. Determine (a) the temperature (b) the specific volume (c) the enthalpy. Also calculate the heat added in this process and sketch the process on a T-v diagram.`, src:"Lec 3A Example 4", ans:r`عند $1\,\text{MPa}$: $T=T_{\text{sat}}\approx179.9^{\circ}\text{C}$ ثم $h=h_f+x\,h_{fg}$.`},
    {q:r`What happens to $T_{\text{sat}}$ and $h_{fg}$ when the pressure increases? What is the value of $h_{fg}$ at the critical point?`, src:"Most repeated idea in past exams", ans:r`$T_{\text{sat}}$ ترتفع و $h_{fg}$ تنقص؛ عند النقطة الحرجة $h_{fg}=0$.`},
    {q:r`A rigid tank contains a saturated water mixture and some mass is extracted (Question Bank B22). Determine both states, before and after.`, src:"Question Bank B22", ans:"راجع B22 في الدرايف وقارن حلك."}
   ]},
  {id:"t3", title:"Ideal Gas & Boundary Work", ar:"الغاز المثالي والشغل الحدودي", lec:"Lec 2, 4A", mins:90,
   explain:[
    {h:"قوانين الغاز المثالي", p:r`$$PV=mRT,\qquad Pv=RT,\qquad PV=N\bar{R}T,\qquad \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}$$ $$C_p-C_v=R,\qquad k=\frac{C_p}{C_v},\qquad \Delta u=C_v\,\Delta T,\qquad \Delta h=C_p\,\Delta T$$ للهواء: $R=0.287$ ، $C_p=1.005$ ، $C_v=0.718\;\text{kJ/kg·K}$ ، $k=1.4$.<br>$k=1.67$ أحادي الذرة، $1.4$ ثنائي، $1.33$ متعدد. و $\bar{R}=8.314\;\text{kJ/kmol·K}$ ، $R=\bar{R}/M$.`},
    {h:"الشغل الحدودي", p:r`$W=\int P\,dV$ = المساحة تحت المنحنى على P-V. تمدد $W>0$ (بواسطة النظام)، انضغاط $W<0$.<br>• Isochoric: $W=0$<br>• Isobaric: $W=P(V_2-V_1)=mR(T_2-T_1)$<br>• Isothermal: $$W=P_1V_1\ln\frac{V_2}{V_1}=mRT\ln\frac{P_1}{P_2}$$ • Polytropic $PV^n=c$: $$W=\frac{P_2V_2-P_1V_1}{1-n}$$ • Piston على stops: أثناء الحركة $P$ ثابت، وعند الاستقرار $V$ ثابت ($W=0$). قسّم الحل عند نقطة الوصول.<br>• Spring خطي: $W=\tfrac12(P_1+P_2)(V_2-V_1)$`},
    {h:"فخاخ", p:r`التمدد الحر في الفراغ (free expansion): $W=0$ لأن لا شيء يقاوم. الخزان الصلب $W_{\text{disp}}=0$ لكن شغل المروحة أو الكهرباء ممكن يدخل.`, tip:r`$P$ و$T$ مطلقين دائماً. $\dfrac{P_2}{P_1}=\left(\dfrac{V_1}{V_2}\right)^n$ و $\dfrac{T_2}{T_1}=\left(\dfrac{P_2}{P_1}\right)^{\frac{n-1}{n}}$`}
   ],
   summary:[r`$PV=mRT$ بضغط مطلق وكلفن.`, "الشغل = المساحة تحت P-V.", r`Isothermal: $\Delta U=0\Rightarrow Q=W$`, "Free expansion: W = 0. الـstops: قسّم الحل إلى جزأين."],
   examples:[
    {title:"Car tire: pressure rise and air bled off", src:"Lec 2 Example 1 · Classmate quiz bank",
     problem:r`The pressure in an automobile tire is $210\,\text{kPa}$ (gage) at $25^{\circ}\text{C}$. The volume of air is $0.025\,\text{m}^3$. Determine the increase of the tire pressure when the air temperature rises to $50^{\circ}\text{C}$, and the amount of air that must be bled off to restore the pressure to its original value. ($P_{\text{atm}}=100\,\text{kPa}$)`,
     steps:[
      ["① System","closed: الهواء داخل الإطار، حجم ثابت (rigid)."],
      ["② الحالات", r`1: $P_1=310\,\text{kPa}$ ، $T_1=298\,\text{K}$ ؛ 2: $T_2=323\,\text{K}$ ، $V$ ثابت.`],
      ["③ Process","isochoric (V ثابت)، m ثابتة."],
      ["④ Equation", r`$P_2=P_1\dfrac{T_2}{T_1}$ ؛ $m=\dfrac{PV}{RT}$`],
      ["⑤ Numbers", r`$P_2=310\cdot\dfrac{323}{298}=336.0\,\text{kPa}\Rightarrow\Delta P=26.0\,\text{kPa}$<br>$m_1=\dfrac{310\cdot0.025}{0.287\cdot298}=0.0906\,\text{kg}$ ؛ $m_2=\dfrac{310\cdot0.025}{0.287\cdot323}=0.0836\,\text{kg}$`],
      ["⑥ Answer", r`$\Delta P\approx26\,\text{kPa}$ ؛ الهواء المسحوب $m_1-m_2\approx0.0070\,\text{kg}$`]],
     answer:r`$\Delta P=26.0\,\text{kPa}$ ؛ $\Delta m=0.0070\,\text{kg}$`},
    {title:"Partition removed into vacuum", src:"Midterm Fall 2022 Q24 · Spring 2025 Q23 · Fall 2024 Q10",
     problem:r`An insulated rigid tank is divided into two equal parts by a partition. One part contains $4\,\text{kg}$ of an ideal gas at $800\,\text{kPa}$ and $50^{\circ}\text{C}$ and the other part is evacuated. The partition is removed and the gas expands into the entire tank. What is the final pressure?`,
     steps:[
      ["① System","closed: الغاز، الخزان صلب ومعزول."],
      ["③ Process", r`free expansion: $W=0$ و $Q=0\Rightarrow\Delta U=0\Rightarrow T$ ثابتة (غاز مثالي).`],
      ["④ Equation", r`$P_1V_1=P_2V_2$ والحجم يتضاعف.`],
      ["⑤ Numbers", r`$P_2=800\cdot\dfrac{V}{2V}=400$`],
      ["⑥ Answer", r`$400\,\text{kPa}$ (الخيار C)`]],
     answer:r`$400\,\text{kPa}$`},
    {title:"Piston with stops: heated air", src:"Midterm Spring 2026 Q2 · Fall 2023 Q2",
     problem:r`A piston–cylinder device with a set of stops contains $3\,\text{kg}$ of air at $200\,\text{kPa}$ and $27^{\circ}\text{C}$. Heat is transferred and the piston rises until it hits the stops, where the volume is twice the initial volume. More heat is transferred until the pressure also doubles. Determine the work done and the heat transfer.`,
     steps:[
      ["① System","closed: 3 kg هواء."],
      ["② الحالات", r`1: $200\,\text{kPa}$ ، $300\,\text{K}$ ، $V_1=\dfrac{mRT}{P}=\dfrac{3\cdot0.287\cdot300}{200}=1.2915\,\text{m}^3$<br>2: $200\,\text{kPa}$ ، $V_2=2V_1$ ⇒ $T_2=600\,\text{K}$<br>3: $V_3=V_2$ ، $P_3=400\,\text{kPa}$ ⇒ $T_3=1200\,\text{K}$`],
      ["③ Process", r`1→2 isobaric ؛ 2→3 isochoric ($W=0$).`],
      ["④ Equation", r`$W=P(V_2-V_1)$ ؛ $Q=\Delta U+W=mC_v(T_3-T_1)+W$`],
      ["⑤ Numbers", r`$W=200\cdot1.2915=258.3\,\text{kJ}$ ؛ $\Delta U=3\cdot0.718\cdot900=1938.6\,\text{kJ}$ ؛ $Q=1938.6+258.3$`],
      ["⑥ Answer", r`$W\approx258\,\text{kJ}$ ؛ $Q\approx2197\,\text{kJ}$ (داخلة للنظام). الرسم: خط أفقي ثم خط عمودي على P-v.`]],
     answer:r`$W=258.3\,\text{kJ}$ ؛ $Q=2196.9\,\text{kJ}$`}
   ],
   practice:[
    {q:r`An inelastic flexible balloon is inflated from empty to a volume of $400$ liters with H₂ from a cylinder at $10\,\text{bar}$ gauge. Atmospheric pressure is $749.6\,\text{mmHg}$ ($\rho_{\text{Hg}}=13600$). Neglecting the balloon material, the work done by the balloon on the atmosphere is about: (A) 400 kJ (B) 360 kJ (C) 40 kJ (D) zero`, src:"Midterm Fall 2022 Q8 · Spring 2025 Q8 · Sheet 3 Q9", ans:r`C — $40\,\text{kJ}$ ($P_{\text{atm}}\approx100\,\text{kPa}$ و $W=P_{\text{atm}}V$)`},
    {q:r`A rigid tank contains an ideal gas at $300\,\text{kPa}$ and $600\,\text{K}$. Half of the gas is withdrawn and the pressure becomes $100\,\text{kPa}$. The final temperature of the gas is: a) 300°C b) 400 K c) 400°C d) 500°C e) 600 K`, src:"Midterm Fall 2023 Q23 · Final Spring 2024 Q14", ans:r`b — $400\,\text{K}$`},
    {q:r`The pressure of a gas is increased 4 times and its absolute temperature 2 times. What is the ratio of the new volume to the old volume?`, src:"Repeated exam idea", ans:r`$\dfrac{V_2}{V_1}=\dfrac{2}{4}=0.5$`},
    {q:r`Air is cooled in a cylinder with a frictionless piston at an initial height of $2\,\text{m}$, area $0.2\,\text{m}^2$, with stops at $1\,\text{m}$. $P_1=200\,\text{kPa}$, $T_1=500^{\circ}\text{C}$. Find the temperature when the piston reaches the stops, the pressure at $T=20^{\circ}\text{C}$, and the work and heat transfer ($C_v=0.733$, $C_p=1.02$).`, src:"Lec 4A Example 3 · Quiz 2 2025", ans:r`$T_2\approx113.4^{\circ}\text{C}$ ؛ $P_3\approx151.7\,\text{kPa}$ ؛ $W=-40\,\text{kJ}$ ؛ $Q\approx-166.8\,\text{kJ}$`},
    {q:r`A piston meets a spring: see Question Bank C41 and find P3 and W13.`, src:"Question Bank C41", ans:"قارن مع الحل في Answers PDF."}
   ]},
  {id:"t4", title:"First Law: Closed Systems", ar:"القانون الأول: الأنظمة المغلقة", lec:"Lec 4", mins:90,
   explain:[
    {h:"المعادلة الأساسية", p:r`$$E_{in}-E_{out}=\Delta E_{\text{system}}\;\Longrightarrow\;Q_{\text{net}}-W_{\text{net}}=\Delta U=m(u_2-u_1)$$ الإشارة: الحرارة <b>للنظام +</b> ، الشغل <b>من النظام +</b>.<br>$\Delta u$: $C_v\Delta T$ (غاز مثالي) ، من الجداول (مادة نقية) ، $c\,\Delta T$ (سائل/صلب).`},
    {h:"حالات خاصة", p:r`• Rigid tank: $W_{\text{disp}}=0$ ⇒ $Q-W_{\text{other}}=\Delta U$<br>• Adiabatic: $Q=0$<br>• Isobaric closed: $Q-W_{\text{other}}=\Delta H=m(h_2-h_1)$<br>• Isothermal غاز مثالي: $\Delta U=0\Rightarrow Q=W$<br>• Free expansion معزول: $\Delta U=0$<br>• Cycle: $\Delta U=0\Rightarrow Q_{\text{net}}=W_{\text{net}}$<br>• تسخين سائل: $Q=mc\Delta T$ ؛ ذوبان الثلج: $Q=m\,h_{if}$ ($334\,\text{kJ/kg}$)<br>• شغل كهربائي: $W=IVt$ ؛ شغل المروحة داخل النظام يُحسب سالباً.`}
   ],
   summary:[r`$Q-W=\Delta U$. Q داخل +، W خارج +.`, r`مغلق ⇒ استعمل $u$ و $C_v$ (استثناء: isobaric ⇒ $h$).`, r`Rigid ⇒ $W_{\text{disp}}=0$ ، Adiabatic ⇒ $Q=0$`, r`Cycle ⇒ $Q_{\text{net}}=W_{\text{net}}$`],
   examples:[
    {title:"Electric heater in a sealed room", src:"Midterm Fall 2021 Q15 · Fall 2022 Q14 · Spring 2025 Q13",
     problem:r`A $2\,\text{kW}$ resistance heater in a vacant room is turned on for $15$ minutes. The mass of air in the room is $75\,\text{kg}$ and the room is tightly sealed. What is the temperature rise of the air?`,
     steps:[["① System","closed: هواء الغرفة (rigid). الشغل الكهربائي يدخل."],["③ Process",r`$V$ ثابت ⇒ $W_{\text{disp}}=0$ ، والغرفة معزولة ⇒ $Q=0$`],["④ Equation",r`$W_{\text{elec,in}}=\Delta U=mC_v\Delta T$`],["⑤ Numbers",r`$W=2\cdot900=1800\,\text{kJ}\Rightarrow\Delta T=\dfrac{1800}{75\cdot0.718}$`],["⑥ Answer",r`$\Delta T\approx33.4^{\circ}\text{C}$ (الخيار D)`]],
     answer:r`$33.4^{\circ}\text{C}$`},
    {title:"Partition removed between two gases", src:"Final Fall 2021 Q1B · Sheet 3 Q10",
     problem:r`A rigid insulated tank of $1\,\text{m}^3$ is divided by a partition into two equal chambers: air at $0.5\,\text{MPa}$, $27^{\circ}\text{C}$ and air at $1\,\text{MPa}$, $500\,\text{K}$. Determine the final pressure and temperature if the partition is removed.`,
     steps:[["① System",r`closed: كل الهواء. $Q=0$ و $W=0\Rightarrow\Delta U=0$`],["② الحالات",r`$m_A=\dfrac{500\cdot0.5}{0.287\cdot300}=2.904\,\text{kg}$ ؛ $m_B=\dfrac{1000\cdot0.5}{0.287\cdot500}=3.484\,\text{kg}$`],["④ Equation",r`$m_AT_A+m_BT_B=(m_A+m_B)T_f$ ثم $P_f=\dfrac{mRT_f}{V}$`],["⑤ Numbers",r`$T_f=\dfrac{2.904\cdot300+3.484\cdot500}{6.388}=409.1\,\text{K}$ ؛ $P_f=\dfrac{6.388\cdot0.287\cdot409.1}{1}=750\,\text{kPa}$`],["⑥ Answer",r`$T_f\approx409\,\text{K}$ ($136^{\circ}\text{C}$) ؛ $P_f\approx750\,\text{kPa}$`]],
     answer:r`$409\,\text{K}$ ؛ $750\,\text{kPa}$`},
    {title:"Air cooled until the piston reaches the stops", src:"Lec 4A Example 3 · Quiz 2 2025",
     problem:r`Air is cooled in a cylinder with a frictionless piston: initial height $2\,\text{m}$, area $0.2\,\text{m}^2$, stops at $1\,\text{m}$. $P_1=200\,\text{kPa}$, $T_1=500^{\circ}\text{C}$. Cooling continues to $20^{\circ}\text{C}$. Determine $W$ and $Q$ ($C_v=0.733$).`,
     steps:[["② الحالات",r`1: $200\,\text{kPa}$ ، $773.15\,\text{K}$ ، $V_1=0.4\,\text{m}^3$ ، $m=\dfrac{200\cdot0.4}{0.287\cdot773.15}=0.3605\,\text{kg}$<br>2 (عند الـstops): $200\,\text{kPa}$ ، $V_2=0.2$ ⇒ $T_2=386.6\,\text{K}$<br>3: $V=0.2$ ، $T_3=293.15$ ⇒ $P_3=200\cdot\dfrac{293.15}{386.6}=151.7\,\text{kPa}$`],["③ Process","1→2 isobaric (انضغاط) ؛ 2→3 isochoric."],["④ Equation",r`$W=P(V_2-V_1)$ ؛ $Q=\Delta U+W$`],["⑤ Numbers",r`$W=200(0.2-0.4)=-40\,\text{kJ}$ ؛ $\Delta U=0.3605\cdot0.733\cdot(293.15-773.15)=-126.8\,\text{kJ}$ ؛ $Q=-126.8-40$`],["⑥ Answer",r`$W=-40\,\text{kJ}$ (شغل على الغاز) ؛ $Q\approx-166.8\,\text{kJ}$ (حرارة خارجة)`]],
     answer:r`$W=-40\,\text{kJ}$ ؛ $Q=-166.8\,\text{kJ}$`}
   ],
   practice:[
    {q:r`Two kilograms of air are compressed from $210$ to $2000\,\text{kPa}$ while the temperature is kept constant at $30^{\circ}\text{C}$. The required heat transfer is nearest to: a) 392 kJ b) −392 kJ c) −38.8 kJ d) 38.8 kJ e) 0`, src:"Classmate (WhatsApp)", ans:r`b — $-392\,\text{kJ}$ ($Q=W=mRT\ln\frac{P_1}{P_2}$)`},
    {q:r`Ice cubes cool a drink (Question Bank D11): find the mass of ice.`, src:"Question Bank D11", ans:r`استعمل $Q=m\,h_{if}$ — راجع D11.`},
    {q:r`An electric heater in an air piston (D22: find the voltage) and an insulated piston with a heater (D18).`, src:"Question Bank D18, D22", ans:r`$W_{\text{elec}}=IVt$ ثم $Q-W=\Delta U$`},
    {q:r`Steam in a piston with stops is heated (D24): find T, W and Q using the tables.`, src:"Question Bank D24", ans:"حدّد المنطقة أولاً."}
   ]},
  {id:"t5", title:"First Law: Open Systems (SSSF)", ar:"القانون الأول: الأنظمة المفتوحة", lec:"Lec 3B, 5", mins:100,
   explain:[
    {h:"معادلة الكتلة والطاقة", p:r`$$\dot m_{in}=\dot m_{out},\qquad \dot m=\rho A V=\frac{AV}{v},\qquad \rho=\frac{P}{RT}$$ $$\dot Q-\dot W=\dot m\left[(h_2-h_1)+\frac{V_2^2-V_1^2}{2000}+\frac{g(z_2-z_1)}{1000}\right]\;\text{kW}$$ ($\tfrac{V^2}{2000}$ تحول $\text{m}^2/\text{s}^2$ إلى $\text{kJ/kg}$)`},
    {h:"الأجهزة", p:r`• <b>Turbine</b>: $\dot W=\dot m(h_1-h_2)$ ($Q$ و$\Delta ke$ و$\Delta pe\approx0$)<br>• <b>Compressor / Pump</b>: $\dot W_{in}=\dot m(h_2-h_1)$ ؛ مضخة: $w=v(P_2-P_1)$<br>• <b>Nozzle / Diffuser</b>: $h_1+\dfrac{V_1^2}{2000}=h_2+\dfrac{V_2^2}{2000}$ ؛ nozzle: سرعة ↑ ضغط ↓<br>• <b>Throttle</b>: $h_1=h_2$ (isenthalpic) ، ولغاز مثالي $T_1=T_2$<br>• <b>Heat exchanger</b>: $\dot m_{hot}\Delta h_{hot}=\dot m_{cold}\Delta h_{cold}$<br>• <b>Mixing chamber</b>: $\dot m_1h_1+\dot m_2h_2=\dot m_3h_3$<br>• <b>Flash chamber</b>: $h_{in}=h_2$ (خليط) ، والخارج بخار مشبع $x_2\dot m$ وسائل مشبع $(1-x_2)\dot m$`}
   ],
   summary:[r`Open ⇒ استعمل $h$ و $C_p$ ، Closed ⇒ $u$.`, "Nozzle: V↑. Throttle: h ثابتة. Turbine: شغل خارج.", r`$\dot m=\rho A V=\dfrac{AV}{v}$`, r`$V^2/2000$ لتحويل الوحدة إلى kJ/kg.`],
   examples:[
    {title:"Air nozzle", src:"Classmate (WhatsApp) — Q20-21",
     problem:r`Air at $2\,\text{bar}$ and $500\,\text{K}$ with a velocity of $10\,\text{m/s}$ expands in a nozzle at $0.2\,\text{kg/s}$ until its temperature decreases to $400\,\text{K}$. Find the inlet area of the nozzle and the exit velocity.`,
     steps:[["① System","open: nozzle، steady flow."],["③ Process",r`$Q=0$ ، $W=0$ ، $\Delta pe=0$`],["④ Equation",r`$A_1=\dfrac{\dot m\,v_1}{V_1}$ مع $v_1=\dfrac{RT_1}{P_1}$ ؛ و $h_1+\dfrac{V_1^2}{2000}=h_2+\dfrac{V_2^2}{2000}$`],["⑤ Numbers",r`$v_1=\dfrac{0.287\cdot500}{200}=0.7175$ ⇒ $A_1=\dfrac{0.2\cdot0.7175}{10}=0.01435\,\text{m}^2$<br>$V_2^2=V_1^2+2000\,C_p(T_1-T_2)=100+2000\cdot1.005\cdot100=201100$`],["⑥ Answer",r`$A_1\approx0.014\,\text{m}^2$ ؛ $V_2\approx448\,\text{m/s}$`]],
     answer:r`$0.014\,\text{m}^2$ ؛ $448\,\text{m/s}$`},
    {title:"Adiabatic gas turbine", src:"Final Fall 2021 Q4A · Sheet 5 Q15",
     problem:r`An adiabatic gas turbine expands air at $1300\,\text{kPa}$ and $500^{\circ}\text{C}$ to $100\,\text{kPa}$ and $127^{\circ}\text{C}$. Air enters through a $0.2\,\text{m}^2$ opening at $40\,\text{m/s}$ and exhausts through a $1\,\text{m}^2$ opening. Determine the mass flow rate and the power produced.`,
     steps:[["① System","open: turbine، adiabatic، Δpe = 0."],["② الحالات",r`1: $\rho_1=\dfrac{1300}{0.287\cdot773.15}=5.859\,\text{kg/m}^3$ ؛ 2: $\rho_2=\dfrac{100}{0.287\cdot400.15}=0.871$`],["④ Equation",r`$\dot m=\rho_1A_1V_1$ ؛ $V_2=\dfrac{\dot m}{\rho_2A_2}$ ؛ $\dot W=\dot m\left[C_p(T_1-T_2)+\dfrac{V_1^2-V_2^2}{2000}\right]$`],["⑤ Numbers",r`$\dot m=5.859\cdot0.2\cdot40=46.87\,\text{kg/s}$ ؛ $V_2=\dfrac{46.87}{0.871}=53.8\,\text{m/s}$<br>$\dot W=46.87\left[1.005\cdot373+\dfrac{1600-2897}{2000}\right]=46.87\cdot374.3$`],["⑥ Answer",r`$\dot m\approx46.9\,\text{kg/s}$ ؛ $\dot W\approx17.5\,\text{MW}$ (خارج)`]],
     answer:r`$46.9\,\text{kg/s}$ ؛ $17.5\,\text{MW}$`},
    {title:"Compressor with heat loss", src:"Final Fall 2022 Q4A",
     problem:r`Air enters a compressor at $1\,\text{bar}$, $290\,\text{K}$ and $6\,\text{m/s}$ through an area of $0.1\,\text{m}^2$, and leaves at $7\,\text{bar}$, $450\,\text{K}$ and $2\,\text{m/s}$. Heat is lost at a rate of $180\,\text{kJ/min}$. Calculate the power input to the compressor.`,
     steps:[["① System","open: compressor، steady."],["④ Equation",r`$\dot W_{in}=\dot m\left[C_p(T_2-T_1)+\dfrac{V_2^2-V_1^2}{2000}\right]+\dot Q_{loss}$`],["⑤ Numbers",r`$\rho_1=\dfrac{100}{0.287\cdot290}=1.2015$ ⇒ $\dot m=1.2015\cdot0.1\cdot6=0.7209\,\text{kg/s}$<br>$\Delta h=1.005\cdot160=160.8$ ؛ $\Delta ke=\dfrac{4-36}{2000}=-0.016$ ؛ $\dot Q_{loss}=\dfrac{180}{60}=3\,\text{kW}$<br>$\dot W_{in}=0.7209\cdot160.78+3$`],["⑥ Answer",r`$\dot W_{in}\approx118.9\,\text{kW}$`]],
     answer:r`$118.9\,\text{kW}$`}
   ],
   practice:[
    {q:r`Steam enters a well-insulated throttling valve at $10\,\text{MPa}$ and $600^{\circ}\text{C}$ and exits at $5\,\text{MPa}$. The final temperature is about: a) 600 b) 583 c) 550 d) 500 e) none of a, b, c and d`, src:"Midterm Spring 2023 Q25 · Final Spring 2023 Q3", ans:r`b — $583^{\circ}\text{C}$ ($h$ ثابتة: $h=3625.3\,\text{kJ/kg}$ ثم interpolation عند $5\,\text{MPa}$)`},
    {q:r`Mixing cold and warm air (E21) and mixing steam (E27, E33): find the final temperature and flow rate.`, src:"Question Bank E21, E27, E33", ans:r`$\dot m_1h_1+\dot m_2h_2=\dot m_3h_3$`},
    {q:r`Crossflow heat exchanger: find the heat transfer and exit temperature (E23). Oil cooler: water exit temperature (E16).`, src:"Question Bank E16, E23", ans:r`$\dot m_{hot}\Delta h_{hot}=\dot m_{cold}\Delta h_{cold}$`},
    {q:r`A flash chamber feeds a turbine (E30): find the power.`, src:"Question Bank E30", ans:r`استعمل $h_{in}=h_2$ و $x_2$.`},
    {q:r`Argon turbine (E31): exit temperature and area. Steam nozzle (E32, E34): flow rate, velocity and exit area.`, src:"Question Bank E31, E32, E34", ans:"راجع Answers."}
   ]},
  {id:"t6", title:"Power Cycles: Rankine & Brayton", ar:"دورات القدرة: رانكن وبريتون", lec:"Lec 6A, 6B", mins:110,
   explain:[
    {h:"Rankine (بخار)", p:r`1→2 مضخة ($s$ ثابتة) · 2→3 غلاية ($P$ ثابت) · 3→4 توربين ($s$ ثابتة) · 4→1 مكثف ($P$ ثابت).<br>الحالة 1 سائل مشبع عند $P_{low}$: $h_1=h_f$ و $v_1=v_f$.<br>$$w_p=v_1(P_2-P_1),\qquad h_2=h_1+w_p$$ الحالة 3 من A-6. الحالة 4: $s_4=s_3$ $$x_4=\frac{s_3-s_f}{s_{fg}},\qquad h_4=h_f+x_4\,h_{fg}$$ $$q_{in}=h_3-h_2,\quad w_t=h_3-h_4,\quad w_{net}=w_t-w_p,\quad \eta=\frac{w_{net}}{q_{in}}$$`, tip:"تحسين η: ارفع T المتوسطة لإضافة الحرارة أو اخفض T المتوسطة لطرحها. خفض ضغط المكثف يزيد η (لكن الرطوبة بالتوربين تزيد). Superheat يزيد η ويقلل الرطوبة. رفع ضغط الغلاية يزيد η ويزيد الرطوبة ⇒ reheat."},
    {h:"Brayton (غاز، air-standard)", p:r`1→2 ضغط isentropic · 2→3 إضافة حرارة $P$ ثابت · 3→4 تمدد isentropic · 4→1 طرح حرارة $P$ ثابت.<br>$$r_p=\frac{P_2}{P_1},\qquad \frac{T_2}{T_1}=r_p^{\frac{k-1}{k}}=\frac{T_3}{T_4}$$ $$w_c=C_p(T_2-T_1),\quad w_t=C_p(T_3-T_4),\quad q_{in}=C_p(T_3-T_2)$$ $$w_{net}=w_t-w_c,\qquad \eta=1-\frac{1}{r_p^{(k-1)/k}},\qquad BWR=\frac{w_c}{w_t}$$ $T$ بالكلفن. $\eta$ ترتفع مع $r_p$ لكن $w_{net}$ لا ترتفع دائماً. تحسين: regeneration, reheat, intercooling.`}
   ],
   summary:[r`Rankine: 4 أجهزة، استعمل الجداول، $w_p=v\,\Delta P$`, r`$x_4$ من $s_3=s_4$ ثم $h_4$`, r`Brayton: $T_2=T_1\,r_p^{0.2857}$ للهواء`, r`$\eta_{\text{Brayton}}=1-\dfrac{1}{r_p^{0.2857}}$ ولا تعتمد على $T_3$`],
   examples:[
    {title:"Simple Brayton cycle with air", src:"Final Spring 2023 Q26 · Lec 6B Example 1",
     problem:r`A simple ideal Brayton cycle using air has a pressure ratio of $8$. The minimum and maximum temperatures are $27^{\circ}\text{C}$ and $1000^{\circ}\text{C}$. Find the net specific work $w_{net}$.`,
     steps:[["① System",r`cycle: air-standard، $C_p=1.005$ ، $k=1.4$`],["② الحالات",r`$T_1=300\,\text{K}$ ؛ $T_3=1273\,\text{K}$ ؛ $T_2=300\cdot8^{0.2857}=543.4\,\text{K}$ ؛ $T_4=\dfrac{1273}{8^{0.2857}}=702.8\,\text{K}$`],["④ Equation",r`$w_c=C_p(T_2-T_1)$ ، $w_t=C_p(T_3-T_4)$ ، $w_{net}=w_t-w_c$`],["⑤ Numbers",r`$w_c=1.005\cdot243.4=244.7$ ؛ $w_t=1.005\cdot570.2=573.1$ ؛ $w_{net}=573.1-244.7$`],["⑥ Answer",r`$w_{net}\approx328\,\text{kJ/kg}$ (الخيار b) ؛ $\eta=1-\dfrac{1}{1.811}=0.448$`]],
     answer:r`$328\,\text{kJ/kg}$`},
    {title:"Simple Rankine cycle", src:"Lec 6A (method): values from Cengel SI tables, check your table",
     problem:r`A simple ideal Rankine cycle: condenser pressure $10\,\text{kPa}$, boiler pressure $2\,\text{MPa}$, $T_3=400^{\circ}\text{C}$. Find $w_{net}$ and $\eta$.`,
     steps:[["② الحالات",r`1: سائل مشبع $10\,\text{kPa}$: $h_1=191.81$ ، $v_1=0.00101$<br>3: $2\,\text{MPa}$ ، $400^{\circ}\text{C}$: $h_3=3247.6$ ، $s_3=7.1271$<br>4: $10\,\text{kPa}$: $s_f=0.6492$ ، $s_{fg}=7.4996$ ، $h_{fg}=2392.1$`],["④ Equation",r`$w_p=v_1\Delta P$ ؛ $x_4=\dfrac{s_3-s_f}{s_{fg}}$ ؛ $h_4=h_f+x_4h_{fg}$ ؛ $\eta=\dfrac{w_{net}}{q_{in}}$`],["⑤ Numbers",r`$w_p=0.00101\cdot1990=2.01$ ؛ $h_2=193.8$ ؛ $x_4=\dfrac{6.4779}{7.4996}=0.864$ ؛ $h_4=191.81+0.864\cdot2392.1=2258.0$<br>$w_t=989.6$ ؛ $q_{in}=3247.6-193.8=3053.8$ ؛ $w_{net}=987.6$`],["⑥ Answer",r`$w_{net}\approx987.6\,\text{kJ/kg}$ ؛ $\eta\approx32.3\%$ ($x_4=0.864$ أي رطوبة $13.6\%$)`]],
     answer:r`$w_{net}\approx987.6\,\text{kJ/kg}$ ؛ $\eta\approx32.3\%$`},
    {title:"Brayton plant with mass flow rate", src:"Final Spring 2022 Q18–23",
     problem:r`A power plant operates on a simple ideal Brayton cycle. Air enters the compressor at $300\,\text{K}$ and $1\,\text{bar}$ and is compressed to $15\,\text{bar}$; heat is added until $T_3=1800\,\text{K}$; the mass flow rate is $50\,\text{kg/s}$. Find $T_2$, the rate of heat added, the turbine power, the compressor power and the net power.`,
     steps:[["④ Equation",r`$T_2=T_1r_p^{0.2857}$ ؛ $T_4=\dfrac{T_3}{r_p^{0.2857}}$ ؛ الطاقات $=\dot mC_p\Delta T$`],["⑤ Numbers",r`$T_2=650.4\,\text{K}=377^{\circ}\text{C}$ ؛ $T_4=830.5\,\text{K}$<br>$\dot Q_{in}=50\cdot1.005\cdot(1800-650.4)=57.8\,\text{MW}$<br>$\dot W_t=50\cdot1.005\cdot969.5=48.7\,\text{MW}$ ؛ $\dot W_c=50\cdot1.005\cdot350.4=17.6\,\text{MW}$`],["⑥ Answer",r`$T_2=377^{\circ}\text{C}$ ؛ $\dot Q_{in}=57.8$ ؛ $\dot W_t=48.7$ ؛ $\dot W_c=17.6$ ؛ $\dot W_{net}\approx31\,\text{MW}$`]],
     answer:r`$377^{\circ}\text{C}$ ؛ $57.8$ ؛ $48.7$ ؛ $17.6$ ؛ $31\,\text{MW}$`}
   ],
   practice:[
    {q:r`A simple ideal Brayton cycle (open type) delivers a net power output of $100\,\text{MW}$. $T_{min}=300\,\text{K}$, $T_{max}=1600\,\text{K}$, $P_{min}=100\,\text{kPa}$, $r_p=14$. Calculate (a) the power output of the turbine (b) the back work ratio (c) the thermal efficiency. ($c_p=1004.5$, $c_v=717.5$ J/kg·K)`, src:"Final Fall 2024 Q4", ans:r`$\dot m\approx195.4\,\text{kg/s}$ ؛ $\dot W_t\approx166.3\,\text{MW}$ ؛ $BWR\approx0.399$ ؛ $\eta\approx0.530$`},
    {q:r`Rankine plant of 50 MW: find h, the flow rate and the efficiency (F22); Rankine 20 MW (F29); coal-fired plant (F28).`, src:"Question Bank F22, F28, F29", ans:"راجع Answers PDF."},
    {q:r`Complete the Rankine plant table (F27) and explain how η changes when the boiler pressure is raised and the condenser pressure lowered (F26).`, src:"Question Bank F26, F27", ans:r`رفع ضغط الغلاية ⇒ $\eta\uparrow$ ورطوبة↑. خفض ضغط المكثف ⇒ $\eta\uparrow$ ورطوبة↑.`},
    {q:r`Brayton cycle with helium: find the heat input (F24), use k = 1.67.`, src:"Question Bank F24", ans:r`$T_2=T_1\,r_p^{(k-1)/k}$`}
   ]}
  ]
};
})();
