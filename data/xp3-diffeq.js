/* شرح d1 إلى d8 وd11 إلى d14 بالطريقة الجديدة. المصدر: فاينالات وميدترمز PHM213s UG2023 (Fall 2024 وSpring 2025 وFall 2025 وSpring 2026). تم تخطي d9 وd10 لعدم وجود أسئلة امتحان عليهم */
(function(){
var r=String.raw;
window.XP("diffeq",[

{id:"d1",
 explain:[
  {h:r`الفكرة: نوعين بيتكرروا`,
   p:r`معادلات الدرجة الأولى بتطلع بالامتحان بنوعين: منفصلة (separable) ومتجانسة (homogeneous).<br>ظهر في: $\mathrm{S26\ Q1b}$ (منفصلة) و$\mathrm{S25\ Q2i}$ و$\mathrm{F25\ Q1i}$ (متجانسة).<br>بالعربي: أول سؤال تسأله: هل أقدر أفصل $x$ عن $y$؟ وإذا لا، هل المعادلة بتعتمد على $y/x$ بس؟`,
   tip:r`المنفصلة أسهل، فجرّبها أول وبعدين جرّب التجانس.`},

  {h:r`المعادلة المنفصلة`,
   p:r`القانون بيحل المعادلة لما كل متغير يقدر ينفصل مع تفاضله.<br>$$f(y)\,dy=g(x)\,dx\ \Rightarrow\ \int f(y)\,dy=\int g(x)\,dx+C$$<br>• $f(y)$ = حدود فيها $y$ بس.<br>• $g(x)$ = حدود فيها $x$ بس.<br>• $C$ = ثابت التكامل، بنكتبه مرة وحدة.<br>بالعربي: رتّب $y$ مع $dy$ والـ$x$ مع $dx$، وبعدين كامل الطرفين.`,
   tip:r`إذا ظهر تعبير مثل $1+x^2+y^2+x^2y^2$ حلّله لعوامل أول.`},

  {h:r`مثال $\mathrm{S26\ Q1b}$`,
   p:r`$1+x^2+y^2+x^2y^2+xy\,y'=0$<br>التحليل: $(1+x^2)(1+y^2)=1+x^2+y^2+x^2y^2$.<br>$$\dfrac{y\,dy}{1+y^2}=-\dfrac{1+x^2}{x}\,dx$$<br>$$\tfrac12\ln(1+y^2)=-\ln x-\tfrac{x^2}{2}+c$$<br>$$x^2(1+y^2)=C\,e^{-x^2}$$`,
   tip:r`الجواب النهائي بتكتبه بلا لوغاريتم بعد ما تجمع الثوابت في $C$.`},

  {h:r`المعادلة المتجانسة`,
   p:r`القانون بيحل المعادلة اللي بتعتمد على النسبة $y/x$ بس.<br>$$y'=F\!\left(\dfrac{y}{x}\right),\quad y=vx\ \Rightarrow\ x\,v'=F(v)-v$$<br>• $v$ = متغير جديد يساوي $y/x$.<br>• $v'$ = $dv/dx$.<br>بالعربي: عوّض $y=vx$، فبتصير المعادلة منفصلة بـ$v$ و$x$.`,
   tip:r`لازم تتأكد إن كل الحدود من نفس الدرجة قبل ما تعوّض.`},

  {h:r`مثال $\mathrm{S25\ Q2i}$`,
   p:r`$x\,y'=y+x\cos^2(y/x)$<br>نقسم على $x$: $y'=\dfrac{y}{x}+\cos^2\dfrac{y}{x}$.<br>نعوّض $y=vx$: $x\,v'=\cos^2 v$.<br>$$\sec^2 v\,dv=\dfrac{dx}{x}\ \Rightarrow\ \tan v=\ln x+C$$<br>$$\tan\dfrac{y}{x}=\ln x+C$$`,
   tip:r`$\int\sec^2 v\,dv=\tan v$، وهاد التكامل المتوقع.`},

  {h:r`مثال $\mathrm{F25\ Q1i}$`,
   p:r`$(x^2-y^2)\,dx+2xy\,dy=0$<br>$y'=\dfrac{y^2-x^2}{2xy}$، نعوّض $y=vx$: $x\,v'=-\dfrac{1+v^2}{2v}$.<br>$$\dfrac{2v\,dv}{1+v^2}=-\dfrac{dx}{x}\ \Rightarrow\ (1+v^2)\,x=C$$<br>$$x^2+y^2=C\,x$$`,
   tip:r`المعادلة هاي بتنحل كمان بعامل تكامل $1/x^2$ (انظر d3).`}
 ],
 summary:[
  r`$f(y)\,dy=g(x)\,dx$<br>منفصلة: كامل الطرفين.`,
  r`$y=vx\Rightarrow x\,v'=F(v)-v$<br>متجانسة: صارت منفصلة بـ$v$.`,
  r`$x^2(1+y^2)=Ce^{-x^2}$ و$\tan(y/x)=\ln x+C$<br>جوابين امتحان.`
 ]},

{id:"d2",
 explain:[
  {h:r`الفكرة: المعادلة الخطية`,
   p:r`المعادلة الخطية (linear) من الدرجة الأولى طلعت بسؤال الطرق العددية والحل الدقيق سوا.<br>ظهر في: $\mathrm{F24\ Q3a}$ و$\mathrm{S25\ Q1}$ (نفس المعادلة) و$\mathrm{S26\ Q2b}$ (بعد تعويض).<br>بالعربي: الحل الدقيق بنحتاجه عشان نقارنه بنتيجة Euler وRunge-Kutta.`,
   tip:r`حل الخطية هو اللي بيعطي القيمة الصحيحة للمقارنة بسؤال الطرق العددية.`},

  {h:r`القانون: العامل المكامِل`,
   p:r`القانون بيحل المعادلة الخطية بضرب الطرفين بعامل.<br>$$y'+P(x)\,y=Q(x),\qquad \mu=e^{\int P\,dx}$$<br>$$\mu\,y=\int \mu\,Q\,dx+C$$<br>• $P(x)$ = معامل $y$، و$Q(x)$ = الطرف الأيمن.<br>• $\mu$ = العامل المكامِل (integrating factor).<br>بالعربي: ضربنا بـ$\mu$ فصار الطرف الأيسر مشتقة $\mu y$.`,
   tip:r`المعادلة لازم تكون $y'$ معامله 1 قبل ما تقرأ $P$.`},

  {h:r`مثال $\mathrm{F24\ Q3a}$ و$\mathrm{S25\ Q1}$`,
   p:r`$y'+y\tan x=\sec x,\quad y(0)=1$<br>$\mu=e^{\int\tan x\,dx}=\sec x$.<br>$$(y\sec x)'=\sec^2x\ \Rightarrow\ y\sec x=\tan x+C$$<br>$$y=\sin x+C\cos x$$<br>الشرط: $y(0)=C=1$، فـ$y=\sin x+\cos x$.<br>$$y(0.5)=\sin 0.5+\cos 0.5=1.3570$$`,
   tip:r`هاي القيمة 1.3570 هي اللي بتقارن فيها Euler وRunge-Kutta بـ d13.`},

  {h:r`مثال: تعويض $u=y^4$ ($\mathrm{S26\ Q2b}$)`,
   p:r`$(x^3+y^4)\,dx+8xy^3\,dy=0$<br>نعوّض $u=y^4$، فـ$du=4y^3\,dy$.<br>$$u'+\dfrac{u}{2x}=-\dfrac{x^2}{2}\ \Rightarrow\ \mu=\sqrt{x}$$<br>$$u\sqrt{x}=-\dfrac{x^{7/2}}{7}+C$$<br>$$y^4=\dfrac{C}{\sqrt{x}}-\dfrac{x^3}{7}$$`,
   tip:r`الحيلة: لما تلاقي $y^3dy$ جرّب $u=y^4$.`},

  {h:r`معادلة برنولي`,
   p:r`معادلة برنولي (Bernoulli) ما ظهرت بأسئلة مباشرة، بس نفس فكرة التعويض.<br>$$y'+P\,y=Q\,y^n,\qquad u=y^{1-n}\ \Rightarrow\ u'+(1-n)P\,u=(1-n)Q$$<br>• $n$ = قوة $y$ بالطرف الأيمن.<br>بالعربي: التعويض بيرجعها خطية، وبعدين بتحل بالعامل المكامِل.`,
   tip:r`ما ظهرت مباشرة بالامتحانات، فاحفظ القانون بس.`}
 ],
 summary:[
  r`$\mu=e^{\int P\,dx},\ \ \mu y=\int\mu Q\,dx+C$<br>الحل الخطي.`,
  r`$y=\sin x+\cos x,\ y(0.5)=1.3570$<br>الحل الدقيق للمقارنة.`,
  r`$u=y^4$ بسؤال $\mathrm{S26\ Q2b}$<br>صارت خطية.`
 ]},

{id:"d3",
 explain:[
  {h:r`الفكرة: التامة وعامل التكامل`,
   p:r`ظهر في: $\mathrm{F24\ mid\ Q2}$ (تامة) و$\mathrm{F24\ mid\ Q4}$ و$\mathrm{S25\ mid\ Q2}$ (عامل تكامل).<br>بالعربي: معادلة $M\,dx+N\,dy=0$، اختبرها أول، وإذا ما كانت تامة دوّر على عامل بيخليها تامة.<br>أسئلة $\mathrm{F25\ mid}$ (a–d) ما قدرت أقرأها من الـPDF، فما بكتب حلها.`,
   tip:r`مصدر $\mathrm{F25\ mid}$ غير واضح، فراجعه من ورقة الامتحان نفسها.`},

  {h:r`المعادلة التامة`,
   p:r`القانون بيختبر وبيحل المعادلة التامة (exact).<br>$$\dfrac{\partial M}{\partial y}=\dfrac{\partial N}{\partial x}\ \Rightarrow\ \exists F:\ F_x=M,\ F_y=N$$<br>• $M$ = معامل $dx$.<br>• $N$ = معامل $dy$.<br>• الحل $F(x,y)=C$.<br>بالعربي: كامل $M$ بالنسبة لـ$x$، وأضف الحدود الناقصة من $N$.`,
   tip:r`إذا الاختبار ما تحقق ما تكامل مباشرة، دوّر على عامل تكامل.`},

  {h:r`مثال $\mathrm{F24\ mid\ Q2}$`,
   p:r`$\left(1+e^{x/y}\right)dx+e^{x/y}\!\left(1-\dfrac{x}{y}\right)dy=0$<br>$M_y=-\dfrac{x}{y^2}e^{x/y}=N_x$، فهي تامة.<br>$$F=\int M\,dx=x+y\,e^{x/y}$$<br>$$F_y=e^{x/y}-\tfrac{x}{y}e^{x/y}=N$$<br>$$x+y\,e^{x/y}=C$$`,
   tip:r`لما تكامل بالنسبة لـ$x$ عامل $y$ كأنه ثابت.`},

  {h:r`عامل التكامل`,
   p:r`القوانين بتحوّل معادلة غير تامة لتامة بالضرب بـ$\mu$.<br>$$\dfrac{M_y-N_x}{N}=f(x)\ \Rightarrow\ \mu=e^{\int f\,dx}$$<br>$$\dfrac{N_x-M_y}{M}=g(y)\ \Rightarrow\ \mu=e^{\int g\,dy}$$<br>• $\mu$ = عامل التكامل.<br>بالعربي: إذا الكسر طلع بمتغير واحد بس، عندك $\mu$ جاهز.`,
   tip:r`جرّب القانونين وشوف أي كسر بيطلع بمتغير واحد.`},

  {h:r`مثال $\mathrm{F24\ mid\ Q4}$`,
   p:r`$y^2\,dx+(3xy-1)\,dy=0$<br>$M_y=2y,\ N_x=3y$.<br>$$\dfrac{N_x-M_y}{M}=\dfrac{y}{y^2}=\dfrac1y\ \Rightarrow\ \mu=y$$<br>بعد الضرب: $y^3dx+(3xy^2-y)dy=0$ (تامة).<br>$$x\,y^3-\dfrac{y^2}{2}=C$$`,
   tip:r`تحقق بالمشتقة: $F_x=y^3$ و$F_y=3xy^2-y$.`},

  {h:r`مثال: $\mu=x^my^n$ ($\mathrm{S25\ mid\ Q2}$)`,
   p:r`$y\,dx+(x+x^2y^4)\,dy=0$، المطلوب $m,n$ للعامل $x^my^n$.<br>بعد الضرب يتحقق شرط التمام لما $M_y=N_x$.<br>$$-m\,xy^4-m+n-2xy^4=0\ \Rightarrow\ m=-2,\ n=-2$$<br>$$\dfrac{1}{x^2y}\,dx+\left(\dfrac{1}{xy^2}+y^2\right)dy=0$$<br>$$-\dfrac{1}{xy}+\dfrac{y^3}{3}=C$$`,
   tip:r`المعادلة الأصلية من ملخص الـPDF، وقد تكون مقروءة بشكل غير كامل.`}
 ],
 summary:[
  r`$M_y=N_x\Rightarrow$ تامة<br>$F_x=M,\ F_y=N$.`,
  r`$\mu=e^{\int\frac{M_y-N_x}{N}dx}$ أو $e^{\int\frac{N_x-M_y}{M}dy}$<br>عامل التكامل.`,
  r`$xy^3-\tfrac{y^2}{2}=C$ و$x+ye^{x/y}=C$<br>جوابين امتحان.`
 ]},

{id:"d4",
 explain:[
  {h:r`الفكرة: تخفيض الرتبة`,
   p:r`معادلة من الرتبة الثانية بتنخفض لرتبة أولى لما ينقص متغير.<br>ظهر في: $\mathrm{S25\ Q2ii}$ و$\mathrm{F24\ Q2b(ii)}$ و$\mathrm{F24\ mid\ Q1}$ و$\mathrm{S25\ mid\ Q4}$.<br>بالعربي: إذا ما في $y$ بالمعادلة عوّض $p=y'$، وإذا ما في $x$ عوّض $p\,\dfrac{dp}{dy}$.<br>صياغات $\mathrm{F24\ Q2b(ii)}$ و$\mathrm{S25\ mid\ Q4}$ مشوّشة بالـPDF.`,
   tip:r`المعادلتين المشوّشتين راجعهم من ورقة الامتحان.`},

  {h:r`القانون: غياب $y$ أو غياب $x$`,
   p:r`القانون بيحوّل الرتبة الثانية لأولى.<br>• غياب $y$: $p=y'$ و$y''=\dfrac{dp}{dx}$.<br>• غياب $x$: $p=y'$ و$y''=p\,\dfrac{dp}{dy}$.<br>• $p$ = المشتقة الأولى $y'$ متغير جديد.<br>بالعربي: حل المعادلة بـ$p$ أول، وبعدين كامل $p=y'$.`,
   tip:r`خطأ شائع: نسيان إن $p$ دالة بـ$x$ أو $y$.`},

  {h:r`مثال $\mathrm{S25\ Q2ii}$`,
   p:r`$y''=x\,(y')^2,\quad y(0)=1,\ y'(0)=-2$<br>غياب $y$: $p'=x\,p^2$، فـ$\dfrac{dp}{p^2}=x\,dx$.<br>$$-\dfrac1p=\dfrac{x^2}{2}+c,\quad p(0)=-2\Rightarrow c=\tfrac12$$<br>$$y'=-\dfrac{2}{x^2+1}\ \Rightarrow\ y=-2\arctan x+C,\ \ y(0)=1$$<br>$$y=1-2\arctan x$$`,
   tip:r`طبّق الشروط الابتدائية بعد كل تكامل بالترتيب.`},

  {h:r`مثال: $x\,y''=y'$ (قراءة غير مؤكدة)`,
   p:r`ورد بـ$\mathrm{F24\ mid\ Q1}$ بصيغة مشوّشة، وأقرب قراءة $x\,y''=y'$.<br>غياب $y$: $x\,p'=p$.<br>$$\dfrac{dp}{p}=\dfrac{dx}{x}\ \Rightarrow\ p=C_1x$$<br>$$y=\dfrac{C_1}{2}x^2+C_2$$`,
   tip:r`تأكد من صياغة السؤال الحقيقية من ورقة الامتحان.`}
 ],
 summary:[
  r`غياب $y$: $p=y'$<br>غياب $x$: $y''=p\,dp/dy$.`,
  r`$y=1-2\arctan x$<br>جواب $\mathrm{S25\ Q2ii}$.`
 ]},

{id:"d5",
 explain:[
  {h:r`الفكرة: المعادلة المتجانسة بمعاملات ثابتة`,
   p:r`ظهر في: $\mathrm{S25\ mid\ Q3}$ ($y^{(4)}+4y''-5y=0$) و$\mathrm{S25\ mid\ Q5}$ (دارة RLC) و$\mathrm{F24\ Q2b(i)}$ (الجزء المتمم).<br>بالعربي: عوّض $y=e^{mx}$، وحل معادلة جبرية بالـ$m$.`,
   tip:r`كل سؤال معاملات ثابتة بيبدأ بالمعادلة المميزة.`},

  {h:r`القانون: المعادلة المميزة`,
   p:r`القانون بيعطي الحل حسب جذور المعادلة المميزة.<br>$$y=e^{mx}\Rightarrow a\,m^2+b\,m+c=0$$<br>• جذور حقيقية مختلفة: $y=C_1e^{m_1x}+C_2e^{m_2x}$.<br>• جذر مكرر: $y=(C_1+C_2x)\,e^{mx}$.<br>• جذور مركبة $\alpha\pm i\beta$: $y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$.<br>بالعربي: كل جذر بيعطي حد، والمكرر بياخد $x$ إضافي.`,
   tip:r`الرتبة الرابعة بتعطي أربع ثوابت.`},

  {h:r`مثال $\mathrm{S25\ mid\ Q3}$`,
   p:r`$y^{(4)}+4y''-5y=0$<br>المميزة: $m^4+4m^2-5=(m^2+5)(m^2-1)=0$.<br>الجذور: $m=\pm1$ و$m=\pm i\sqrt5$.<br>$$y=C_1e^{x}+C_2e^{-x}+C_3\cos\sqrt5\,x+C_4\sin\sqrt5\,x$$`,
   tip:r`حلّل $m^4+4m^2-5$ كأنه $u^2+4u-5$ مع $u=m^2$.`},

  {h:r`مثال: دارة RLC ($\mathrm{S25\ mid\ Q5}$)`,
   p:r`قانون كيرشوف: $L\,\dfrac{di}{dt}+R\,i+\dfrac1C\int i\,dt=E$.<br>• $L=1\ \mathrm{H}$ و$R=4\ \Omega$ و$C=0.25\ \mathrm{F}$ و$E=4\ \mathrm{V}$ ثابت.<br>نشتق: $i''+4i'+4i=0$ (لأن $E'=0$).<br>المميزة: $(m+2)^2=0$.<br>$$i=(C_1+C_2t)\,e^{-2t}$$<br>الجزء ب من السؤال مقطوع بالـPDF.`,
   tip:r`المقاومة الكبيرة هنا بتعطي جذر مكرر، يعني تخميد حرج.`},

  {h:r`مثال: الجزء المتمم $\mathrm{F24\ Q2b(i)}$`,
   p:r`$y''+4y'+4y=e^{-2x}$<br>المميزة: $(m+2)^2=0$، فـ$y_c=(C_1+C_2x)\,e^{-2x}$.<br>الطرف الأيمن $e^{-2x}$ جزء من الحل المتمم مرتين، فالخاص بيحتاج $x^2$.<br>$$y_p=\dfrac{x^2}{2}\,e^{-2x}$$<br>$$y=\left(C_1+C_2x+\dfrac{x^2}{2}\right)e^{-2x}$$`,
   tip:r`جذر مكرر مرتين: اضرب بـ$x^2$ بالحل الخاص.`}
 ],
 summary:[
  r`$am^2+bm+c=0$<br>جذور حقيقية، مكررة، أو مركبة.`,
  r`$y=C_1e^x+C_2e^{-x}+C_3\cos\sqrt5x+C_4\sin\sqrt5x$<br>جواب $\mathrm{S25\ mid\ Q3}$.`,
  r`$i=(C_1+C_2t)e^{-2t}$<br>دارة RLC.`
 ]},

{id:"d6",
 explain:[
  {h:r`الفكرة: تغيير الثوابت`,
   p:r`طريقة تغيير الثوابت (variation of parameters) بتحل أي طرف أيمن.<br>ظهر في: $\mathrm{F25\ Q1ii}$ و$\mathrm{F24\ mid\ Q5}$ (الصياغة مشوّشة بالـPDF، فما بحط جوابهم).<br>بالعربي: بتستعملها لما الطرف الأيمن مش من الأشكال المعتادة (جيب، أسّي، حدودية).`,
   tip:r`راجع صياغة $\mathrm{F25\ Q1ii}$ من الورقة، قد يكون فيها دالة كسرية.`},

  {h:r`القانون`,
   p:r`القانون بيعطي الحل الخاص للمعادلة $y''+p\,y'+q\,y=R(x)$.<br>$$y_p=-y_1\int\dfrac{y_2R}{W}\,dx+y_2\int\dfrac{y_1R}{W}\,dx,\qquad W=y_1y_2'-y_2y_1'$$<br>• $y_1,y_2$ = حلّين مستقلين للمعادلة المتجانسة.<br>• $W$ = رونسكيان (Wronskian).<br>• $R(x)$ = الطرف الأيمن.<br>بالعربي: ثوابت الحل المتمم بتصير دوال.`,
   tip:r`لازم $y''$ معامله 1 قبل ما تقرأ $R$.`},

  {h:r`مثال تدريبي`,
   p:r`$y''-3y'+2y=\dfrac{1}{1+e^{x}}$<br>$y_1=e^{x},\ y_2=e^{2x},\ W=e^{3x}$.<br>$$y_p=-e^{x}\!\int\!\dfrac{e^{-x}}{1+e^{x}}dx+e^{2x}\!\int\!\dfrac{e^{-2x}}{1+e^{x}}dx$$<br>مع $u=e^x$، النتيجة:<br>$$y_p=\tfrac12+e^x+\left(e^x+e^{2x}\right)\!\left(x-\ln(1+e^x)\right)$$`,
   tip:r`هذا المثال من عندي للتدريب، والتحقق تم بالتعويض.`}
 ],
 summary:[
  r`$y_p=-y_1\!\int\!\frac{y_2R}{W}+y_2\!\int\!\frac{y_1R}{W}$<br>قانون VOP.`
 ]},

{id:"d7",
 explain:[
  {h:r`الفكرة: طريقة المعامل $D$`,
   p:r`ظهر في: $\mathrm{S25\ Q2iii}$ و$\mathrm{S25\ Q2iv}$ (بالأوبريتر صراحة) و$\mathrm{S26\ Q3a}$ و$\mathrm{F25\ Q1iii}$ و$\mathrm{F24\ mid\ Q3}$.<br>بالعربي: $D=d/dx$، والحل الخاص $y_p=\dfrac{1}{f(D)}R$.`,
   tip:r`المقام صفر بقيمة معينة يعني رنين، فاضرب بـ$x$.`},

  {h:r`القوانين: الأسّي والجيب`,
   p:r`القوانين بتعطي الحل الخاص حسب شكل الطرف الأيمن.<br>$$\dfrac{1}{f(D)}e^{ax}=\dfrac{e^{ax}}{f(a)},\quad f(a)\neq0$$<br>$$\dfrac{1}{f(D^2)}\cos ax=\dfrac{\cos ax}{f(-a^2)},\quad f(-a^2)\neq0$$<br>• $a$ = العدد اللي جوّا الأسّي أو الجيب.<br>بالعربي: عوّض $D=a$ أو $D^2=-a^2$.`,
   tip:r`إذا المقام صفر ما تقسم، روح لقانون الرنين.`},

  {h:r`القوانين: الرنين والإزاحة`,
   p:r`إذا $f(a)=0$ أو $f(-a^2)=0$:<br>$$\dfrac{1}{f(D)}e^{ax}=\dfrac{x\,e^{ax}}{f'(a)},\qquad \dfrac{1}{D^2+a^2}\cos ax=\dfrac{x\sin ax}{2a}$$<br>$$\dfrac{1}{f(D)}\,e^{ax}V=e^{ax}\,\dfrac{1}{f(D+a)}\,V$$<br>• $V$ = أي دالة ($x^2$، $\sin$، ...).<br>بالعربي: الأسّي بيطلع قدام وبنبدّل $D$ بـ$D+a$.`,
   tip:r`خطأ شائع: نسيان $f'(a)$ بمقام الرنين.`},

  {h:r`مثال $\mathrm{S25\ Q2iii}$ و$\mathrm{S25\ Q2iv}$`,
   p:r`$y''+16y=\cos4x$: المقام $-16+16=0$ (رنين).<br>$$y_p=\dfrac{x\sin4x}{8},\quad y=C_1\cos4x+C_2\sin4x+\dfrac{x}{8}\sin4x$$<br>$y''+2y'+y=x^2e^{3x}$:<br>$$y_p=e^{3x}\dfrac{1}{(D+4)^2}x^2=\dfrac{e^{3x}}{16}\!\left(1-\dfrac D2+\dfrac{3D^2}{16}\right)\!x^2=\dfrac{e^{3x}(8x^2-8x+3)}{128}$$`,
   tip:r`المتمم للثاني: $(C_1+C_2x)e^{-x}$.`},

  {h:r`مثال $\mathrm{S26\ Q3a}$`,
   p:r`$y''-y'=1+2e^x$<br>$$\dfrac{1}{D(D-1)}\,1=-x,\qquad \dfrac{1}{D(D-1)}\,2e^x=\dfrac{2x\,e^x}{f'(1)}=2x\,e^x$$<br>$f(D)=D^2-D$ فـ$f'(1)=1$.<br>المتمم: $C_1+C_2e^x$.<br>$$y=C_1+C_2e^x-x+2x\,e^x$$`,
   tip:r`$1/(D-1)$ على ثابت بيعطي $-1$، ثم $1/D$ بيعطي $-x$.`},

  {h:r`مثال $\mathrm{F25\ Q1iii}$ و$\mathrm{F24\ mid\ Q3}$`,
   p:r`$y''+y'=x,\ y(0)=y'(0)=0$:<br>$y_p=\dfrac{1}{D(1+D)}x=\dfrac1D(1-D)x=\dfrac{x^2}{2}-x$، والمتمم $C_1+C_2e^{-x}$.<br>$$y=\dfrac{x^2}{2}-x+1-e^{-x}$$<br>$y''-2y'+10y=e^x\sin3x$:<br>$$y_p=e^x\dfrac{1}{D^2+9}\sin3x=-\dfrac{x}{6}\,e^x\cos3x$$`,
   tip:r`الطريقة الثانية بـ$\mathrm{F25\ Q1iii}$ هي لابلاس (انظر d12).`}
 ],
 summary:[
  r`$\dfrac{1}{f(D)}e^{ax}=\dfrac{e^{ax}}{f(a)}$<br>وإذا $f(a)=0$ اضرب بـ$x/f'(a)$.`,
  r`$\dfrac{1}{D^2+a^2}\cos ax=\dfrac{x\sin ax}{2a}$<br>رنين الجيب.`,
  r`$\dfrac{1}{f(D)}e^{ax}V=e^{ax}\dfrac{1}{f(D+a)}V$<br>قانون الإزاحة.`
 ]},

{id:"d8",
 explain:[
  {h:r`الفكرة: كوشي أويلر`,
   p:r`معادلة كوشي أويلر (Cauchy-Euler) معاملاتها قوى لـ$x$.<br>ظهر في: $\mathrm{F24\ Q1a}$ و$\mathrm{S26\ Q4a}$.<br>بالعربي: التعويض $x=e^z$ بيحوّلها لمعاملات ثابتة.`,
   tip:r`المعادلة لازم تكون $x^2y''$ و$x\,y'$ و$y$ بالترتيب.`},

  {h:r`القانون`,
   p:r`القانون بيحوّل الاشتقاق بالنسبة لـ$x$ لاشتقاق بالنسبة لـ$z$.<br>$$x=e^z,\ \ \theta=\dfrac{d}{dz}:\qquad x\,y'=\theta y,\quad x^2y''=\theta(\theta-1)\,y$$<br>• $z=\ln x$.<br>• $\theta$ = معامل الاشتقاق بـ$z$.<br>بالعربي: حل بـ$z$ كمعادلة ثابتة المعاملات، وبعدين رجّع $z=\ln x$.`,
   tip:r`جذر مكرر بيعطي $(C_1+C_2\ln x)\,x^m$.`},

  {h:r`مثال $\mathrm{S26\ Q4a}$`,
   p:r`$x^2y''-4xy'+2y=x\ln x$<br>$(\theta^2-5\theta+2)y=z\,e^z$، فالمميزة $m^2-5m+2=0$.<br>$$m=\dfrac{5\pm\sqrt{17}}{2}$$<br>$$y_p=e^z\dfrac{1}{\theta^2-3\theta-2}z=-\dfrac{x\ln x}{2}+\dfrac{3x}{4}$$<br>$$y=C_1x^{\frac{5+\sqrt{17}}{2}}+C_2x^{\frac{5-\sqrt{17}}{2}}-\dfrac{x\ln x}{2}+\dfrac{3x}{4}$$`,
   tip:r`تحقق من الحل الخاص بالتعويض بالمعادلة الأصلية.`},

  {h:r`مثال $\mathrm{F24\ Q1a}$ (قراءة غير مؤكدة)`,
   p:r`المعادلة مشوّشة بالـPDF، وأقرب قراءة: $x^2y''+x\,y'+4y=\cos(2\ln x)$.<br>$(\theta^2+4)y=\cos2z$ رنين.<br>$$y_p=\dfrac{z\sin2z}{4}$$<br>$$y=C_1\cos(2\ln x)+C_2\sin(2\ln x)+\dfrac{\ln x}{4}\sin(2\ln x)$$`,
   tip:r`راجع المعادلة من ورقة $\mathrm{F24}$ قبل ما تعتمد على هاد الجواب.`}
 ],
 summary:[
  r`$x=e^z$: $x^2y''=\theta(\theta-1)y,\ x\,y'=\theta y$<br>كوشي أويلر.`,
  r`$m=\frac{5\pm\sqrt{17}}{2}$<br>جذور $\mathrm{S26\ Q4a}$.`
 ]},

{id:"d11",
 explain:[
  {h:r`الفكرة: جدول لابلاس وخصائصه`,
   p:r`أسئلة لابلاس بالفاينال دايماً عن الخصائص، مش عن التكامل المباشر.<br>ظهر في: $\mathrm{F24\ Q1b,Q3b}$ و$\mathrm{S25\ Q4}$ و$\mathrm{F25\ Q2A}$ و$\mathrm{S26\ Q4b}$.<br>بالعربي: حفظ الجدول والخصائص بيحل كل الأسئلة.`,
   tip:r`الجدول الأساسي حفظه واجب.`},

  {h:r`الجدول الأساسي`,
   p:r`$$\mathcal L\{1\}=\dfrac1s,\quad \mathcal L\{t^n\}=\dfrac{n!}{s^{n+1}},\quad \mathcal L\{e^{at}\}=\dfrac{1}{s-a}$$<br>$$\mathcal L\{\sin kt\}=\dfrac{k}{s^2+k^2},\quad \mathcal L\{\cos kt\}=\dfrac{s}{s^2+k^2}$$<br>• $s$ = متغير لابلاس.<br>• $k$ و$a$ = ثوابت.<br>بالعربي: الجدول هو الأساس لكل الخصائص التالية.`,
   tip:r`$\cos$ بسطها $s$ و$\sin$ بسطها $k$.`},

  {h:r`خصائص الإزاحة`,
   p:r`القوانين بتحل الأسّي والدالة الدرجية.<br>$$\mathcal L\{e^{at}f\}=F(s-a),\qquad \mathcal L\{u(t-a)\,g(t)\}=e^{-as}\,\mathcal L\{g(t+a)\}$$<br>• $F(s)=\mathcal L\{f\}$.<br>• $u(t-a)$ = دالة الخطوة (unit step).<br>بالعربي: الأسّي بيزيح $s$، والخطوة بتزيح الزمن.`,
   tip:r`الخطأ الشائع: نسيان أن $g(t)$ لازم تصير $g(t+a)$.`},

  {h:r`خصائص الضرب والقسمة بـ $t$`,
   p:r`$$\mathcal L\{t\,f\}=-F'(s),\qquad \mathcal L\left\{\dfrac{f}{t}\right\}=\int_s^\infty F(\sigma)\,d\sigma$$<br>$$\mathcal L\left\{\int_0^t f\,du\right\}=\dfrac{F(s)}{s},\qquad \mathcal L\{f*g\}=F(s)\,G(s)$$<br>• $f*g=\int_0^t f(u)g(t-u)\,du$ = الالتفاف (convolution).<br>بالعربي: الضرب بـ$t$ مشتقة، والقسمة تكامل.`,
   tip:r`$\ln\dfrac{s+1}{s}$ دائماً لازم تشتقها لتحصل على كسر جبري.`},

  {h:r`أمثلة التحويل المباشر`,
   p:r`$\mathcal L\{e^{2t}\sin(t+4)\}=\dfrac{\cos4+(s-2)\sin4}{(s-2)^2+1}$ ($\mathrm{F24\ Q1b}$).<br>$\mathcal L\{t e^{-2t}\cos3t\}=\dfrac{(s+2)^2-9}{\left((s+2)^2+9\right)^2}$ و$\mathcal L\{\cos^22t\}=\dfrac{s^2+8}{s(s^2+16)}$.<br>$\mathcal L\{u(t-\pi)\sin(t+\pi)\}=\dfrac{e^{-\pi s}}{s^2+1}$ ($\mathrm{S25\ Q4}$).<br>$f=t^2$ على $(0,1]$: $F=\dfrac{2-e^{-s}(s^2+2s+2)}{s^3}$.`,
   tip:r`$\cos^2 2t=\tfrac12(1+\cos4t)$ يسهّل الحل.`},

  {h:r`أمثلة التحويل العكسي`,
   p:r`$\mathcal L^{-1}\left\{\ln\dfrac{s+1}{s}\right\}=\dfrac{1-e^{-t}}{t}$ ($\mathrm{S25\ Q4}$ و$\mathrm{F25\ Q2A}$).<br>$\mathcal L^{-1}\left\{\dfrac{s+1}{(s^2+2s+4)^2}\right\}=\dfrac{t\,e^{-t}\sin\sqrt3t}{2\sqrt3}$ (نمط $\mathrm{F24\ Q3b}$).<br>$\mathcal L^{-1}\left\{\dfrac{s}{(s-1)(s^2+9)^2}\right\}=\dfrac{e^t}{100}-\dfrac{\cos3t}{100}+\dfrac{\sin3t}{75}-\dfrac{t\cos3t}{20}-\dfrac{t\sin3t}{60}$ (نمط $\mathrm{F25\ Q2A}$).`,
   tip:r`الصيغ الدقيقة لهالأسئلة قُرئت من PDF مشوّش، فراجع الورقة.`}
 ],
 summary:[
  r`$\mathcal L\{e^{at}f\}=F(s-a)$<br>$\mathcal L\{u(t-a)g\}=e^{-as}\mathcal L\{g(t+a)\}$.`,
  r`$\mathcal L\{tf\}=-F'$<br>$\mathcal L\{f/t\}=\int_s^\infty F$.`,
  r`$\mathcal L^{-1}\{\ln\frac{s+1}{s}\}=\frac{1-e^{-t}}{t}$<br>جواب متكرر.`
 ]},

{id:"d12",
 explain:[
  {h:r`الفكرة: حل المعادلات بلابلاس`,
   p:r`لابلاس بتحوّل المعادلة التفاضلية لجبرية.<br>ظهر في: $\mathrm{S25\ Q3}$ و$\mathrm{S26\ Q1a}$ و$\mathrm{F25\ Q2B,C}$ و$\mathrm{S26\ Q2a}$ و$\mathrm{F24\ Q2a}$.<br>بالعربي: حوّل، اعزل $Y(s)$، وبعدين اعكس بالكسور الجزئية.`,
   tip:r`الشروط الابتدائية بتدخل مباشرة بتحويل المشتقات.`},

  {h:r`القوانين`,
   p:r`القوانين بتحوّل المشتقات والتكامل.<br>$$\mathcal L\{y'\}=sY-y(0),\qquad \mathcal L\{y''\}=s^2Y-s\,y(0)-y'(0)$$<br>$$\mathcal L\left\{\int_0^t y\,du\right\}=\dfrac{Y}{s}$$<br>• $Y(s)=\mathcal L\{y\}$.<br>• $y(0),\ y'(0)$ = الشروط الابتدائية.<br>بالعربي: كل مشتقة بتصير ضرب بـ$s$.`,
   tip:r`الطرف اللي فيه التكامل بيصير $Y/s$.`},

  {h:r`مثال $\mathrm{S25\ Q3}$`,
   p:r`$\dfrac{dy}{dt}+2y=\int_0^t y\,du,\quad y(0)=1$<br>$$sY-1+2Y=\dfrac{Y}{s}\ \Rightarrow\ Y=\dfrac{s}{s^2+2s-1}=\dfrac{s}{(s+1)^2-2}$$<br>$$y=e^{-t}\left(\cosh\sqrt2\,t-\dfrac{1}{\sqrt2}\sinh\sqrt2\,t\right)$$`,
   tip:r`اكتب $s=(s+1)-1$ قبل العكس.`},

  {h:r`مثال نظام $\mathrm{S26\ Q1a}$`,
   p:r`$(D-2)x+3y=0,\ \ 2x+(D-1)y=0,\ \ x(0)=8,\ y(0)=3$<br>$(s-2)X+3Y=8,\quad 2X+(s-1)Y=3$.<br>المحدد: $(s-2)(s-1)-6=(s-4)(s+1)$.<br>$$X=\dfrac{8s-17}{(s-4)(s+1)},\quad Y=\dfrac{3s-22}{(s-4)(s+1)}$$<br>$$x=3e^{4t}+5e^{-t},\qquad y=-2e^{4t}+5e^{-t}$$`,
   tip:r`تحقق: $x(0)=8$ و$y(0)=3$.`},

  {h:r`مثال معادلة تكاملية $\mathrm{S26\ Q2a}$`,
   p:r`$y(t)=t^2+\int_0^t(t-u)e^{t-u}\,y(u)\,du$<br>التكامل التفافي: $\mathcal L=\dfrac{1}{(s-1)^2}\,Y$.<br>$$Y=\dfrac{2}{s^3}+\dfrac{Y}{(s-1)^2}\ \Rightarrow\ Y=\dfrac{2(s-1)^2}{s^4(s-2)}$$<br>$$y=\dfrac{e^{2t}}{8}-\dfrac18-\dfrac t4+\dfrac{3t^2}{4}-\dfrac{t^3}{6}$$`,
   tip:r`$\mathcal L\{te^{t}\}=1/(s-1)^2$، والتكامل التفافي بين $te^t$ و$y$.`},

  {h:r`مثال الدالة الدرجية والتفاف $\mathrm{F25\ Q2B}$`,
   p:r`$y=te^{-t}+\int_0^t y(t-u)\cos10u\,du$<br>$$Y=\dfrac{1}{(s+1)^2}+Y\,\dfrac{s}{s^2+100}\ \Rightarrow\ Y=\dfrac{s^2+100}{(s+1)^2(s^2-s+100)}$$<br>الكسور الجزئية بتطلع ثلاثة حدود: $\dfrac{A}{s+1}+\dfrac{B}{(s+1)^2}+\dfrac{Cs+E}{s^2-s+100}$.<br>مثال إزاحة: $y''+3y'+2y=u(t-2),\ y(0)=1,\ y'(0)=0$:<br>$$y=2e^{-t}-e^{-2t}+u(t-2)\left[\tfrac12-e^{-(t-2)}+\tfrac12e^{-2(t-2)}\right]$$`,
   tip:r`المعادلة $u(t+2)$ بـ$\mathrm{S25\ Q3ii}$ مشوّشة، فهالمثال البديل من عندي.`}
 ],
 summary:[
  r`$\mathcal L\{y'\}=sY-y(0)$<br>$\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.`,
  r`$x=3e^{4t}+5e^{-t},\ y=-2e^{4t}+5e^{-t}$<br>جواب $\mathrm{S26\ Q1a}$.`,
  r`$Y=2(s-1)^2/\left(s^4(s-2)\right)$<br>معادلة تكاملية $\mathrm{S26\ Q2a}$.`
 ]},

{id:"d13",
 explain:[
  {h:r`الفكرة: طرق عددية`,
   p:r`بنقرّب الحل بخطوات حجمها $h$.<br>ظهر في: $\mathrm{F24\ Q3a}$ و$\mathrm{S25\ Q1}$ (نفس السؤال) و$\mathrm{F25\ Q3A}$ و$\mathrm{S26\ Q3b}$.<br>بالعربي: Euler أبسط وأقل دقة، وRunge-Kutta أدق.`,
   tip:r`حجم الخطوة $h$ والعدد المطلوب من الخطوات بيجي من السؤال.`},

  {h:r`القوانين`,
   p:r`$$\text{Euler:}\quad y_{n+1}=y_n+h\,f(x_n,y_n)$$<br>$$\text{RK4:}\quad y_{n+1}=y_n+\dfrac h6\,(k_1+2k_2+2k_3+k_4)$$<br>$$k_1=f(x_n,y_n),\ \ k_2=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_1\right)$$<br>$$k_3=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_2\right),\ \ k_4=f(x_n+h,\,y_n+h\,k_3)$$<br>• $h$ = حجم الخطوة، و$f=y'$.`,
   tip:r`افترضت Runge-Kutta من الرتبة الرابعة، لأنه الشائع بالمنهج.`},

  {h:r`مثال $\mathrm{F24\ Q3a}$ و$\mathrm{S25\ Q1}$`,
   p:r`$y'=\sec x-y\tan x,\ y(0)=1$، والمطلوب $y(0.5)$.<br>Euler مع $h=0.25$: $y_1=1.25$ ثم $y_2=1.4282$.<br>RK4 مع $h=0.5$ بخطوة وحدة: $y=1.3568$.<br>الدقيق: $1.3570$.<br>التعليق: RK4 أدق بكتير حتى بخطوة أكبر (خطأ $0.0002$ مقابل $0.0712$).`,
   tip:r`لو المنهج بيستخدم RK2 بنتيجة $1.3565$ فهاي الفرق.`},

  {h:r`مثال $\mathrm{F25\ Q3A}$`,
   p:r`$y'=(xy+\cos y-1)^2,\ y(0)=2$، والمطلوب $y(1)$.<br>Euler مع $h=0.25$ (4 خطوات): $y(1)\approx2.9300$.<br>RK4 مع $h=0.5$ (خطوتين): $y(1)\approx2.7087$.<br>الفرق الكبير بين الطريقتين بيعني إن Euler بعيد هنا، فخذ RK4 كجواب أدق.`,
   tip:r`رتّب الحسابات بجدول: $x_n,\ y_n,\ k_1\ldots k_4$.`},

  {h:r`مثال $\mathrm{S26\ Q3b}$: كرة تبرد بالإشعاع`,
   p:r`$\dfrac{dT}{dt}=-2.5\times10^{-12}\left[T^4-350^4\right],\ T(0)=1500\ \mathrm{K},\ h=20\ \mathrm{s}$.<br>• $T$ = حرارة الكرة، وحدتها K.<br>• $t$ = الزمن، وحدته s.<br>RK4: $T(20)=1309.10\ \mathrm{K}$، ثم $T(40)=1189.07\ \mathrm{K}$.`,
   tip:r`الوحدة K مهمة لأنها حرارة مطلقة بالقوة الرابعة.`}
 ],
 summary:[
  r`$y_{n+1}=y_n+hf$<br>Euler.`,
  r`$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$<br>RK4.`,
  r`$T(40)=1189.07\ \mathrm{K}$<br>جواب $\mathrm{S26\ Q3b}$.`
 ]},

{id:"d14",
 explain:[
  {h:r`الفكرة: الفروق المحدودة`,
   p:r`ظهر في: $\mathrm{F25\ Q3B}$ (لوحة $3\times3$ بخطوة 1 م).<br>بالعربي: بنستبدل المشتقات بفروق بين نقاط الشبكة، فبتصير المعادلة جبرية عند كل نقطة داخلية.<br>شروط الحدود بالسؤال مقطوعة بالـPDF.`,
   tip:r`راجع شروط الحدود من ورقة الامتحان.`},

  {h:r`القانون`,
   p:r`القانون بيحوّل المعادلة $T_{xx}+T_{yy}=f(x,y)$ لمعادلة جبرية.<br>$$T_{i+1,j}+T_{i-1,j}+T_{i,j+1}+T_{i,j-1}-4T_{i,j}=h^2\,f(x_i,y_j)$$<br>• $T_{i,j}$ = الحرارة عند النقطة $(i,j)$.<br>• $h$ = المسافة بين النقاط، وحدتها m.<br>بالعربي: كل نقطة داخلية بتتأثر بأربع جيران.`,
   tip:r`النقاط الداخلية هي اللي مجهولة، والحدود معطاة.`},

  {h:r`مثال تدريبي بشروط حدود مفترضة`,
   p:r`$T_{xx}+T_{yy}=x\,e^{y}$، شبكة بنقاط $x,y=0..3$ وخطوة $h=1\ \mathrm{m}$.<br>أفترض $T=0$ على كل الحدود، لأن الأرقام الحقيقية غير مقروءة.<br>المجاهيل الأربعة: $T_{11},T_{21},T_{12},T_{22}$.<br>$$T_{11}=-2.477,\ \ T_{21}=-3.352,\ \ T_{12}=-3.840,\ \ T_{22}=-5.492$$<br>(الحل من نظام $4\times4$ بعد التحقق عددياً).`,
   tip:r`مثال تدريبي، وليس جواب الامتحان لأن شروط الحدود مقطوعة.`}
 ],
 summary:[
  r`$T_{i\pm1,j}+T_{i,j\pm1}-4T_{ij}=h^2f$<br>خمس نقاط.`
 ]}

]);
})();
