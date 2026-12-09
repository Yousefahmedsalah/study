/* شرح elec (e6–e10) — طبقة جديدة */
(function(){
var r=String.raw;
window.XP("elec",[
{id:"e6",
 explain:[
  {h:r`Phasor: عجلة بتلف`,p:r`حجر مربوط بحبل، بتلفه. ظله على الحيط = sine.<br>بدل الظل، اكتب طول الحبل وزاويته.<br>$V_m\cos(\omega t+\theta)\ \leftrightarrow\ V_m\angle\theta$<br>$V_m\sin\omega t=V_m\cos(\omega t-90^\circ)$<br>Q3: $50\sin2t\to50\angle-90^\circ$ ، $12\cos(6t+10^\circ)\to12\angle10^\circ$<br>بالـ phasors: قوانين DC كلها بتشتغل.`,tip:r`sin = cos ناقص $90^\circ$. أول شي قبل أي حساب.`},
  {h:r`الـ impedance: كل عنصر إله Z`,p:r`R = رمل بالماسورة، بيخسّر.<br>L = عجلة تقيلة، بتأخّر.<br>C = بالون، بيسبق.<br>$Z_R=R$ ، $Z_L=j\omega L$ ، $Z_C=\dfrac{1}{j\omega C}=-\dfrac{j}{\omega C}$<br>Q3: 5 H عند $\omega=2$ → $j10$ ؛ عند $\omega=6$ → $j30\,\Omega$<br>$V=IZ$ ، series جمع، parallel $\dfrac{Z_1Z_2}{Z_1+Z_2}$`,tip:r`ω بتتغير → Z بتتغير. لكل مصدر Z جديدة.`},
  {h:r`Thevenin بالـ AC`,p:r`كل الكهف قدّام الحمل = خزان ($V_{oc}$) + ماسورة ($Z_{th}$).<br>1. شيل $Z_L$.<br>2. $Z_{th}$: voltage source → short، current source → open، اختزل.<br>3. $V_{oc}$: الجهد بين الطرفين بلا حمل.<br>4. Q2: $V_{oc}=(12-j4)-4=8-j4\,\mathrm{V}$ ، $Z_{th}=-j1+(1+j1)=1\,\Omega$`,tip:r`بالـ open circuit، مصدر التيار بيلف تياره بالـ loop اللي ضل.`},
  {h:r`Maximum Power Transfer`,p:r`حتى تشرب أكتر ماي، الماسورة لازم تمشي مع الخزان.<br>المقاومة نفسها، والعجلة بتلغي البالون.<br>1. $Z_L=Z_{th}^*$ (conjugate: اقلب إشارة j).<br>2. Q1: $Z_{th}=2-j1$ → $Z_L=2+j1\,\Omega$<br>3. $P_{max}=\dfrac{|V_{oc}|^2}{8R_{th}}$ (amplitude) ، $P_{max}=\dfrac{|V_{oc}|^2}{4R_{th}}$ (rms)<br>4. Q1: $\dfrac{14.42^2}{16}=13\,\mathrm{W}$ ؛ Q2: $\dfrac{64+16}{8}=10\,\mathrm{W}$`,tip:r`8 ولا 4؟ شوف إذا الـ phasor amplitude ولا rms.`},
  {h:r`مصدرين بترددين مختلفين`,p:r`طبلين بإيقاعين مختلفين. ما بتقدر تجمعهم كأنهم واحد.<br>1. ω مختلفة → superposition إجباري.<br>2. كل مصدر لحاله، بـ ω تبعه، والتاني مطفي.<br>3. حل بالـ phasors، ارجع لـ time domain.<br>4. اجمع بالـ time domain بس.`,tip:r`ممنوع تجمع phasors بترددات مختلفة.`},
  {h:r`Q3 بالأرقام`,p:r`1. $v_s$ لحاله ($\omega=2$): $V_{x1}=50\angle-90^\circ\cdot\dfrac{16}{36+j10}=21.41\angle-105.5^\circ$<br>2. $i_s$ لحاله ($\omega=6$): $Z=16\parallel(20+j30)=12.3\angle16.5^\circ\,\Omega$<br>3. $V_{x2}=12\angle10^\circ\times Z=147.7\angle26.5^\circ$<br>4. $v_x=21.41\cos(2t-105.5^\circ)+147.7\cos(6t+26.5^\circ)\,\mathrm{V}$`,tip:r`voltage divider: $V_x=V_s\dfrac{Z_x}{Z_{total}}$.`},
  {h:r`ربط بالأسئلة + فخاخ`,p:r`1. Q1, Q2 → سلايد 2، 3، 4<br>2. Q3 → سلايد 1، 2، 5، 6<br>3. فخ: $Z_L=Z_{th}$ بدل $Z_{th}^*$.<br>4. فخ: نفس ω للمصدرين بـ Q3.`,tip:r`$P_{max}$ بيعتمد على $R_{th}$ بس، مش على $X_{th}$.`}
 ],
 summary:[
  r`$Z_L=j\omega L$ ، $Z_C=\dfrac{-j}{\omega C}$`,
  r`$\sin\omega t=\cos(\omega t-90^\circ)$`,
  r`Max power: $Z_L=Z_{th}^*$`,
  r`$P_{max}=\dfrac{|V_{oc}|^2}{8R_{th}}$ (amplitude) $=\dfrac{|V_{rms}|^2}{4R_{th}}$`,
  r`ترددات مختلفة → superposition والجمع بالـ time domain.`
 ]},
{id:"e7",
 explain:[
  {h:r`الدائرة المغناطيسية = دائرة ماي`,p:r`الملف = مضخة (mmf = $NI$). الحديد = ماسورة عريضة.<br>الـ air gap = ماسورة ضيقة. الفيض Φ = الماي.<br>1. $\mathcal F=NI$ (A·t) ؛ $NI=H_il_i+H_gl_g$<br>2. $H=\dfrac{B}{\mu_0\mu_r}$ بالحديد ، $H=\dfrac{B}{\mu_0}$ بالـ gap<br>3. Φ نفسه بالحديد والـ gap (no fringing) → B نفسها.<br>4. $B=\dfrac{\mu_0NI}{l_g+l_i/\mu_r}$`,tip:r`gap صغير (mm) بس "أصعب" من الحديد كله، لأن $\mu_r=400$.`},
  {h:r`Q5 و Q6 بالأرقام + M`,p:r`1. Q5: $l_i=50-0.1=49.9\,\mathrm{cm}$ ، $B=\dfrac{4\pi\times10^{-7}\cdot300\cdot1}{0.001+0.499/400}=0.168\,\mathrm{T}$<br>2. $H_{iron}=\dfrac{B}{\mu_0\mu_r}=334\,\mathrm{A/m}$<br>3. $M=(\mu_r-1)H=1.33\times10^5\,\mathrm{A/m}$<br>4. Q6/Q8: $B=\dfrac{4\pi\times10^{-7}\cdot300\cdot2}{0.002+0.5/400}=0.232\,\mathrm{T}$`,tip:r`كل الأطوال بالمتر: 0.1 cm = 0.001 m ، 2 mm = 0.002 m.`},
  {h:r`L والطاقة والـ coenergy`,p:r`الطاقة مخزنة بالـ gap متل ماي محبوس ورا سد ضيق.<br>1. $\lambda=N\Phi=Li$ ، $L=\dfrac{\mu_0AN^2}{l_g+l_i/\mu_r}$<br>2. $W=\tfrac12\lambda i=\tfrac12Li^2=\dfrac{\lambda^2}{2L}$<br>3. Linear system: $W'=W$<br>4. Energy density: $w=\dfrac{B^2}{2\mu_0}$ (gap) ؛ بالحديد أصغر بـ $\mu_r$.<br>5. Q6: $\dfrac{0.232^2}{2\mu_0}=21.4\,\mathrm{kJ/m^3}$ ؛ A مش معطاة → $W=69.6A$ J`,tip:r`إذا A مش معطاة، اكتب الجواب كـ (رقم × A). لا تخترع A.`},
  {h:r`القوة $F(x)$ و Quality factor`,p:r`مغناطيس بيشد الباب ليسكّره. كل ما قرب، شدّ أقوى.<br>1. $F=\tfrac12i^2\dfrac{dL}{dx}$<br>2. $F=-\dfrac{i^2\mu_0AN^2}{2(x+l/\mu_r)^2}$<br>3. Q6 ($i=2$): $F=-\dfrac{0.226A}{(x+1.25\times10^{-3})^2}\,\mathrm{N}$<br>4. Comment: سالب = attraction، بيسكّر الـ gap. $\propto1/\mathrm{gap}^2$.<br>5. Q8: $Q=\dfrac{\omega L}{R}$ ، $L=34.8A$ H → $Q=10.9\times10^3A$ (50 Hz)`,tip:r`أكبر قوة لما الـ armature قرّب يسكّر.`},
  {h:r`حركة سريعة ولا بطيئة`,p:r`سريع = λ ثابت (الماي ما بيتغير). بطيء = i ثابت (المضخة بتلحق).<br>1. Fast: λ ثابت. $W=\dfrac{\lambda^2}{2L}$، L بتزيد → W بتنقص (Q1 = A).<br>2. Slow: i ثابت. Work = $\Delta W'=\tfrac12i(\lambda_2-\lambda_1)$<br>3. Q7(a): $\Phi=1.1\times0.003=3.3\,\mathrm{mWb}$ ، $\lambda=0.99$ ، $i=27\,\mathrm{A}$ ، $W=13.36\,\mathrm{J}$<br>4. Q7(c): $x=0$ → $\lambda=7.33$ ، Work $=\tfrac12\cdot27\cdot6.34=85.5\,\mathrm{J}$<br>5. $85.5/3.6\times10^6=2.4\times10^{-5}\,\mathrm{kWh}$`,tip:r`Q7: الـ PDF حسب gap مزدوج (2 × 4 mm). شوف شو المحاضرة بتعتمد.`},
  {h:r`معادلات الحركة + L(x)`,p:r`حبلين مربوطين: كهربا وحركة. شدّ واحد، التاني بيتحرك.<br>1. Electrical: $v=Ri+\dfrac{d\lambda}{dt}$ ، $\lambda=L(x)\,i$ (Faraday + KVL)<br>2. Mechanical: $M\ddot x+B\dot x+k(x-x_0)=f_{fld}-F_{load}$ (Newton)<br>3. Nature: nonlinear و coupled ($L(x)$، $f\propto i^2$).<br>4. $L(x)=\dfrac{\mu_0AN^2}{2x+l/\mu_r}$: hyperbola، أكبر شي عند $x=0$.<br>5. Q7: $L=0.0367\,\mathrm{H}$ (4 mm) → $0.271\,\mathrm{H}$ (مسكّر)`,tip:r`رسم L: مش خط مستقيم. بينزل بسرعة ويقرّب للصفر.`},
  {h:r`المقالي`,p:r`حجر بيكره المغناطيس شوي: بيتنفّر، ما فيه dipoles دائمة.<br>1. Diamagnetic: $\mu_r$ أقل من 1 بشوي، susceptibility سالبة وصغيرة.<br>والتمغنط بيختفي لما يروح المجال. أمثلة: Cu, Ag, Au, Bi, water.<br>3. Stored energy: input = output + stored + losses ؛ $W=\int\dfrac{B^2}{2\mu}dV$، معظمها بالـ gap.<br>4. Transformer losses: core = hysteresis ($\propto fB^{1.6}$) + eddy ($\propto f^2B^2$)، ثابتة مع الحمل.<br>5. Copper $I^2R$ $\propto$ load² ؛ $\eta_{max}$ لما copper = core.`,tip:r`بالمقالي اكتب نقاط قصيرة + معادلة وحدة لكل نقطة.`},
  {h:r`ربط بالأسئلة`,p:r`1. Q1, Q2 (MCQ) → سلايد 5، 6<br>2. Q3, Q4 (مقالي) → سلايد 3، 7<br>3. Q5, Q6, Q8 → سلايد 1، 2، 3، 4<br>4. Q7 → سلايد 1، 3، 5، 6`,tip:r`نفس الأرقام بتتكرر (50 cm، 300 turns، $\mu_r=400$). احفظ الطريقة مرة.`}
 ],
 summary:[
  r`$NI=H_il_i+H_gl_g$ ، $B=\dfrac{\mu_0NI}{l_g+l_i/\mu_r}$`,
  r`$M=(\mu_r-1)H$ ، $L=\dfrac{\mu_0AN^2}{l_g+l_i/\mu_r}$`,
  r`$W=\tfrac12\lambda i=\tfrac12Li^2$ ، density $\dfrac{B^2}{2\mu_0}$`,
  r`$F=\tfrac12i^2\dfrac{dL}{dx}$ سالبة = attraction`,
  r`Fast: λ ثابت ؛ Slow: i ثابت، Work = $\tfrac12i\Delta\lambda$`,
  r`$1\,\mathrm{kWh}=3.6\times10^6\,\mathrm{J}$`
 ]},
{id:"e8",
 explain:[
  {h:r`المحول: نهرين بينهم دولاب`,p:r`حبل ملفوف على عصا (primary) بيهزّ العصا.<br>العصا = الحديد، الهز = الفيض، وحبل تاني (secondary) بيتهزّ.<br>1. $a=\dfrac{N_1}{N_2}=\dfrac{V_1}{V_2}=\dfrac{I_2}{I_1}$<br>2. Rated current: $I_1=\dfrac{S}{V_1}$ (Q4: $\dfrac{10000}{2000}=5\,\mathrm{A}$)<br>3. Referred to HV: $Z'=a^2Z$ ، $R_2=\dfrac{R_2'}{a^2}$<br>4. $e=-N\dfrac{d\phi}{dt}$ → E lags Φ by $90^\circ$ (Q1).`,tip:r`بالـ MCQ: emf "lags" مش "leads". السالب بقانون Faraday هو السبب.`},
  {h:r`الخسائر: نوعين`,p:r`core = ضريبة ثابتة لأنك فاتح المحل. copper = بتزيد مع الزباين.<br>1. Core (iron): بتعتمد على V و f بس. ثابتة مع الحمل (Q2، Q6).<br>2. Hysteresis: $P_h=k_hfB_m^{1.6}$<br>3. Eddy: $P_e=k_ef^2B_m^2$<br>4. Copper: $P_{cu}=x^2P_{cu,FL}$ ($x$ = جزء الحمل)<br>5. No-load input = core loss (Q4: 125 W). $P_i=\dfrac{V^2}{R_c}$ (Q9).`,tip:r`الحمل زاد أو نقص؟ iron losses ما بتتحرك.`},
  {h:r`تغيير V و f: أسئلة النِسَب`,p:r`1. $B_m\propto\dfrac{V}{f}$<br>2. Q3: V/f ثابت (4 V/Hz) → $P_h\propto f$: 0.8 (−20 %) ؛ $P_e\propto f^2$: 0.64 (−36 %)<br>3. Q5: $P_h\propto V^{1.6}f^{-0.6}$ → 407.3 W ؛ $P_e\propto V^2$ → 131.2 W ؛ مجموع ≈ 538.4 W<br>4. Q10 (B ثابتة): $\dfrac{P}{f}=A+Bf$ → $1.3=A+40B$ ، $1.5=A+60B$<br>5. $B=0.01$ ، $A=0.9$ → عند 50 Hz: $P_h=45$ ، $P_e=25\,\mathrm{W}$`,tip:r`eddy بثبات V ما بتتأثر بـ f: $P_e\propto f^2B^2\propto V^2$.`},
  {h:r`الـ equivalent circuit referred to HV`,p:r`1. Series: $R_{eq}+jX_{eq}$ (copper + leakage).<br>2. Shunt: $R_c$ || $jX_m$ (core + magnetizing).<br>3. $R_{eq1}=\dfrac{P_{cu,FL}}{I_1^2}$ (Q8: $\dfrac{480}{15^2}=2.13\,\Omega$)<br>4. $R_1=R_2'=\dfrac{R_{eq1}}{2}=1.07$ ؛ $R_2=\dfrac{1.07}{100}=0.0107\,\Omega$`,tip:r`$a^2$ مش $a$: $a=10$ → قسمة على 100.`},
  {h:r`الكفاءة و $\eta_{max}$`,p:r`1. $\eta=\dfrac{xS\cos\phi}{xS\cos\phi+P_i+x^2P_{cu,FL}}$<br>2. $\eta_{max}$ لما $P_{cu}=P_i$ → $x=\sqrt{P_i/P_{cu,FL}}$<br>3. Q4: $I_1^2\cdot2=125$ → $I_1=7.91\,\mathrm{A}$ → 15.8 kVA ، $\eta=98.4\,\%$<br>4. Q8: $\dfrac{15000}{15000+120+360}=96.9\,\%$<br>5. Q9: $\dfrac{1555}{1555+75+77.4}=91.1\,\%$ ؛ $x=\sqrt{77.4/75}=1.016$ → 2.24 kVA`,tip:r`بـ $\eta_{max}$ الـ copper و core متساويين، فالخسائر $=2P_i$.`},
  {h:r`Voltage Regulation`,p:r`الماي بيخسر ضغط بالماسورة. كم لازم ترفع الخزان لتوصل نفس الضغط للبيت؟<br>1. $V_1=V_2'+I_1(R_{eq}+jX_{eq})$ ، $I_1$ بزاوية $-\phi$ (lagging).<br>2. $VR=\dfrac{|V_1|-V_2'}{V_2'}$<br>3. Q4: $(4-j3)(2+j4)=20+j10$ → $|V_1|=2020$ → 1 %<br>4. Q9: $(3.54-j3.54)(3+j4)$ → $|V_1|=464.8$ → 5.6 %<br>5. تقريب: $VR\approx\dfrac{I(R\cos\phi+X\sin\phi)}{V}$`,tip:r`Q8 بالتقريب 0.8 %، بالـ phasor الكامل ≈ 1.4 %. اكتب الطريقة اللي بتستعملها.`},
  {h:r`مقالي Q7`,p:r`تلت ناس حوالين نار، كل واحد بيدفش بدوره → النار بتلف.<br>1. RMF: 3 windings $120^\circ$ بالمكان + 3 currents $120^\circ$ بالزمن.<br>2. المجموع: مقدار ثابت $1.5\Phi_m$ بيلف بـ $n_s=\dfrac{120f}{P}$.<br>3. الدوار بيقطع المجال → emf → تيار → torque.<br>4. عكس فازتين → عكس الاتجاه.<br>5. Losses: core ثابتة، copper $\propto$ load²، $\eta_{max}$ لما يتساووا.`},
  {h:r`ربط بالأسئلة`,p:r`1. Q1 → سلايد 1 ؛ Q2, Q6 → سلايد 2<br>2. Q3, Q5, Q10 → سلايد 3<br>3. Q4, Q8, Q9 → سلايد 4، 5، 6<br>4. Q7 → سلايد 7`,tip:r`I الـ HV: $S/V_{HV}$. لا تخلط مع تيار الـ LV.`}
 ],
 summary:[
  r`$a=\dfrac{N_1}{N_2}=\dfrac{V_1}{V_2}=\dfrac{I_2}{I_1}$ ، $Z'=a^2Z$`,
  r`Core ثابتة: $P_h\propto fB_m^{1.6}$ ، $P_e\propto f^2B_m^2$ ، $B_m\propto V/f$`,
  r`Copper $=x^2P_{cu,FL}$`,
  r`$\eta_{max}$: $P_{cu}=P_i$ ، $x=\sqrt{P_i/P_{cu,FL}}$`,
  r`$V_1=V_2'+I_1Z_{eq}$ ، $VR=\dfrac{|V_1|-V_2'}{V_2'}$`
 ]},
{id:"e9",
 explain:[
  {h:r`الفكرة: back emf`,p:r`بتركض عكس الريح. كل ما أسرع، الريح بتدفشك أقوى.<br>المحرك بيلف → بيطلّع جهد عكسي ($E_a$) ضد المصدر.<br>1. Motor: $V=E_a+I_aR_a$<br>2. $E_a=K_e\,\omega$ (فيض ثابت)<br>3. $\omega=\dfrac{2\pi N}{60}$<br>4. أسرع → $E_a$ أكبر → $I_a$ أصغر.`,tip:r`$I_aR_a$ صغير. $E_a$ قريب من V دايمًا بالمحرك.`},
  {h:r`Q1(i): $K_e$`,p:r`1. $I_a=\dfrac{P}{V}=\dfrac{7800}{240}=32.5\,\mathrm{A}$<br>2. $E_a=240-32.5\times0.221=232.8\,\mathrm{V}$<br>3. $\omega=\dfrac{2\pi\times1000}{60}=104.7\,\mathrm{rad/s}$<br>4. $K_e=\dfrac{232.8}{104.7}=2.22\,\mathrm{V\cdot s/rad}$ $(=0.233\,\mathrm{V/rpm})$`,tip:r`50 HP رقم الـ rating بس. القدرة المسحوبة 7800 W هي اللي بتستعملها.`},
  {h:r`Q1(ii): السرعة الجديدة`,p:r`نفس الحجر (القدرة)، بس بإيد أضعف (V أقل) → لازم تشد أكتر (I أكبر).<br>1. $V=0.8\times240=192\,\mathrm{V}$<br>2. نفس القدرة: $I_a=\dfrac{7800}{192}=40.6\,\mathrm{A}$<br>3. $E_a=192-40.6\times0.221=183.0\,\mathrm{V}$<br>4. $\omega=\dfrac{183.0}{2.22}=82.3\,\mathrm{rad/s}$ → $N\approx786\,\mathrm{rpm}$<br>5. أو بالنسبة: $\dfrac{N_2}{N_1}=\dfrac{E_{a2}}{E_{a1}}$ (فيض ثابت)`,tip:r`$K_e$ ما بتتغير لأن الـ field منفصل.`},
  {h:r`Excitation وأنواعه`,p:r`excitation = نفخ النار حتى يصير في فيض.<br>نفّاخ من برّا (separately) ولا من نفس النار (shunt).<br>1. Excitation = production of the main flux (Q6).<br>2. Separately excited: field من مصدر مستقل.<br>3. فـ $I_f$ مش مرتبط بـ $E_a$، وما بيحتاج residual magnetism (Q3: B غلط).<br>4. $I_f$ ثابت → $E=K\phi\omega$ خطي مع السرعة.`,tip:r`residual magnetism بس للـ self-excited.`},
  {h:r`Shunt (self-excited)`,p:r`نار بتنفخ حالها: شرارة صغيرة (residual) بتعطي هوا، الهوا بيكبّر النار.<br>1. Field على الـ terminals: $I_f=\dfrac{V_t}{R_f}$<br>2. $V_t$ بيعتمد على $E$ → $I_f$ بيعتمد على E (Q5: A غلط).<br>3. φ بيتغير مع السرعة + saturation → E nonlinear (Q2).<br>4. لازم residual magnetism ليبني جهد.<br>5. Q4: field مربوط غلط → فيضه ضد الـ residual → الجهد صفر. اعكس توصيل الـ field.`,tip:r`الجهد كان 10 V ونزل صفر = اتجاه، مش مقاومة عالية.`},
  {h:r`فخاخ`,p:r`1. Motor: $V=E_a+I_aR_a$ ؛ Generator: $E_a=V+I_aR_a$<br>2. rpm ↔ rad/s: $\omega=2\pi N/60$<br>3. وحدات $K_e$: V·s/rad ولا V/rpm. اكتبها.<br>4. "NOT correct" بالـ MCQ: دوّر على الجملة الغلط.`,tip:r`اقرأ "NOT" مرتين.`},
  {h:r`ربط بالأسئلة`,p:r`1. Q1 → سلايد 1، 2، 3<br>2. Q3, Q6 → سلايد 4<br>3. Q2, Q4, Q5 → سلايد 5`,tip:r`Q1 اتسأل 3 مرات. احفظ خطواته.`}
 ],
 summary:[
  r`Motor: $V=E_a+I_aR_a$ ، $E_a=K_e\omega$`,
  r`$I_a=P/V$ ، $\omega=\dfrac{2\pi N}{60}$`,
  r`Excitation = production of main flux.`,
  r`Separately: $I_f$ مستقل، خطي، بلا residual.`,
  r`Shunt: $I_f=V_t/R_f$، nonlinear، لازم residual وتوصيل field صحيح.`
 ]},
{id:"e10",
 explain:[
  {h:r`Rotating Magnetic Field`,p:r`تلت رجال حوالين نار، كل واحد بيدفش بدوره → دوامة بتلف.<br>ورقة بالنص بتلحق الدوامة، بس ما بتوصل سرعتها أبدًا.<br>1. 3 فازات $120^\circ$ → مجال بيلف بسرعة ثابتة.<br>2. $n_s=\dfrac{120f}{P}$<br>3. الدوار بيلحق المجال، أبطأ منه شوي.<br>4. المجال بيلف من أول لحظة → self-starting (Q4 True، Q5 False).`,tip:r`single-phase مش self-starting. 3-phase: آه.`},
  {h:r`Slip وتردد الدوار`,p:r`انت بتركض ورا الدوامة. الفرق بين سرعتك وسرعتها = slip.<br>1. $s=\dfrac{n_s-n}{n_s}$<br>2. $n=(1-s)\,n_s$<br>3. $f_r=s\,f$<br>4. Q1: $0.02\times50=1\,\mathrm{Hz}$`,tip:r`50 Hz = تردد الـ stator. الدوار شايف بس الفرق.`},
  {h:r`Star و Delta والقدرة`,p:r`1. Y: $V_L=\sqrt3V_p$ ، $I_L=I_p$<br>2. Δ: $V_L=V_p$ ، $I_L=\sqrt3I_p$<br>3. $P_{in}=\sqrt3V_LI_L\cos\phi$ (نفس القانون للاتنين)<br>4. $\sqrt3\times480\times60\times0.85=42.4\,\mathrm{kW}$<br>5. Q2 (Y): $I_L=I_p=60\,\mathrm{A}$ ، $V_p=\dfrac{480}{\sqrt3}=277\,\mathrm{V}$`,tip:r`3-phase balanced: مجموع القدرات اللحظية ثابت $=3V_pI_p\cos\phi$ (Q3 True).`},
  {h:r`Power flow: شلال بدرجات`,p:r`ماي نازل شلال. كل درجة بتسرّب شوي.<br>1. $P_{in}$ − ($P_{scl}+P_{core}$) = $P_{ag}$<br>2. $P_{ag}$ − $P_{rcl}$ = $P_{conv}$<br>3. $P_{conv}$ − $P_{mech}$ = $P_{out}$<br>4. $P_{rcl}=s\,P_{ag}$ ، $P_{conv}=(1-s)P_{ag}$<br>5. $\eta=\dfrac{P_{out}}{P_{in}}$`,tip:r`الـ core loss بتنطرح قبل الـ air gap.`},
  {h:r`Q2 بالأرقام`,p:r`1. $P_{ag}=42.4-2-1.8=38.6\,\mathrm{kW}$<br>2. $P_{conv}=38.6-0.7=37.9$ ، $P_{out}=37.9-0.6=37.3\,\mathrm{kW}$ (= 50 HP)<br>3. $s=\dfrac{0.7}{38.6}=0.0181$<br>4. $n_s=\dfrac{120\times50}{4}=1500$ ، $n=1473\,\mathrm{rpm}$<br>5. $\eta=\dfrac{37.3}{42.4}=88\,\%$`,tip:r`f مش معطاة بالسؤال. الحل افترض 50 Hz (60 Hz → 1800 و 1767 rpm). اكتب افتراضك.`},
  {h:r`Q6: Delta + Torque`,p:r`1. Delta: $P_{in}$ نفسها 42.4 kW (القانون بالـ line values).<br>2. باقي الشلال نفسه → $n=1473\,\mathrm{rpm}$ ، $\eta=88\,\%$<br>3. $\omega_m=\dfrac{2\pi\times1473}{60}=154.2\,\mathrm{rad/s}$<br>4. $T_{shaft}=\dfrac{P_{out}}{\omega_m}=\dfrac{37300}{154.2}=242\,\mathrm{N\cdot m}$`,tip:r`shaft torque بـ $P_{out}$ و ω الدوار، مش $n_s$.`},
  {h:r`فخاخ`,p:r`1. P = عدد الأقطاب (4)، مش الأزواج.<br>2. $s$ من $P_{rcl}/P_{ag}$، مش من $P_{in}$.<br>3. rpm → rad/s قبل العزم.<br>4. Δ: تيار الفاز $=I_L/\sqrt3$.`,tip:r`T/F بنفس المعنى بصيغة نفي (Q4 و Q5): اقرأ "not".`},
  {h:r`ربط بالأسئلة`,p:r`1. Q1 → سلايد 2<br>2. Q2 → سلايد 2، 3، 4، 5<br>3. Q6 → سلايد 3، 4، 6<br>4. Q3 → سلايد 3 ؛ Q4, Q5 → سلايد 1`,tip:r`Q1 اتسأل 4 مرات: $f_r=sf$ لازم تكون بإيدك.`}
 ],
 summary:[
  r`$n_s=\dfrac{120f}{P}$ ، $s=\dfrac{n_s-n}{n_s}$ ، $f_r=sf$`,
  r`$P_{in}=\sqrt3V_LI_L\cos\phi$`,
  r`$P_{ag}=P_{in}-P_{scl}-P_{core}$ ، $P_{rcl}=sP_{ag}$ ، $P_{conv}=(1-s)P_{ag}$`,
  r`$P_{out}=P_{conv}-P_{mech}$ ، $\eta=P_{out}/P_{in}$`,
  r`$T=\dfrac{P_{out}}{\omega_m}$`,
  r`3-phase IM = self-starting.`
 ]}
]);
})();
