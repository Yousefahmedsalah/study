/* PHM213s — المواضيع 8–14 (كوشي-أويلر، الآنية، تكوين المعادلة، لابلاس، العددي). كل الحلول متحقق منها بحاسب رمزي/عددي. */
(function(){
var r=String.raw;
window.FILL("diffeq",[
{id:"d8",title:"Cauchy-Euler Equation",ar:"معادلة كوشي-أويلر",lec:"ملف الأسئلة 08",mins:60,
 explain:[
  {h:"الفكرة",p:r`معادلة من الشكل $$x^2y''+a\,xy'+b\,y=R(x)$$ غيّر المتغير $x=e^{t}$ أي $t=\ln x$. بالعامل $D=\dfrac{d}{dt}$: $$xy'=Dy,\qquad x^2y''=D(D-1)y$$ فتتحول لمعادلة بمعاملات ثابتة بالمتغير $t$.`},
  {h:"الخطوات",p:r`① عوّض $x=e^t$ ② اكتب $[D(D-1)+aD+b]\,y=R(e^t)$ ③ حل كمعادلة ثابتة المعاملات (جذور مميزة + حل خاص) ④ رجّع $t=\ln x$.<br>للمعادلة المتجانسة: جرّب مباشرة $y=x^{m}$ ⇒ $m(m-1)+am+b=0$.`,tip:"جذر مكرر m: الحل (C₁ + C₂ ln x) x^m. جذور مركبة α±iβ: x^α [C₁cos(β ln x) + C₂ sin(β ln x)]."}
 ],
 summary:[r`$x=e^t$ ، $xy'=Dy$ ، $x^2y''=D(D-1)y$`,"المعادلة المميزة: m(m−1)+am+b = 0 للمتجانسة.","رجّع t = ln x بالنهاية."],
 examples:[
  {title:"Repeated root",src:"Standard pattern (Cauchy-Euler)",problem:r`Solve: $x^2y''-3xy'+4y=0$`,
   steps:[["① تصنيف","Euler equation ⇒ $y=x^m$"],["② مميزة",r`$m(m-1)-3m+4=0\Rightarrow m^2-4m+4=0\Rightarrow m=2$ (مكرر)`],["③ حل",r`$y=x^2\,(C_1+C_2\ln x)$`]],answer:r`$y=x^2(C_1+C_2\ln x)$`},
  {title:"Non-homogeneous Euler equation",src:"Standard pattern (Cauchy-Euler)",problem:r`Solve: $x^2y''-2xy'+2y=x\ln x$`,
   steps:[["① تعويض",r`$x=e^t$: $[D(D-1)-2D+2]\,y=te^{t}\Rightarrow(D-1)(D-2)\,y=te^{t}$`],["② y_c",r`$y_c=C_1e^{t}+C_2e^{2t}=C_1x+C_2x^2$`],["③ y_p",r`$y_p=e^{t}\dfrac{1}{D(D-1)}\,t=-e^{t}\left(\dfrac{t^2}{2}+t\right)$`],["④ حل",r`$y=C_1x+C_2x^2-x\left(\dfrac{\ln^2x}{2}+\ln x\right)$`]],answer:r`$y=C_1x+C_2x^2-x\left(\tfrac12\ln^2x+\ln x\right)$`}
 ],
 practice:[
  {q:r`$x^2y''+xy'+y=0$`,src:"Complex roots",ans:r`$y=C_1\cos(\ln x)+C_2\sin(\ln x)$`},
  {q:r`$x^2y''-xy'-3y=0$`,src:"Distinct roots",ans:r`$y=C_1x^{3}+\dfrac{C_2}{x}$`},
  {q:r`$x^2y''+xy'-y=x^2$`,src:"Non-homogeneous",ans:r`$y=C_1x+\dfrac{C_2}{x}+\dfrac{x^2}{3}$`}
 ]},
{id:"d9",title:"Simultaneous Differential Equations",ar:"المعادلات التفاضلية الآنية",lec:"ملف الأسئلة 09",mins:60,
 explain:[
  {h:"طريقة الحذف (Elimination)",p:r`نظام من معادلتين بمجهولين $x(t),\,y(t)$. استعمل $D=\dfrac{d}{dt}$: اكتب المعادلتين بشكل $(\ldots)x+(\ldots)y=\ldots$ ثم احذف أحد المجهولين (كقاعدة كرامر) لتحصل على معادلة واحدة من رتبة أعلى بمجهول واحد. حلها ثم عوّض بالمعادلة الأولى لإيجاد المجهول الثاني.`,tip:"عدد الثوابت الحرة = رتبة محدد معاملات D. لا تضف ثوابت إضافية عند إيجاد المجهول الثاني، بل عوّض."},
  {h:"نظام متجانس بمعاملات ثابتة",p:r`للنظام $\mathbf{x}'=A\mathbf{x}$: جد القيم الذاتية $\lambda$ من $\det(A-\lambda I)=0$ ثم المتجهات الذاتية. الحل $\mathbf{x}=\sum C_i\,\mathbf{v}_i\,e^{\lambda_i t}$.`}
 ],
 summary:[r`$D=d/dt$ ثم احذف مجهولاً بقاعدة كرامر.`,"حل المعادلة الناتجة ثم عوّض للمجهول الثاني.",r`متجانس: القيم والمتجهات الذاتية لـ $A$.`],
 examples:[
  {title:"Homogeneous system",src:"Standard pattern (simultaneous ODEs)",problem:r`Solve: $\dfrac{dx}{dt}=x+2y,\quad\dfrac{dy}{dt}=4x+3y$`,
   steps:[["① مصفوفة",r`$A=\begin{pmatrix}1&2\\4&3\end{pmatrix}$ ⇒ $\det(A-\lambda I)=\lambda^2-4\lambda-5=0\Rightarrow\lambda=5,\,-1$`],["② متجهات",r`$\lambda=5:\;(1,2)^T$ ؛ $\lambda=-1:\;(1,-1)^T$`],["③ حل",r`$x=Ae^{5t}+Be^{-t},\quad y=2Ae^{5t}-Be^{-t}$`]],answer:r`$x=Ae^{5t}+Be^{-t},\;y=2Ae^{5t}-Be^{-t}$`},
  {title:"Non-homogeneous system (elimination)",src:"Standard pattern (simultaneous ODEs)",problem:r`Solve: $Dx-y=e^{t},\quad Dy-x=0$`,
   steps:[["① حذف",r`من الثانية $y'=x$ ⇒ $y''=x'=y+e^{t}$ ⇒ $y''-y=e^{t}$`],["② y",r`$y_c=C_1e^{t}+C_2e^{-t}$ ؛ رنين: $y_p=\dfrac{t\,e^{t}}{2}$`],["③ x",r`$x=y'=C_1e^{t}-C_2e^{-t}+\dfrac{e^{t}}{2}+\dfrac{t\,e^{t}}{2}$`]],answer:r`$y=C_1e^{t}+C_2e^{-t}+\tfrac t2e^{t},\;x=y'$`}
 ],
 practice:[
  {q:r`$\dfrac{dx}{dt}=2x+y,\quad\dfrac{dy}{dt}=-x+2y,\quad x(0)=1,\;y(0)=0$`,src:"Complex eigenvalues",ans:r`$x=e^{2t}\cos t,\;y=-e^{2t}\sin t$`},
  {q:r`$Dx+y=0,\quad Dy-x=0$`,src:"Elimination",ans:r`$x=C_1\cos t+C_2\sin t,\;y=-x'$`}
 ]},
{id:"d10",title:"Forming the ODE from its Solution",ar:"تكوين المعادلة من حلها",lec:"ملف الأسئلة 10",mins:50,
 explain:[
  {h:"من الأساس (ثابتة المعاملات)",p:r`إذا أعطوك أساس الحل المتمم (مثلاً $e^{x},e^{-x},e^{x}\sin x,e^{x}\cos x$) جد الجذور المميزة ثم اكتب المعادلة المميزة واضربها: $e^{\alpha x}\sin\beta x$ يعني الجذور $\alpha\pm i\beta$ وعامل $m^2-2\alpha m+\alpha^2+\beta^2$. بعدها $m\to D$.`},
  {h:"من حل فيه ثوابت اختيارية",p:r`اشتق عدد مرات يساوي عدد الثوابت ثم احذف الثوابت (بنظام معادلات أو بمحدد). مثال: $y=C_1x+C_2x^2$ ⇒ معادلة من الرتبة الثانية.`,tip:"عدد الثوابت الاختيارية = رتبة المعادلة."}
 ],
 summary:["جذور من الأساس ← معادلة مميزة ← D.","ثوابت اختيارية: اشتق واحذفها.","رتبة المعادلة = عدد الثوابت."],
 examples:[
  {title:"Constant-coefficient ODE from a basis",src:"Exam-style question (Forming the ODE)",problem:r`Construct the linear ODE with constant coefficients whose complementary function has the basis $e^{x},\,e^{-x},\,e^{x}\sin x,\,e^{x}\cos x$.`,
   steps:[["① جذور",r`$e^{x}:m=1$ ؛ $e^{-x}:m=-1$ ؛ $e^{x}\sin x,e^{x}\cos x:m=1\pm i$`],["② مميزة",r`$(m-1)(m+1)(m^2-2m+2)=m^4-2m^3+m^2+2m-2$`],["③ معادلة",r`$y^{(4)}-2y'''+y''+2y'-2y=0$`]],answer:r`$y^{(4)}-2y'''+y''+2y'-2y=0$`},
  {title:"Eliminating arbitrary constants",src:"Standard pattern (Forming the ODE)",problem:r`Find the ODE whose general solution is $y=C_1x+C_2x^2$.`,
   steps:[["① اشتق",r`$y'=C_1+2C_2x,\quad y''=2C_2$`],["② احذف",r`$C_2=\dfrac{y''}2,\;C_1=y'-xy''$ ثم $y=x(y'-xy'')+\dfrac{x^2y''}{2}$`],["③ ناتج",r`$x^2y''-2xy'+2y=0$`]],answer:r`$x^2y''-2xy'+2y=0$`}
 ],
 practice:[
  {q:r`Find the ODE with general solution $y=C_1e^{x}+C_2e^{2x}$.`,src:"Constants elimination",ans:r`$y''-3y'+2y=0$`},
  {q:r`Find the ODE with general solution $y=A\cos(2x+B)$.`,src:"Constants elimination",ans:r`$y''+4y=0$`},
  {q:r`Find the constant-coefficient ODE with basis $1,\,e^{2x},\,xe^{2x}$.`,src:"From a basis",ans:r`$m(m-2)^2=m^3-4m^2+4m\Rightarrow y'''-4y''+4y'=0$`}
 ]},
{id:"d11",title:"Laplace Transform & Inverse Laplace",ar:"تحويل لابلاس ومعكوسه",lec:"ملف الأسئلة 11",mins:100,
 explain:[
  {h:"التعريف وأهم التحويلات",p:r`$$\mathcal{L}\{f(t)\}=F(s)=\int_0^{\infty}e^{-st}f(t)\,dt$$ $$\mathcal{L}\{1\}=\frac1s,\quad\mathcal{L}\{t^n\}=\frac{n!}{s^{n+1}},\quad\mathcal{L}\{e^{at}\}=\frac1{s-a}$$ $$\mathcal{L}\{\sin\omega t\}=\frac{\omega}{s^2+\omega^2},\quad\mathcal{L}\{\cos\omega t\}=\frac{s}{s^2+\omega^2}$$`},
  {h:"الخواص",p:r`• <b>الإزاحة الأولى</b>: $\mathcal{L}\{e^{at}f(t)\}=F(s-a)$<br>• <b>الضرب بـ $t$</b>: $\mathcal{L}\{t\,f(t)\}=-F'(s)$<br>• <b>المشتقات</b>: $\mathcal{L}\{y'\}=sY-y(0)$ ، $\mathcal{L}\{y''\}=s^2Y-sy(0)-y'(0)$<br>• <b>دالة الخطوة</b>: $\mathcal{L}\{u(t-a)f(t-a)\}=e^{-as}F(s)$ (الإزاحة الثانية)<br>• <b>الالتفاف</b>: $\mathcal{L}\{f*g\}=F(s)\,G(s)$`},
  {h:"المعكوس",p:r`① فكّك الكسر بالكسور الجزئية ② أكمل المربع للمقام التربيعي: $s^2+bs+c=(s+\tfrac b2)^2+\omega^2$ ③ استعمل الجدول وخاصية الإزاحة.`}
 ],
 summary:["احفظ جدول التحويلات الأساسية.","الإزاحة الأولى: s → s−a ، الثانية: e^{−as}.","المعكوس: كسور جزئية + إكمال مربع."],
 examples:[
  {title:"Forward transform with shift",src:"Standard pattern (Laplace)",problem:r`Find $\mathcal{L}\{t^2e^{3t}\}$ and $\mathcal{L}\{t\cos3t\}$.`,
   steps:[["① إزاحة",r`$\mathcal{L}\{t^2\}=\dfrac2{s^3}\Rightarrow\mathcal{L}\{t^2e^{3t}\}=\dfrac{2}{(s-3)^3}$`],["② ضرب بـ t",r`$\mathcal{L}\{\cos3t\}=\dfrac{s}{s^2+9}\Rightarrow-\dfrac{d}{ds}\dfrac{s}{s^2+9}=\dfrac{s^2-9}{(s^2+9)^2}$`]],answer:r`$\dfrac{2}{(s-3)^3}$ ؛ $\dfrac{s^2-9}{(s^2+9)^2}$`},
  {title:"Inverse by completing the square",src:"Standard pattern (inverse Laplace)",problem:r`Find $\mathcal{L}^{-1}\left\{\dfrac{3s+1}{s^2-2s+5}\right\}$.`,
   steps:[["① مربع",r`$s^2-2s+5=(s-1)^2+4$`],["② بسط",r`$3s+1=3(s-1)+4$`],["③ معكوس",r`$\dfrac{3(s-1)}{(s-1)^2+4}+\dfrac{4}{(s-1)^2+4}\to e^{t}\left(3\cos2t+2\sin2t\right)$`]],answer:r`$e^{t}(3\cos2t+2\sin2t)$`},
  {title:"Inverse by partial fractions",src:"Standard pattern (inverse Laplace)",problem:r`Find $\mathcal{L}^{-1}\left\{\dfrac{1}{s(s+1)(s+2)}\right\}$.`,
   steps:[["① تفكيك",r`$\dfrac1{s(s+1)(s+2)}=\dfrac{1/2}{s}-\dfrac{1}{s+1}+\dfrac{1/2}{s+2}$`],["② معكوس",r`$\tfrac12-e^{-t}+\tfrac12e^{-2t}$`]],answer:r`$\tfrac12-e^{-t}+\tfrac12e^{-2t}$`}
 ],
 practice:[
  {q:r`Find $\mathcal{L}\{e^{-t}\sin2t\}$.`,src:"First shift",ans:r`$\dfrac{2}{(s+1)^2+4}$`},
  {q:r`Find $\mathcal{L}\{(t-2)\,u(t-2)\}$.`,src:"Second shift",ans:r`$\dfrac{e^{-2s}}{s^2}$`},
  {q:r`Find $\mathcal{L}^{-1}\left\{\dfrac{2s+3}{(s+1)^2(s+3)}\right\}$.`,src:"Repeated factor",ans:r`$\tfrac12te^{-t}+\tfrac34e^{-t}-\tfrac34e^{-3t}$`},
  {q:r`Find $\mathcal{L}^{-1}\left\{\dfrac{s}{(s^2+4)^2}\right\}$.`,src:"Repeated quadratic",ans:r`$\tfrac14\,t\sin2t$`}
 ]},
{id:"d12",title:"Solving ODEs and Systems by Laplace",ar:"حل المعادلات والأنظمة بلابلاس",lec:"ملف الأسئلة 12",mins:80,
 explain:[
  {h:"الخطوات",p:r`① خذ لابلاس للطرفين مع $\mathcal{L}\{y'\}=sY-y(0)$ و $\mathcal{L}\{y''\}=s^2Y-sy(0)-y'(0)$ ② حل جبرياً لـ $Y(s)$ ③ فكّك بالكسور الجزئية ④ خذ المعكوس.`,tip:"الشروط الابتدائية تدخل تلقائياً بالخطوة 1، فما في ثوابت اختيارية."},
  {h:"الأنظمة",p:r`خذ لابلاس لكل معادلة ثم حل نظام جبري بمجهولين $X(s),Y(s)$ (قاعدة كرامر) ثم المعكوس لكل منهما.`}
 ],
 summary:["لابلاس للطرفين مع الشروط الابتدائية.","حل جبري لـ Y(s) ثم كسور جزئية.","المعكوس يعطي الحل الخاص مباشرة."],
 examples:[
  {title:"Initial value problem",src:"Standard pattern (Laplace method)",problem:r`Solve $y''-3y'+2y=e^{-t}$ with $y(0)=1,\;y'(0)=0$.`,
   steps:[["① لابلاس",r`$s^2Y-s-3(sY-1)+2Y=\dfrac1{s+1}$`],["② جبر",r`$(s^2-3s+2)Y=s-3+\dfrac1{s+1}\Rightarrow Y=\dfrac{s^2-2s-2}{(s+1)(s-1)(s-2)}$`],["③ كسور",r`$Y=\dfrac{1/6}{s+1}+\dfrac{3/2}{s-1}-\dfrac{2/3}{s-2}$`],["④ معكوس",r`$y=\tfrac16e^{-t}+\tfrac32e^{t}-\tfrac23e^{2t}$`]],answer:r`$y=\tfrac16e^{-t}+\tfrac32e^{t}-\tfrac23e^{2t}$`},
  {title:"Resonance",src:"Standard pattern (Laplace method)",problem:r`Solve $y''+4y=\sin2t$ with $y(0)=0,\;y'(0)=1$.`,
   steps:[["① لابلاس",r`$(s^2+4)Y=1+\dfrac{2}{s^2+4}$`],["② Y",r`$Y=\dfrac{1}{s^2+4}+\dfrac{2}{(s^2+4)^2}$`],["③ معكوس",r`$\mathcal{L}^{-1}\left\{\dfrac1{s^2+4}\right\}=\tfrac12\sin2t$ ؛ $\mathcal{L}^{-1}\left\{\dfrac{2}{(s^2+4)^2}\right\}=\tfrac18\sin2t-\tfrac14t\cos2t$`],["④ حل",r`$y=\tfrac58\sin2t-\tfrac14t\cos2t$`]],answer:r`$y=\tfrac58\sin2t-\tfrac14t\cos2t$`}
 ],
 practice:[
  {q:r`Solve $\dfrac{dx}{dt}=2x+y,\;\dfrac{dy}{dt}=-x+2y$ with $x(0)=1,\;y(0)=0$ using Laplace.`,src:"System",ans:r`$x=e^{2t}\cos t,\;y=-e^{2t}\sin t$`},
  {q:r`Solve $y'+2y=e^{-t}$, $y(0)=0$.`,src:"First order IVP",ans:r`$y=e^{-t}-e^{-2t}$`}
 ]},
{id:"d13",title:"Numerical Methods for ODEs (Euler, Runge-Kutta)",ar:"الطرق العددية (أويلر ورنج-كوتا)",lec:"ملف الأسئلة 13",mins:80,
 explain:[
  {h:"المسألة",p:r`نريد حل $y'=f(x,y)$ ، $y(x_0)=y_0$ بخطوة $h$ لإيجاد $y_{n+1}$ عند $x_{n+1}=x_n+h$.`},
  {h:"الطرق",p:r`• <b>Euler</b>: $y_{n+1}=y_n+h\,f(x_n,y_n)$<br>• <b>Improved Euler (Heun)</b>: $k_1=f(x_n,y_n)$ ، $k_2=f(x_n+h,\,y_n+hk_1)$ ، $y_{n+1}=y_n+\dfrac h2(k_1+k_2)$<br>• <b>Runge-Kutta 4</b>: $$k_1=f(x_n,y_n),\;k_2=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_1\right),\;k_3=f\!\left(x_n+\tfrac h2,\,y_n+\tfrac h2k_2\right),\;k_4=f(x_n+h,\,y_n+hk_3)$$ $$y_{n+1}=y_n+\frac h6\,(k_1+2k_2+2k_3+k_4)$$`,tip:"الدقة: Euler من الرتبة 1، Heun من 2، RK4 من 4. اكتب جدول (x, y, k...) واحتفظ بـ 4-5 خانات عشرية."}
 ],
 summary:[r`Euler: $y_{n+1}=y_n+hf$`,"Heun: متوسط ميلين.","RK4: أربعة ميول بوزن 1,2,2,1."],
 examples:[
  {title:"Euler and Improved Euler",src:"Standard pattern (Euler method)",problem:r`Given $y'=x+y$, $y(0)=1$, find $y(0.2)$ with $h=0.1$ using (a) Euler (b) Improved Euler.`,
   steps:[["① Euler",r`$y_1=1+0.1(0+1)=1.1$ ؛ $y_2=1.1+0.1(0.1+1.1)=1.22$`],["② Heun خطوة 1",r`$k_1=1,\;k_2=f(0.1,1.1)=1.2\Rightarrow y_1=1+0.05(2.2)=1.11$`],["③ Heun خطوة 2",r`$k_1=1.21,\;k_2=f(0.2,1.231)=1.431\Rightarrow y_2=1.11+0.05(2.641)=1.24205$`]],answer:r`Euler: $1.2200$ ؛ Heun: $1.2421$ (الدقيق $1.2428$)`},
  {title:"Runge-Kutta 4",src:"Standard pattern (Runge-Kutta)",problem:r`Same problem: find $y(0.2)$ in one RK4 step with $h=0.2$.`,
   steps:[["① الميول",r`$k_1=1,\;k_2=f(0.1,1.1)=1.2,\;k_3=f(0.1,1.12)=1.22,\;k_4=f(0.2,1.244)=1.444$`],["② y",r`$y_1=1+\dfrac{0.2}{6}(1+2.4+2.44+1.444)=1.2428$`]],answer:r`$y(0.2)\approx1.2428$ (الدقيق $1.24281$)`}
 ],
 practice:[
  {q:r`$y'=x^2+y^2$, $y(0)=1$, $h=0.1$: find $y(0.2)$ with Euler.`,src:"Euler",ans:r`$y_1=1.1,\;y_2=1.222$`},
  {q:r`$y'=x^2+y^2$, $y(0)=1$: one RK4 step with $h=0.2$.`,src:"RK4",ans:r`$y(0.2)\approx1.2530$`}
 ]},
{id:"d14",title:"Finite Differences & Numerical PDEs",ar:"الفروق المنتهية والمعادلات الجزئية العددية",lec:"ملف الأسئلة 14",mins:60,
 explain:[
  {h:"صيغ الفروق",p:r`$$f'(x)\approx\frac{f(x+h)-f(x-h)}{2h},\qquad f''(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$$`},
  {h:"معادلة لابلاس/بواسون على شبكة",p:r`لـ $\dfrac{\partial^2T}{\partial x^2}+\dfrac{\partial^2T}{\partial y^2}=f(x,y)$ وخطوة $h$ بالاتجاهين (طريقة الخمس نقاط): $$T_{i+1,j}+T_{i-1,j}+T_{i,j+1}+T_{i,j-1}-4T_{i,j}=h^2f(x_i,y_j)$$ اكتب معادلة لكل نقطة داخلية وعوّض قيم الحدود المعلومة ثم حل نظام خطي.`}
 ],
 summary:["مشتقة ثانية: (f₊ − 2f + f₋)/h².","خمس نقاط: مجموع الجيران − 4T = h²f.","كل نقطة داخلية = معادلة."],
 examples:[
  {title:"Poisson equation on a plate",src:"Exam-style question (Finite Differences)",problem:r`A $3.0\times3.0\,\text{m}$ plate: use finite differences ($h=1$) to solve $\dfrac{\partial^2T}{\partial x^2}+\dfrac{\partial^2T}{\partial y^2}=xe^{y}$ at the interior grid points, with $T(x,0)=50$, $T(x,3)=50+20x$, $T(0,y)=50$, $T(3,y)=50+20y$.`,
   steps:[["① نقاط","الداخلية: $T_{11},T_{21},T_{12},T_{22}$ (x,y)."],["② معادلات",r`$T_{21}+T_{12}-4T_{11}=e-100=-97.28$<br>$T_{11}+T_{22}-4T_{21}=2e-120=-114.56$<br>$T_{22}+T_{11}-4T_{12}=e^2-120=-112.61$<br>$T_{12}+T_{21}-4T_{22}=2e^2-180=-165.22$`],["③ حل",r`نظام $4\times4$ (حذف أو Gauss-Seidel)`]],answer:r`$T_{11}\approx54.19,\;T_{21}\approx59.98,\;T_{12}\approx59.49,\;T_{22}\approx71.17$`}
 ],
 practice:[
  {q:r`Write the five-point formula for $\nabla^2T=0$ at an interior point and explain how the boundary values enter.`,src:"Theory",ans:r`$T_{i,j}=\tfrac14(T_{i+1,j}+T_{i-1,j}+T_{i,j+1}+T_{i,j-1})$ ؛ الحدود المعلومة تنتقل للطرف الأيمن.`},
  {q:r`Use central differences to approximate $f'(1)$ for $f=x^3$ with $h=0.1$.`,src:"Derivative formula",ans:r`$\dfrac{1.1^3-0.9^3}{0.2}=3.01$`}
 ]}
]);
})();
