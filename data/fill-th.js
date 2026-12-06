/* MEP211s — المواضيع 7–9 (القانون الثاني والمحركات الحرارية، الإنتروبي، خلائط الغازات). الأرقام محسوبة ومتحقق منها. */
(function(){
var r=String.raw;
window.FILL("thermal",[
{id:"t7",title:"Second Law & Heat Engines",ar:"القانون الثاني والمحركات الحرارية",lec:"ملف الأسئلة 09",mins:80,
 explain:[
  {h:"القانون الثاني",p:r`القانون الأول يضمن حفظ الطاقة، والثاني يحدد <b>اتجاه</b> العملية وكفاءتها.<br>• <b>Kelvin-Planck</b>: لا يمكن لمحرك دورة أن يحوّل كل الحرارة المأخوذة إلى شغل (لازم يطرح حرارة لمستودع بارد).<br>• <b>Clausius</b>: لا يمكن نقل حرارة من بارد إلى ساخن بدون شغل خارجي.`},
  {h:"المحركات والثلاجات",p:r`$$\eta_{th}=\frac{W_{net}}{Q_H}=1-\frac{Q_L}{Q_H},\qquad W_{net}=Q_H-Q_L$$ $$COP_R=\frac{Q_L}{W_{in}}=\frac{Q_L}{Q_H-Q_L},\qquad COP_{HP}=\frac{Q_H}{W_{in}}=COP_R+1$$`},
  {h:"دورة كارنو (الأفضل ممكن)",p:r`بين مستودعين $T_H$ و $T_L$ (كلفن): $$\eta_{Carnot}=1-\frac{T_L}{T_H},\quad COP_{R,Carnot}=\frac{T_L}{T_H-T_L},\quad COP_{HP,Carnot}=\frac{T_H}{T_H-T_L}$$ وعلى سلم الحرارة المطلق: $\dfrac{Q_H}{Q_L}=\dfrac{T_H}{T_L}$.`,tip:"أي محرك حقيقي أو عكوس بين نفس الحرارتين: η_حقيقي < η_كارنو، وكل المحركات العكوسة لها نفس الكفاءة. T بالكلفن دائماً."}
 ],
 summary:["Kelvin-Planck: لا محرك بكفاءة 100%.",r`$\eta=1-\dfrac{Q_L}{Q_H}$ ، $COP_{HP}=COP_R+1$`,r`كارنو: $\eta=1-\dfrac{T_L}{T_H}$ بالكلفن.`],
 examples:[
  {title:"Carnot heat engine",src:"Standard pattern (Heat engines)",problem:r`A reversible heat engine receives $500\,\text{kJ}$ of heat from a source at $600\,\text{K}$ and rejects heat to a sink at $300\,\text{K}$. Find the thermal efficiency, the work output and the heat rejected.`,
   steps:[["① System","Heat engine cycle بين $T_H=600$ و $T_L=300\\,\\text{K}$."],["④ Equation",r`$\eta=1-\dfrac{T_L}{T_H}$ ؛ $W=\eta Q_H$ ؛ $Q_L=Q_H-W$`],["⑤ Numbers",r`$\eta=1-\dfrac{300}{600}=0.5$ ؛ $W=250\,\text{kJ}$ ؛ $Q_L=250\,\text{kJ}$`],["⑥ Answer",r`$\eta=50\%$ ، $W=250\,\text{kJ}$ ، $Q_L=250\,\text{kJ}$`]],answer:r`$\eta=50\%,\;W=250\,\text{kJ},\;Q_L=250\,\text{kJ}$`},
  {title:"Refrigerator and feasibility",src:"Standard pattern (Refrigerators)",problem:r`A Carnot refrigerator operates between $-10^{\circ}\text{C}$ and $25^{\circ}\text{C}$ and removes $3\,\text{kW}$ of heat from the cold space. Find the COP and the power input. Is a claimed COP of 9 possible?`,
   steps:[["① تحويل",r`$T_L=263.15\,\text{K}$ ، $T_H=298.15\,\text{K}$`],["② COP",r`$COP_R=\dfrac{T_L}{T_H-T_L}=\dfrac{263.15}{35}=7.52$`],["③ قدرة",r`$\dot W=\dfrac{\dot Q_L}{COP}=\dfrac{3}{7.52}=0.399\,\text{kW}$`],["④ جدوى",r`$9>7.52$ ⇒ مستحيل (يخالف القانون الثاني)`]],answer:r`$COP=7.52,\;\dot W=0.399\,\text{kW}$ ؛ COP = 9 مستحيل`}
 ],
 practice:[
  {q:r`An inventor claims an engine operating between $800\,\text{K}$ and $300\,\text{K}$ has a thermal efficiency of $70\%$. Is the claim valid?`,src:"Second law check",ans:r`$\eta_{Carnot}=1-\dfrac{300}{800}=62.5\%<70\%$ ⇒ not possible.`},
  {q:r`A heat pump maintains a house at $20^{\circ}\text{C}$ when outside is $0^{\circ}\text{C}$. Find the maximum possible COP.`,src:"Carnot heat pump",ans:r`$COP_{HP,max}=\dfrac{293.15}{20}=14.66$`},
  {q:r`State the Kelvin-Planck and Clausius statements and show they are equivalent.`,src:"Theory",ans:"راجع ملف الأسئلة رقم 09 والمحاضرة."}
 ]},
{id:"t8",title:"Irreversibility, Temperature Scale & Entropy",ar:"اللاعكوسية وسلم الحرارة والإنتروبي",lec:"ملف الأسئلة 10",mins:90,
 explain:[
  {h:"الإنتروبي",p:r`خاصية ترمودينامية. لعملية عكوسة: $dS=\dfrac{\delta Q_{rev}}{T}$. متباينة كلاوزيوس: $\oint\dfrac{\delta Q}{T}\le0$. مبدأ زيادة الإنتروبي: $$\Delta S_{gen}=\Delta S_{sys}+\Delta S_{surr}\ge0$$ ($=0$ عكوس، $>0$ لا عكوس، $<0$ مستحيل).`},
  {h:"علاقات Tds وللغاز المثالي",p:r`$$T\,ds=du+P\,dv=dh-v\,dP$$ للغاز المثالي (حرارة نوعية ثابتة): $$s_2-s_1=C_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}=C_v\ln\frac{T_2}{T_1}+R\ln\frac{v_2}{v_1}$$ للسائل/الصلب: $s_2-s_1=c\ln\dfrac{T_2}{T_1}$. وللمادة النقية من الجداول.`},
  {h:"عملية ثابتة الإنتروبي (Isentropic)",p:r`عكوسة + أديباتية: $s_2=s_1$. للغاز المثالي: $$\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}},\qquad Pv^k=\text{const}$$ <b>الكفاءة الإيزنتروبية</b>: توربين $\eta_T=\dfrac{h_1-h_{2a}}{h_1-h_{2s}}$ ، ضاغط $\eta_C=\dfrac{h_{2s}-h_1}{h_{2a}-h_1}$.`,tip:"في مخططي T-s وh-s: العملية الإيزنتروبية خط عمودي. مساحة تحت منحنى T-s لعملية عكوسة = الحرارة."}
 ],
 summary:[r`$\Delta S_{gen}\ge0$ دائماً.`,r`غاز مثالي: $\Delta s=C_p\ln\dfrac{T_2}{T_1}-R\ln\dfrac{P_2}{P_1}$`,r`Isentropic: $\dfrac{T_2}{T_1}=\left(\dfrac{P_2}{P_1}\right)^{\frac{k-1}{k}}$`,"كفاءة التوربين = الشغل الفعلي ÷ الإيزنتروبي."],
 examples:[
  {title:"Entropy change of an ideal gas",src:"Standard pattern (Entropy)",problem:r`Two kilograms of air are heated at constant pressure from $300\,\text{K}$ to $600\,\text{K}$. Find the entropy change ($C_p=1.005\,\text{kJ/kg·K}$).`,
   steps:[["① System","closed، $P$ ثابت."],["④ Equation",r`$\Delta S=mC_p\ln\dfrac{T_2}{T_1}$`],["⑤ Numbers",r`$\Delta S=2\cdot1.005\cdot\ln2=1.393$`],["⑥ Answer",r`$\Delta S\approx1.39\,\text{kJ/K}$ (موجب لأن الحرارة تدخل)`]],answer:r`$\Delta S=1.39\,\text{kJ/K}$`},
  {title:"Turbine isentropic efficiency & entropy generation",src:"Standard pattern (Isentropic efficiency)",problem:r`Air expands in an adiabatic turbine from $1000\,\text{K}$ and $1000\,\text{kPa}$ to $100\,\text{kPa}$ with isentropic efficiency $85\%$. Find the actual exit temperature, the work, and the entropy generation per kg.`,
   steps:[["② ايزنتروبي",r`$T_{2s}=1000\left(\dfrac{100}{1000}\right)^{0.2857}=517.9\,\text{K}$`],["③ فعلي",r`$T_{2a}=T_1-\eta_T(T_1-T_{2s})=1000-0.85(482.1)=590.3\,\text{K}$`],["④ شغل",r`$w=C_p(T_1-T_{2a})=1.005(409.7)=411.8\,\text{kJ/kg}$`],["⑤ توليد",r`$s_{gen}=C_p\ln\dfrac{T_{2a}}{T_1}-R\ln\dfrac{P_2}{P_1}=1.005\ln0.5903+0.287\ln10=0.131\,\text{kJ/kg·K}$`]],answer:r`$T_{2a}=590.3\,\text{K},\;w=411.8\,\text{kJ/kg},\;s_{gen}=0.131\,\text{kJ/kg·K}$`},
  {title:"Irreversible heat transfer",src:"Standard pattern (Entropy generation)",problem:r`$100\,\text{kJ}$ of heat is transferred from a reservoir at $500\,\text{K}$ to a reservoir at $300\,\text{K}$. Find the entropy generation.`,
   steps:[["④ Equation",r`$S_{gen}=\dfrac{Q}{T_L}-\dfrac{Q}{T_H}$`],["⑤ Numbers",r`$\dfrac{100}{300}-\dfrac{100}{500}=0.333-0.2$`],["⑥ Answer",r`$S_{gen}=0.133\,\text{kJ/K}>0$ ⇒ ممكنة ولا عكوسة`]],answer:r`$S_{gen}=0.133\,\text{kJ/K}$`}
 ],
 practice:[
  {q:r`Air is compressed isentropically from $100\,\text{kPa},\,300\,\text{K}$ to $800\,\text{kPa}$. Find the final temperature.`,src:"Isentropic process",ans:r`$T_2=300\cdot8^{0.2857}=543.4\,\text{K}$`},
  {q:"Show that a process with a negative entropy generation violates the second law, and sketch a T-s diagram of an irreversible adiabatic expansion.",src:"Theory",ans:"راجع ملف الأسئلة رقم 10."},
  {q:r`Define the isentropic efficiency of a compressor and a turbine.`,src:"Definitions",ans:r`$\eta_T=\dfrac{h_1-h_{2a}}{h_1-h_{2s}}$ ؛ $\eta_C=\dfrac{h_{2s}-h_1}{h_{2a}-h_1}$`}
 ]},
{id:"t9",title:"Gas Mixtures",ar:"خلائط الغازات",lec:"Final scope (ليس بالميدتيرم)",mins:70,
 explain:[
  {h:"التركيب",p:r`<b>النسبة الكتلية</b> $mf_i=\dfrac{m_i}{m}$ ، <b>النسبة المولية</b> $y_i=\dfrac{N_i}{N}$ (مجموع كل منهما = 1).<br>الكتلة المولية للخليط: $M_{mix}=\dfrac{m}{N}=\sum y_iM_i$ ، وثابت الغاز $R_{mix}=\dfrac{\bar R}{M_{mix}}$.<br>التحويل: $y_i=\dfrac{mf_i/M_i}{\sum mf_j/M_j}$.`},
  {h:"قانونا دالتون وأماغات",p:r`• <b>Dalton</b> (ضغوط جزئية): $P_i=y_iP$ و $P=\sum P_i$<br>• <b>Amagat</b> (أحجام جزئية): $V_i=y_iV$<br>للخليط المثالي: $u_{mix}=\sum mf_i\,u_i$ ، $C_{v,mix}=\sum mf_i\,C_{v,i}$ ، $C_{p,mix}=\sum mf_i\,C_{p,i}$.`,tip:"قوانين الغاز بالخليط: PV = m R_mix T."}
 ],
 summary:[r`$y_i=\dfrac{N_i}{N}$ ، $mf_i=\dfrac{m_i}{m}$`,r`$M_{mix}=\sum y_iM_i$ ، $R_{mix}=\dfrac{\bar R}{M_{mix}}$`,r`Dalton: $P_i=y_iP$`],
 examples:[
  {title:"Mole fractions, molar mass and partial pressures",src:"Standard pattern (Gas mixtures)",problem:r`A mixture contains $2\,\text{kmol}$ of N₂ and $3\,\text{kmol}$ of O₂ at $200\,\text{kPa}$ and $300\,\text{K}$. Find the mole fractions, the molar mass, the mass fractions and the partial pressures.`,
   steps:[["② مولية",r`$N=5$ ⇒ $y_{N_2}=0.4$ ، $y_{O_2}=0.6$`],["③ كتلة مولية",r`$M_{mix}=0.4(28)+0.6(32)=30.4\,\text{kg/kmol}$`],["④ كتلية",r`$m_{N_2}=56,\;m_{O_2}=96\Rightarrow mf_{N_2}=0.368,\;mf_{O_2}=0.632$`],["⑤ ضغوط",r`$P_{N_2}=0.4\cdot200=80\,\text{kPa}$ ، $P_{O_2}=120\,\text{kPa}$`]],answer:r`$M=30.4,\;mf_{N_2}=0.368,\;P_{N_2}=80\,\text{kPa},\;P_{O_2}=120\,\text{kPa}$`},
  {title:"From mass fractions to R of the mixture",src:"Standard pattern (Gas mixtures)",problem:r`A mixture is $60\%$ N₂ and $40\%$ CO₂ by mass. Find the mole fractions, the molar mass and $R_{mix}$.`,
   steps:[["① أعداد مولات",r`لكل $1\,\text{kg}$: $N_{N_2}=\dfrac{0.6}{28}=0.02143$ ، $N_{CO_2}=\dfrac{0.4}{44}=0.00909$ ⇒ $N=0.03052$`],["② مولية",r`$y_{N_2}=0.702$ ، $y_{CO_2}=0.298$`],["③ M",r`$M_{mix}=\dfrac{1}{0.03052}=32.77\,\text{kg/kmol}$`],["④ R",r`$R_{mix}=\dfrac{8.314}{32.77}=0.2537\,\text{kJ/kg·K}$`]],answer:r`$y_{N_2}=0.702,\;y_{CO_2}=0.298,\;M=32.77,\;R_{mix}=0.2537$`}
 ],
 practice:[
  {q:"State Dalton's law of partial pressures and Amagat's law of partial volumes.",src:"Theory",ans:r`$P=\sum P_i$ with $P_i=y_iP$ ؛ $V=\sum V_i$ with $V_i=y_iV$`},
  {q:r`A mixture of $3\,\text{kg}$ N₂ and $5\,\text{kg}$ O₂ is at $150\,\text{kPa}$. Find the partial pressure of each gas.`,src:"Dalton",ans:r`$N_{N_2}=0.1071,\;N_{O_2}=0.1563\Rightarrow y_{N_2}=0.407$ ؛ $P_{N_2}\approx61\,\text{kPa}$ ، $P_{O_2}\approx89\,\text{kPa}$`}
 ]}
]);
})();
