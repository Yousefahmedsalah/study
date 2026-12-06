/* PHM213s — مبني على Course context (Drive) + نمط أسئلة الامتحانات (Fall 2025 midterm Q2a، Fall 2026 Formative).
   الطريقة: صنّف المعادلة ثم الطريقة القياسية للنوع (نشرات Eng. Amany). كل الحلول متحقق منها حسابياً. الرياضيات LaTeX. */
window.COURSES = window.COURSES || {};
(function(){
var r=String.raw;
window.COURSES.diffeq = {
  id:"diffeq", code:"PHM213s", name:"Differential Equations & Numerical Analysis", ar:"المعادلات التفاضلية والتحليل العددي",
  exam:"2027-01-05", period:"الفترة الثانية", color:"#2F6DB5",
  drive:"https://drive.google.com/drive/folders/1jT1kvgFvj1XpWll0AWEN1_JMIVvW9do9",
  method:r`قبل أي حل: صنّف المعادلة (واحد من 7 أنواع) ثم اتبع الطريقة القياسية للنوع. للحل الخاص $y_p$: إمّا variation of parameters (Wronskian) أو العامل $D$ (الحالات 1–4 حسب الطرف الأيمن). وأخيراً تحقق بالتعويض.`,
  sources:["Course context (Drive)","Formative Midterm Fall 2026","Fall 2025 Midterm","Eng. Amany booklets (malazem) — للمراجعة"],
  topics:[
  {id:"d1",title:"Separable & Homogeneous Equations",ar:"المعادلات المنفصلة والمتجانسة",lec:"النوع 1",mins:60,
   explain:[
    {h:"المعادلة المنفصلة (Separable)",p:r`إذا قدرت تكتبها $$f(y)\,dy=g(x)\,dx$$ يعني كل متغير بطرف، كامل الطرفين: $\displaystyle\int f(y)\,dy=\int g(x)\,dx+C$. أول خطوة: جمّع الـ$x$ مع $dx$ والـ$y$ مع $dy$ بالتحليل لعوامل.`},
    {h:"المعادلة المتجانسة (Homogeneous)",p:r`لو $\dfrac{dy}{dx}=F\!\left(\dfrac{y}{x}\right)$ عوّض $y=vx$ ⇒ $\dfrac{dy}{dx}=v+x\dfrac{dv}{dx}$. بتصير منفصلة: $$\frac{dv}{F(v)-v}=\frac{dx}{x}$$ بعد الحل رجّع $v=\dfrac{y}{x}$.`,tip:"علامة التجانس: بدّل x→tx و y→ty ولو ما تغيّرت النسبة تبقى متجانسة."}
   ],
   summary:["منفصلة: فرّق المتغيرات وكامل الطرفين.",r`متجانسة: $y=vx$ ثم فرّق $v$ و $x$.`,r`لا تنسى الثابت $C$ ورجّع $v=y/x$ بالنهاية.`],
   examples:[
    {title:"Separable equation",src:"Standard pattern (type 1)",problem:r`Find the general solution: $(1+x^2)\,y'=xy$`,
     steps:[["① تصنيف",r`$y'=\dfrac{xy}{1+x^2}$ ⇒ كل متغير لحاله ⇒ separable`],["② فصل",r`$\dfrac{dy}{y}=\dfrac{x\,dx}{1+x^2}$`],["③ تكامل",r`$\ln|y|=\tfrac12\ln(1+x^2)+c$`],["④ حل",r`$y=C\sqrt{1+x^2}$`],["⑤ تحقق",r`$y'=\dfrac{Cx}{\sqrt{1+x^2}}$ ⇒ $(1+x^2)y'=Cx\sqrt{1+x^2}=xy$ ✓`]],answer:r`$y=C\sqrt{1+x^2}$`},
    {title:"Homogeneous equation",src:"Standard pattern (type 1)",problem:r`Find the general solution: $y'=\dfrac{x^2+y^2}{xy}$`,
     steps:[["① تصنيف",r`الطرف الأيمن $=\dfrac{1+(y/x)^2}{y/x}$ دالة بـ $y/x$ ⇒ homogeneous`],["② تعويض",r`$y=vx\Rightarrow v+xv'=\dfrac{1+v^2}{v}$`],["③ فصل",r`$xv'=\dfrac{1+v^2}{v}-v=\dfrac1v\Rightarrow v\,dv=\dfrac{dx}{x}$`],["④ تكامل",r`$\dfrac{v^2}{2}=\ln|x|+c$`],["⑤ رجوع",r`$y^2=x^2\,(2\ln|x|+C)$`]],answer:r`$y^2=x^2\,(2\ln|x|+C)$`}
   ],
   practice:[
    {q:r`$y'=e^{x+y}$`,src:"Separable",ans:r`$e^{-y}=-e^{x}+C$`},
    {q:r`$y'=\dfrac{x+y}{x}$`,src:"Homogeneous",ans:r`$y=x(\ln|x|+C)$`},
    {q:r`$(x^2+y^2)\,dx-2xy\,dy=0$`,src:"Homogeneous",ans:r`$x^2-y^2=Cx$`},
    {q:r`$xy'=y+\sqrt{x^2+y^2}$`,src:"Homogeneous (radical)",ans:r`$y+\sqrt{x^2+y^2}=Cx^2$`}
   ]},
  {id:"d2",title:"Linear & Bernoulli Equations",ar:"المعادلات الخطية وبرنولي",lec:"النوع 2",mins:60,
   explain:[
    {h:"الخطية من الدرجة الأولى",p:r`الشكل القياسي $y'+P(x)\,y=Q(x)$. عامل التكامل $\mu=e^{\int P\,dx}$ ثم $(\mu y)'=\mu Q$ ⇒ $$y=\frac{1}{\mu}\left(\int\mu Q\,dx+C\right)$$`,tip:"لازم يكون معامل y′ يساوي 1 قبل ما تقرأ P(x)."},
    {h:"معادلة برنولي",p:r`$y'+Py=Qy^n$ ($n\neq0,1$). اقسم على $y^n$ وعوّض $z=y^{1-n}$ ⇒ $$z'+(1-n)P\,z=(1-n)Q$$ وهي خطية بـ $z$.`}
   ],
   summary:[r`خطية: $\mu=e^{\int P}$ ثم $(\mu y)'=\mu Q$`,r`برنولي: $z=y^{1-n}$ تصير خطية.`,"رجّع z إلى y في النهاية."],
   examples:[
    {title:"Linear equation",src:"Fall 2026 Formative Q2b (pattern)",problem:r`Solve: $y'-\dfrac{y}{x}=x^3$`,
     steps:[["① تصنيف",r`$y'+Py=Q$ مع $P=-\dfrac1x$ و $Q=x^3$ ⇒ linear`],["② عامل التكامل",r`$\mu=e^{\int-\frac1x dx}=e^{-\ln x}=\dfrac1x$`],["③ معادلة",r`$\left(\dfrac{y}{x}\right)'=x^3\cdot\dfrac1x=x^2$`],["④ تكامل",r`$\dfrac{y}{x}=\dfrac{x^3}{3}+C$`],["⑤ حل",r`$y=\dfrac{x^4}{3}+Cx$`]],answer:r`$y=\dfrac{x^4}{3}+Cx$`},
    {title:"Bernoulli equation",src:"Standard pattern (type 2)",problem:r`Solve: $y'+y=xy^3$`,
     steps:[["① تصنيف",r`Bernoulli مع $n=3$`],["② تعويض",r`$z=y^{-2}\Rightarrow z'=-2y^{-3}y'\Rightarrow z'-2z=-2x$`],["③ عامل تكامل",r`$\mu=e^{-2x}\Rightarrow(ze^{-2x})'=-2xe^{-2x}$`],["④ تكامل",r`$\displaystyle\int-2xe^{-2x}dx=xe^{-2x}+\tfrac12e^{-2x}+C$ (بالتجزئة)`],["⑤ حل",r`$z=x+\tfrac12+Ce^{2x}\Rightarrow\dfrac1{y^2}=x+\dfrac12+Ce^{2x}$`]],answer:r`$\dfrac{1}{y^2}=x+\dfrac12+Ce^{2x}$`}
   ],
   practice:[
    {q:r`$y'+2y=e^{-x}$`,src:"Linear",ans:r`$y=e^{-x}+Ce^{-2x}$`},
    {q:r`$xy'+y=x^2$`,src:"Linear",ans:r`$y=\dfrac{x^2}{3}+\dfrac{C}{x}$`},
    {q:r`$y'+\dfrac{y}{x}=y^2$`,src:"Bernoulli (n=2)",ans:r`$\dfrac1y=x\,(C-\ln|x|)$ (عوّض $z=1/y$ ⇒ $z'-\dfrac zx=-1$)`}
   ]},
  {id:"d3",title:"Exact Equations & Integrating Factors",ar:"المعادلات التامة وعامل التكامل",lec:"النوع 3",mins:70,
   explain:[
    {h:"اختبار التمام",p:r`$M\,dx+N\,dy=0$ تامة إذا $\dfrac{\partial M}{\partial y}=\dfrac{\partial N}{\partial x}$. الحل $F(x,y)=C$ حيث $F_x=M$ و $F_y=N$. كامل $M$ بالنسبة لـ$x$ ثم أضف $g(y)$ وحدّدها من $F_y=N$.`},
    {h:"غير التامة: عامل التكامل",p:r`لو $\dfrac{M_y-N_x}{N}=f(x)$ فقط ⇒ $\mu=e^{\int f\,dx}$.<br>ولو $\dfrac{N_x-M_y}{M}=g(y)$ فقط ⇒ $\mu=e^{\int g\,dy}$.<br>اضرب المعادلة بـ $\mu$ فتصير تامة.`}
   ],
   summary:[r`تامة: $M_y=N_x$`,r`$F$: كامل $M$ بالنسبة لـ$x$ ثم حدّد $g(y)$`,"غير تامة: جرّب μ(x) ثم μ(y)."],
   examples:[
    {title:"Exact equation",src:"Standard pattern (type 3)",problem:r`Solve: $(2xy+3)\,dx+(x^2-1)\,dy=0$`,
     steps:[["① اختبار",r`$M_y=2x$ و $N_x=2x$ ⇒ تامة`],["② F",r`$F=\int(2xy+3)dx=x^2y+3x+g(y)$`],["③ g",r`$F_y=x^2+g'=x^2-1\Rightarrow g=-y$`],["④ حل",r`$x^2y+3x-y=C$`]],answer:r`$x^2y+3x-y=C$`},
    {title:"Non-exact, integrating factor μ(x)",src:"Standard pattern (type 3)",problem:r`Solve: $(x^2+y^2+x)\,dx+xy\,dy=0$`,
     steps:[["① اختبار",r`$M_y=2y$ ، $N_x=y$ ⇒ غير تامة`],["② عامل",r`$\dfrac{M_y-N_x}{N}=\dfrac{y}{xy}=\dfrac1x\Rightarrow\mu=e^{\ln x}=x$`],["③ ضرب",r`$(x^3+xy^2+x^2)\,dx+x^2y\,dy=0$ ⇒ تامة ($M_y=2xy=N_x$)`],["④ F",r`$F=\dfrac{x^4}{4}+\dfrac{x^2y^2}{2}+\dfrac{x^3}{3}+g(y)$ ⇒ $g'=0$`],["⑤ حل",r`$\dfrac{x^4}{4}+\dfrac{x^2y^2}{2}+\dfrac{x^3}{3}=C$`]],answer:r`$\dfrac{x^4}{4}+\dfrac{x^2y^2}{2}+\dfrac{x^3}{3}=C$`}
   ],
   practice:[
    {q:r`$(y\cos x+2xe^{y})\,dx+(\sin x+x^2e^{y}-1)\,dy=0$`,src:"Exact",ans:r`$y\sin x+x^2e^{y}-y=C$`},
    {q:r`$(3x^2y+2xy+y^3)\,dx+(x^2+y^2)\,dy=0$`,src:"Integrating factor μ(x)",ans:r`$\mu=e^{3x}$ ثم $y\,e^{3x}\left(x^2+\dfrac{y^2}{3}\right)=C$`},
    {q:r`$y\,dx+(x^2y-x)\,dy=0$`,src:"Integrating factor μ(x)",ans:r`$\dfrac{M_y-N_x}{N}=-\dfrac2x\Rightarrow\mu=\dfrac1{x^2}\Rightarrow\dfrac{y^2}{2}-\dfrac yx=C$`}
   ]},
  {id:"d4",title:"Second Order Reducible to First Order",ar:"معادلات الرتبة الثانية القابلة للتخفيض",lec:"النوع 4",mins:60,
   explain:[
    {h:"y غير موجودة (y missing)",p:r`عوّض $p=y'$ ⇒ $y''=\dfrac{dp}{dx}$. تصير معادلة رتبة أولى بـ $p$ و $x$. بعد إيجاد $p$ كامل مرة ثانية لـ $y$.`},
    {h:"x غير موجودة (x missing)",p:r`عوّض $p=y'$ و $y''=p\,\dfrac{dp}{dy}$. تصير معادلة رتبة أولى بـ $p$ و $y$. بعدها $\dfrac{dy}{dx}=p$ وكامل.`}
   ],
   summary:[r`y missing: $p=y'$ ، $y''=\dfrac{dp}{dx}$`,r`x missing: $p=y'$ ، $y''=p\dfrac{dp}{dy}$`,"في النهاية ظهور ثابتين C₁ وC₂."],
   examples:[
    {title:"y missing",src:"Standard pattern (type 4)",problem:r`Solve: $xy''+y'=4x$`,
     steps:[["① تصنيف",r`$y$ ما بتظهر ⇒ $p=y'$`],["② معادلة",r`$xp'+p=4x\Rightarrow(xp)'=4x$`],["③ تكامل",r`$xp=2x^2+C_1\Rightarrow y'=2x+\dfrac{C_1}{x}$`],["④ تكامل ثاني",r`$y=x^2+C_1\ln|x|+C_2$`]],answer:r`$y=x^2+C_1\ln|x|+C_2$`},
    {title:"x missing",src:"Standard pattern (type 4)",problem:r`Solve: $yy''+(y')^2=0$`,
     steps:[["① تصنيف",r`$x$ ما بتظهر ⇒ $p=y'$ ، $y''=p\,\dfrac{dp}{dy}$`],["② معادلة",r`$yp\dfrac{dp}{dy}+p^2=0\Rightarrow p\left(y\dfrac{dp}{dy}+p\right)=0$`],["③ فصل",r`$\dfrac{dp}{p}=-\dfrac{dy}{y}\Rightarrow p=\dfrac{C_1}{y}$`],["④ تكامل",r`$y\,dy=C_1\,dx\Rightarrow\dfrac{y^2}{2}=C_1x+C_2$`]],answer:r`$y^2=Ax+B$`}
   ],
   practice:[
    {q:r`$y''=y'+x$`,src:"y missing",ans:r`$y=C_1e^{x}-\dfrac{x^2}{2}-x+C_2$`},
    {q:r`$y''=\dfrac{2y'}{x}$`,src:"y missing",ans:r`$y=Ax^3+B$`},
    {q:r`$y''=\dfrac{(y')^2}{y}$`,src:"x missing",ans:r`$y=Be^{Ax}$`}
   ]},
  {id:"d5",title:"Constant Coefficients: Complementary Function",ar:"المعاملات الثابتة: الحل المتمم",lec:"النوع 5",mins:70,
   explain:[
    {h:"المعادلة المميزة",p:r`لـ $ay''+by'+cy=0$ عوّض $y=e^{mx}$ ⇒ $am^2+bm+c=0$. وللرتب الأعلى نفس الفكرة (جذور كثيرة الحدود).`},
    {h:"الأنواع الأربعة للجذور",p:r`① جذور حقيقية مختلفة: $y=C_1e^{m_1x}+C_2e^{m_2x}$<br>② جذر مكرر: $y=(C_1+C_2x)\,e^{mx}$ (ولمرتين إضافيتين $C_3x^2$)<br>③ جذور مركبة $\alpha\pm i\beta$: $y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$<br>④ جذور مركبة مكررة: $y=e^{\alpha x}\big[(C_1+C_2x)\cos\beta x+(C_3+C_4x)\sin\beta x\big]$`}
   ],
   summary:["اكتب المعادلة المميزة وحل الجذور.",r`مكرر ⇒ اضرب بـ $x$. مركب ⇒ $e^{\alpha x}(\cos,\sin)$`,r`هذا هو الحل المتمم $y_c$`],
   examples:[
    {title:"Distinct real roots",src:"Standard pattern (type 5)",problem:r`$y''-5y'+6y=0$`,steps:[["① مميزة",r`$m^2-5m+6=0\Rightarrow(m-2)(m-3)=0$`],["② حل",r`$y=C_1e^{2x}+C_2e^{3x}$`]],answer:r`$y=C_1e^{2x}+C_2e^{3x}$`},
    {title:"Complex roots",src:"Standard pattern (type 5)",problem:r`$y''+2y'+5y=0$`,steps:[["① مميزة",r`$m^2+2m+5=0\Rightarrow m=-1\pm2i$`],["② حل",r`$y=e^{-x}(C_1\cos2x+C_2\sin2x)$`]],answer:r`$y=e^{-x}(C_1\cos2x+C_2\sin2x)$`},
    {title:"Triple repeated root",src:"Standard pattern (type 5)",problem:r`$y'''-3y''+3y'-y=0$`,steps:[["① مميزة",r`$(m-1)^3=0\Rightarrow m=1$ ثلاث مرات`],["② حل",r`$y=(C_1+C_2x+C_3x^2)\,e^{x}$`]],answer:r`$y=(C_1+C_2x+C_3x^2)e^{x}$`}
   ],
   practice:[
    {q:r`$y''-4y'+4y=0$`,src:"Repeated root",ans:r`$y=(C_1+C_2x)\,e^{2x}$`},
    {q:r`$y^{(4)}+2y''+y=0$, i.e. $(D^2+1)^2y=0$`,src:"Repeated complex roots",ans:r`$y=(C_1+C_2x)\cos x+(C_3+C_4x)\sin x$`},
    {q:r`$y'''-4y'=0$`,src:"Three roots",ans:r`$y=C_1+C_2e^{2x}+C_3e^{-2x}$`}
   ]},
  {id:"d6",title:"Particular Integral: Variation of Parameters",ar:"الحل الخاص: تغيير الثوابت (VOP)",lec:"النوع 6",mins:90,
   explain:[
    {h:"الرتبة الثانية",p:r`$y''+Py'+Qy=R$ وحلولها المتممة $y_1,y_2$. $W=y_1y_2'-y_2y_1'$ ثم $$y_p=-y_1\int\frac{y_2R}{W}dx+y_2\int\frac{y_1R}{W}dx$$`},
    {h:"الرتبة الثالثة (يطلع بالامتحان)",p:r`اكتب $y_p=u_1y_1+u_2y_2+u_3y_3$ مع $u_i'=\dfrac{W_i}{W}$ حيث $W$ هي محدد Wronskian $3\times3$ (صفوف: $y,\,y',\,y''$)، و$W_i$ نفس المحدد بعد استبدال العمود $i$ بالعمود $(0,\,0,\,R)^T$. ثم كامل لإيجاد $u_i$.`,tip:"المعادلة لازم تكون معامل أعلى مشتقة = 1 قبل ما تقرأ R."}
   ],
   summary:["حل المتمم أولاً ثم Wronskian.",r`رتبة ثانية: $u_1'=-\dfrac{y_2R}{W}$ ، $u_2'=\dfrac{y_1R}{W}$`,r`رتبة ثالثة: $u_i'=\dfrac{W_i}{W}$ (استبدال العمود بـ $(0,0,R)$)`],
   examples:[
    {title:"Second order",src:"Standard pattern (type 6)",problem:r`Solve: $y''+y=\sec x$`,
     steps:[["① متمم",r`$y_1=\cos x$ ، $y_2=\sin x$`],["② Wronskian",r`$W=\cos x\cos x-\sin x(-\sin x)=1$`],["③ u₁′",r`$u_1'=-y_2R/W=-\sin x\sec x=-\tan x\Rightarrow u_1=\ln|\cos x|$`],["④ u₂′",r`$u_2'=y_1R/W=\cos x\sec x=1\Rightarrow u_2=x$`],["⑤ حل",r`$y_p=\cos x\ln|\cos x|+x\sin x$`]],answer:r`$y=C_1\cos x+C_2\sin x+\cos x\ln|\cos x|+x\sin x$`},
    {title:"Third order",src:"Fall 2025 Midterm Q2a",problem:r`Solve: $y'''+4y'=\sec2x$`,
     steps:[["① متمم",r`$m^3+4m=0\Rightarrow m=0,\pm2i$ ⇒ $y_1=1$ ، $y_2=\cos2x$ ، $y_3=\sin2x$`],["② W",r`$W=\begin{vmatrix}1&\cos2x&\sin2x\\0&-2\sin2x&2\cos2x\\0&-4\cos2x&-4\sin2x\end{vmatrix}=8$`],["③ W₁",r`$W_1=2\sec2x\Rightarrow u_1'=\dfrac{\sec2x}{4}\Rightarrow u_1=\dfrac1{16}\ln\left|\dfrac{1+\sin2x}{1-\sin2x}\right|$`],["④ W₂",r`$W_2=-2\Rightarrow u_2'=-\dfrac14\Rightarrow u_2=-\dfrac x4$`],["⑤ W₃",r`$W_3=-2\tan2x\Rightarrow u_3'=-\dfrac{\tan2x}{4}\Rightarrow u_3=\dfrac18\ln|\cos2x|$`],["⑥ حل",r`$y=C_1+C_2\cos2x+C_3\sin2x-\dfrac x4\cos2x+\dfrac18\sin2x\ln|\cos2x|+\dfrac1{16}\ln\left|\dfrac{1+\sin2x}{1-\sin2x}\right|$`]],answer:r`$y_p=-\dfrac x4\cos2x+\dfrac18\sin2x\ln|\cos2x|+\dfrac1{16}\ln\left|\dfrac{1+\sin2x}{1-\sin2x}\right|$`}
   ],
   practice:[
    {q:r`$y''+4y=\tan2x$`,src:"VOP",ans:r`$y_p=-\dfrac14\cos2x\,\ln|\sec2x+\tan2x|$`},
    {q:r`$y''-2y'+y=\dfrac{e^{x}}{x}$`,src:"VOP (Repeated root)",ans:r`$y=(C_1+C_2x+x\ln|x|)\,e^{x}$`},
    {q:r`$y'''-y'=e^{x}$ (try VOP with the $3\times3$ Wronskian, then compare with the operator $D$)`,src:"Third order",ans:r`$y=C_1+C_2e^{x}+C_3e^{-x}+\dfrac x2e^{x}$`}
   ]},
  {id:"d7",title:"Particular Integral: Operator D",ar:"الحل الخاص: العامل D",lec:"النوع 7",mins:80,
   explain:[
    {h:"الفكرة",p:r`اكتب المعادلة $f(D)\,y=R(x)$ فيكون $$y_p=\frac{1}{f(D)}\,R$$ الحالات حسب شكل $R$ (راجع تسمية الحالات بنشرة المعيدة).`},
    {h:"القواعد الأساسية",p:r`• $R=e^{ax}$: $y_p=\dfrac{e^{ax}}{f(a)}$ (لو $f(a)=0$ اضرب بـ $x$ واشتق $f$ ثم عوّض)<br>• $R=\sin ax$ أو $\cos ax$: عوّض $D^2=-a^2$ (لو المقام صفر اضرب بـ $x$)<br>• $R$ كثيرة حدود: اكتب $\dfrac1{f(D)}$ كمتسلسلة بـ $D$ ($\dfrac1{1+D}=1-D+D^2-\cdots$) وطبّقها على $R$<br>• $R=e^{ax}V(x)$: $y_p=e^{ax}\,\dfrac{1}{f(D+a)}\,V$`}
   ],
   summary:[r`$f(D)y=R\Rightarrow y_p=\dfrac{R}{f(D)}$`,r`$e^{ax}$: $D\to a$ ، $\sin/\cos$: $D^2\to-a^2$`,r`كثيرة حدود: متسلسلة ، $e^{ax}V$: $D\to D+a$`],
   examples:[
    {title:"R exponential",src:"Standard pattern (type 7)",problem:r`$(D^2-3D+2)\,y=e^{3x}$`,steps:[["① حل متمم",r`$(D-1)(D-2)=0\Rightarrow y_c=C_1e^{x}+C_2e^{2x}$`],["② y_p",r`$f(3)=9-9+2=2\Rightarrow y_p=\dfrac{e^{3x}}{2}$`],["③ حل",r`$y=C_1e^{x}+C_2e^{2x}+\dfrac{e^{3x}}{2}$`]],answer:r`$y=C_1e^{x}+C_2e^{2x}+\dfrac{e^{3x}}2$`},
    {title:"R sinusoidal",src:"Standard pattern (type 7)",problem:r`$(D^2+4)\,y=\sin3x$`,steps:[["① y_c",r`$y_c=C_1\cos2x+C_2\sin2x$`],["② y_p",r`$D^2\to-9\Rightarrow y_p=\dfrac{\sin3x}{-9+4}=-\dfrac{\sin3x}{5}$`],["③ حل",r`$y=C_1\cos2x+C_2\sin2x-\dfrac{\sin3x}{5}$`]],answer:r`$y=C_1\cos2x+C_2\sin2x-\dfrac15\sin3x$`},
    {title:"R polynomial",src:"Standard pattern (type 7)",problem:r`$(D^2+D)\,y=x^2$`,steps:[["① y_c",r`$D(D+1)=0\Rightarrow y_c=C_1+C_2e^{-x}$`],["② y_p",r`$y_p=\dfrac{1}{D(1+D)}x^2=\dfrac1D(1-D+D^2-\cdots)x^2=\dfrac1D(x^2-2x+2)$`],["③ تكامل",r`$y_p=\dfrac{x^3}{3}-x^2+2x$`]],answer:r`$y=C_1+C_2e^{-x}+\dfrac{x^3}{3}-x^2+2x$`},
    {title:"R = e^{ax}·V",src:"Standard pattern (type 7)",problem:r`$(D^2-2D+1)\,y=xe^{x}$`,steps:[["① y_c",r`$(D-1)^2=0\Rightarrow y_c=(C_1+C_2x)e^{x}$`],["② y_p",r`$y_p=e^{x}\dfrac{1}{(D+1-1)^2}x=e^{x}\dfrac{1}{D^2}x=e^{x}\dfrac{x^3}{6}$`],["③ حل",r`$y=\left(C_1+C_2x+\dfrac{x^3}{6}\right)e^{x}$`]],answer:r`$y=\left(C_1+C_2x+\dfrac{x^3}6\right)e^{x}$`}
   ],
   practice:[
    {q:r`$(D^2-4)\,y=e^{2x}$`,src:"f(a)=0",ans:r`$y_p=\dfrac{x\,e^{2x}}{4}$`},
    {q:r`$(D^2+1)\,y=\cos x$`,src:"Sinusoidal (resonance)",ans:r`$y_p=\dfrac{x\sin x}{2}$`},
    {q:r`$(D^2-1)\,y=x^2$`,src:"Polynomial",ans:r`$y_p=-x^2-2$`},
    {q:r`$(D^2-2D+5)\,y=e^{x}\sin2x$`,src:"e^{ax}V",ans:r`$y_p=-\dfrac x4\,e^{x}\cos2x$`}
   ]},
  {id:"d8",title:"Cauchy-Euler Equation",ar:"معادلة كوشي-أويلر",lec:"ملف الأسئلة 08",mins:60,pending:true},
  {id:"d9",title:"Simultaneous Differential Equations",ar:"المعادلات التفاضلية الآنية",lec:"ملف الأسئلة 09",mins:60,pending:true},
  {id:"d10",title:"Forming the ODE from its Solution",ar:"تكوين المعادلة من حلها",lec:"ملف الأسئلة 10",mins:50,pending:true},
  {id:"d11",title:"Laplace Transform & Inverse Laplace",ar:"تحويل لابلاس ومعكوسه",lec:"ملف الأسئلة 11",mins:100,pending:true},
  {id:"d12",title:"Solving ODEs and Systems by Laplace",ar:"حل المعادلات والأنظمة بلابلاس",lec:"ملف الأسئلة 12",mins:80,pending:true},
  {id:"d13",title:"Numerical Methods for ODEs (Euler, Runge-Kutta)",ar:"الطرق العددية (أويلر ورنج-كوتا)",lec:"ملف الأسئلة 13",mins:80,pending:true},
  {id:"d14",title:"Finite Differences & Numerical PDEs",ar:"الفروق المنتهية والمعادلات الجزئية العددية",lec:"ملف الأسئلة 14",mins:60,pending:true}
  ]
};
})();
