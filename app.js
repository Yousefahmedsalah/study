(function(){
"use strict";
var C = window.COURSES, ORDER = Object.keys(C).sort(function(a,b){return C[a].exam<C[b].exam?-1:1});
var KEY = "studybook.v1";
var S = {done:{}, visits:[], notes:{}, perDay:2, ink:{}};
try{ var raw = localStorage.getItem(KEY); if(raw) S = Object.assign(S, JSON.parse(raw)); }catch(e){}
var saveT; function save(){ clearTimeout(saveT); saveT=setTimeout(function(){ var w=function(){ try{localStorage.setItem(KEY, JSON.stringify(S));}catch(e){} }; if(window.requestIdleCallback) requestIdleCallback(w,{timeout:2500}); else w(); },1200); }
window.addEventListener("pagehide",function(){ flush(); });
document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden"){ clearTimeout(saveT); try{localStorage.setItem(KEY, JSON.stringify(S));}catch(e){} } });
function flush(){ try{localStorage.setItem(KEY, JSON.stringify(S));}catch(e){} }

/* ---------- dates ---------- */
function iso(d){ var m=d.getMonth()+1, dd=d.getDate(); return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(dd<10?"0":"")+dd; }
function parse(s){ var p=s.split("-"); return new Date(+p[0],+p[1]-1,+p[2]); }
function today(){ var d=new Date(); return new Date(d.getFullYear(),d.getMonth(),d.getDate()); }
function diff(a,b){ return Math.round((b-a)/864e5); }
var DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
var MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
function fmt(d){ return DAYS[d.getDay()]+" "+d.getDate()+" "+MONTHS[d.getMonth()]; }
var T0 = iso(today());
var prevVisit = S.visits.length ? S.visits[S.visits.length-1] : null;
if(S.visits.indexOf(T0)<0){ S.visits.push(T0); flush(); }

/* ---------- progress ---------- */
function isDone(c,t){ return !!S.done[c+":"+t]; }
function prog(c){ var ts=C[c].topics, n=0; ts.forEach(function(t){ if(isDone(c,t.id)) n++; }); return {n:n,total:ts.length}; }
function remaining(c){ return C[c].topics.filter(function(t){return !isDone(c,t.id);}); }

/* ---------- جدول المذاكرة (من ملف الجدول: فاينل Fall 2026، 5 ساعات باليوم) ---------- */
var PH=[
 ["2026-11-29","2026-12-12","1 بناء",{thermal:1.5,diffeq:1,mom:1.5,manuf:.5,elec:.5}],
 ["2026-12-13","2026-12-26","2 تثبيت",{thermal:1.5,diffeq:1.5,mom:1,manuf:.5,elec:.5}],
 ["2026-12-27","2027-01-01","Thermo 3",{thermal:2.5,diffeq:1.5,mom:.5,manuf:.5}],
 ["2027-01-03","2027-01-04","DE 4",{diffeq:3.5,manuf:1,mom:.5}],
 ["2027-01-06","2027-01-10","Manu 5",{manuf:3,elec:1.5,mom:.5}],
 ["2027-01-12","2027-01-16","Circuits 6",{elec:3,mom:2}],
 ["2027-01-18","2027-01-21","MoM 7",{mom:5}]];
var FRI={"2026-12-04":[["mom",2,1],["thermal",1.5],["diffeq",1.5]],"2026-12-11":[["thermal",2,1],["diffeq",1.5],["mom",1.5]],"2026-12-18":[["diffeq",2,1],["mom",1.5],["thermal",1.5]],"2026-12-25":[["mom",2,1],["thermal",1.5],["diffeq",1.5]],
 "2027-01-01":[["thermal",2,1],["thermal",1,0,"غلطات"],["diffeq",2]],"2027-01-08":[["manuf",2,1],["elec",1.5],["mom",1.5]],"2027-01-15":[["elec",2,1],["mom",1.5]]};
var EXAM={"2027-01-02":{c:"thermal",t:"امتحان Thermo (الفترة الأولى)",items:[["thermal",.75,0,"قبل الامتحان: القوانين فقط (45 د)"],["diffeq",3,0,"بعد الامتحان"]],rev:"دفتر غلطات Thermo فقط"},
 "2027-01-05":{c:"diffeq",t:"امتحان DE (الفترة الثانية)",items:[["diffeq",2,0,"صباحاً قبل الامتحان"],["manuf",2,0,"بعد الامتحان"]],rev:"دفتر غلطات DE فقط"},
 "2027-01-11":{c:"manuf",t:"امتحان Manufacturing (الفترة الثانية)",items:[["manuf",2,0,"تسميع صباحاً"],["elec",2,0,"بعد الامتحان"]],rev:"دفتر غلطات Manu فقط"},
 "2027-01-17":{c:"elec",t:"امتحان Circuits (الفترة الأولى)",items:[["elec",1,0,"القوانين فقط"],["mom",3.5,0,"بعد الامتحان"]],rev:"دفتر غلطات Circuits فقط"},
 "2027-01-22":{c:"mom",t:"امتحان MoM (الفترة الأولى)",items:[],rev:"الليلة قبل: دفتر الغلطات فقط وبكّر بالنوم"}};
var FINAL={thermal:["2026-12-30","2026-12-31","2027-01-01"],diffeq:["2027-01-03","2027-01-04"],manuf:["2027-01-09","2027-01-10"],elec:["2027-01-14","2027-01-16"],mom:["2027-01-19","2027-01-20","2027-01-21"]};
var CN={thermal:"Thermo",diffeq:"DE",manuf:"Manu",elec:"Circuits",mom:"MoM"};
function fh(h){ return String(h).replace(".5",".5"); }
var PLAN=(function(){
  var out=[], d=parse("2026-11-29"), end=parse("2027-01-22");
  for(; d<=end; d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)){
    var k=iso(d), dow=d.getDay(), day={d:k,date:new Date(d),items:[],rev:[],phase:"",exam:null};
    var ph=PH.filter(function(p){return k>=p[0]&&k<=p[1];})[0]; day.phase=ph?ph[2]:"";
    if(EXAM[k]){ var e=EXAM[k]; day.exam=e; day.phase="امتحان"; day.items=e.items.map(function(i){return {c:i[0],h:i[1],n:i[3]};}); day.rev=[e.rev]; out.push(day); continue; }
    if(FRI[k]) day.items=FRI[k].map(function(i){return {c:i[0],h:i[1],full:!!i[2],n:i[3]};});
    else if(ph) Object.keys(ph[3]).forEach(function(c){ day.items.push({c:c,h:ph[3][c]}); });
    day.rev.push("10 د: غلطات امبارح");
    var fin=null; Object.keys(FINAL).forEach(function(c){ if(FINAL[c].indexOf(k)>=0) fin=c; });
    if(dow===4) day.rev.push("مراجعة تراكمية 30 د: أعد حل 3 أسئلة قديمة من كل مادة");
    if(dow===5 && day.items.some(function(i){return i.full;})) day.rev.push("بعد الامتحان 30 د: حلل غلطاتك");
    if(fin) day.rev.push("مراجعة نهائية "+CN[fin]);
    out.push(day);
  }
  return out;
})();
function planDay(k){ return PLAN.filter(function(x){return x.d===k;})[0]; }
function nextTopics(c,n){ return remaining(c).filter(function(t){return true;}).slice(0,n); }
function shareBtn(c,t){ if(!t||t.pending) return ''; return '<button class="shr" data-sc="'+c+'" data-st="'+t.id+'" aria-label="مشاركة PDF لـ Notability" title="مشاركة PDF لـ Notability">'+svg("share")+'</button>'; }
function gtoast(m){ var t=document.getElementById("toast"); if(!t){ t=document.createElement("div"); t.id="toast"; t.className="toast"; t.setAttribute("dir","rtl"); document.body.appendChild(t); } t.textContent=m; t.hidden=false; }
function shareTopic(c,t){ gtoast("جاري تجهيز الملف للمشاركة…"); if(window.loadExportLibs) window.loadExportLibs(); window.__autoShare=true; var h="#topic-"+c+"-"+t; if(location.hash===h) route(); else location.hash=h; }
document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest(".shr"); if(b){ e.preventDefault(); e.stopPropagation(); shareTopic(b.dataset.sc,b.dataset.st); } },true);
function dayItemsHtml(day,suggest){
  return day.items.map(function(it){
    var sb=''; var h='<div class="slot">'+courseDot(it.c)+'<div><b>'+esc(C[it.c].ar)+'</b> · '+fh(it.h)+' ساعة'+(it.full?' · <span class="pill warm">امتحان كامل بالوقت</span>':'')+(it.n?' <span class="muted">('+esc(it.n)+')</span>':'');
    if(suggest&&!it.full&&!day.exam){ var nt=nextTopics(it.c,1)[0]; if(nt){ h+='<br><a href="#topic-'+it.c+'-'+nt.id+'">الموضوع الجاي: '+esc(nt.ar)+'</a>'; sb=shareBtn(it.c,nt); } else h+='<br><span class="muted">خلّصت مواضيع المادة: حل أسئلة سابقة من صفحة الأسئلة</span>'; }
    if(it.full) h+='<br><a href="#questions-'+it.c+'">اختار الأسئلة من صفحة الأسئلة</a>';
    return h+'</div>'+sb+'</div>'; }).join("");
}
function planFor(dt){ var k=iso(dt); var f=PLAN[0], l=PLAN[PLAN.length-1]; if(k<f.d) return f; if(k>l.d) return null; return planDay(k); }
/* the plan card the home page shows: today's plan, or the next unfinished one if today is done */
function currentPlanDay(){
  var day=planFor(today()), isNext=false, di=-1;
  if(day){ di=PLAN.indexOf(day); while(day&&S.days&&S.days[day.d]){ day=PLAN[++di]||null; isNext=true; } }
  return {day:day, isNext:isNext, di:day?di:-1};
}
function vPrevPlan(key){
  tab("home"); setTitle("الخطة السابقة","home");
  var cur=currentPlanDay();
  var i=cur.di>=0?cur.di:PLAN.length;
  var day=key?(planDay(key)||null):(i>0?PLAN[i-1]:null);
  if(!day){ view.innerHTML='<div class="card"><p class="muted">ما في خطة قبل هاد اليوم.</p><a class="btn ghost sm" style="text-decoration:none" href="#home">رجوع</a></div>'; return; }
  var done=!!(S.days&&S.days[day.d]), pi=PLAN.indexOf(day);
  var h='<div class="card today"><div class="row" style="justify-content:space-between"><h3>الخطة السابقة · '+fmt(day.date)+'</h3><span class="pill'+(done?'':' warm')+'">'+(done?'منجزة':'ما منجزة')+'</span></div>'+
    (day.exam?'<p><b>'+esc(day.exam.t)+'</b></p>':'')+dayItemsHtml(day,false)+
    '<div class="rv2">'+day.rev.map(function(r){return '<div>• '+esc(r)+'</div>';}).join("")+'</div>'+
    '<div class="row" style="margin-top:10px;flex-wrap:wrap">'+(pi>0?'<a class="btn ghost sm" style="text-decoration:none" href="#prevplan-'+PLAN[pi-1].d+'">اليوم اللي قبله</a>':'')+'<a class="btn sm" style="text-decoration:none" href="#home">الخطة الحالية</a><a class="btn ghost sm" style="text-decoration:none" href="#plan">الجدول كامل</a></div></div>';
  view.innerHTML=h;
}

/* ---------- helpers ---------- */
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function el(html){ var d=document.createElement("div"); d.innerHTML=html; return d.firstElementChild; }
var view=document.getElementById("view"), titleEl=document.getElementById("title"), backBtn=document.getElementById("backBtn");
function setTitle(t,back){ titleEl.textContent=t; document.title=t==="دفتر الدراسة"?t:t+" · دفتر الدراسة"; if(back){backBtn.hidden=false;backBtn.onclick=function(){ location.hash=back; };} else backBtn.hidden=true; }
function tab(name){ document.querySelectorAll(".tabs a").forEach(function(a){ if(a.dataset.tab===name) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); }); }
function courseDot(c){ return '<i class="dot" style="background:'+C[c].color+'"></i>'; }
function daysTo(c){ return diff(today(), parse(C[c].exam)); }

/* ---------- views ---------- */
var DUA = {
 ayah1:"﴿ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي ﴾",
 ayah2:"﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾",
 d:["اللهم لا سهل إلا ما جعلته سهلاً، وأنت تجعل الحزن إذا شئت سهلاً.","اللهم افتح علينا فتوح العارفين، وارزقنا فهم النبيين، وحفظ المرسلين والملائكة المقربين.","اللهم إني أستودعك ما قرأت وما حفظت وما تعلمت، فرده علي عند حاجتي إليه، إنك على كل شيء قدير.","اللهم وفقنا ويسّر لنا ونجّحنا، وبارك لنا في أوقاتنا وجهدنا، واجعل ما نتعلمه علماً نافعاً ننفع به أهلنا وبلدنا."]
};
function vDua(){
  tab(""); setTitle("بسم الله");
  view.innerHTML='<section class="dua"><div class="ayah">'+DUA.ayah1+'</div><div class="ayah">'+DUA.ayah2+'</div>'+
   DUA.d.map(function(x){return '<div class="small">'+x+'</div>';}).join("")+
   '<div class="seal">اللهم وفّقنا ونجّحنا وسدّد خطانا</div><div><button class="btn" id="go">ابدأ الدراسة</button></div></section>';
  document.getElementById("go").onclick=function(){ try{sessionStorage.setItem("dua","1");}catch(e){} location.hash="home"; };
}
function vHome(){
  tab("home"); setTitle("دفتر الدراسة");
  var nextC=ORDER.filter(function(c){return daysTo(c)>=0;})[0];
  var tot=0, dn=0; ORDER.forEach(function(c){var p=prog(c); tot+=p.total; dn+=p.n;});
  var cur=currentPlanDay(), off=Math.max(0,Math.min(S.homeOff||0,cur.di>0?cur.di:0)), day=off?PLAN[cur.di-off]:cur.day, isNext=cur.isNext, h='';
  if(prevVisit && prevVisit!==T0){ var gap=diff(parse(prevVisit), today()); if(gap>1) h+='<div class="card" style="margin-bottom:14px">غبت '+(gap-1)+' يوم. حسب قاعدة الجدول: ما تعوّضه بزيادة ساعات، كمّل من اليوم.</div>'; }
  h+='<div class="row" style="justify-content:space-between;margin-bottom:12px"><div><div class="muted">أول امتحان</div><b style="font-size:1.4rem">'+(nextC?C[nextC].ar+" بعد "+daysTo(nextC)+" يوم":"انتهت الامتحانات")+'</b></div><div class="pill">أنجزت '+dn+' من '+tot+' موضوع</div></div>';
  if(day){
    var done=!!(S.days&&S.days[day.d]);
    h+='<div class="card today"><div class="row" style="justify-content:space-between"><h3>'+(off?'الخطة السابقة':isNext?'الخطة التالية':'خطة اليوم')+' · '+fmt(day.date)+'</h3><span class="pill">'+esc(day.phase)+'</span></div>'+(day.exam?'<p><b>'+esc(day.exam.t)+'</b></p>':'')+dayItemsHtml(day,true)+
      '<div class="rv2">'+day.rev.map(function(r){return '<div>• '+esc(r)+'</div>';}).join("")+'</div><div class="row" style="margin-top:10px"><button class="btn sm" id="dayDone">'+(done?'✓ خلّصت اليوم (إلغاء)':'خلّصت خطة اليوم')+'</button>'+(!done&&S.rounds&&S.rounds.length?'<button class="btn ghost sm" id="dayUndo">تراجع</button>':'')+'<a class="btn ghost sm" style="text-decoration:none" href="#plan">الجدول كامل</a>'+(cur.di-off>0?'<button class="btn ghost sm" id="homePrev">الخطة السابقة</button>':'')+(off?'<button class="btn ghost sm" id="homeCur">الخطة الحالية</button>':'')+'</div></div>';
  }
  h+='<h2>المواد</h2><div class="grid">'+ORDER.map(courseCard).join("")+'</div>';
  view.innerHTML=h; if(window.SBX&&SBX.home) SBX.home(view);
  var b=document.getElementById("dayDone"); if(b) b.onclick=function(){ S.days=S.days||{}; if(S.days[day.d]){ delete S.days[day.d]; flush(); vHome(); return; }
    /* finishing a round: mark the topic shown for each subject done, keep the same subjects and hours, show the next unfinished topics */
    var ks=[]; if(!day.exam) day.items.forEach(function(it){ if(it.full) return; var nt=nextTopics(it.c,1)[0]; if(nt){ var k=it.c+":"+nt.id; if(!S.done[k]){ S.done[k]=T0; ks.push(k); } } });
    if(!ks.length){ S.days[day.d]=1; if(off) S.homeOff=0; }
    else { S.rounds=S.rounds||[]; S.rounds.push(ks); if(S.rounds.length>30) S.rounds.shift(); }
    flush(); vHome(); };
  var bu=document.getElementById("dayUndo"); if(bu) bu.onclick=function(){ var ks=S.rounds.pop()||[]; ks.forEach(function(k){ delete S.done[k]; }); flush(); vHome(); };
  var bp=document.getElementById("homePrev"); if(bp) bp.onclick=function(){ S.homeOff=off+1; flush(); vHome(); };
  var bc=document.getElementById("homeCur"); if(bc) bc.onclick=function(){ S.homeOff=0; flush(); vHome(); };
}
function courseCard(c){
  var p=prog(c), x=C[c], pct=p.total?Math.round(p.n*100/p.total):0, dl=daysTo(c);
  return '<a class="card coursecard" style="--c:'+x.color+'" href="#course-'+c+'"><div class="row" style="justify-content:space-between"><h3>'+esc(x.ar)+'</h3><span class="pill warm">'+(dl>=0?"بعد "+dl+" يوم":"خلص")+'</span></div><div class="muted" style="font-size:.88rem">'+esc(x.name)+' · '+x.code+'</div><div class="bar" style="margin:10px 0 6px"><i style="width:'+pct+'%"></i></div><div class="muted" style="font-size:.88rem">'+(p.n+' من '+p.total+' مواضيع منجزة · '+C[c].topics.filter(function(q){return !q.pending;}).length+' جاهزة')+'</div></a>';
}
function vCourses(){ tab("courses"); setTitle("المواد"); view.innerHTML='<div class="grid">'+ORDER.map(courseCard).join("")+'</div>'; }

function vCourse(c){
  var x=C[c]; if(!x){ location.hash="home"; return; }
  tab("courses"); setTitle(x.ar,"courses");
  var h='<div class="card" style="border-inline-start:6px solid '+x.color+'"><div class="row" style="justify-content:space-between"><div><b>'+esc(x.name)+'</b> <span class="muted">'+x.code+'</span></div><span class="pill warm">امتحان '+fmt(parse(x.exam))+' · '+esc(x.period)+'</span></div>'+
   (x.method?'<p style="margin:10px 0 0">'+x.method+'</p>':'')+'</div>';
  h+='<h2>المواضيع</h2><div class="card">';
  if(!x.topics.length) h+='<p class="muted">محتوى هالمادة قيد الإعداد.</p>';
  x.topics.forEach(function(t,i){
    var vn=(t.explain||[]).filter(function(b){return !!b.viz;}).length;
    var vb=vn?'<span class="pill ix-p" title="رسوم ومحاكيات تفاعلية">🎛️ '+vn+' تفاعلي</span>':'';
    h+='<div class="trow"><button class="chk" data-c="'+c+'" data-t="'+t.id+'" aria-pressed="'+isDone(c,t.id)+'" aria-label="تم">'+(isDone(c,t.id)?"✓":"")+'</button><a href="#topic-'+c+'-'+t.id+'"><b>'+(i+1)+'. '+esc(t.ar)+'</b><br><span class="muted" style="font-size:.88rem">'+esc(t.title)+' · '+esc(t.lec)+' · ~'+t.mins+' دقيقة</span></a>'+vb+(t.pending?'<span class="pill warm">قيد الكتابة</span>':'<span class="pill">جاهز</span>')+shareBtn(c,t)+'</div>';
  });
  h+='</div>';
  if(x.drive) h+='<p><a href="'+x.drive+'" target="_blank" rel="noopener">فتح مجلد المادة بالدرايف</a></p>';
  if(x.sources) h+='<p class="src">المصادر من الدرايف: '+x.sources.map(esc).join(" · ")+'</p>';
  view.innerHTML=h; window.typeset(view);
  view.querySelectorAll(".chk").forEach(function(b){ b.onclick=function(){ toggle(b.dataset.c,b.dataset.t); vCourse(c); }; });
}
function toggle(c,t){ var k=c+":"+t; if(S.done[k]) delete S.done[k]; else S.done[k]=T0; save(); }

/* ---------- math + slides ---------- */
function mjRm(){ document.documentElement.classList.remove("mj-wait"); }
function mjBegin(){ if(!(window.MathJax&&MathJax.typesetPromise)){ document.documentElement.classList.add("mj-wait"); setTimeout(mjRm,4500); } }
/* عزل المقاطع اللاتينية (مصطلحات إنجليزية، أقواس، أرقام وأسهم) داخل الأسطر العربية باتجاه LTR:
   يمنع انقلاب الأقواس وترتيب "1→2" في العرض وفي ملف PDF المصدّر. يُشغَّل بعد MathJax فقط. */
function fixBidi(root){ if(!root) return; var AR=/[؀-ۿ]/, RUN=/[(\[]*[A-Za-z0-9][A-Za-z0-9 .,:;'"\-+=\/%°·×→⇒←−()\[\]]*[A-Za-z0-9)\].]|[(\[][A-Za-z0-9]+[)\]]/g;
  var doc=root.ownerDocument, walker=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), nodes=[], n;
  while((n=walker.nextNode())){ var pn=n.parentNode; if(!pn||(pn.closest&&pn.closest("mjx-container,.lbl,[dir=ltr],[data-bidi],script,style,button,input,textarea,.ix-host,.ix-check"))) continue; if(!/[A-Za-z]/.test(n.nodeValue)) continue; nodes.push(n); }
  nodes.forEach(function(tn){ var t=tn.nodeValue, el=tn.parentNode; if(!el) return;
    if(!AR.test(el.textContent)){ if(el.classList&&(el.classList.contains("bl")||el.classList.contains("s-sub")||el.tagName==="SPAN")) el.setAttribute("dir","ltr"); return; }
    var frag=doc.createDocumentFragment(), last=0, m; RUN.lastIndex=0;
    while((m=RUN.exec(t))){ if(!/[A-Za-z]/.test(m[0])) continue; if(m.index>last) frag.appendChild(doc.createTextNode(t.slice(last,m.index))); var sp=doc.createElement("span"); sp.setAttribute("dir","ltr"); sp.setAttribute("data-bidi","1"); sp.style.unicodeBidi="isolate"; sp.textContent=m[0]; frag.appendChild(sp); last=m.index+m[0].length; }
    if(last===0) return; if(last<t.length) frag.appendChild(doc.createTextNode(t.slice(last))); el.replaceChild(frag,tn); }); }
var SLIDECACHE={};
window.typeset=function(root){ try{ if(!(window.MathJax&&MathJax.typesetPromise)) return; var r0=root||view;
  var all=[].slice.call(r0.querySelectorAll(".stage .slide")), slides=all.filter(function(s){ return !s.hasAttribute("data-ty"); });
  var others=[].slice.call(r0.children).filter(function(el){ return !(el.classList&&el.classList.contains("stage")); });
  if(!all.length) return MathJax.typesetPromise([r0]).then(mjRm,mjRm);
  slides.forEach(function(s){ s.classList.add("mj-pending"); }); mjRm();
  var vh=window.innerHeight; slides.sort(function(x,y){ function d(s){ var r=s.getBoundingClientRect(); return r.bottom<0?(-r.bottom+vh):(r.top>vh?r.top:0); } return d(x)-d(y); });
  var chunks=[]; for(var k=0;k<slides.length;){ var n=chunks.length?3:2; chunks.push(slides.slice(k,k+n)); k+=n; }
  var gen=(window.__tyGen=(window.__tyGen||0)+1);
  function store(s){ try{ var st=s.closest(".stage"), nm=st&&st.getAttribute("data-name"); if(!nm) return; var idx=[].indexOf.call(st.querySelectorAll(".slide"),s); var c=s.cloneNode(true); [].forEach.call(c.querySelectorAll("canvas.ann,.bmk,.atx"),function(x){ x.remove(); }); [].forEach.call(c.querySelectorAll(".ix-host"),function(x){ x.innerHTML=""; x.removeAttribute("data-mounted"); }); [].forEach.call(c.querySelectorAll(".ix-check"),function(x){ x.removeAttribute("data-wired"); [].forEach.call(x.querySelectorAll(".ix-ck-opt"),function(o){ o.classList.remove("right","wrong"); }); var fb=x.querySelector(".ix-ck-fb"); if(fb) fb.hidden=true; }); (SLIDECACHE[nm]=SLIDECACHE[nm]||[])[idx]=c.innerHTML; }catch(e){} }
  function run(q){ if(gen!==window.__tyGen) return; if(q>=chunks.length) return others.length?MathJax.typesetPromise(others).catch(function(){}):null;
    var ch=chunks[q].filter(function(s){ return s.isConnected; }); if(!ch.length) return run(q+1);
    var scr=null, an=null, t0=0; try{ var fsS=document.querySelector(".stage.fs"); scr=fsS||null; var pos=scr?scr.scrollTop:window.scrollY; if(pos>2&&Date.now()-(window.__lt||0)>1200){ for(var ai=0;ai<all.length;ai++){ var el=all[ai]; if(!el.isConnected||ch.indexOf(el)>=0) continue; var rr=el.getBoundingClientRect(); if(rr.height>0&&rr.bottom>(scr?scr.getBoundingClientRect().top:0)+1&&rr.top<window.innerHeight){ an=el; t0=rr.top; break; } } } }catch(_e){}
    return MathJax.typesetPromise(ch).then(function(){ try{ if(an&&an.isConnected){ var d=an.getBoundingClientRect().top-t0; if(Math.abs(d)>0.5&&Math.abs(d)<600&&Date.now()-(window.__lt||0)>1200){ if(scr) scr.scrollTop+=d; else window.scrollBy(0,d); } } }catch(_e){} ch.forEach(function(s){ try{ fixBidi(s); }catch(e){} s.classList.remove("mj-pending"); s.setAttribute("data-ty","1"); store(s); }); },function(){ ch.forEach(function(s){ s.classList.remove("mj-pending"); }); })
      .then(function(){ return new Promise(function(r){ setTimeout(r,0); }); }).then(function(){ return run(q+1); }); }
  return run(0); }catch(e){ mjRm(); } };
function lines(p){ return String(p).split(/<br\s*\/?>/).map(function(x){return x.trim();}).filter(Boolean); }
function lbl(t){ return t.replace(/^\s*([A-Za-z][A-Za-z0-9 .\-\/()&,']{1,38}?):(?=\s|$)/,function(m,l){ return '<span dir="ltr" class="lbl">'+l+':</span>'; }); }
function bl(h){ var t=lbl(h.replace(/^•\s*/,"")); return '<div class="bl">'+t+'</div>'; }
function mkSlides(list,nm){ var N=list.length, key=nm||'slides', cache=SLIDECACHE[key]; return '<div class="stage" data-name="'+esc(key)+'">'+list.map(function(h,i){ var c=cache&&cache.length===N&&cache[i]; return '<div class="sl-wrap"><div class="sl-no">'+(i+1)+' of '+N+'</div><section class="slide"'+(c?' data-ty="1"':'')+'>'+(c||h)+'</section></div>'; }).join("")+'</div>'; }
function fig(c,tid,k,part){ var s=(window.FIGS||{})[c+":"+tid+":"+k+":"+part]; return s?'<div class="figbox">'+s+'</div>':''; }
function stepsSlides(e,title,figS){
  var out=[]; for(var k=0;k<e.steps.length;k+=3){ var g=e.steps.slice(k,k+3), last=k+3>=e.steps.length;
    out.push('<h3 class="st-title">'+title+'</h3>'+g.map(function(s){ return '<div class="bl st"><b>'+esc(s[0])+'</b><div>'+s[1]+'</div></div>'; }).join("")+(last?(figS||'')+'<div class="ansbox">النتيجة: '+e.answer+'</div>':'')); }
  return out;
}
function renderExplainSlide(b){
  var out='<h2 class="s-title">'+esc(b.h)+'</h2>';
  if(b.lead) out+='<div class="ix-lead">'+b.lead+'</div>';
  if(b.p) out+=lines(b.p).map(bl).join("");
  if(b.cards&&b.cards.length){
    out+='<div class="ix-cards">'+b.cards.map(function(cd){
      return '<div class="ix-card"'+(cd.c?' style="--cc:'+esc(cd.c)+'"':'')+'>'+(cd.tag?'<span class="ix-ctag">'+cd.tag+'</span>':'')+'<div class="ix-ctitle">'+cd.t+'</div><div class="ix-cdesc">'+cd.d+'</div></div>';
    }).join("")+'</div>';
  }
  if(b.table&&b.table.cols){
    out+='<div class="ix-tbl-wrap"><table class="ix-tbl"><thead><tr>'+b.table.cols.map(function(h){ return '<th>'+h+'</th>'; }).join("")+'</tr></thead><tbody>'+
      (b.table.rows||[]).map(function(rw){ return '<tr>'+rw.map(function(cell){ return '<td>'+cell+'</td>'; }).join("")+'</tr>'; }).join("")+
      '</tbody></table></div>';
  }
  if(b.viz) out+='<div class="ix-host" data-viz="'+esc(b.viz)+'"></div>';
  if(b.w) out+='<hr class="whyhr"><div class="whybox"><b>افهمها أعمق</b>'+lines(b.w).map(bl).join("")+'</div>';
  if(b.tip) out+='<div class="tipbox">'+b.tip+'</div>';
  if(b.check){
    out+='<div class="ix-check" data-ans="'+b.check.ans+'"><div class="ix-ck-h">⚡ اختبر فهمك السريع</div><div class="ix-ck-q">'+b.check.q+'</div><div class="ix-ck-opts">'+
      b.check.opts.map(function(op,oi){ return '<button type="button" class="ix-ck-opt" data-oi="'+oi+'">'+op+'</button>'; }).join("")+
      '</div><div class="ix-ck-fb" hidden>'+b.check.why+'</div></div>';
  }
  return out;
}
function topicSlides(c,t){
  var x=C[c], sl=[];
  var toc=["الشرح"].concat(t.explain.map(function(b){return b.h;})).slice(1).concat(["الملخص بالعربي","أسئلة محلولة ("+t.examples.length+")","جرّب بنفسك ("+t.practice.length+")"]);
  sl.push('<div class="cover"><span class="tag">'+esc(x.code)+' · '+esc(t.lec)+'</span><h1 class="s-title">'+esc(t.ar)+'</h1><div class="s-sub">'+esc(t.title)+'</div><div class="s-dua">بسم الله، اللهم افتح علينا فتح العارفين وارزقنا الفهم والتوفيق</div></div>');
  sl.push('<h2 class="s-title">المحتويات</h2>'+toc.map(bl).join(""));
  t.explain.forEach(function(b){ sl.push(renderExplainSlide(b)); });
  sl.push('<h2 class="s-title">الملخص بالعربي</h2>'+t.summary.map(bl).join(""));
  t.examples.forEach(function(e,i){
    sl.push('<h2 class="s-title">مثال محلول '+(i+1)+'</h2><div class="s-sub">'+esc(e.title)+' <span class="src">('+esc(e.src)+')</span></div><div class="bl" dir="auto">'+e.problem+'</div>'+fig(c,t.id,'e'+i,'q')+'<div class="wspace" aria-hidden="true"></div>');
    stepsSlides(e,"حل المثال "+(i+1),fig(c,t.id,'e'+i,'s')).forEach(function(h){ sl.push(h); });
  });
  t.practice.forEach(function(q,i){ sl.push('<h2 class="s-title">جرّب بنفسك '+(i+1)+'</h2><div class="s-sub"><span class="src">'+esc(q.src)+'</span></div><div class="bl" dir="auto">'+q.q+'</div>'+fig(c,t.id,'p'+i,'q')+'<div class="wspace" aria-hidden="true"></div><div class="row" style="margin-top:14px"><button class="btn sm rv" data-i="'+i+'">أظهر الجواب</button><span class="mk" data-k="'+c+':'+t.id+':'+i+'" style="display:none"><button class="btn ghost sm" data-r="ok">حليتها ✓</button><button class="btn ghost sm" data-r="no">لسا ✗</button></span><span class="pill rr"></span></div><div class="ansbox hid">'+q.ans+'</div>'); });
  return sl;
}
function wirePractice(root,c,tid){
  var sc=(S.score=S.score||{});
  root.querySelectorAll(".rv").forEach(function(b){ var box=b.closest(".slide"); var mk=box.querySelector(".mk"), pill=box.querySelector(".rr"), ans=box.querySelector(".ansbox"), k=mk.dataset.k;
    if(sc[k]) pill.textContent=sc[k]==="ok"?"✓ حليتها":"للمراجعة";
    b.onclick=function(){ ans.classList.remove("hid"); mk.style.display="inline-flex"; };
    mk.querySelectorAll("[data-r]").forEach(function(r){ r.onclick=function(){ S.score[k]=r.dataset.r; save(); pill.textContent=r.dataset.r==="ok"?"✓ حليتها":"للمراجعة"; }; }); });
}
function pdfsFor(c,tid){ return ((window.PDFS&&window.PDFS[c])||[]).filter(function(z){ return z.file&&(z.t===tid||(z.ts&&z.ts.indexOf(tid)>=0)); }); }
function pdfBtns(c,tid,ghost){ return pdfsFor(c,tid).map(function(f){ return '<a class="btn sm'+(ghost?' ghost':'')+' pdfl" data-t="'+esc(f.ar)+'" style="text-decoration:none" href="'+f.file+'">ملف أسئلة: '+esc(f.ar)+' ('+f.pages+' ص)</a>'; }).join(" "); }
function vTopicPage(c,tid){
  mjBegin();
  var x=C[c], t=x&&x.topics.filter(function(q){return q.id===tid;})[0]; if(!t){ location.hash="home"; return; }
  tab("courses"); setTitle(t.ar,"course-"+c); setCtx(c,t);
  var idx=x.topics.indexOf(t), nxt=x.topics[idx+1], prv=x.topics[idx-1];
  var nav='<div class="row" style="margin:18px 0;justify-content:space-between"><button class="btn" id="doneBtn">'+(isDone(c,tid)?"✓ تم (إلغاء)":"علّمه كمنجز")+'</button><span class="row">'+(prv?'<a class="btn ghost" style="text-decoration:none" href="#topic-'+c+'-'+prv.id+'">→ السابق</a>':'')+(nxt?'<a class="btn ghost" style="text-decoration:none" href="#topic-'+c+'-'+nxt.id+'">التالي ←</a>':'')+'</span></div>';
  if(t.pending){
    view.innerHTML='<div class="stage">'+'<div class="sl-wrap"><section class="slide"><div class="cover"><span class="tag">'+esc(x.code)+' · '+esc(t.lec)+'</span><h1 class="s-title">'+esc(t.ar)+'</h1><div class="s-sub">'+esc(t.title)+'</div><div class="bl">الشرح لسا قيد الكتابة. ادرسه من ملفات الدرايف واسأل Claude عنه.</div><p><a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="'+esc(x.drive||"#")+'">افتح ملفات المادة بالدرايف</a> '+pdfBtns(c,tid,false)+'</p></div></section></div></div>'+nav+'<h2>ملاحظاتي</h2><div id="padhost"></div>';
  } else {
    view.innerHTML='<div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="muted">'+(idx+1)+' من '+x.topics.length+' · ~'+t.mins+' دقيقة</span><span class="row">'+pdfBtns(c,tid,true)+'<a href="#questions-'+c+'" class="btn ghost sm" style="text-decoration:none">أسئلة المادة</a></span></div>'+mkSlides(topicSlides(c,t),x.code+'-'+t.title)+nav+'<h2>ملاحظاتي على الموضوع</h2><div id="padhost"></div>';
    wirePractice(view,c,tid); if(window.mountInteractive) window.mountInteractive(view); annot(view.querySelector(".stage"),"slides:"+c+":"+tid);
  }
  document.getElementById("doneBtn").onclick=function(){ toggle(c,tid); vTopicPage(c,tid); };
  mountPad(document.getElementById("padhost"), "topic:"+c+":"+tid, 700);
  window.typeset(view);
}

/* ---------- question bank ---------- */
function bankItems(){
  var out=[];
  ORDER.forEach(function(c){ C[c].topics.forEach(function(t){
    (t.examples||[]).forEach(function(e,i){ out.push({key:c+"-"+t.id+"-e"+i,c:c,t:t.id,src:e.src,title:e.title,q:e.problem,steps:e.steps,answer:e.answer,solved:true}); });
    (t.practice||[]).forEach(function(p,i){ out.push({key:c+"-"+t.id+"-p"+i,c:c,t:t.id,src:p.src,title:"",q:p.q,steps:null,answer:p.ans,solved:false}); });
  }); });
  (window.QBANK||[]).forEach(function(q){ out.push({key:q.c+"-"+q.t+"-x"+q.id,c:q.c,t:q.t,src:q.src,title:q.title||"",q:q.q,steps:q.steps,answer:q.answer,solved:!!q.steps}); });
  return out;
}
function vQuestions(sel){
  tab("questions"); setTitle("الأسئلة");
  var items=bankItems(), h='<p class="muted">كل أسئلة الامتحانات والتمارين مرتبة حسب المادة ثم الموضوع. اضغط على السؤال لتفتح صفحة حله. الأسئلة اللي عليها "محلول" إلها حل كامل بالخطوات.</p>';
  h+='<div class="outline" style="position:static">'+[["all","الكل"]].concat(ORDER.map(function(c){return [c,C[c].ar];})).map(function(o){return '<button data-f="'+o[0]+'"'+((sel||"all")===o[0]?' aria-current="true"':'')+'>'+esc(o[1])+'</button>';}).join("")+'</div>';
  ORDER.filter(function(c){return !sel||sel==="all"||sel===c;}).forEach(function(c){
    var pf=(window.PDFS&&window.PDFS[c])||[];
    h+='<h2>'+courseDot(c)+' '+esc(C[c].ar)+'</h2>';
    if(pf.length){ h+='<div class="card" style="margin-bottom:12px"><h3>ملفات أسئلة الامتحانات <span class="pill">'+pf.length+' ملف</span></h3><p class="muted" style="margin:0 0 6px;font-size:.9rem">كل ملف يجمع أسئلة الامتحانات السابقة لموضوع، مع صفحات الأجوبة. بعضها مرتب حسب الموضوع وبعضها حسب الامتحان. الملفات تنفتح بتبويب جديد.</p>'+pf.map(function(f){ var tt=C[c].topics.filter(function(z){return z.id===f.t;})[0]; return '<a class="qrow'+(f.file?' pdfl':'')+'" '+(f.file?'data-t="'+esc(f.ar)+'" ':'target="_blank" rel="noopener" ')+'href="'+(f.file||f.url)+'"><span class="pill">'+(f.file?'PDF':'درايف')+'</span><span class="qt"><b>'+esc(f.ar)+'</b> <span class="qs">'+(f.pages?'· '+f.pages+' صفحة':'')+(f.t==="old"?" · للمنهج القديم فقط":"")+'</span></span></a>'; }).join("")+'</div>'; }
    else h+='<div class="card" style="margin-bottom:12px"><h3>ملفات أسئلة الامتحانات</h3><p class="muted" style="margin:0">ملف أسئلة هالمادة (ميدترم وفاينل مرتبة حسب الموضوع مع الأجوبة) قيد الإعداد.</p></div>';
    var ci=items.filter(function(i){return i.c===c;}); if(!ci.length) return;
    h+='<h3 style="margin:14px 0 8px">أسئلة محلولة داخل الموقع <span class="pill">'+ci.length+'</span></h3>';
    C[c].topics.forEach(function(t){ var ti=ci.filter(function(i){return i.t===t.id;}); if(!ti.length) return;
      h+='<div class="card" style="margin-bottom:12px"><h3>'+esc(t.ar)+' <span class="muted" style="font-size:.85rem">('+ti.length+')</span></h3>'+ti.map(function(i){
        return '<a class="qrow" href="#q-'+i.key+'"><span class="pill'+(i.solved?'':' warm')+'">'+(i.solved?'محلول':'تمرين')+'</span><span class="qt">'+(i.title?'<b>'+esc(i.title)+'</b> — ':'')+'<span class="qs">'+esc(i.src)+'</span></span></a>'; }).join("")+'</div>'; });
  });
  view.innerHTML=h;
  view.querySelectorAll("[data-f]").forEach(function(b){ b.onclick=function(){ location.hash="questions"+(b.dataset.f==="all"?"":"-"+b.dataset.f); }; });
}
function vQuestion(key){
  mjBegin();
  var items=bankItems(), i=items.map(function(x){return x.key;}).indexOf(key); if(i<0){ location.hash="questions"; return; }
  var q=items[i]; tab("questions"); setTitle("حل السؤال","questions-"+q.c);
  var t=C[q.c].topics.filter(function(z){return z.id===q.t;})[0]; setCtx(q.c,t);
  var sl=['<div class="cover"><span class="tag">'+esc(C[q.c].ar)+' · '+esc(t.ar)+'</span><h1 class="s-title">'+(q.title?esc(q.title):"سؤال")+'</h1><div class="s-sub">'+esc(q.src)+'</div></div>',
    '<h2 class="s-title">السؤال</h2><div class="bl" dir="auto">'+q.q+'</div>'+fig(q.c,q.t,q.key.split("-").pop(),'q')+'<div class="wspace" aria-hidden="true"></div>'];
  if(q.steps){ stepsSlides({steps:q.steps,answer:q.answer},"الحل",fig(q.c,q.t,q.key.split("-").pop(),'s')).forEach(function(h){ sl.push(h); }); }
  else { sl.push('<h2 class="s-title">الجواب النهائي</h2><div class="s-sub">حاول تحلها بنفسك أولاً بطريقة المادة، ثم قارن.</div><div class="ansbox">'+q.answer+'</div><div class="bl">اسأل Claude من الزر الجانبي ليشرحلك الحل خطوة بخطوة.</div>'); }
  var prev=items[i-1], next=items[i+1];
  view.innerHTML=mkSlides(sl,'question-'+key)+'<div class="row" style="margin-top:16px;justify-content:space-between">'+(prev&&prev.c===q.c?'<a class="btn ghost" style="text-decoration:none" href="#q-'+prev.key+'">→ السابق</a>':'<span></span>')+'<a class="btn ghost" style="text-decoration:none" href="#topic-'+q.c+'-'+q.t+'">شرح الموضوع</a>'+(next&&next.c===q.c?'<a class="btn ghost" style="text-decoration:none" href="#q-'+next.key+'">التالي ←</a>':'<span></span>')+'</div>';
  window.typeset(view); annot(view.querySelector(".stage"),"q:"+key);
}

function vPlan(){
  tab("plan"); setTitle("الجدول الدراسي");
  var h='<div class="card"><h3>الامتحانات</h3><div class="scroll"><table><thead><tr><th>المادة</th><th>التاريخ</th><th>الفترة</th><th>باقي</th></tr></thead><tbody>'+
    ORDER.map(function(c){ return '<tr><td>'+courseDot(c)+' '+esc(C[c].ar)+'</td><td>'+fmt(parse(C[c].exam))+'</td><td>'+esc(C[c].period)+'</td><td>'+daysTo(c)+' يوم</td></tr>'; }).join("")+'</tbody></table></div></div>';
  h+='<h2>المراحل (ساعات باليوم)</h2><div class="card scroll"><table><thead><tr><th>المرحلة</th><th>التواريخ</th>'+ORDER.map(function(c){return '<th>'+CN[c]+'</th>';}).join("")+'</tr></thead><tbody>'+
    PH.map(function(p){ var a=parse(p[0]), b=parse(p[1]); return '<tr><td>'+esc(p[2])+'</td><td>'+a.getDate()+' '+MONTHS[a.getMonth()]+' – '+b.getDate()+' '+MONTHS[b.getMonth()]+'</td>'+ORDER.map(function(c){return '<td>'+(p[3][c]||0)+'</td>';}).join("")+'</tr>'; }).join("")+'</tbody></table></div>';
  h+='<h2>قواعد المراجعة</h2><div class="card"><div>• أول 10 دقايق كل يوم: غلطات امبارح من دفتر الغلطات.</div><div>• كل خميس 30 د: أعد حل 3 أسئلة قديمة من كل مادة (مراجعة تراكمية).</div><div>• كل جمعة: امتحان كامل بالوقت لمادة وحدة (ساعتين) + 30 د تحليل غلطات.</div><div>• آخر 3 أيام قبل كل امتحان: مراجعة نهائية للمادة من دفتر الغلطات.</div><div>• بعد ما يخلص امتحان مادة، وقتها بينتقل للمادة اللي بعدها.</div><div>• إذا تأخرت يوم: ما تعوّضه بزيادة ساعات، كمّل من اليوم الجاي.</div></div>';
  h+='<h2>الجدول اليومي</h2><div class="card">';
  var t0=T0;
  PLAN.forEach(function(d){
    var done=!!(S.days&&S.days[d.d]);
    h+='<div class="day'+(d.d===t0?' now':'')+(d.exam?' exday':'')+'"><div class="dd"><button class="chk sm" data-d="'+d.d+'" aria-pressed="'+done+'" aria-label="تم">'+(done?"✓":"")+'</button> '+fmt(d.date)+'<div class="muted" style="font-weight:400;font-size:.82rem">'+esc(d.phase)+(d.d===t0?' · اليوم':'')+'</div></div><div>'+(d.exam?'<b>'+esc(d.exam.t)+'</b>':'')+dayItemsHtml(d,false)+'<div class="rv2">'+d.rev.map(function(r){return '<div>• '+esc(r)+'</div>';}).join("")+'</div></div></div>';
  });
  h+='</div>';
  view.innerHTML=h;
  view.querySelectorAll("[data-d]").forEach(function(b){ b.onclick=function(){ S.days=S.days||{}; if(S.days[b.dataset.d]) delete S.days[b.dataset.d]; else S.days[b.dataset.d]=1; save(); var y=window.scrollY; vPlan(); window.scrollTo(0,y); }; });
  var nowEl=view.querySelector(".day.now"); if(nowEl) nowEl.scrollIntoView({block:"center"});
}

/* ---------- notebook ---------- */
function vNotes(sel){
  tab("notes"); setTitle("دفتري");
  sel=sel||"free";
  var opts=[["free","دفتر حر"]].concat(ORDER.map(function(c){return [c,"غلطات "+CN[c]];}));
  view.innerHTML='<p class="muted">اكتب بالقلم أو الإصبع مع نص. دفتر الغلطات لكل مادة: سجّل فيه غلطاتك لتراجعها أول 10 دقايق كل يوم حسب الجدول.</p><div class="outline" style="position:static">'+opts.map(function(o){return '<button data-n="'+o[0]+'"'+(o[0]===sel?' aria-current="true"':'')+'>'+esc(o[1])+'</button>';}).join("")+'</div><div id="padhost"></div>';
  view.querySelectorAll("[data-n]").forEach(function(b){ b.onclick=function(){ vNotes(b.dataset.n); }; });
  mountPad(document.getElementById("padhost"), sel==="free"?"free":"mistakes:"+sel, 1200);
}
var COLORS=["#1b1b1b","#1d5fd1","#c8312b","#157a3f"];
function mountPad(host, key, height){
  var data=(S.ink[key]=S.ink[key]||{strokes:[]}); var note=S.notes[key]||"";
  host.innerHTML='<div class="pad"><div class="tools"></div><textarea class="note" id="tx" placeholder="اكتب ملاحظاتك هنا…">'+esc(note)+'</textarea><div class="canvaswrap"><canvas></canvas></div></div>';
  var tools=host.querySelector(".tools"), cv=host.querySelector("canvas"), tx=host.querySelector("#tx");
  tx.value=note;
  var st={tool:"pen",color:COLORS[0],finger:false,w:2.5};
  function btn(label,fn,aria){ var b=document.createElement("button"); b.className="iconbtn"; b.textContent=label; b.onclick=function(){fn(b);}; if(aria) b.setAttribute("aria-label",aria); tools.appendChild(b); return b; }
  var bPen=btn("قلم",function(){st.tool="pen";st.w=2.5;sync();}), bHl=btn("ماركر",function(){st.tool="hl";st.w=16;sync();}), bEr=btn("ممحاة",function(){st.tool="er";sync();});
  var sws=COLORS.map(function(col){ var b=document.createElement("button"); b.className="sw"; b.style.background=col; b.setAttribute("aria-label","لون"); b.onclick=function(){st.color=col;if(st.tool==="er")st.tool="pen";sync();}; tools.appendChild(b); return b; });
  btn("تراجع",function(){ data.strokes.pop(); redraw(); save(); });
  var bF=btn("رسم بالإصبع",function(){});  bF.hidden=true;
  btn("مسح الكل",function(b){ if(b.dataset.s){ data.strokes=[]; redraw(); save(); b.textContent="مسح الكل"; delete b.dataset.s; } else { b.dataset.s=1; b.textContent="تأكيد المسح؟"; setTimeout(function(){ b.textContent="مسح الكل"; delete b.dataset.s; },2500);} });
  function sync(){ bPen.setAttribute("aria-pressed",st.tool==="pen"); bHl.setAttribute("aria-pressed",st.tool==="hl"); bEr.setAttribute("aria-pressed",st.tool==="er"); bF.setAttribute("aria-pressed",st.finger);
    sws.forEach(function(b,i){ b.setAttribute("aria-pressed",COLORS[i]===st.color&&st.tool!=="er"); }); cv.classList.toggle("finger",st.finger); }
  sync();
  tx.oninput=function(){ S.notes[key]=tx.value; save(); };
  var W=1000, ctx=cv.getContext("2d"), scale=1;
  function size(){ var w=cv.parentNode.clientWidth||600, dpr=window.devicePixelRatio||1; scale=w/W; cv.style.height=height+"px"; cv.width=Math.round(w*dpr); cv.height=Math.round(height*dpr); ctx.setTransform(dpr*scale,0,0,dpr*scale,0,0); redraw(); }
  function colorFor(s){ return s.tool==="hl" ? s.color+"55" : s.color; }
  function drawStroke(s){ var p=s.pts; if(!p.length) return; ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=colorFor(s); ctx.fillStyle=colorFor(s);
    if(p.length===1){ ctx.beginPath(); ctx.arc(p[0][0],p[0][1],s.w/2,0,7); ctx.fill(); return; }
    for(var i=1;i<p.length;i++){ ctx.beginPath(); ctx.lineWidth=s.tool==="hl"?s.w:s.w*(0.55+0.9*(p[i][2]||0.5)); ctx.moveTo(p[i-1][0],p[i-1][1]); ctx.lineTo(p[i][0],p[i][1]); ctx.stroke(); } }
  function redraw(){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height); ctx.restore(); data.strokes.forEach(drawStroke); }
  function pos(e){ var r=cv.getBoundingClientRect(); return [(e.clientX-r.left)/scale,(e.clientY-r.top)/scale,e.pressure||0.5]; }
  var cur=null;
  function allowed(e){ return e.pointerType!=="touch"; }
  cv.addEventListener("pointerdown",function(e){ if(!allowed(e)) return; try{cv.setPointerCapture(e.pointerId);}catch(_e){}; var p=pos(e);
    if(st.tool==="er"){ cur={er:true}; erase(p); return; }
    cur={tool:st.tool,color:st.color,w:st.w,pts:[p]}; data.strokes.push(cur); drawStroke(cur); e.preventDefault(); });
  cv.addEventListener("pointermove",function(e){ if(!cur) return; var p=pos(e); if(cur.er){ erase(p); return; }
    cur.pts.push(p); var n=cur.pts.length; var seg={tool:cur.tool,color:cur.color,w:cur.w,pts:[cur.pts[n-2],cur.pts[n-1]]}; drawStroke(seg); e.preventDefault(); });
  function end(){ if(cur){ cur=null; save(); } }
  cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",end);
  function erase(p){ var r=14, before=data.strokes.length; data.strokes=data.strokes.filter(function(s){ return !s.pts.some(function(q){ return Math.abs(q[0]-p[0])<r && Math.abs(q[1]-p[1])<r; }); }); if(data.strokes.length!==before){ redraw(); save(); } }
  window.addEventListener("resize",size); size();
}

/* ---------- Claude side chat ---------- */
var ctx={c:null,t:null,text:""};
function plain(h){ var d=document.createElement("div"); d.innerHTML=String(h).replace(/<br\s*\/?>/g,"\n"); return d.textContent; }
function setCtx(c,t){
  var txt=t.title+" ("+t.lec+")\n";
  (t.explain||[]).forEach(function(b){ txt+=b.h+": "+plain(b.p)+"\n"; });
  (t.examples||[]).forEach(function(e){ txt+="\nمثال محلول: "+e.title+" — "+plain(e.problem)+"\n"+e.steps.map(function(s){return s[0]+" "+plain(s[1]);}).join("\n")+"\nالنتيجة: "+plain(e.answer)+"\n"; });
  ctx={c:c,t:t,text:txt.slice(0,6000)};
  var h=document.getElementById("chatCtx"); if(h) h.textContent="الموضوع: "+t.ar;
}
var hist=[], sampleFn=null, chatOpen=false;
function initChat(){
  var fab=document.createElement("button"); fab.className="fab"; fab.id="fab"; fab.textContent="اسأل Claude"; fab.hidden=true; document.body.appendChild(fab);
  var p=document.createElement("aside"); p.className="chat"; p.id="chat"; p.hidden=true; p.setAttribute("dir","rtl");
  p.innerHTML='<div class="chathd"><div><b>مناقشة الأسئلة</b><div class="muted" id="chatCtx" style="font-size:.78rem;line-height:1.3">مع Claude</div></div><select id="cmodel" class="msel" aria-label="النموذج"><option value="sonnet">Sonnet</option><option value="haiku">Haiku (أسرع)</option></select><button class="iconbtn" id="chatX" aria-label="إغلاق" style="margin-inline-start:auto;height:34px;min-width:34px">✕</button></div><div class="chatlog" id="clog"><div class="msg bot">أهلاً، هون بنناقش الأسئلة. اكتب سؤالك أو الصق نص سؤال من امتحان، وبشرحه بنفس طرق ملفات المادة.</div></div><div class="chips"><button class="chip q1">اشرحلي أبسط</button><button class="chip q2">حللّي مثال جديد</button><button class="chip q3">اسألني سؤال</button></div><form class="chatin" id="cform"><textarea id="cin" rows="2" placeholder="اكتب سؤالك…"></textarea><button class="btn" id="csend">إرسال</button></form>';
  document.body.appendChild(p);
  var log=document.getElementById("clog"), inp=document.getElementById("cin"), sending=false;
  var msel=document.getElementById("cmodel"); msel.value=S.chatModel||"sonnet"; msel.onchange=function(){ S.chatModel=msel.value; save(); };
  var MODELS={sonnet:{model:"claude-sonnet-5-5",modelTier:"default",name:"Sonnet"},haiku:{model:"claude-haiku-5-5",modelTier:"quick",name:"Haiku"}};
  function open(v){ chatOpen=v; p.hidden=!v; fab.hidden=v||!sampleFn; document.body.classList.toggle("chat-open",v); if(v) inp.focus(); }
  fab.onclick=function(){open(true);}; document.getElementById("chatX").onclick=function(){open(false);};
  function add(cls,text){ var m=document.createElement("div"); m.className="msg "+cls; m.textContent=text; log.appendChild(m); log.scrollTop=log.scrollHeight; return m; }
  function ask(q){
    if(!sampleFn||sending||!q.trim()) return; sending=true; add("me",q); var bot=add("bot","…");
    var c=ctx.c&&C[ctx.c];
    var prompt="أنت مدرّس خصوصي لطالب هندسة ميكاترونكس بجامعة عين شمس، سنة ثانية. جاوب بالعربي المبسط (مع المصطلحات الإنجليزية)، وباختصار ووضوح.\n"+
      "قواعد: استعمل فقط الطرق والقوانين الموجودة بملفات المادة المرفقة أدناه ولا تستعمل طرقاً خارجية. اشرح بتأنٍ وبخطوات.\n"+
      (c&&c.method?"طريقة الحل المعتمدة بالمادة: "+c.method+"\n":"")+
      "قيم الجداول والأرقام: إذا ما كنت متأكداً قل ذلك وانصح الطالب بمراجعة جدوله.\n"+
      "اكتب أي معادلة بصيغة LaTeX بين علامتي $ (مثل $\\frac{a}{b}$ و $x^2$ و $P_1$) لتظهر بشكلها الرياضي الطبيعي.\n"+(ctx.text?"\n=== مادة الموضوع الحالي ===\n"+ctx.text+"\n===\n":"")+
      (hist.length?"\nالمحادثة السابقة:\n"+hist.slice(-8).map(function(m){return (m.r==="u"?"الطالب: ":"أنت: ")+m.t;}).join("\n")+"\n":"")+
      "\nسؤال الطالب الآن: "+q;
    hist.push({r:"u",t:q});
    var mm=MODELS[msel.value]||MODELS.sonnet; sampleFn(prompt,{model:mm.model,modelTier:mm.modelTier,cache:false,onText:function(e){ bot.textContent=e.text; log.scrollTop=log.scrollHeight; }}).then(function(r){ bot.textContent=r.text; window.typeset(bot); hist.push({r:"a",t:r.text}); var tag=document.createElement("div"); tag.className="mtag"; tag.textContent=r.modelApplied?("أجاب: "+mm.name):("النموذج المختار ما انطبّق، أجاب النموذج الافتراضي"); bot.appendChild(tag); })
     .catch(function(err){ bot.textContent=(err&&err.code==="not_granted")?"ما انعطيت صلاحية. فعّلها من قائمة Permissions وجرب.":(err&&err.code==="rate_limited")?"كثرت الأسئلة، استنى شوي.":"صار خطأ، جرب مرة ثانية."; })
     .then(function(){ sending=false; });
  }
  document.getElementById("cform").onsubmit=function(e){ e.preventDefault(); var q=inp.value; inp.value=""; ask(q); };
  inp.addEventListener("keydown",function(e){ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); document.getElementById("cform").requestSubmit(); } });
  p.querySelector(".q1").onclick=function(){ ask("اشرحلي هالموضوع بطريقة أبسط مع تشبيه."); };
  p.querySelector(".q2").onclick=function(){ ask("حللّي مثال جديد على هالموضوع بنفس خطوات المادة، بأرقام مختلفة."); };
  p.querySelector(".q3").onclick=function(){ ask("اسألني سؤالاً واحداً على هالموضوع لأختبر نفسي، ولا تعطني الجواب قبل ما أجاوب."); };
  if(window.claude&&claude.use){ claude.use("sample").then(function(f){ if(f){ sampleFn=f; fab.hidden=chatOpen; } }).catch(function(){}); }
}
initChat();


/* ---------- PDF viewer داخل الموقع (pdf.js) ---------- */
var PDFV="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
var pdfLoad=null;
function loadPdfJs(){
  if(window.pdfjsLib) return Promise.resolve();
  if(pdfLoad) return pdfLoad;
  pdfLoad=new Promise(function(res,rej){ var s=document.createElement("script"); s.src=PDFV+"pdf.min.js"; s.onload=function(){ try{ pdfjsLib.GlobalWorkerOptions.workerSrc=PDFV+"pdf.worker.min.js"; }catch(e){} res(); }; s.onerror=function(){ pdfLoad=null; rej(new Error("load")); }; document.head.appendChild(s); });
  return pdfLoad;
}
function openPdf(file,title,opts){
  var dock=!!(opts&&opts.dock)&&window.innerWidth>=900;
  var ov=document.createElement("div"); ov.className="pdfov"+(dock?" dock":""); ov.setAttribute("dir","rtl");
  ov.innerHTML='<div class="pdfbar"><button class="iconbtn" id="pdfX" aria-label="إغلاق">✕</button><button class="btn sm" id="pdfB" hidden>↩ رجوع</button><button class="btn ghost sm" id="pdfD" title="عرض جنب بعض" hidden>◧ جنب بعض</button><b class="pdft"></b><span class="pdfc muted" dir="ltr"></span></div><div class="pdfbody"><div class="pdfmsg">جاري تحميل الملف…</div></div>';
  ov.querySelector(".pdft").textContent=title||"ملف";
  document.body.appendChild(ov); document.body.classList.add(dock?"pdf-dock":"pdf-open"); var dBtn=ov.querySelector("#pdfD"); if(window.innerWidth>=900){ dBtn.hidden=false; dBtn.textContent=dock?"▭ ملء الشاشة":"◧ جنب بعض"; dBtn.onclick=function(){ close(); openPdf(file,title,{dock:!dock}); }; }
  var body=ov.querySelector(".pdfbody"), cnt=ov.querySelector(".pdfc"), io=null, docRef=null, hist=[], backBtn=ov.querySelector("#pdfB");
  backBtn.onclick=function(){ var y=hist.pop(); if(y!=null) body.scrollTo({top:y,behavior:"auto"}); if(!hist.length) backBtn.hidden=true; };
  function close(){ if(io) io.disconnect(); try{ if(docRef) docRef.destroy(); }catch(e){} ov.remove(); document.body.classList.remove("pdf-open","pdf-dock"); document.removeEventListener("keydown",onk); }
  function onk(e){ if(e.key==="Escape") close(); }
  document.addEventListener("keydown",onk); ov.querySelector("#pdfX").onclick=close;
  function fail(){ body.innerHTML='<div class="pdfmsg">ما قدرت أعرض الملف هون. <a target="_blank" rel="noopener" href="'+file+'">افتحه بتبويب جديد</a></div>'; }
  loadPdfJs().then(function(){ return fetch(file); }).then(function(r){ if(!r.ok) throw new Error("http"); return r.arrayBuffer(); })
  .then(function(buf){ return pdfjsLib.getDocument({data:buf,disableFontFace:true}).promise; })
  .then(function(doc){
    docRef=doc; return doc.getPage(1).then(function(p1){
      var v1=p1.getViewport({scale:1}); body.innerHTML=""; var N=doc.numPages; cnt.textContent="1 / "+N;
      var wrap=document.createElement("div"); wrap.className="pdfpages"; body.appendChild(wrap);
      function W(){ return Math.min(Math.max(body.clientWidth-16,240),1000); }
      var holders=[];
      for(var i=1;i<=N;i++){ var h=document.createElement("div"); h.className="pdfpg"; h.dataset.n=i; h.style.height=Math.round(W()*v1.height/v1.width)+"px"; var c=document.createElement("canvas"); h.appendChild(c); wrap.appendChild(h); holders.push(h); }
      var rendering={};
      function goDest(dest){
        return (typeof dest==="string"?doc.getDestination(dest):Promise.resolve(dest)).then(function(d){ if(!d||!d.length) return; var ref=d[0]; return (typeof ref==="object"&&ref!==null)?doc.getPageIndex(ref):Promise.resolve(ref); })
        .then(function(idx){ if(idx==null||!holders[idx]) return; hist.push(body.scrollTop); backBtn.hidden=false; var top=holders[idx].getBoundingClientRect().top-body.getBoundingClientRect().top+body.scrollTop-8; body.scrollTo({top:top,behavior:"auto"}); }).catch(function(){});
      }
      function addLinks(h,pg,w){ var vp=pg.getViewport({scale:w/pg.getViewport({scale:1}).width}); pg.getAnnotations().then(function(an){ h.querySelectorAll(".lk").forEach(function(x){x.remove();});
        an.forEach(function(x){ if(x.subtype!=="Link"||!x.rect) return; var rc=vp.convertToViewportRectangle(x.rect), l=Math.min(rc[0],rc[2]), t=Math.min(rc[1],rc[3]), ww=Math.abs(rc[2]-rc[0]), hh=Math.abs(rc[3]-rc[1]);
          var el=document.createElement("a"); el.className="lk"; el.href="#"; el.style.cssText="left:"+l+"px;top:"+t+"px;width:"+ww+"px;height:"+hh+"px";
          el.onclick=function(e){ e.preventDefault(); e.stopPropagation(); if(x.dest) goDest(x.dest); else if(x.url&&/^https:/.test(x.url)) window.open(x.url,"_blank","noopener"); };
          h.appendChild(el); }); }).catch(function(){}); }
      var lru=[], MAXR=14, evT=0;
      function evict(){ var on=[]; holders.forEach(function(h){ var c=h.querySelector("canvas"); if(c&&c.width>10) on.push(h); }); if(on.length<=MAXR) return;
        var br=body.getBoundingClientRect(), mid=(br.top+br.bottom)/2;
        var cand=on.map(function(h){ var q=h.getBoundingClientRect(); return {h:h,d:Math.abs((q.top+q.bottom)/2-mid)}; }).sort(function(x,y){ return y.d-x.d; });
        var left=on.length; while(left>MAXR&&cand.length){ var c0=cand.shift(); if(c0.d>2800){ unrender(c0.h); left--; } else break; } }
      function render(h){ var n=+h.dataset.n; if(rendering[n]) return; rendering[n]=1;
        doc.getPage(n).then(function(pg){
          var w=W(), vp0=pg.getViewport({scale:1}), sc=w/vp0.width, dpr=Math.min(window.devicePixelRatio||1,2.5);
          var k=Math.min(dpr,Math.sqrt(3.2e6/(w*(vp0.height*sc)))); var vp=pg.getViewport({scale:sc*k});
          var off=document.createElement("canvas"); off.width=Math.round(vp.width); off.height=Math.round(vp.height);
          return pg.render({canvasContext:off.getContext("2d"),viewport:vp}).promise.then(function(){
            var cv=h.querySelector("canvas"); cv.width=off.width; cv.height=off.height; cv.style.width=w+"px"; cv.style.height=Math.round(off.height/k)+"px"; h.style.height=cv.style.height;
            cv.getContext("2d").drawImage(off,0,0); addLinks(h,pg,w);
            var ix=lru.indexOf(n); if(ix>=0) lru.splice(ix,1); lru.push(n);
            evict(); }); }).catch(function(){ rendering[n]=0; }); }
      function unrender(h){ var n=+h.dataset.n; rendering[n]=0; var cv=h.querySelector("canvas"); cv.width=1; cv.height=1; }
      io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) render(e.target); }); clearTimeout(evT); evT=setTimeout(evict,300); },{root:body,rootMargin:"2200px 0px"});
      holders.forEach(function(h){ io.observe(h); });
      var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) cnt.textContent=e.target.dataset.n+" / "+N; }); },{root:body,rootMargin:"-45% 0px -50% 0px"});
      holders.forEach(function(h){ io2.observe(h); });
    });
  }).catch(fail);
}
document.addEventListener("click",function(e){ var a=e.target.closest&&e.target.closest("a.pdfl"); if(!a) return; e.preventDefault(); openPdf(a.getAttribute("href"),a.dataset.t); });

/* ---------- كتابة ورسم على السلايدات ---------- */
var IC={
 pen:'<path d="M14.6 3.4l6 6-9.3 9.3-6.4 1.4 1.4-6.4z"/><path d="M12.6 5.4l6 6"/><path d="M7.4 11.5l5 5"/><path d="M3.6 20.4l3-3"/>',
 hl:'<path d="M14.8 3.8l5.4 5.4-6.6 6.6-5.4-5.4z"/><path d="M8.2 10.4l-3.4 5.8 2.2 2.2 5.8-3.4"/><path d="M3 21h8.5"/>',
 er:'<path d="M9.6 19.6l-5-5a2 2 0 010-2.8l8.2-8.2a2 2 0 012.8 0l4.4 4.4a2 2 0 010 2.8l-7.3 8.8z"/><path d="M7.5 9.1l7.4 7.4"/>',
 tx:'<path d="M2.5 6.5v-2h10v2"/><path d="M7.5 4.5v12"/><path d="M5.5 16.5h4"/><path d="M13.5 10.5v-1.5h8v1.5"/><path d="M17.5 9v8"/><path d="M16 17h3"/>',
 un:'<path d="M8.5 5L4 9.5 8.5 14"/><path d="M4.5 9.5h9a5.5 5.5 0 010 11H10"/>',
 re:'<path d="M15.5 5L20 9.5 15.5 14"/><path d="M19.5 9.5h-9a5.5 5.5 0 000 11H14"/>',
 hand:'<path d="M9.2 4.6a1.4 1.4 0 012.8 0v6.2l5-1.2a1.5 1.5 0 01.7 2.9l-3 5.6a3.5 3.5 0 01-3 1.8H9.4a3.5 3.5 0 01-2.8-1.4L3.7 14a1.4 1.4 0 012.2-1.7L9.2 15z"/>',
 scroll:'<rect x="5" y="3" width="14" height="8" rx="1.8"/><rect x="5" y="13" width="14" height="8" rx="1.8"/>',
 page:'<rect x="6" y="4" width="12" height="16" rx="1.8"/><path d="M2.5 12l1.8-1.8M2.5 12l1.8 1.8M21.5 12l-1.8-1.8M21.5 12l-1.8 1.8"/>',
 fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 fsx:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
 chev:'<path d="M6 15l6-6 6 6"/>',
 chevu:'<path d="M6 15l6-6 6 6"/>',
 chevd:'<path d="M6 9l6 6 6-6"/>',
 more2:'<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="8" r=".6"/><circle cx="12" cy="12" r=".6"/><circle cx="12" cy="16" r=".6"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 share:'<path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>',
 ls:'<path d="M12 4c4.4 0 8 2.2 8 5s-3.6 5-8 5c-1 0-1.9-.1-2.8-.3" stroke-dasharray="3.2 2.6"/><path d="M5 11.4C4.4 10.7 4 9.9 4 9c0-2.8 3.6-5 8-5" stroke-dasharray="3.2 2.6"/><path d="M9.2 13.7c-.3 1.9-1.2 3.2-2.9 4.1 2.6.5 5.2.1 5.2-2.2 0-1-.9-1.7-2.3-1.9z"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 back:'<path d="M14.5 5.5L8 12l6.5 6.5" stroke-width="2.4"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
 star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>',
 paper:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
 eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 6.1A10 10 0 0112 6c6.4 0 10 6 10 6a17 17 0 01-3.2 3.9M6.6 7.6A17 17 0 002 12s3.6 6 10 6a9.8 9.8 0 003.4-.6"/><path d="M9.9 10a3 3 0 004.1 4.1"/>'
};
function svg(n){ return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'; }
function ib(attrs,label,icon){ var h=""; if(icon){ h=icon.indexOf("n:")===0?'<i class="ni" style="--m:url(icons/'+icon.slice(2)+'.png)"></i>':svg(icon); } return '<button '+attrs+' title="'+label+'" aria-label="'+label+'">'+h+'</button>'; }
var AN={off:null};
var FONTS=[["","IBM Plex (افتراضي)"],["'Cairo',sans-serif","Cairo"],["'Tajawal',sans-serif","Tajawal"],["'Amiri',serif","Amiri"],["'Noto Naskh Arabic',serif","Naskh"]];
var ACOL=["#000000","#0a7aff","#e8332a","#34c759","#8e44c8"], HCOL=["#ffe500","#ff3db8","#7dff2a"];
function annot(stage,key){
  if(AN.off){ AN.off(); AN.off=null; }
  var data=(S.ink[key]=S.ink[key]||{}); if(!data.items) data.items=[];
  var pref=(S.pref=S.pref||{ff:"",fs:1}); pref.lv=pref.lv||{pen:3,hl:4,er:4}; if(!pref.lv.tx) pref.lv.tx=3;
  var st={tool:"pen",draw:"pen",color:ACOL[1],finger:false}, undo=[], redo=[], slides=[].slice.call(stage.querySelectorAll(".slide"));
  function widthFor(t){ var l=pref.lv[t]||3; return t==="hl"?4+3*l:0.6+0.9*l; }
  function txPx(){ return Math.round(12+2.6*(pref.lv.tx||3)); }
  function eraseR(){ return 3+1.5*(pref.lv.er||4); }
  var erRing=document.createElement("div"); erRing.setAttribute("aria-hidden","true"); erRing.style.cssText="position:fixed;z-index:60;pointer-events:none;border:1.5px solid #3b8cff;background:rgba(59,140,255,.12);border-radius:50%;display:none;transform:translate(-50%,-50%)"; document.body.appendChild(erRing);
  function erRingMove(e){ if(st.tool!=="er"||e.pointerType==="touch"&&!st.finger&&false){ erRing.style.display="none"; return; } var c=e.target&&e.target.closest?e.target.closest("canvas.ann"):null; if(!c){ erRing.style.display="none"; return; } var k=c.getBoundingClientRect().width/1000, d=Math.max(6,2*eraseR()*k); erRing.style.width=d+"px"; erRing.style.height=d+"px"; erRing.style.left=e.clientX+"px"; erRing.style.top=e.clientY+"px"; erRing.style.display="block"; }
  function erRingHide(){ erRing.style.display="none"; }
  document.addEventListener("pointermove",erRingMove,true); document.addEventListener("pointerdown",erRingMove,true); document.addEventListener("pointerup",erRingHide,true); document.addEventListener("pointercancel",erRingHide,true);
  var bar=document.createElement("div"); bar.className="atool";
  bar.innerHTML='<div class="g tp"><div class="tr">'+ib('data-k="pen"','قلم (اضغط مرة ثانية للسماكة)','n:pen')+ib('data-k="hl"','ماركر (اضغط مرة ثانية للسماكة)','n:hl')+ib('data-k="er"','ممحاة','n:er')+ib('data-k="tx"','نص','n:tx')+ib('data-k="ls"','تحديد حر','n:ls')+'<i class="vs"></i>'+ib('id="afh"','الكتابة بالإصبع','n:hand')+'</div><div class="g sws cr"><span class="swg"></span>'+'<button id="acol" class="acol plus" aria-label="لون آخر" title="لون آخر"><b>+</b></button><i class="vs"></i>'+[2,5,9].map(function(l,i){return '<button class="sz" data-lv="'+l+'" aria-label="السماكة" title="السماكة"><span class="d d'+i+'"></span></button>';}).join("")+'<i class="vs"></i><span class="pv"><svg viewBox="0 0 40 28" fill="none" stroke="currentColor" stroke-linecap="round"><path id="apv" d="M4 22C14 2 26 2 36 10" stroke-width="2"/></svg></span></div><div class="g opr" hidden></div></div><i class="sep"></i><div class="g ur">'+ib('id="aun"','تراجع','n:un')+ib('id="are"','إعادة','n:re')+ib('id="ash2"','مشاركة','n:sh')+ib('id="amore"','المزيد','n:gear')+'</div><div class="g lg"><button id="azr" class="tx" title="إعادة الحجم 100%" aria-label="إعادة الحجم" hidden>100%</button>'+ib('id="afs"','ملء الشاشة','fs')+'</div>';
  var menu=document.createElement("div"); menu.className="amenu"; menu.hidden=true; menu.setAttribute("dir","rtl");
  menu.innerHTML='<div class="mrow"><select id="aff" aria-label="الخط">'+FONTS.map(function(f,i){return '<option value="'+i+'">'+f[1]+'</option>';}).join("")+'</select><button id="afm" aria-label="تصغير الخط" title="تصغير الخط">A−</button><button id="afp" aria-label="تكبير الخط" title="تكبير الخط">A+</button></div><div class="msep"></div><button id="avw"></button><button id="afi">'+svg("hand")+'<span>الرسم بالإصبع</span></button><button id="ahd"></button><div class="msep"></div><button id="aol">'+svg("list")+'<span>فهرس الشرائح</span></button><button id="apa"></button><div class="msep"></div><button id="ash">'+svg("share")+'<span>مشاركة PDF (لـ Notability)</span></button><button id="atb">'+svg("chev")+'<span>إخفاء شريط الأدوات</span></button>';
  document.body.appendChild(menu);
  function $q(s){ return bar.querySelector(s)||menu.querySelector(s); }
  function hideMenu(){ menu.hidden=true; $q("#amore").setAttribute("aria-pressed","false"); }
  function showMenu(){ var br=bar.getBoundingClientRect(), mb=$q("#amore").getBoundingClientRect(); menu.hidden=false; var w=menu.offsetWidth; var left=Math.max(8,Math.min(window.innerWidth-w-8,mb.left+mb.width/2-w/2)); menu.style.left=left+"px"; menu.style.top=(br.bottom+8)+"px"; $q("#amore").setAttribute("aria-pressed","true"); }
  $q("#amore").onclick=function(){ if(menu.hidden) showMenu(); else hideMenu(); };
  function onMenuDown(e){ if(!menu.hidden&&!menu.contains(e.target)&&!(e.target.closest&&e.target.closest("#amore"))) hideMenu(); }
  document.addEventListener("pointerdown",onMenuDown,true);
  stage.parentNode.insertBefore(bar,stage);
  /* ---- عرض: صفحة/تمرير + ملء الشاشة ---- */
  var fsOn=false, curI=0, fsbar=null, pgbar=null, wraps=[].slice.call(stage.querySelectorAll(".sl-wrap"));
  var paged=(pref.view==="page");
  function nearest(){ var mid=window.innerHeight/2, k=0; wraps.forEach(function(w,i){ if(w.getBoundingClientRect().top<mid) k=i; }); return k; }
  function cntText(){ return (curI+1)+" / "+wraps.length; }
  function updBars(){ var t=cntText(); if(fsbar) fsbar.querySelector(".fsc").textContent=t; if(pgbar) pgbar.querySelector(".fsc").textContent=t; }
  function showIdx(i){ curI=Math.max(0,Math.min(wraps.length-1,i)); wraps.forEach(function(w,k){ w.classList.toggle("cur",k===curI); }); updBars(); var sl=slides[curI]; if(sl) sl.scrollTop=0; if(wraps[curI]){ wraps[curI].scrollTop=0; wraps[curI].scrollLeft=0; } if(!fsOn&&paged) stage.scrollIntoView({block:"start"}); }
  function topOff(){ if(fsOn){ var cs=getComputedStyle(stage); return parseFloat(cs.paddingTop)||0; } var m=0; [".top",".atool"].forEach(function(s){ var e=document.querySelector(s); if(!e) return; var r=e.getBoundingClientRect(); if(r.height>0&&r.top<160&&getComputedStyle(e).display!=="none") m=Math.max(m,r.bottom); }); return m+6; }
  function scrollToWrap(w,smooth){ var o=topOff(), beh=smooth?"smooth":"auto"; if(fsOn){ var sr=stage.getBoundingClientRect(); stage.scrollTo({top:stage.scrollTop+w.getBoundingClientRect().top-sr.top-o,behavior:beh}); } else window.scrollTo({top:window.scrollY+w.getBoundingClientRect().top-o,behavior:beh}); }
  function go(i){ i=Math.max(0,Math.min(wraps.length-1,i)); if(paged){ showIdx(i); } else { curI=i; updBars(); scrollToWrap(wraps[i]); } }
  function applyView(){
    stage.classList.toggle("paged",paged);
    var vb=$q("#avw"); if(vb){ vb.innerHTML=svg(paged?"page":"scroll")+"<span>"+(paged?"العرض: صفحة واحدة":"العرض: تمرير لأسفل")+"</span>"; vb.setAttribute("aria-label","طريقة العرض"); }
    if(paged){ if(!pgbar){ pgbar=document.createElement("div"); pgbar.className="pgbar"; pgbar.setAttribute("dir","rtl"); pgbar.innerHTML='<button class="fsp">→ السابق</button><span class="fsc"></span><button class="fsn">التالي ←</button>'; stage.parentNode.insertBefore(pgbar,stage.nextSibling); pgbar.querySelector(".fsp").onclick=function(){ go(curI-1); }; pgbar.querySelector(".fsn").onclick=function(){ go(curI+1); }; } pgbar.hidden=fsOn; if(fsOn) mkFsbar(); showIdx(curI); }
    else { wraps.forEach(function(w){ w.classList.remove("cur"); }); if(pgbar) pgbar.hidden=true; if(fsbar){ fsbar.remove(); fsbar=null; } updBars(); }
  }
  function mkFsbar(){ if(fsbar) return; fsbar=document.createElement("div"); fsbar.className="fsbar"; fsbar.setAttribute("dir","rtl");
    fsbar.innerHTML='<button class="fsp">→ السابق</button><span class="fsc"></span><button class="fsn">التالي ←</button>'; document.body.appendChild(fsbar);
    fsbar.querySelector(".fsp").onclick=function(){ go(curI-1); }; fsbar.querySelector(".fsn").onclick=function(){ go(curI+1); }; updBars(); }
  function enterFs(){
    if(fsOn) return; var k=paged?curI:nearest();
    fsOn=true; stage.classList.add("fs"); bar.classList.add("fs"); document.body.classList.add("fs-open"); if(pgbar) pgbar.hidden=true;
    if(paged) mkFsbar();
    curI=k; if(paged) showIdx(k); else { updBars(); setTimeout(function(){ scrollToWrap(wraps[k]); },30); }
    try{ var p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen(); if(p&&p.catch) p.catch(function(){}); }catch(e){}
    $q("#afs").innerHTML=svg("fsx"); $q("#afs").title="خروج من ملء الشاشة";
  }
  function exitFs(){
    if(!fsOn) return; fsOn=false; stage.classList.remove("fs"); bar.classList.remove("fs"); document.body.classList.remove("fs-open");
    if(fsbar){ fsbar.remove(); fsbar=null; } $q("#afs").innerHTML=svg("fs"); $q("#afs").title="ملء الشاشة"; if(pgbar) pgbar.hidden=!paged;
    try{ if(document.fullscreenElement&&document.exitFullscreen){ var p=document.exitFullscreen(); if(p&&p.catch) p.catch(function(){}); } }catch(e){}
    setTimeout(function(){ if(wraps[curI]) scrollToWrap(wraps[curI]); },30);
  }
  $q("#afs").onclick=function(){ if(fsOn) exitFs(); else enterFs(); };
  $q("#avw").onclick=function(){ hideMenu(); var k=paged?curI:nearest(); paged=!paged; pref.view=paged?"page":"scroll"; save(); curI=k; applyView(); if(!paged&&wraps[curI]) wraps[curI].scrollIntoView({block:"start"}); };
  var fsReal=false; document.addEventListener("fullscreenchange",function(){ if(document.fullscreenElement) fsReal=true; else if(fsReal){ fsReal=false; exitFs(); } });
  function onScr(){ if(paged) return; var k; if(fsOn){ var sr=stage.getBoundingClientRect(), mid=sr.top+sr.height/2; k=0; wraps.forEach(function(w,i){ if(w.getBoundingClientRect().top<mid) k=i; }); } else k=nearest(); if(k!==curI){ curI=k; updBars(); } }
  var scrRaf=0; function onScrQ(){ if(!scrRaf) scrRaf=requestAnimationFrame(function(){ scrRaf=0; onScr(); }); }
  window.addEventListener("scroll",onScrQ,{passive:true}); stage.addEventListener("scroll",onScrQ,{passive:true});
  var scFx=0, scFy=0, scIdleT=0;
  function syncWrapsX(){ var vh=window.innerHeight, ref=null; for(var i=0;i<wraps.length;i++){ var r=wraps[i].getBoundingClientRect(); if(r.height>0&&r.bottom>0&&r.top<vh){ ref=wraps[i]; break; } } if(!ref) return; var x=ref.scrollLeft; wraps.forEach(function(w){ if(w.scrollLeft!==x) w.scrollLeft=x; }); }
  function sc2(dx,dy){
    if(Z>1&&dx){ var vh=window.innerHeight, vis=[]; for(var i=0;i<wraps.length;i++){ var r=wraps[i].getBoundingClientRect(); if(r.height===0||(r.bottom>-vh&&r.top<2*vh)) vis.push(wraps[i]); } vis.forEach(function(w){ w.scrollLeft+=dx; }); clearTimeout(scIdleT); scIdleT=setTimeout(syncWrapsX,180); }
    if(fsOn){ if(paged&&slides[curI]){ if(Z>1) wraps[curI].scrollTop+=dy; else slides[curI].scrollTop+=dy; } else stage.scrollTop+=dy; }
    else { scFy+=dy; var iy=Math.trunc(scFy); scFy-=iy; if(iy) window.scrollBy(0,iy); }
  }
  /* ---- تكبير/تصغير بإصبعين ---- */
  var Z=1, pinching=false, pz=null, sizers=[], sizersBlank=[];
  var zbtn=$q("#azr");
  function fixH(){ stage.classList.toggle("zout",Z<0.999); var on=Math.abs(Z-1)>0.001&&!(fsOn&&paged); var hs=(liveZ&&pz&&pz.nh&&on)?pz.nh:wraps.map(function(w){ var s=w.querySelector(".slide"); return (on&&s)?s.offsetHeight:0; });
    wraps.forEach(function(w,k){ if(on){ if(hs[k]) w.style.height=Math.round(hs[k]*Z)+"px"; } else w.style.height=""; }); stage.classList.toggle("zoomed",Z>1); }
  var zl=document.createElement("div"); zl.className="zlbl"; zl.hidden=true; document.body.appendChild(zl); var zlT=0;
  /* على الآيفون (بلا قلم): التمرير الأصلي للمتصفح أنعم بكثير من التمرير البرمجي */
  var PHONE=false; try{ PHONE=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<600; }catch(_e){}
  function updNative(){ try{ document.body.classList.toggle("nscroll",PHONE&&!st.finger&&st.tool!=="tx"&&st.tool!=="ls"&&!paged&&!fsOn&&Math.abs(Z-1)<0.002); }catch(_e){} }
  setInterval(function(){ updNative(); },400);
  function zLabel(){ updNative(); zbtn.hidden=(Math.abs(Z-1)<0.001); zbtn.textContent=Math.round(Z*100)+"%"; zl.textContent=Math.round(Z*100)+"%"; zl.hidden=false; clearTimeout(zlT); zlT=setTimeout(function(){ zl.hidden=true; },900); }
  var szRaf=0; function schedSizers(){ if(szRaf) return; szRaf=requestAnimationFrame(function(){ szRaf=0; sizers.forEach(function(f){ f(); }); }); }
  function zoomTo(zn,fx,fy){
    zn=Math.max(0.4,Math.min(3,zn)); if(Math.abs(zn-Z)<0.001) return;
    /* نقطة الارتكاز: الشريحة تحت مركز الإصبعين ومكان النقطة نسبةً لها */
    var tgt=(liveZ&&pz&&pz.tgt)||null, best=1e9; if(!tgt) slides.forEach(function(s,k){ if(paged&&wraps[k]&&!wraps[k].classList.contains("cur")) return; var q=s.getBoundingClientRect(); if(!q.width) return; var d=(fy<q.top)?q.top-fy:(fy>q.bottom?fy-q.bottom:0); if(d<best){ best=d; tgt=s; } });
    if(liveZ&&pz&&tgt) pz.tgt=tgt; var q0=tgt?tgt.getBoundingClientRect():null, relx=q0?(fx-q0.left)/q0.width:0.5, rely=q0?(fy-q0.top)/q0.height:0.5;
    Z=zn; window.__nbZ={h:location.hash,z:Z}; stage.style.setProperty("--zoom",Z); fixH(); if(!liveZ){ sizersBlank.forEach(function(f){ f(); }); schedSizers(); }
    if(tgt){ var q1=tgt.getBoundingClientRect(); var dy=Math.round(q1.top+rely*q1.height-fy), dx=Math.round(q1.left+relx*q1.width-fx);
      if(liveZ&&pz){ var ti=slides.indexOf(tgt), lo=Math.max(0,ti-2), hi=Math.min(wraps.length-1,ti+2); for(var wi=lo;wi<=hi;wi++){ var w=wraps[wi]; if(Z<=1) w.scrollLeft=0; else w.scrollLeft+=dx; } pz.sl=(Z<=1)?0:wraps[ti].scrollLeft; }
      else wraps.forEach(function(w){ if(Z<=1) w.scrollLeft=0; else w.scrollLeft+=dx; });
      if(fsOn){ var el=(paged&&wraps[curI])?wraps[curI]:stage; el.scrollTop+=dy; } else window.scrollTo(window.scrollX,window.scrollY+dy); }
    zLabel();
  }
  zbtn.onclick=function(){ var br=stage.getBoundingClientRect(); zoomTo(1,br.left+br.width/2,window.innerHeight/2); };
  function pd(t){ return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY); }
  function pair(e){ if(!pz||!pz.ids) return null; var o=[]; for(var i=0;i<e.touches.length;i++){ var q=e.touches[i]; if(q.identifier===pz.ids[0]) o[0]=q; else if(q.identifier===pz.ids[1]) o[1]=q; } return (o[0]&&o[1])?o:null; }
  /* زوم حيّ: كل إطار يغيّر التخطيط الحقيقي (نفس نتيجة الإفلات)، فلا يظهر أي فرق أو حواف سوداء بين أثناء الحركة وبعدها */
  var liveZ=false, zRaf=0, pinchT=0;
  function zs(e){ var sm=[].slice.call(e.touches).filter(function(t){ return t.touchType!=="stylus"&&!(window.__palmIds&&window.__palmIds()[t.identifier])&&Math.max(t.radiusX||t.webkitRadiusX||0,t.radiusY||t.webkitRadiusY||0)<(window.PALM||73); }); if(!pz&&sm.length>=2&&!penBusy()&&!window.__penDown){ pinching=true; liveZ=true; stopGlide(); var t=sm, fx=(t[0].clientX+t[1].clientX)/2, fy=(t[0].clientY+t[1].clientY)/2; pz={ids:[t[0].identifier,t[1].identifier],zs:Z,d0:Math.max(pd(t),30),z0:Z,f0x:fx,f0y:fy,fx:fx,fy:fy,zn:Z,els:null}; stage.classList.add("pinching"); } }
  /* زوم حيّ بالتحويل فقط (GPU): لا إعادة تخطيط ولا تمرير أثناء القرصة، ثم تثبيت واحد عند الإفلات */
  function zAdd(p,o){ var w=o.w, q=o.q, s=w.querySelector(".slide"), sl=w.scrollLeft, st=w.scrollTop, sr=s?s.getBoundingClientRect():null; o.vl=sr?sr.left:q.left; o.vw=sr?sr.width:(q.right-q.left); w.classList.add("pzl"); if(s){ s.style.translate=(-sl)+"px "+(-st)+"px"; var sr2=s.getBoundingClientRect(), fx2=sr.left-sr2.left, fy2=sr.top-sr2.top; if(Math.abs(fx2)>0.5||Math.abs(fy2)>0.5) s.style.translate=(-sl+fx2)+"px "+(-st+fy2)+"px"; } w.__pz=[sl,st]; w.style.transformOrigin=(p.f0x-q.left)+"px "+(p.f0y-q.top)+"px"; w.style.willChange="transform"; p.els.push(w); o.on=true; o.cm=false; }
  function zExtend(p,r){ var vh=window.innerHeight, lo=p.f0y+(0-p.fy)/r-90, hi=p.f0y+(vh-p.fy)/r+90; p.all.forEach(function(o){ if(!o.on&&o.q.bottom>lo&&o.q.top<hi) zAdd(p,o); }); }
  function zBuild(p){ p.els=[]; p.all=[]; wraps.forEach(function(w){ var q=w.getBoundingClientRect(); if(!q.width) return; p.all.push({w:w,q:{top:q.top,bottom:q.bottom,left:q.left,right:q.right},on:false}); }); var sgr=stage.getBoundingClientRect(); p.cx=(sgr.left+sgr.right)/2; zExtend(p,Math.max(0.4,Math.min(1,p.zs/p.z0))); }
  function zClear(p){ if(!p||!p.els) return; p.els.forEach(function(w){ w.style.transform=""; w.style.transformOrigin=""; w.style.willChange=""; var s=w.querySelector(".slide"); if(s) s.style.translate=""; w.classList.remove("pzl"); if(w.__pz){ w.scrollLeft=w.__pz[0]; w.scrollTop=w.__pz[1]; w.__pz=null; } }); p.els=null; }
  function zApply(){ zRaf=0; if(!pz) return; var p=pz; p.zs+=(p.zn-p.zs)*(p.fin?1:0.6); if(!p.els) zBuild(p); var r=p.zs/p.z0, dx=p.fx-p.f0x, dy=p.fy-p.f0y; if(r<1) zExtend(p,r); var tf="translate3d("+dx+"px,"+dy+"px,0) scale("+r+")", center=p.zs<1; p.all.forEach(function(o){ if(!o.on) return; var w=o.w; if(center){ w.style.transformOrigin=(o.vl-o.q.left)+"px "+(p.f0y-o.q.top)+"px"; w.style.transform="translate3d("+(p.cx-o.vw*r/2-o.vl)+"px,"+dy+"px,0) scale("+r+")"; o.cm=true; } else { if(o.cm){ w.style.transformOrigin=(p.f0x-o.q.left)+"px "+(p.f0y-o.q.top)+"px"; o.cm=false; } w.style.transform=tf; } }); if(!p.fin&&Math.abs(p.zn-p.zs)>0.002&&!zRaf) zRaf=requestAnimationFrame(zApply); }
  function zm(e){ if(pz&&e.touches.length>=2){ e.preventDefault(); var t=pair(e); if(!t) return; var fx=(t[0].clientX+t[1].clientX)/2, fy=(t[0].clientY+t[1].clientY)/2; pz.zn=Math.max(0.4,Math.min(3,pz.z0*pd(t)/pz.d0)); pz.fx=fx; pz.fy=fy; if(!zRaf) zRaf=requestAnimationFrame(zApply); } }
  function commitZoom(){ if(!pz) return; if(zRaf){ cancelAnimationFrame(zRaf); zRaf=0; } var p=pz; pz=null; zClear(p); liveZ=false; stage.classList.remove("pinching"); var zf=Math.max(0.4,Math.min(3,p.zs)); if(Math.abs(zf-1)<0.04) zf=1; if(Math.abs(zf-Z)>0.0005) zoomTo(zf,p.f0x,p.f0y); var dx=p.fx-p.f0x, dy=p.fy-p.f0y; if(zf<1) dx=0; if(dx||dy) sc2(-dx,-dy); fixH(); sizersBlank.forEach(function(f){ f(); }); schedSizers(); }
  function ze(e){ if(e.touches.length<2||(pz&&!pair(e))){ commitZoom(); clearTimeout(pinchT); pinchT=setTimeout(function(){ pinching=false; },e.touches.length===0?40:80); } }
  stage.addEventListener("touchstart",zs,{passive:true}); stage.addEventListener("touchmove",zm,{passive:false}); stage.addEventListener("touchend",ze); stage.addEventListener("touchcancel",ze);
  var wz=null,wT=0,wRaf=0; function zw(e){ if(!e.ctrlKey) return; e.preventDefault(); var dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?100:1);
    if(!wz){ var r=stage.getBoundingClientRect(); wz={z0:Z,zn:Z,fx:e.clientX,fy:e.clientY}; stage.style.transformOrigin=(e.clientX-r.left)+"px "+(e.clientY-r.top)+"px"; stage.style.willChange="transform"; }
    wz.zn=Math.max(0.4,Math.min(3,wz.zn*Math.exp(-dy*0.0025)));
    if(!wRaf) wRaf=requestAnimationFrame(function(){ wRaf=0; if(wz) stage.style.transform="scale("+(wz.zn/wz.z0)+")"; });
    clearTimeout(wT); wT=setTimeout(function(){ var p=wz; wz=null; if(wRaf){ cancelAnimationFrame(wRaf); wRaf=0; } stage.style.transform=""; stage.style.transformOrigin=""; stage.style.willChange=""; if(p&&Math.abs(p.zn-Z)>0.001) zoomTo(p.zn,p.fx,p.fy); },140); }
  stage.addEventListener("wheel",zw,{passive:false});
  /* ---- إخفاء الشعارات ---- */
  function applyHide(){ document.body.classList.toggle("hide-ov",!!pref.hide); var b=$q("#ahd"); b.setAttribute("aria-pressed",!!pref.hide); b.innerHTML=svg(pref.hide?"eyeoff":"eye")+"<span>"+(pref.hide?"إظهار الأرقام والوسوم":"إخفاء الأرقام والوسوم")+"</span>"; }
  $q("#ahd").onclick=function(){ pref.hide=!pref.hide; save(); applyHide(); hideMenu(); };
  function noMenu(e){ e.preventDefault(); } stage.addEventListener("contextmenu",noMenu);
  /* ---- تصدير PDF للمشاركة إلى Notability ---- */
  function toast(msg,ms){ var t=document.getElementById("toast"); if(!t){ t=document.createElement("div"); t.id="toast"; t.className="toast"; t.setAttribute("dir","rtl"); document.body.appendChild(t); } t.textContent=msg; t.hidden=false; clearTimeout(t._h); if(ms) t._h=setTimeout(function(){ t.hidden=true; },ms); }
  function loadLib(url,test){ return new Promise(function(res,rej){ if(test()) return res(); var s=document.createElement("script"); s.src=url; s.onload=function(){ res(); }; s.onerror=function(){ rej(new Error("load "+url)); }; document.head.appendChild(s); }); }
  var exporting=false;
  /* المعادلات SVG -> PNG مؤقتاً داخل الصفحة قبل التصوير (يتفادى مشاكل Safari مع SVG في html2canvas) */
  function rasterMath(slide){ var list=[].slice.call(slide.querySelectorAll("mjx-container > svg, .figbox > svg, .ix-svg-wrap > svg")), done=[];
    function fb(svgEl){ try{ var am=svgEl.parentNode.querySelector("mjx-assistive-mml"), t=am?am.textContent.replace(/\s+/g," ").trim():""; if(!t) return; var sp=document.createElement("span"); sp.className="mjx-png"; sp.dir="ltr"; sp.style.cssText="font-family:'Times New Roman',serif;font-style:italic;font-size:1.05em"; sp.textContent=t; svgEl.parentNode.insertBefore(sp,svgEl); svgEl.style.display="none"; done.push([svgEl,sp]); }catch(e){} }
    return Promise.all(list.map(function(svgEl){ return new Promise(function(res){
      try{ var r=svgEl.getBoundingClientRect(), w=r.width, h=r.height; if(!(w>0&&h>0)){ fb(svgEl); return res(); } var col=getComputedStyle(svgEl.parentNode).color||"#000";
        var c=svgEl.cloneNode(true); c.setAttribute("width",w); c.setAttribute("height",h); c.removeAttribute("style"); c.setAttribute("xmlns","http://www.w3.org/2000/svg"); c.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink");
        var ser=new XMLSerializer().serializeToString(c).replace(/currentColor/g,col), im=new Image();
        im.onload=function(){ try{ var k=2, cv=document.createElement("canvas"); cv.width=Math.ceil(w*k); cv.height=Math.ceil(h*k); var cx=cv.getContext("2d"); cx.drawImage(im,0,0,cv.width,cv.height); var url=cv.toDataURL("image/png"); if(url.length<200){ fb(svgEl); return res(); }
            var img=document.createElement("img"); img.src=url; img.width=w; img.height=h; img.alt=""; img.style.cssText="display:inline-block;width:"+w+"px;height:"+h+"px;max-width:none;vertical-align:"+(svgEl.style.verticalAlign||"baseline"); img.className="mjx-png";
            svgEl.parentNode.insertBefore(img,svgEl); svgEl.style.display="none"; done.push([svgEl,img]); }catch(e){ fb(svgEl); } res(); };
        im.onerror=function(){ fb(svgEl); res(); }; im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ser); }catch(e){ fb(svgEl); res(); } }); })).then(function(){ return function restore(){ done.forEach(function(p){ p[0].style.display=""; if(p[1].parentNode) p[1].parentNode.removeChild(p[1]); }); }; }); }
  function exportPdf(){
    if(exporting) return; exporting=true; var shBtn=$q("#ash"); shBtn.disabled=true;
    var wasFs=fsOn; if(fsOn) exitFs();
    var name=(stage.getAttribute("data-name")||"slides").replace(/[^A-Za-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"")||"slides";
    var dl=null;
    toast("جاري تجهيز الملف…");
    Promise.all([ (window.claude&&claude.use)?claude.use("downloads"):Promise.resolve(null), loadLib("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",function(){ return !!window.html2canvas; }), loadLib("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",function(){ return !!(window.jspdf&&window.jspdf.jsPDF); }) ])
    .then(function(r){ dl=r[0]||{save:window.SBsaveFile}; stage.classList.add("exporting"); stage.style.setProperty("--zoom",1); return (document.fonts&&document.fonts.load?Promise.all(["500","700"].map(function(w){ return document.fonts.load(w+" 16px "+getComputedStyle(slides[0]).fontFamily,"\u0627\u0628\u062a Ab1").catch(function(){}); })):Promise.resolve()).then(function(){ return new Promise(function(ok){ setTimeout(ok,120); }); }); })
    .then(function(){
      var jsPDF=window.jspdf.jsPDF, pdf=null, n=slides.length, chain=Promise.resolve();
      slides.forEach(function(s,i){ chain=chain.then(function(){ toast("جاري تجهيز الملف… "+(i+1)+" / "+n);
        var s0=s, myWrap=s.closest(".sl-wrap"); s.setAttribute("data-exp","1"); return rasterMath(s).then(function(restore){ return window.html2canvas(s,{scale:1.6,backgroundColor:"#ffffff",logging:false,useCORS:true,ignoreElements:function(el){ return (el.tagName&&el.tagName.toLowerCase()==="mjx-assistive-mml")||(el.classList&&el.classList.contains("sl-wrap")&&el!==myWrap)||(el.classList&&(el.classList.contains("atool")||el.classList.contains("pgpill")||el.classList.contains("olist")||el.classList.contains("amenu")||el.classList.contains("rd-back")))||(el.classList&&(el.classList.contains("sl-no")||el.classList.contains("bmk"))); },onclone:function(d){ fixBidi(d.querySelector("[data-exp]")); var s=d.createElement("style"); s.textContent=".slide .rv,.slide .mk,.slide .rr,.slide .bmk{display:none!important}mjx-assistive-mml,.MJX_Assistive_MathML{display:none!important}mjx-container{overflow:visible!important}*{letter-spacing:0!important;word-spacing:0!important}"; d.head.appendChild(s); var f=getComputedStyle(s0).fontFamily; var sample="\u0627\u0628\u062a Ab1"; return Promise.all(["500","700"].map(function(w){ return d.fonts.load(w+" 16px "+f,sample).catch(function(){}); })).then(function(){ return d.fonts.ready; }); }}).then(function(cv){
          var w=1000, h=Math.round(cv.height*1000/cv.width), img=cv.toDataURL("image/jpeg",0.88);
          if(!pdf){ pdf=new jsPDF({unit:"px",format:[w,h],orientation:h>w?"portrait":"landscape",hotfixes:["px_scaling"],compress:true}); } else { pdf.addPage([w,h],h>w?"portrait":"landscape"); }
          pdf.addImage(img,"JPEG",0,0,w,h,undefined,"FAST"); s.removeAttribute("data-exp"); }).then(function(){ restore(); },function(e){ restore(); s.removeAttribute("data-exp"); throw e; }); }); }); });
      return chain.then(function(){ return pdf.output("blob"); });
    })
    .then(function(blob){ stage.classList.remove("exporting"); stage.style.setProperty("--zoom",Z); sizers.forEach(function(f){ f(); });
      var file=null; try{ file=new File([blob],name+".pdf",{type:"application/pdf"}); }catch(_e){}
      var canShare=!!(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}));
      function saveFallback(){ toast("جاهز. وافق على الحفظ، وبعدها افتحه بـ Notability.",6000); return dl.save({filename:name+".pdf",data:blob}).then(function(){ toast("تم الحفظ. افتح الملف من تطبيق الملفات ثم Share ← Notability.",8000); }); }
      if(!canShare) return saveFallback();
      var t=document.getElementById("toast"); if(t) t.hidden=true;
      /* محاولة أولى مباشرة (تنجح إذا كانت اللمسة ما زالت صالحة)، وإلا نعرض زر جاهز يفتح قائمة المشاركة فوراً */
      return navigator.share({files:[file],title:name}).catch(function(err){ if(err&&err.name==="AbortError") return; return new Promise(function(resolve){
        var card=document.createElement("div"); card.className="shrdy"; card.setAttribute("dir","rtl"); card.innerHTML='<div class="shrt"><b>الملف جاهز</b><span class="muted"></span></div><button class="btn shrgo">'+svg("share")+'<span>مشاركة (Notability وغيره)</span></button><button class="shrsave" type="button">حفظ في الملفات</button><button class="shrx" aria-label="إغلاق">✕</button>';
        card.querySelector(".shrt .muted").textContent=name; document.body.appendChild(card);
        function done(){ card.remove(); resolve(); }
        card.querySelector(".shrx").onclick=done;
        card.querySelector(".shrgo").onclick=function(){ navigator.share({files:[file],title:name}).then(done,function(e2){ if(e2&&e2.name==="AbortError") return; done(); return saveFallback().catch(function(){}); }); };
        card.querySelector(".shrsave").onclick=function(){ done(); saveFallback().catch(function(){}); }; }); }); })
    .catch(function(err){ stage.classList.remove("exporting"); stage.style.setProperty("--zoom",Z); sizers.forEach(function(f){ f(); });
      var c=err&&err.code; toast(c==="declined"?"ألغيت الحفظ.":(c==="unavailable"||c==="host_unavailable"||c==="not_granted"?"الحفظ غير متاح من هالواجهة. افتح الموقع بمتصفح أو من تطبيق Claude.":"ما قدرت أجهّز الملف. جرّب مرة ثانية."),7000); })
    .then(function(){ exporting=false; shBtn.disabled=false; });
  }
  $q("#ash").onclick=function(){ hideMenu(); exportPdf(); };
  $q("#ash2").onclick=function(){ $q("#ash").click(); };
  $q("#afh").onclick=function(){ $q("#afi").click(); };
  window.__szClick=function(b){ var t=st.tool; if(!pref.lv[t]) return; if(b.getAttribute("aria-pressed")==="true"){ if(pop.hidden||popTool!==t) showPop(b,t); else hidePop(); return; } pref.lv[t]=+b.dataset.lv; save(); hidePop(); sync(); };
  bar.querySelectorAll(".sz").forEach(function(b){ b.onclick=function(){ window.__szClick(b); }; });
  /* ---- إخفاء/إظهار شريط الأدوات ---- */
  var showBtn=document.createElement("button"); showBtn.className="apen"; showBtn.hidden=true; showBtn.title="إظهار شريط الأدوات"; showBtn.setAttribute("aria-label","إظهار شريط الأدوات"); showBtn.innerHTML=svg("pen"); document.body.appendChild(showBtn);
  function applyTb(){ var off=!!pref.tb; bar.hidden=off; showBtn.hidden=!off; document.body.classList.toggle("tb-off",off); if(off&&typeof hidePop==="function") hidePop(); }
  $q("#atb").onclick=function(){ hideMenu(); pref.tb=true; save(); applyTb(); };
  showBtn.onclick=function(){ pref.tb=false; save(); applyTb(); };
  /* ---- نافذة السماكة ---- */
  var pop=document.createElement("div"); pop.className="apop thk"; pop.hidden=true;
  pop.innerHTML='<div class="tw"><div class="trk">'+new Array(11).join("<i></i>")+'</div><b class="kn"></b></div>';
  document.body.appendChild(pop);
  var popTool=null, rng={}, trk=pop.querySelector(".trk"), kn=pop.querySelector(".kn"), segs=[].slice.call(trk.children);
  function popPrev(){ if(!popTool) return; var l=pref.lv[popTool]||3; segs.forEach(function(s,k){ s.className=k<l?"on":""; }); kn.style.left=((l-0.5)/10*100)+"%"; kn.textContent=l; }
  function showPop(btn,t){ popTool=t; popPrev(); pop.hidden=false; var tp=bar.querySelector(".tp").getBoundingClientRect(); var w=pop.offsetWidth; pop.style.left=Math.max(8,Math.min(window.innerWidth-w-8,tp.right-w-6))+"px"; pop.style.top=(tp.bottom+8)+"px"; }
  function hidePop(){ pop.hidden=true; popTool=null; }
  var thkDrag=false; function thkSet(x){ var r=trk.getBoundingClientRect(), l=Math.max(1,Math.min(10,Math.ceil((x-r.left)/r.width*10))); if(pref.lv[popTool]!==l){ pref.lv[popTool]=l; save(); popPrev(); sync(); } }
  pop.addEventListener("pointerdown",function(e){ thkDrag=true; try{ pop.setPointerCapture(e.pointerId); }catch(_e){} thkSet(e.clientX); e.preventDefault(); });
  pop.addEventListener("pointermove",function(e){ if(thkDrag) thkSet(e.clientX); });
  pop.addEventListener("pointerup",function(){ thkDrag=false; }); pop.addEventListener("pointercancel",function(){ thkDrag=false; });
  function onDocDown(e){ if(!pop.hidden&&!pop.contains(e.target)&&!(e.target.closest&&e.target.closest("[data-k]"))) hidePop(); }
  document.addEventListener("pointerdown",onDocDown,true);
  /* ---- الأدوات والألوان ---- */
  var swg=bar.querySelector(".swg"), opr=bar.querySelector(".opr"), cr=bar.querySelector(".cr"), palKey="";
  function buildSw(){ var set=st.tool==="hl"?HCOL:ACOL, key=set===HCOL?"h":"p"; if(key===palKey) return; palKey=key; swg.innerHTML=set.map(function(c){ return '<button class="sw" data-c="'+c+'" aria-label="لون" title="لون"><span style="background:'+c+'"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l4 4-9 9-5 1 1-5z"/></svg></span></button>'; }).join(""); [].forEach.call(swg.querySelectorAll("[data-c]"),function(b){ b.onclick=function(){ setColor(b.dataset.c); }; }); }
  var OPT={er:[["whole","كامل",'<svg viewBox="0 0 28 14" width="26" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8c4-8 8 6 12-1s8 2 12-2"/></svg>'],["part","جزئي",'<svg viewBox="0 0 28 14" width="26" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9c4-7 7 3 11 0"/><path d="M17 8h.1M23 6h.1" stroke-width="3"/></svg>']],ls:[["free","حر",'<svg viewBox="0 0 28 16" width="26" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"><ellipse cx="14" cy="8" rx="11" ry="6"/></svg>'],["box","مربع",'<svg viewBox="0 0 28 16" width="26" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"><rect x="3" y="2" width="22" height="12" rx="1"/></svg>']]};
  var optKey="";
  function buildOpt(){ var t=st.tool, set=OPT[t]; if(bar.classList.contains("lo")){ cr.hidden=true; opr.hidden=true; optKey=""; return; } if(!set){ opr.hidden=true; cr.hidden=false; optKey=""; return; } cr.hidden=true; opr.hidden=false; var cur=t==="er"?(pref.erm||"whole"):(pref.lsm||"free"); var key=t+cur; if(key===optKey) return; optKey=key; var dots=t==="er"?[2,5,9].map(function(l,i){ return '<button class="sz" data-lv="'+l+'" aria-label="الحجم"><span class="d d'+i+'"></span></button>'; }).join("")+'<i class="vs"></i>':""; opr.innerHTML=dots+set.map(function(o){ return '<button class="op" data-o="'+o[0]+'" aria-pressed="'+(o[0]===cur)+'">'+o[2]+'<span>'+o[1]+'</span></button>'; }).join(""); [].forEach.call(opr.querySelectorAll(".sz"),function(b){ b.onclick=function(){ window.__szClick(b); }; }); [].forEach.call(opr.querySelectorAll(".op"),function(b){ b.onclick=function(){ if(st.tool==="er") pref.erm=b.dataset.o; else pref.lsm=b.dataset.o; save(); optKey=""; buildOpt(); }; }); }
  function sync(){ buildSw(); buildOpt(); if(st.tool!=="ls"){ if(typeof clearSel==="function"&&selection) clearSel(); if(typeof selbar!=="undefined") selbar.hidden=true; } if(st.tool==="ls"&&typeof showSel==="function") showSel(); bar.style.setProperty("--pc",st.color); var ac=$q("#acol span"); if(ac) ac.style.background=st.color; document.querySelectorAll(".apop.pal [data-c]").forEach(function(b){ b.setAttribute("aria-pressed",b.dataset.c===st.color); }); bar.querySelectorAll("[data-k]").forEach(function(b){ b.setAttribute("aria-pressed",b.dataset.k===st.tool); }); bar.querySelectorAll("[data-c]").forEach(function(b){ b.setAttribute("aria-pressed",b.dataset.c===st.color); }); (function(){ var l=pref.lv[st.tool]||0, best=null, bd=99; var pvp=document.getElementById("apv"); if(pvp){ pvp.setAttribute("stroke-width",String(l?Math.min(9,Math.max(1.5,(st.tool==="hl"?(4+3*l)/2.4:(0.6+0.9*l)*0.9))):2)); pvp.style.stroke=(st.tool==="er"||!l)?"#aaa":(st.color==="#000000"?"#e9e9ee":st.color); } bar.querySelectorAll(".sz").forEach(function(b){ var d=l?Math.abs(+b.dataset.lv-l):99; b.setAttribute("aria-pressed","false"); if(d<bd){ bd=d; best=b; } }); if(best&&l) best.setAttribute("aria-pressed","true"); var c=st.color, k=0.45, n=parseInt(c.slice(1),16), r=(n>>16)&255, g=(n>>8)&255, bl=n&255; bar.style.setProperty("--pci","rgb("+Math.round(r+(255-r)*k)+","+Math.round(g+(255-g)*k)+","+Math.round(bl+(255-bl)*k)+")"); var f=$q("#afh"); if(f) f.setAttribute("aria-pressed",st.finger); })(); $q("#afi").setAttribute("aria-pressed",st.finger); slides.forEach(function(s){ var c=s.querySelector("canvas.ann"); if(c) c.classList.toggle("finger",st.finger||st.tool==="tx"); }); }
  bar.querySelectorAll("[data-k]").forEach(function(b){ b.onclick=function(){ var k=b.dataset.k;
    if(st.tool===k){ hidePop(); bar.classList.toggle("lo"); sync(); return; }
    hidePop(); bar.classList.remove("lo"); if(k!=="ls") clearSel(); var prev=st.tool; st.tool=k; if(k==="pen"||k==="hl") st.draw=k; if(k==="hl"&&prev!=="hl") st.color=st.c_hl||HCOL[0]; else if((k==="pen"||k==="tx")&&prev==="hl") st.color=st.c_pen||ACOL[1]; sync(); }; });
  var pal=document.createElement("div"); pal.className="apop pal"; pal.hidden=true; pal.setAttribute("dir","rtl");
  var PALX=["#111111","#555555","#9e9e9e","#ffffff","#c62828","#e65100","#f9a825","#2e7d32","#00897b","#1565c0","#4a148c","#ad1457","#6d4c41","#00b0ff"]; pal.innerHTML=PALX.map(function(c){return '<button class="sw" data-c="'+c+'" aria-label="لون"><span style="background:'+c+'"></span></button>';}).join("")+'<label class="sw cus" title="لون مخصص"><span style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"></span><input type="color" aria-label="لون مخصص"></label>'; document.body.appendChild(pal); pal.querySelector("input[type=color]").oninput=function(){ setColor(this.value); };
  function setColor(c){ st.color=c; st[st.tool==="hl"?"c_hl":"c_pen"]=c; if(st.tool==="er"||st.tool==="ls"){ st.tool=st.draw; clearSel(); } if(!pop.hidden&&popTool) popPrev(); sync(); pal.hidden=true; }
  buildSw(); [].slice.call(pal.querySelectorAll("[data-c]")).forEach(function(b){ b.onclick=function(){ setColor(b.dataset.c); }; });
  $q("#acol").onclick=function(){ if(!pal.hidden){ pal.hidden=true; return; } hidePop(); hideMenu(); var br=bar.getBoundingClientRect(), r=$q("#acol").getBoundingClientRect(); pal.hidden=false; var w=pal.offsetWidth; pal.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w/2))+"px"; pal.style.top=(br.bottom+8)+"px"; };
  function onPalDown(e){ if(!pal.hidden&&!pal.contains(e.target)&&!(e.target.closest&&e.target.closest("#acol"))) pal.hidden=true; }
  document.addEventListener("pointerdown",onPalDown,true);
  $q("#afi").onclick=function(){ toast("الإصبع للتمرير فقط، والكتابة بالقلم",1800); };
  var sel=$q("#aff"); sel.value=String(Math.max(0,FONTS.map(function(f){return f[0];}).indexOf(pref.ff)));
  function applyFont(){ stage.style.setProperty("--sf",pref.ff||"'IBM Plex Sans Arabic','Cairo',sans-serif"); stage.style.setProperty("--ss",pref.fs); }
  sel.onchange=function(){ pref.ff=FONTS[+sel.value][0]; save(); applyFont(); };
  $q("#afm").onclick=function(){ pref.fs=Math.max(.7,Math.round((pref.fs-.1)*10)/10); save(); applyFont(); };
  $q("#afp").onclick=function(){ pref.fs=Math.min(1.8,Math.round((pref.fs+.1)*10)/10); save(); applyFont(); };
  applyFont();
  /* ---- الرسم ---- */
  var ctxs=[], lasso=null, selection=null, rz=null;
  function snapIt(it){ return it.type==="text"?{x:it.x,y:it.y,fs:it.fs}:{w:it.w,pts:it.pts.map(function(q){ return q.slice(); })}; }
  function restoreIt(it,s){ if(it.type==="text"){ it.x=s.x; it.y=s.y; it.fs=s.fs; } else { it.w=s.w; it.pts=s.pts.map(function(q){ return q.slice(); }); } }
  function applyScale(items,snaps,ax,ay,k){ items.forEach(function(it,n){ var s=snaps[n]; if(it.type==="text"){ it.x=ax+(s.x-ax)*k; it.y=ay+(s.y-ay)*k; it.fs=Math.max(8,s.fs*k); } else { it.w=Math.max(0.4,s.w*k); it.pts=s.pts.map(function(q){ return [ax+(q[0]-ax)*k, ay+(q[1]-ay)*k, q[2]]; }); } }); }
  var selbar=document.createElement("div"); selbar.className="apop selbar"; selbar.hidden=true; selbar.setAttribute("dir","rtl"); selbar.innerHTML='<button data-a="style">تنسيق</button><button data-a="dup">تكرار</button><button data-a="cut">قص</button><button data-a="copy">نسخ</button><button data-a="paste">لصق</button><button data-a="del" class="sdel">حذف</button>'; document.body.appendChild(selbar);
  function drawItem(cx,it){
    cx.lineCap="round"; cx.lineJoin="round";
    if(it.type==="text"){ cx.fillStyle=it.color; cx.font="700 "+it.fs+"px "+(it.ff||"'IBM Plex Sans Arabic','Cairo',sans-serif"); cx.textBaseline="top"; cx.fillText(it.t,it.x,it.y); return; }
    var p=it.pts; cx.strokeStyle=it.tool==="hl"?it.color+"66":it.color; cx.fillStyle=cx.strokeStyle;
    if(p.length===1){ cx.beginPath(); cx.arc(p[0][0],p[0][1],(it.tool==="hl"?it.w:it.w*(0.4+1.2*(p[0][2]||.5)))/2,0,7); cx.fill(); return; }
    if(it.shape){ cx.lineWidth=it.tool==="hl"?it.w:it.w; cx.beginPath(); cx.moveTo(p[0][0],p[0][1]); for(var sk=1;sk<p.length;sk++) cx.lineTo(p[sk][0],p[sk][1]); cx.stroke(); return; }
    if(it.tool==="hl"){ cx.lineWidth=it.w; cx.beginPath(); cx.moveTo(p[0][0],p[0][1]); for(var k=1;k<p.length-1;k++){ cx.quadraticCurveTo(p[k][0],p[k][1],(p[k][0]+p[k+1][0])/2,(p[k][1]+p[k+1][1])/2); } cx.lineTo(p[p.length-1][0],p[p.length-1][1]); cx.stroke(); return; }
    for(var i=0;i<p.length;i++) seg(cx,it,i);
  }
  function seg(cx,it,i){ var p=it.pts, n=p.length, a=i>0?[(p[i-1][0]+p[i][0])/2,(p[i-1][1]+p[i][1])/2]:p[0], b=i<n-1?[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2]:p[i];
    cx.beginPath(); cx.lineWidth=it.w*(0.4+1.2*(p[i][2]||.5)); cx.moveTo(a[0],a[1]); cx.quadraticCurveTo(p[i][0],p[i][1],b[0],b[1]); cx.stroke();
  }
  function bbox(items){ var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; items.forEach(function(it){ if(it.type==="text"){ var w=Math.max(60,it.t.length*it.fs*0.6), h=it.fs*1.3; x0=Math.min(x0,it.x);y0=Math.min(y0,it.y);x1=Math.max(x1,it.x+w);y1=Math.max(y1,it.y+h); } else it.pts.forEach(function(q){ var pd=(it.w||3)/2; x0=Math.min(x0,q[0]-pd);y0=Math.min(y0,q[1]-pd);x1=Math.max(x1,q[0]+pd);y1=Math.max(y1,q[1]+pd); }); }); return {x0:x0-6,y0:y0-6,x1:x1+6,y1:y1+6}; }
  function inPoly(p,poly){ var c=false; for(var i=0,j=poly.length-1;i<poly.length;j=i++){ var a=poly[i],b=poly[j]; if(((a[1]>p[1])!==(b[1]>p[1]))&&(p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])) c=!c; } return c; }
  function redraw(i){ var o=ctxs[i]; if(!o) return; var cx=o.cx, cv=o.cv; if(cv.width<=1&&o.size&&!o.sizing){ o.sizing=true; try{ o.size(); }finally{ o.sizing=false; } if(cv.width<=1) return; return; } cx.save(); cx.setTransform(1,0,0,1,0,0); cx.clearRect(0,0,cv.width,cv.height); cx.restore(); cx.setTransform(o.dpr*o.sc,0,0,o.dpr*o.sc,0,0); data.items.forEach(function(it){ if(it.s===i&&(!liveItems||liveItems.indexOf(it)<0)) drawItem(cx,it); });
    if(selection&&selection.s===i){ var b=bbox(selection.items); cx.save(); cx.setLineDash([6,4]); cx.lineWidth=1.6; cx.strokeStyle="#1565c0"; cx.fillStyle="rgba(21,101,192,.08)"; cx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0); cx.strokeRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0); cx.restore();
      var hr=11/o.sc; cx.save(); cx.fillStyle="#fff"; cx.strokeStyle="#1565c0"; cx.lineWidth=2.4/o.sc; [[b.x0,b.y0],[b.x1,b.y0],[b.x0,b.y1],[b.x1,b.y1]].forEach(function(c){ cx.beginPath(); cx.arc(c[0],c[1],hr,0,7); cx.fill(); cx.stroke(); }); cx.restore(); }
    if(lasso&&lasso.s===i&&lasso.pts.length>1){ cx.save(); cx.setLineDash([7,5]); cx.lineWidth=1.8; cx.strokeStyle="#1565c0"; cx.beginPath(); if(pref.lsm==="box"){ var L0=lasso.pts[0], L1=lasso.pts[lasso.pts.length-1]; cx.rect(Math.min(L0[0],L1[0]),Math.min(L0[1],L1[1]),Math.abs(L1[0]-L0[0]),Math.abs(L1[1]-L0[1])); } else lasso.pts.forEach(function(q,k){ if(k) cx.lineTo(q[0],q[1]); else cx.moveTo(q[0],q[1]); }); cx.stroke(); cx.restore(); } }
  function redrawAll(){ slides.forEach(function(s,i){ redraw(i); }); }
  function reposSel(){ if(!selbar.hidden) showSel(); } window.addEventListener("scroll",reposSel,{passive:true});
  var CLIP=window.__clip=window.__clip||[]; /* لوحة النسخ تبقى بين المواضيع */
  function cloneItem(it,dx,dy){ var c=JSON.parse(JSON.stringify(it)); c.s=it.s; if(c.type==="text"){ c.x+=dx; c.y+=dy; } else c.pts.forEach(function(q){ q[0]+=dx; q[1]+=dy; }); return c; }
  function showSel(){
    var have=!!selection, canPaste=CLIP.length>0&&st.tool==="ls";
    if(!have&&!canPaste){ selbar.hidden=true; return; }
    [].forEach.call(selbar.querySelectorAll("button"),function(b){ var k=b.dataset.a; b.hidden=have?(k==="paste"&&!CLIP.length):(k!=="paste"); });
    selbar.hidden=false; var w=selbar.offsetWidth||220, hh=selbar.offsetHeight||44, top, left;
    if(have){ var o=ctxs[selection.s], r=o.cv.getBoundingClientRect(), k=o.sc, b=bbox(selection.items); var cx0=r.left+(b.x0+b.x1)/2*k; top=r.top+b.y0*k-hh-14; if(top<80) top=r.top+b.y1*k+22; left=cx0-w/2; }
    else { var br=bar.getBoundingClientRect(); top=br.bottom+10; left=(window.innerWidth-w)/2; }
    top=Math.max(70,Math.min(window.innerHeight-hh-16,top)); left=Math.max(8,Math.min(window.innerWidth-w-8,left)); selbar.style.top=top+"px"; selbar.style.left=left+"px"; }
  function clearSel(){ if(!selection){ if(!selbar.hidden&&!CLIP.length) selbar.hidden=true; return; } var s=selection.s; selection=null; selbar.hidden=true; redraw(s); }
  function copySel(){ if(!selection) return; CLIP.length=0; selection.items.forEach(function(it){ CLIP.push(JSON.parse(JSON.stringify(it))); }); }
  function addMany(items,s){ items.forEach(function(it){ it.s=s; data.items.push(it); }); undo.push({adds:items.slice()}); redo=[]; save(); selection={s:s,items:items}; redraw(s); showSel(); }
  function dupSel(){ if(!selection) return; var s=selection.s, items=selection.items.map(function(it){ return cloneItem(it,26,26); }); addMany(items,s); }
  function pasteClip(){ if(!CLIP.length) return; var s=selection?selection.s:Math.max(0,Math.min(slides.length-1,curI)); pasteN=(pasteN||0)+1; var items=CLIP.map(function(it){ return cloneItem(it,26*pasteN,26*pasteN); }); if(selection){ var old=selection.s; selection=null; redraw(old); } addMany(items,s); }
  var pasteN=0;
  selbar.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("button"); if(!b) return; var k=b.dataset.a; if(k==="copy"){ copySel(); pasteN=0; showSel(); toast("تم النسخ",1200); } else if(k==="cut"){ copySel(); pasteN=0; delSel(); showSel(); } else if(k==="style"){ if(selection){ var its=selection.items.slice(), old=its.map(function(it){ return it.color; }); its.forEach(function(it){ it.color=st.color; }); undo.push({col:{items:its,old:old,neu:st.color}}); redo=[]; save(); redrawAll(); } } else if(k==="dup") dupSel(); else if(k==="paste") pasteClip(); else if(k==="del") delSel(); });
  function delSel(){ if(!selection) return; var items=selection.items.slice(); data.items=data.items.filter(function(x){ return items.indexOf(x)<0; }); undo.push({del:items}); redo=[]; save(); clearSel(); redrawAll(); }
  function shiftItems(items,dx,dy){ items.forEach(function(it){ if(it.type==="text"){ it.x+=dx; it.y+=dy; } else it.pts.forEach(function(q){ q[0]+=dx; q[1]+=dy; }); }); }
  /* ---- رفض الكف: أثناء الكتابة بالقلم تُهمل اللمسات ---- */
  var penDown=false, penT=0, penUsed=0, tsY=null;
  /* لمسة كف: مساحة تلامس كبيرة أو أثناء ملامسة القلم للشاشة، بدون حظر التمرير بالإصبع بعد رفع القلم */
  function tRad(t){ return Math.max(t.radiusX||t.webkitRadiusX||0,t.radiusY||t.webkitRadiusY||0); }
  window.PALM=(function(){ try{ var v=parseInt(localStorage.getItem("palmBig")); if(v>=30&&v<=200) return v; }catch(_e){} return 73; })(); var bigT=[];
  var palmIds={}; window.__palmIds=function(){ return palmIds; };
  /* تصنيف اللمسات عند touchstart: قلم (touchType=stylus)، أو كف: نصف قطر كبير، أو لمسة بدأت والقلم ملامس، أو مجموعة 3+ لمسات، أو قرب كف معروف */
  function noteBig(e){ var n=performance.now(); bigT=bigT.filter(function(b){ return n-b.t<20000; }); var T=e.touches, cl=false;
    if(T.length>=3){ var mx=0; for(var k=0;k<T.length;k++) mx=Math.max(mx,tRad(T[k])); cl=(T.length>=4||mx>=42); }
    for(var i=0;i<e.changedTouches.length;i++){ var t=e.changedTouches[i]; if(t.touchType==="stylus"){ penT=Date.now(); continue; }
      var palm=cl||tRad(t)>=window.PALM||penDown||penBusy()||bigNear(t.clientX,t.clientY);
      if(palm){ palmIds[t.identifier]=1; bigT.push({x:t.clientX,y:t.clientY,t:n,id:t.identifier}); } }
    if(cl){ for(var q=0;q<T.length;q++){ palmIds[T[q].identifier]=1; if(!bigT.some(function(b){ return b.id===T[q].identifier; })) bigT.push({x:T[q].clientX,y:T[q].clientY,t:n,id:T[q].identifier}); } } }
  document.addEventListener("touchstart",noteBig,{passive:true,capture:true});
  function endBig(e){ if(!e.touches||e.touches.length===0){ bigT=[]; palmIds={}; return; } for(var i=0;i<e.changedTouches.length;i++){ var id=e.changedTouches[i].identifier; delete palmIds[id]; bigT=bigT.filter(function(b){ return b.id!==id; }); } }
  document.addEventListener("touchend",endBig,{passive:true,capture:true}); document.addEventListener("touchcancel",endBig,{passive:true,capture:true});
  function bigNear(x,y){ var n=performance.now(); return bigT.some(function(b){ return Math.hypot(b.x-x,b.y-y)<40; }); }
  function palmLike(e){ return penDown||bigNear(e.clientX,e.clientY); }
  function penBusy(){ var d=Date.now()-penT; return d<120||(penDown&&d<400); }
  function onPenEv(e){ if(e.pointerType!=="pen") return; if(e.type==="pointermove"&&!penDown&&!e.buttons&&!(e.pressure>0)) return; if(e.type==="pointerdown"){ penUsed=Date.now(); if(tsY&&Date.now()-tsY.t<650){ stopGlide(); if(tsY.el) tsY.el.scrollTop=tsY.st; else window.scrollTo(window.scrollX,tsY.y); } tsY=null; } penT=Date.now(); palmArm(); stopGlide(); if(e.type==="pointerdown") penDown=true; else if(e.type==="pointerup"||e.type==="pointercancel") penDown=false; window.__penDown=penDown; }
  ["pointerdown","pointermove","pointerup","pointercancel"].forEach(function(t){ document.addEventListener(t,onPenEv,true); });
  function onTmPalm(e){ if(!e.cancelable) return; var all=e.changedTouches.length>0; for(var i=0;i<e.changedTouches.length;i++){ var t=e.changedTouches[i]; if(t.touchType==="stylus") continue; if(!(palmIds[t.identifier]||tRad(t)>=window.PALM)) all=false; } if(all||penBusy()) e.preventDefault(); }
  document.addEventListener("touchmove",onTmPalm,{passive:false}); var palmOn=true, palmT=0; function palmArm(){}
  function noSel(e){ var t=e.target; if(t&&t.closest&&t.closest("input,textarea")) return; e.preventDefault(); }
  document.addEventListener("selectstart",noSel); document.addEventListener("contextmenu",noSel); document.addEventListener("gesturestart",noSel);
  document.body.classList.add("annot-on");
  /* ---- الضغط المطوّل على معادلة مكتوبة = حلّها ---- */
  var solving=false;
  function cluster(i,p){ var its=data.items.filter(function(it){ return it.s===i; }); if(!its.length) return []; var boxes=its.map(function(it){ return bbox([it]); });
    var start=-1, best=1e9; boxes.forEach(function(b,k){ var dx=p[0]<b.x0?b.x0-p[0]:(p[0]>b.x1?p[0]-b.x1:0), dy=p[1]<b.y0?b.y0-p[1]:(p[1]>b.y1?p[1]-b.y1:0), d=Math.hypot(dx,dy); if(d<best){ best=d; start=k; } });
    if(start<0||best>50) return []; var inC={}; inC[start]=1; var cb=Object.assign({},boxes[start]), grew=true;
    while(grew){ grew=false; boxes.forEach(function(b,k){ if(inC[k]) return; if(b.x0<cb.x1+34&&b.x1>cb.x0-34&&b.y0<cb.y1+16&&b.y1>cb.y0-16){ inC[k]=1; cb={x0:Math.min(cb.x0,b.x0),y0:Math.min(cb.y0,b.y0),x1:Math.max(cb.x1,b.x1),y1:Math.max(cb.y1,b.y1)}; grew=true; } }); }
    return its.filter(function(it,k){ return inC[k]; }); }
  function localEval(t){ var s=String(t).replace(/[×x·]/g,"*").replace(/÷/g,"/").replace(/\^/g,"**").replace(/[=\s]+$/,"").replace(/,/g,"."); if(!/^[0-9+\-*\/().%\s]+$/.test(s)||/^\s*$/.test(s)) return null; try{ var v=Function('"use strict";return ('+s+')')(); if(typeof v!=="number"||!isFinite(v)) return null; return String(Math.round(v*1e6)/1e6); }catch(_e){ return null; } }
  function addAnswer(i,items,txt){ var b=bbox(items), fs=Math.max(26,Math.min(48,(b.y1-b.y0)*0.75)), x=b.x1+14, y=(b.y0+b.y1)/2-fs*0.62; if(x+txt.length*fs*0.6>990){ x=b.x0; y=b.y1+8; }
    var it={type:"text",s:i,x:x,y:y,t:txt,color:"#c62828",fs:fs,ff:"'IBM Plex Sans Arabic','Cairo',sans-serif"}; data.items.push(it); undo.push({add:it}); redo=[]; save(); redraw(i); }
  function solveAt(i,p){ if(solving) return; var items=cluster(i,p); if(!items.length) return false;
    var texts=items.filter(function(x){ return x.type==="text"; });
    if(texts.length===items.length){ var ev=localEval(texts.map(function(x){ return x.t; }).join("")); if(ev!==null){ addAnswer(i,items,ev); if(navigator.vibrate) try{navigator.vibrate(12);}catch(_e){} return true; } }
    solving=true; toast("جاري قراءة المعادلة وحلّها…",0); if(navigator.vibrate) try{navigator.vibrate(12);}catch(_e){}
    var b=bbox(items), pad=14, w=b.x1-b.x0+2*pad, h=b.y1-b.y0+2*pad, sc=Math.max(1.2,Math.min(3,1000/w,260/h)); var cv2=document.createElement("canvas"); cv2.width=Math.round(w*sc); cv2.height=Math.round(h*sc); var c2=cv2.getContext("2d"); c2.fillStyle="#fff"; c2.fillRect(0,0,cv2.width,cv2.height); c2.setTransform(sc,0,0,sc,-(b.x0-pad)*sc,-(b.y0-pad)*sc); items.forEach(function(it){ var k=Object.assign({},it); if(k.color==="#ffffff"||k.color==="#e8eaed") k.color="#111"; drawItem(c2,k); });
    var P=(window.claude&&claude.use)?claude.use("sample"):Promise.resolve(null);
    P.then(function(sm){ if(!sm) throw {code:"unavailable"}; return Promise.resolve(sm.limits?sm.limits().catch(function(){return null;}):null).then(function(lim){ if(!lim||!lim.images) throw {code:"images_unavailable"}; return new Promise(function(res){ cv2.toBlob(res,"image/png"); }); }).then(function(blob){ return sm('This image shows a handwritten math expression from a student. Read it carefully, then compute it: if it ends with "=" give the value; if it has one unknown, solve it. Keep units if present. Reply with ONLY JSON like {"expr":"6/2","answer":"3"} (answer short, no explanation).',{images:[blob],model:"claude-haiku-5-5",modelTier:"quick",cache:false}); }); })
    .then(function(r){ var m=String((r&&r.text)||"").match(/\{[\s\S]*\}/), ans=null; if(m){ try{ ans=String(JSON.parse(m[0]).answer||"").trim(); }catch(_e){} } if(!ans) throw {code:"unreadable"}; addAnswer(i,items,ans.slice(0,40)); toast("تم الحل ✓ (تراجع يلغيه)",3000); })
    .catch(function(err){ var c=err&&err.code; toast(c==="unreadable"?"ما قدرت أقرأ المعادلة، اكتبها أوضح وجرّب.":(c==="unavailable"||c==="not_granted"||c==="images_unavailable"?"حل المعادلات يحتاج Claude وما هو متاح هون.":"ما قدرت أحل المعادلة هالمرة."),4500); })
    .then(function(){ solving=false; });
    return true; }
  /* ---- الخط الجاري يُرسم داخل الشريحة نفسها وبمقياسها، فلا يقفز عند تثبيته بعد رفع القلم ---- */
  var rcache={};
  function rectOf(j){ var c=rcache[j]; if(!c){ var r=ctxs[j].cv.getBoundingClientRect(); c=rcache[j]={l:r.left,t:r.top,w:r.width,h:r.height,b:r.bottom,k:(r.width/1000)||ctxs[j].sc}; } return c; }
  function clearRects(){ rcache={}; }
  window.addEventListener("scroll",clearRects,{passive:true}); stage.addEventListener("scroll",clearRects,{passive:true});
  var liveItems=null, livePred=null, liveRaf=0;
  function liveRender(){ liveRaf=0; if(!liveItems) return; var prepared=[], last=liveItems[liveItems.length-1];
    liveItems.forEach(function(it){ var o=ctxs[it.s]; if(!o) return; if(o.cv.width<=1&&o.size) o.size();
      if(prepared.indexOf(o)<0){ var W=Math.max(1,o.cv.width), H=Math.max(1,o.cv.height); if(o.lcv.width!==W||o.lcv.height!==H){ o.lcv.width=W; o.lcv.height=H; }
        o.lcx.setTransform(1,0,0,1,0,0); o.lcx.clearRect(0,0,W,H); o.lcx.setTransform(o.dpr*o.sc,0,0,o.dpr*o.sc,0,0); prepared.push(o); }
      drawItem(o.lcx,it);
      if(livePred&&it===last&&it.tool!=="hl"&&it.pts.length){ var lp=it.pts[it.pts.length-1]; o.lcx.lineCap="round"; o.lcx.strokeStyle=it.color; o.lcx.lineWidth=it.w*(0.4+1.2*(lp[2]||.5)); o.lcx.beginPath(); o.lcx.moveTo(lp[0],lp[1]); o.lcx.lineTo(livePred[0],livePred[1]); o.lcx.stroke(); }
    }); }
  function liveSchedule(items){ liveItems=items; if(!liveRaf) liveRaf=requestAnimationFrame(liveRender); }
  function liveClear(){ liveItems=null; livePred=null; if(liveRaf){ cancelAnimationFrame(liveRaf); liveRaf=0; }
    ctxs.forEach(function(o){ if(!o||!o.lcv) return; o.lcx.setTransform(1,0,0,1,0,0); o.lcx.clearRect(0,0,o.lcv.width,o.lcv.height); o.lcv.width=1; o.lcv.height=1; }); }
  /* ---- تمرير بالإصبع مجمّع لكل إطار ---- */
  var qdx=0, qdy=0, qRaf=0;
  function scrollQ(dx,dy){ qdx+=dx; qdy+=dy; if(!qRaf) qRaf=requestAnimationFrame(function(){ qRaf=0; var x=qdx, y=qdy; qdx=0; qdy=0; if((x||y)&&!penBusy()) sc2(x,y); }); }
  /* ---- تمرير سلس بالإصبع (حركة + قصور ذاتي) ---- */
  var glideId=0;
  function stopGlide(){ if(glideId){ cancelAnimationFrame(glideId); glideId=0; } }
  /* ---- تعرّف الأشكال عند تثبيت القلم + ضبط الزوايا + وصل الخطوط ---- */
  var SNAP_MS=380, ANG_TOL=8, JOIN_D=18;
  function dst(p,q){ return Math.hypot(p[0]-q[0],p[1]-q[1]); }
  function snapAngleVec(a,b){ var dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy); if(!L) return b; var ang=Math.atan2(dy,dx)*180/Math.PI, k=Math.round(ang/90)*90, d=Math.abs(ang-k); if(d<=ANG_TOL){ var r=k*Math.PI/180; return [a[0]+L*Math.cos(r),a[1]+L*Math.sin(r)]; } return b; }
  function dp(P,eps){ if(P.length<3) return P.slice(); var a0=P[0], b0=P[P.length-1], idx=-1, dm=0; for(var i=1;i<P.length-1;i++){ var d=Math.abs((b0[0]-a0[0])*(a0[1]-P[i][1])-(a0[0]-P[i][0])*(b0[1]-a0[1]))/(dst(a0,b0)||1); if(d>dm){ dm=d; idx=i; } }
    if(dm>eps){ var l=dp(P.slice(0,idx+1),eps), r=dp(P.slice(idx),eps); return l.slice(0,-1).concat(r); } return [a0,b0]; }
  function recognize(P){
    var n=P.length; if(n<6) return null; var xs=P.map(function(q){return q[0];}), ys=P.map(function(q){return q[1];}), x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys), W=x1-x0, H=y1-y0, D=Math.hypot(W,H); if(D<30) return null;
    var Lp=0; for(var i=1;i<n;i++) Lp+=dst(P[i-1],P[i]); var a0=P[0], b0=P[n-1], chord=dst(a0,b0);
    /* خط مستقيم */
    var dev=0; for(var q=1;q<n-1;q++){ dev=Math.max(dev,Math.abs((b0[0]-a0[0])*(a0[1]-P[q][1])-(a0[0]-P[q][0])*(b0[1]-a0[1]))/(chord||1)); }
    if(chord>0.6*Lp&&chord>40&&dev<chord*0.08){ return {type:"line",pts:[a0,snapAngleVec(a0,b0)]}; }
    var closed=chord<0.28*Lp&&Lp>1.5*D; if(!closed) return null;
    var cx=(x0+x1)/2, cy=(y0+y1)/2, rx=W/2, ry=H/2;
    /* دائرة / قطع ناقص */
    var es=P.map(function(q){ return Math.pow((q[0]-cx)/rx,2)+Math.pow((q[1]-cy)/ry,2); }), em=es.reduce(function(s,v){return s+v;},0)/n, ev=Math.sqrt(es.reduce(function(s,v){return s+(v-em)*(v-em);},0)/n);
    if(Math.abs(em-1)<0.14&&ev<0.18&&W>20&&H>20){ var circ=Math.abs(W/H-1)<0.14; if(circ){ rx=ry=(rx+ry)/2; } var out=[]; for(var k=0;k<=72;k++){ var t=k/72*2*Math.PI; out.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t),.5]); } return {type:circ?"circle":"ellipse",pts:out}; }
    /* مضلّع */
    var far=0, fd=0; for(var fi=1;fi<n;fi++){ var dd=dst(P[0],P[fi]); if(dd>fd){ fd=dd; far=fi; } } var Lh=dp(P.slice(0,far+1),0.07*D), Rh=dp(P.slice(far).concat([P[0]]),0.07*D), V=Lh.slice(0,-1).concat(Rh); V.pop(); var m=[]; V.forEach(function(v){ if(!m.length||dst(m[m.length-1],v)>0.12*D) m.push(v); }); if(m.length>1&&dst(m[0],m[m.length-1])<0.12*D) m.pop();
    if(m.length===3){ var tri=m.slice(); for(var s=0;s<3;s++){ var A=tri[s], B2=tri[(s+1)%3]; var sn=snapAngleVec(A,B2); if(sn[0]!==B2[0]||sn[1]!==B2[1]){ if(Math.abs(sn[1]-A[1])<1e-6) tri[(s+1)%3]=[B2[0],A[1]]; else if(Math.abs(sn[0]-A[0])<1e-6) tri[(s+1)%3]=[A[0],B2[1]]; } } tri.push(tri[0]); return {type:"triangle",pts:tri.map(function(v){return [v[0],v[1],.5];})}; }
    if(m.length===4){ function ang(i){ var A=m[(i+3)%4], B=m[i], C=m[(i+1)%4]; var v1=[A[0]-B[0],A[1]-B[1]], v2=[C[0]-B[0],C[1]-B[1]]; return Math.acos((v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(v1[0],v1[1])*Math.hypot(v2[0],v2[1])||1))*180/Math.PI; }
      var rect=[0,1,2,3].every(function(i){ return Math.abs(ang(i)-90)<22; });
      if(rect){ var e1=Math.atan2(m[1][1]-m[0][1],m[1][0]-m[0][0])*180/Math.PI, rot=((e1%90)+90)%90; if(rot<ANG_TOL*1.25||rot>90-ANG_TOL*1.25){ var w2=W, h2=H; if(Math.abs(w2/h2-1)<0.14){ var sd=(w2+h2)/2; w2=h2=sd; } return {type:w2===h2?"square":"rectangle",pts:[[cx-w2/2,cy-h2/2,.5],[cx+w2/2,cy-h2/2,.5],[cx+w2/2,cy+h2/2,.5],[cx-w2/2,cy+h2/2,.5],[cx-w2/2,cy-h2/2,.5]]}; }
        /* مستطيل مائل: اجعل الزوايا 90° */ var u=[m[1][0]-m[0][0],m[1][1]-m[0][1]], ul=Math.hypot(u[0],u[1]), ux=[u[0]/ul,u[1]/ul], nx=[-ux[1],ux[0]], wv=((m[1][0]-m[0][0])*ux[0]+(m[1][1]-m[0][1])*ux[1]+(m[2][0]-m[3][0])*ux[0]+(m[2][1]-m[3][1])*ux[1])/2, hv=((m[3][0]-m[0][0])*nx[0]+(m[3][1]-m[0][1])*nx[1]+(m[2][0]-m[1][0])*nx[0]+(m[2][1]-m[1][1])*nx[1])/2;
        var o=m[0], r2=[o,[o[0]+ux[0]*wv,o[1]+ux[1]*wv],[o[0]+ux[0]*wv+nx[0]*hv,o[1]+ux[1]*wv+nx[1]*hv],[o[0]+nx[0]*hv,o[1]+nx[1]*hv],o]; return {type:"rectangle",pts:r2.map(function(v){return [v[0],v[1],.5];})}; }
      var qd=m.slice(); qd.push(qd[0]); return {type:"quad",pts:qd.map(function(v){return [v[0],v[1],.5];})}; }
    return null; }
  /* وصل الخطين: اجعل طرف الخط ينطبق على طرف/خط قريب */
  function joinEnds(st){ if(!st||st.pts.length!==2) return; var s=st.s, others=data.items.filter(function(it){ return it!==st&&it.s===s&&it.type==="stroke"&&it.pts&&it.pts.length>=2; });
    [0,1].forEach(function(k){ var pt=st.pts[k], best=null, bd=JOIN_D;
      others.forEach(function(o){ var P=o.pts; if(o.shape||P.length===2){ for(var i=0;i<P.length;i++){ var d=dst(pt,P[i]); if(d<bd){ bd=d; best=[P[i][0],P[i][1]]; } } }
        if(!best&&(o.shape||P.length===2)){ for(var j=1;j<P.length;j++){ var A=P[j-1], B=P[j], dx=B[0]-A[0], dy=B[1]-A[1], L2=dx*dx+dy*dy; if(!L2) continue; var t=((pt[0]-A[0])*dx+(pt[1]-A[1])*dy)/L2; if(t<0||t>1) continue; var px=A[0]+t*dx, py=A[1]+t*dy, d2=Math.hypot(pt[0]-px,pt[1]-py); if(d2<Math.min(bd,JOIN_D*0.7)){ bd=d2; best=[px,py]; } } } });
      if(best){ st.pts[k]=[best[0],best[1],st.pts[k][2]]; } }); }
  var ros=[];
  slides.forEach(function(s,i){
    var cv=document.createElement("canvas"); cv.className="ann"; s.appendChild(cv); var lcv=document.createElement("canvas"); lcv.className="ann ann-live"; lcv.width=1; lcv.height=1; s.appendChild(lcv); var o={cv:cv,cx:cv.getContext("2d"),lcv:lcv,lcx:lcv.getContext("2d"),dpr:1,sc:1}; ctxs[i]=o;
    var dirty=false;
    function hasInk(){ for(var q=0;q<data.items.length;q++){ if(data.items[q].s===i) return true; } return false; }
    function size(){ var r0=cv.getBoundingClientRect(), w=r0.width, h=r0.height, H=window.innerHeight; if(!w) return; o.sc=w/1000;
      if(!hasInk()&&!(lasso&&lasso.s===i)&&!(selection&&selection.s===i)){ if(cv.width>1){ cv.width=1; cv.height=1; } o.ready=true; o.dpr=1; dirty=false; return; }
      var near=r0.bottom>-1800&&r0.top<H+1800; if(o.ready&&!near){ dirty=true; if(cv.width>1){ cv.width=1; cv.height=1; } return; }
      var onscr=r0.bottom>0&&r0.top<H; o.ready=true; dirty=false; var k=Math.min(Math.min(window.devicePixelRatio||1,3),Math.sqrt((onscr?9e6:3e6)/(w*h))); o.dpr=k; o.sc=w/1000; cv.width=Math.max(1,Math.round(w*k)); cv.height=Math.max(1,Math.round(h*k)); redraw(i); }
    if(window.IntersectionObserver){ var io=new IntersectionObserver(function(es){ if(es[es.length-1].isIntersecting&&(dirty||cv.width<=1)) size(); },{rootMargin:"1800px 0px"}); io.observe(s); ros.push({disconnect:function(){ io.disconnect(); }}); }
    o.size=size; sizersBlank.push(function(){ if(cv.width<=1) size(); }); sizers.push(size); if(window.ResizeObserver){ var ro=new ResizeObserver(size); ro.observe(s); ros.push(ro); } size();
    function pos(e){ var r=cv.getBoundingClientRect(), sc=(r.width/1000)||o.sc; return [(e.clientX-r.left)/sc,(e.clientY-r.top)/sc,e.pressure||.5]; }
    var cur=null, sc0=null, mv=null, tgt=i, grp=[];
    function posOn(e,j){ var R=rectOf(j); return [(e.clientX-R.l)/R.k,(e.clientY-R.t)/R.k,e.pressure||.5]; }
    function slideAtY(y,j){ if(paged) return j; var r=rectOf(j); if(y>=r.t&&y<=r.b) return j; var dir=y>r.b?1:-1; for(var k=j+dir;k>=0&&k<ctxs.length;k+=dir){ var q=rectOf(k); if(y>=q.t&&y<=q.b) return k; if((dir>0&&y<q.t)||(dir<0&&y>q.b)) return k; } return dir>0?ctxs.length-1:0; }
    function switchTo(j,ev){ var pe=posOn(ev,tgt), lp=cur.pts[cur.pts.length-1]; cur.pts.push([Math.round(pe[0]*10)/10,Math.round(pe[1]*10)/10,lp[2]]);
      var pn=posOn(ev,j), rT=rectOf(tgt), kT=rT.k, rJ=rectOf(j), kJ=rJ.k, qx=(rT.l+lp[0]*kT-rJ.l)/kJ, qy=(rT.t+lp[1]*kT-rJ.t)/kJ, c2={type:"stroke",s:j,tool:cur.tool,color:cur.color,w:cur.w,pts:[[Math.round(qx*10)/10,Math.round(qy*10)/10,lp[2]],[Math.round(pn[0]*10)/10,Math.round(pn[1]*10)/10,lp[2]]]}; data.items.push(c2); grp.push(c2); cur=c2; tgt=j; snapped=false; lastRaw=null; }
    function startScroll(e){ stopGlide(); var t=performance.now(); tsY={t:Date.now(),y:window.scrollY,el:(fsOn?((paged&&wraps[curI])?wraps[curI]:stage):null)}; if(tsY.el) tsY.st=tsY.el.scrollTop; sc0={id:e.pointerId,x0:e.clientX,y0:e.clientY,last:e.clientY,x:e.clientX,ax:null,samples:[[t,e.clientX,e.clientY]]}; try{cv.setPointerCapture(e.pointerId);}catch(_e){}
      clearTimeout(lpT); var cx0=e.clientX, cy0=e.clientY, pid=e.pointerId; lpT=setTimeout(function(){ if(sc0&&sc0.id===pid&&!sc0.ax&&!pinching&&!penBusy()){ var r=cv.getBoundingClientRect(), k=(r.width/1000)||o.sc; if(solveAt(i,[(cx0-r.left)/k,(cy0-r.top)/k])) sc0=null; } },650); }
    var lpT=0;
    cv.addEventListener("pointerdown",function(e){
      if(pinching) return;
      if(e.pointerType==="pen"){ sc0=null; clearTimeout(lpT); }
      if(e.pointerType==="touch"&&(penBusy()||palmLike(e))){ sc0=null; stopGlide(); e.preventDefault(); return; }
      if(e.pointerType==="touch"&&document.body.classList.contains("nscroll")) return;
      if(e.pointerType==="touch"&&st.tool!=="tx"){ startScroll(e); return; }
      var p=pos(e);
      if(st.tool==="tx"){ e.preventDefault(); var inp=document.createElement("input"); inp.className="atx"; var lk=s.clientWidth/1000; inp.style.left=(p[0]*lk)+"px"; inp.style.top=(p[1]*lk)+"px"; inp.style.color=st.color; inp.style.fontFamily=pref.ff||"'IBM Plex Sans Arabic',Cairo"; inp.style.fontSize=(txPx()*lk)+"px"; s.appendChild(inp); var armed=false; setTimeout(function(){inp.focus(); armed=true;},120);
        var done=false; function commit(){ if(done) return; done=true; var t=inp.value.trim(); inp.remove(); if(t){ var it={type:"text",s:i,x:p[0],y:p[1],t:t,color:st.color,fs:txPx(),ff:pref.ff||"'IBM Plex Sans Arabic','Cairo',sans-serif"}; data.items.push(it); undo.push({add:it}); redo=[]; save(); redraw(i); } }
        inp.onkeydown=function(ev){ if(ev.key==="Enter") commit(); }; inp.onblur=function(){ if(armed) commit(); }; return; }
      try{cv.setPointerCapture(e.pointerId);}catch(_e){} e.preventDefault();
      if(st.tool==="ls"){
        if(selection&&selection.s===i){ var b0=bbox(selection.items), tol=24/o.sc, cs=[[b0.x0,b0.y0,b0.x1,b0.y1],[b0.x1,b0.y0,b0.x0,b0.y1],[b0.x0,b0.y1,b0.x1,b0.y0],[b0.x1,b0.y1,b0.x0,b0.y0]]; for(var hc=0;hc<4;hc++){ if(Math.hypot(p[0]-cs[hc][0],p[1]-cs[hc][1])<tol){ rz={ax:cs[hc][2],ay:cs[hc][3],cx:cs[hc][0],cy:cs[hc][1],snap:selection.items.map(snapIt),s:1}; selbar.hidden=true; return; } } }
        if(selection&&selection.s===i){ var b=bbox(selection.items); if(p[0]>=b.x0&&p[0]<=b.x1&&p[1]>=b.y0&&p[1]<=b.y1){ mv={sx:p[0],sy:p[1],lx:p[0],ly:p[1],tx:0,ty:0}; return; } }
        clearSel(); lasso={s:i,pts:[[p[0],p[1]]]}; return; }
      if(st.tool==="er"){ tgt=i; cur={er:true,del:[]}; erase(p); return; }
      clearTimeout(snapT); snapT=0; snapPos=null; snapped=false; lastRaw=null; tgt=i; clearRects(); cur={type:"stroke",s:i,tool:st.tool,color:st.color,w:widthFor(st.tool),pts:[p]}; if(e.pointerType==="pen"){ cur.src="pen"; cur._t=[0,0,0]; tiltAdd(e); } data.items.push(cur); grp=[cur]; liveItems=grp; size(); liveSchedule(grp);
    });
    cv.addEventListener("pointermove",function(e){
      if(pinching){ sc0=null; return; }
      if(sc0&&e.pointerId===sc0.id){
        if(!sc0.chk){ sc0.chk=1; if(bigNear(sc0.x0,sc0.y0)){ clearTimeout(lpT); sc0=null; e.preventDefault(); return; } }
        if(penBusy()){ sc0=null; e.preventDefault(); return; }
        e.preventDefault();
        if(!sc0.ax){ var ax0=Math.abs(e.clientX-sc0.x0), ay0=Math.abs(e.clientY-sc0.y0); if(ax0+ay0<10) return; clearTimeout(lpT); sc0.ax=(Z>1.001)?"free":(((fsOn||paged)&&ax0>ay0*1.8)?"h":"v"); }
        var dy=e.clientY-sc0.last, dxm=e.clientX-sc0.x; sc0.last=e.clientY; sc0.x=e.clientX;
        if(sc0.ax==="v") scrollQ(0,-dy); else if(sc0.ax==="free") scrollQ(-dxm,-dy);
        var t=performance.now(); sc0.samples.push([t,e.clientX,e.clientY]); while(sc0.samples.length>2&&t-sc0.samples[0][0]>90) sc0.samples.shift(); return; }
      if(rz){ var pz2=pos(e), vx=rz.cx-rz.ax, vy=rz.cy-rz.ay, kk=((pz2[0]-rz.ax)*vx+(pz2[1]-rz.ay)*vy)/(vx*vx+vy*vy); kk=Math.max(0.1,Math.min(8,kk)); rz.s=kk; applyScale(selection.items,rz.snap,rz.ax,rz.ay,kk); redraw(i); e.preventDefault(); return; }
      if(mv){ var p2=pos(e); var dx=p2[0]-mv.lx, dy2=p2[1]-mv.ly; shiftItems(selection.items,dx,dy2); mv.lx=p2[0]; mv.ly=p2[1]; mv.tx+=dx; mv.ty+=dy2; redraw(i); e.preventDefault(); return; }
      if(lasso&&lasso.s===i){ var p3=pos(e); lasso.pts.push([p3[0],p3[1]]); redraw(i); e.preventDefault(); return; }
      if(!cur) return; if(cur.er){ var je=slideAtY(e.clientY,tgt); tgt=je; erase(posOn(e,je),je); return; }
      var evs=(e.getCoalescedEvents&&e.getCoalescedEvents())||[]; if(!evs.length) evs=[e]; if(cur._t) evs.forEach(tiltAdd);
      var nBefore=cur.pts.length; evs.forEach(function(ev){ var j=slideAtY(ev.clientY,tgt); if(j!==tgt) switchTo(j,ev); addPt(posOn(ev,tgt)); }); var moved=cur.pts.length!==nBefore||grp.length>1&&false;
      var pr=(e.getPredictedEvents&&e.getPredictedEvents())||[]; if(pr.length&&!snapped){ var pp=posOn(pr[pr.length-1],tgt); livePred=[pp[0],pp[1]]; } else livePred=null; liveSchedule(grp);
      if(moved) armSnap(); e.preventDefault(); });
    /* تنعيم الخط + تثبيت (إمساك آخر نقطة يحوّل الخط المستقيم تقريباً إلى مستقيم تام) */
    var snapT=0, snapped=false, lastRaw=null;
    function drawLast(){ liveSchedule(grp); }
    function addPt(p){ var l=cur.pts[cur.pts.length-1]; lastRaw=p;
      if(snapped){ if(cur.kind==='line'&&cur.pts.length===2){ var nb=snapAngleVec(cur.pts[0],p); cur.pts[1]=[Math.round(nb[0]*10)/10,Math.round(nb[1]*10)/10,l[2]]; liveSchedule(grp); } return; }
      if(Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])<1.2) return;
      var k=cur.pts.length>1?0.55:0.8, x=l[0]+(p[0]-l[0])*k, y=l[1]+(p[1]-l[1])*k, pr=(l[2]||.5)*0.6+(p[2]||.5)*0.4;
      cur.pts.push([Math.round(x*10)/10,Math.round(y*10)/10,Math.round(pr*100)/100]); drawLast(); }
    function simplifyShape(P,eps){
      var pts=P.map(function(p){return [p[0],p[1],p[2]||.5];});
      if(pts.length>2&&Math.hypot(pts[0][0]-pts[pts.length-1][0],pts[0][1]-pts[pts.length-1][1])<Math.max(18,eps*2)) pts.pop();
      var out=[pts[0]], last=pts[0];
      for(var z=1;z<pts.length-1;z++){ if(Math.hypot(pts[z][0]-last[0],pts[z][1]-last[1])>eps){out.push(pts[z]);last=pts[z];} }
      out.push(pts[pts.length-1]);
      var changed=true; while(changed&&out.length>3){ changed=false; for(var j=0;j<out.length;j++){ var a=out[(j+out.length-1)%out.length],b=out[j],c=out[(j+1)%out.length], ab=Math.hypot(b[0]-a[0],b[1]-a[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]); if(!ab||!bc) continue; var cross=Math.abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))/(ab*bc); if(cross<.20){out.splice(j,1);changed=true;break;} } }
      return out;
    }
    function snapShape(P){
      if(P.length<12) return null;
      var a=P[0],b=P[P.length-1],w=Math.max.apply(null,P.map(function(p){return p[0];}))-Math.min.apply(null,P.map(function(p){return p[0];})),h=Math.max.apply(null,P.map(function(p){return p[1];}))-Math.min.apply(null,P.map(function(p){return p[1];}));
      if(Math.min(w,h)<35) return null;
      var close=Math.hypot(a[0]-b[0],a[1]-b[1])<Math.max(28,Math.min(w,h)*.22);
      if(!close) return null;
      var cx=P.reduce(function(v,p){return v+p[0];},0)/P.length, cy=P.reduce(function(v,p){return v+p[1];},0)/P.length;
      var rr=P.map(function(p){return Math.hypot(p[0]-cx,p[1]-cy);}), rm=rr.reduce(function(v,x){return v+x;},0)/rr.length, rv=Math.sqrt(rr.reduce(function(v,x){return v+(x-rm)*(x-rm);},0)/rr.length)/(rm||1);
      if(P.length>18&&rv<.14){ var circle=[]; for(var c=0;c<48;c++){var t=2*Math.PI*c/48;circle.push([cx+rm*Math.cos(t),cy+rm*Math.sin(t),a[2]||.5]);} return circle; }
      var poly=simplifyShape(P,Math.max(7,Math.min(w,h)*.055));
      if(poly.length!==3&&poly.length!==4) return null;
      var angles=[]; for(var k=0;k<poly.length;k++){var p0=poly[(k+poly.length-1)%poly.length],p1=poly[k],p2=poly[(k+1)%poly.length],u=[p0[0]-p1[0],p0[1]-p1[1]],v=[p2[0]-p1[0],p2[1]-p1[1]],den=Math.hypot(u[0],u[1])*Math.hypot(v[0],v[1]); angles.push(den?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/den)))*180/Math.PI:0);}
      if(poly.length===4&&angles.every(function(x){return x>62&&x<118;})){
        var minX=Math.min.apply(null,poly.map(function(p){return p[0];})),maxX=Math.max.apply(null,poly.map(function(p){return p[0];})),minY=Math.min.apply(null,poly.map(function(p){return p[1];})),maxY=Math.max.apply(null,poly.map(function(p){return p[1];}));
        return [[minX,minY,a[2]||.5],[maxX,minY,a[2]||.5],[maxX,maxY,a[2]||.5],[minX,maxY,a[2]||.5],[minX,minY,a[2]||.5]];
      }
      if(poly.length===3){ poly.push(poly[0]); return poly; }
      return null;
    }
    var snapPos=null;
    function armSnap(){ if(!cur||cur.er||cur.tool==="er"||snapped){ clearTimeout(snapT); return; } if(snapT&&snapPos&&lastRaw&&Math.abs(lastRaw[0]-snapPos[0])+Math.abs(lastRaw[1]-snapPos[1])<7) return; clearTimeout(snapT); snapPos=lastRaw?[lastRaw[0],lastRaw[1]]:null; snapT=setTimeout(function(){ snapT=0; if(!cur||cur.pts.length<4||snapped) return; var pp=cur.pts.slice(); if(lastRaw){ var lq=pp[pp.length-1]; if(Math.abs(lastRaw[0]-lq[0])+Math.abs(lastRaw[1]-lq[1])>0.5) pp.push([lastRaw[0],lastRaw[1],lq[2]]); } var rc=recognize(pp); if(!rc) return; snapped=true; cur.pts=rc.pts.map(function(q){ return [Math.round(q[0]*10)/10,Math.round(q[1]*10)/10,q[2]!=null?q[2]:(cur.pts[0][2]||.5)]; }); cur.shape=true; cur.kind=rc.type; if(rc.type==="line") joinEnds(cur); liveSchedule(grp); if(navigator.vibrate) try{navigator.vibrate(10);}catch(_e){} },SNAP_MS); }
    function tiltAdd(ev){ if(cur&&cur._t&&(ev.tiltX||ev.tiltY)){ cur._t[0]+=ev.tiltX||0; cur._t[1]+=ev.tiltY||0; cur._t[2]++; } }
    function end(e){
      clearTimeout(lpT); if(cur&&cur._t){ if(cur._t[2]) cur.tilt=[Math.round(cur._t[0]/cur._t[2]),Math.round(cur._t[1]/cur._t[2])]; delete cur._t; }
      if(sc0&&e&&e.pointerId===sc0.id){
        var sm=sc0.samples, axl=sc0.ax, dxT=(e.clientX||sc0.x)-sc0.x0, dyT=(e.clientY||sc0.last)-sc0.y0, now=performance.now(); sc0=null;
        if((fsOn||paged)&&Z<=1.001&&axl==="h"&&Math.abs(dxT)>70&&Math.abs(dxT)>2*Math.abs(dyT)){ go(curI+(dxT<0?1:-1)); return; }
        if(!axl||axl==="h") return;
        var vx=0, vy=0; if(sm.length>1&&now-sm[sm.length-1][0]<80){ var si=sm.length-1; while(si>0&&sm[sm.length-1][0]-sm[si-1][0]<=90) si--; var a=sm[si], b2=sm[sm.length-1], dt=Math.max(16,b2[0]-a[0]); vx=(b2[1]-a[1])/dt; vy=(b2[2]-a[2])/dt; } function cl(v){ return Math.max(-2.6,Math.min(2.6,v)); } vx=cl(vx); vy=cl(vy); if(axl==="v") vx=0;
        if(Math.hypot(vx,vy)>0.15&&Math.hypot(dxT,dyT)>14){ var tp=performance.now(); (function step(tn){ if(penBusy()){ glideId=0; return; } var dt2=Math.min(32,tn-tp); tp=tn; sc2(-vx*dt2,-vy*dt2); var f=Math.pow(0.9965,dt2); vx*=f; vy*=f; if(Math.hypot(vx,vy)>0.02) glideId=requestAnimationFrame(step); else glideId=0; })(tp); }
        return; }
      if(rz){ var r2=rz; rz=null; if(Math.abs(r2.s-1)>0.01){ undo.push({xf:{items:selection.items.slice(),b:r2.snap,a:selection.items.map(snapIt)}}); redo=[]; save(); } redraw(i); showSel(); return; }
      if(mv){ var m=mv; mv=null; if(Math.abs(m.tx)+Math.abs(m.ty)>0.5){ undo.push({mv:{items:selection.items.slice(),dx:m.tx,dy:m.ty}}); redo=[]; save(); } redraw(i); showSel(); return; }
      if(lasso&&lasso.s===i){ var poly=lasso.pts; lasso=null; var items=[]; if(pref.lsm==="box"&&poly.length>1){ var B0=poly[0], B1=poly[poly.length-1]; poly=[[B0[0],B0[1]],[B1[0],B0[1]],[B1[0],B1[1]],[B0[0],B1[1]],[B0[0],B0[1]]]; } if(poly.length>3){ data.items.forEach(function(it){ if(it.s!==i) return; if(it.type==="text"){ if(inPoly([it.x,it.y],poly)||inPoly([it.x+20,it.y+10],poly)) items.push(it); } else { var n=0; it.pts.forEach(function(q){ if(inPoly(q,poly)) n++; }); if(n>=Math.max(1,it.pts.length*0.5)) items.push(it); } }); }
        selection=items.length?{s:i,items:items}:null; redraw(i); showSel(); return; }
      if(!cur) return;
      if(cur.er){ if(cur.del.length||(cur.rep&&cur.rep.length)){ undo.push({del:cur.del,rep:cur.rep||[]}); redo=[]; save(); } cur=null; return; }
      clearTimeout(snapT); snapT=0; snapPos=null; if(snapped&&cur.kind==='line') joinEnds(cur); if(!snapped&&lastRaw&&cur.pts.length>1){ var lp=cur.pts[cur.pts.length-1]; if(Math.abs(lastRaw[0]-lp[0])+Math.abs(lastRaw[1]-lp[1])>0.5) cur.pts.push([Math.round(lastRaw[0]*10)/10,Math.round(lastRaw[1]*10)/10,lp[2]]); } snapped=false; lastRaw=null; liveClear(); var done=[]; grp.forEach(function(g){ if(done.indexOf(g.s)<0){ done.push(g.s); redraw(g.s); } }); undo.push(grp.length>1?{adds:grp.slice()}:{add:cur}); redo=[]; save(); cur=null; grp=[]; tgt=i; }
    cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",end);
    cv.addEventListener("lostpointercapture",function(e){ if(e.pointerType==="pen"&&cur&&!cur.er) end(e); });
    function dense(pts,step){ var o=[pts[0]]; for(var k=1;k<pts.length;k++){ var A=pts[k-1], B=pts[k], d=Math.hypot(B[0]-A[0],B[1]-A[1]), n=Math.ceil(d/step); for(var m=1;m<n;m++){ var t=m/n; o.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,(A[2]!=null&&B[2]!=null)?A[2]+(B[2]-A[2])*t:A[2]]); } o.push(B); } return o; }
    function erasePart(p,j){ var r=eraseR(), changed=false; cur.rep=cur.rep||[];
      data.items.slice().forEach(function(it){ if(it.s!==j) return;
        if(it.type==="text"){ if(Math.abs(it.x+30-p[0])<60&&Math.abs(it.y+10-p[1])<22){ data.items=data.items.filter(function(x){return x!==it;}); cur.del.push(it); changed=true; } return; }
        var hit=it.pts.some(function(q){ return Math.abs(q[0]-p[0])<r*1.6&&Math.abs(q[1]-p[1])<r*1.6; }); if(!hit) return;
        var dp=it.pts.length>1?dense(it.pts,Math.max(2,r/3)):it.pts, pieces=[], seg=[], removed=false;
        dp.forEach(function(q){ if(Math.hypot(q[0]-p[0],q[1]-p[1])<r){ removed=true; if(seg.length>1) pieces.push(seg); seg=[]; } else seg.push(q); });
        if(seg.length>1) pieces.push(seg); if(!removed) return;
        var add=pieces.map(function(pp){ var c=JSON.parse(JSON.stringify(it)); c.pts=pp; if(c.shape){ c.shape=false; } return c; });
        data.items=data.items.filter(function(x){return x!==it;}); add.forEach(function(x){ data.items.push(x); }); cur.rep.push({rm:it,add:add}); changed=true; });
      if(changed) redraw(j); }
    function erase(p,j){ if(j==null) j=i; if(pref.erm==="part") return erasePart(p,j); var r=eraseR(); var rm=data.items.filter(function(it){ if(it.s!==j) return false; if(it.type==="text") return Math.abs(it.x+30-p[0])<60&&Math.abs(it.y+10-p[1])<22; return it.pts.some(function(q){ return Math.abs(q[0]-p[0])<r&&Math.abs(q[1]-p[1])<r; }); });
      if(rm.length){ data.items=data.items.filter(function(it){return rm.indexOf(it)<0;}); rm.forEach(function(x){cur.del.push(x);}); redraw(j); } }
  });
  function doUndo(){ var a=undo.pop(); if(!a) return; if(a.col){ a.col.items.forEach(function(it,n){ it.color=a.col.old[n]; }); } else if(a.adds){ data.items=data.items.filter(function(x){return a.adds.indexOf(x)<0;}); } else if(a.xf){ a.xf.items.forEach(function(it,n){ restoreIt(it,a.xf.b[n]); }); } else if(a.add){ data.items=data.items.filter(function(x){return x!==a.add;}); } else if(a.mv){ shiftItems(a.mv.items,-a.mv.dx,-a.mv.dy); } else { if(a.rep) for(var k=a.rep.length-1;k>=0;k--){ var q=a.rep[k]; data.items=data.items.filter(function(x){return q.add.indexOf(x)<0;}); data.items.push(q.rm); } a.del.forEach(function(x){ data.items.push(x); }); } redo.push(a); save(); if(selection) clearSel(); redrawAll(); }
  function doRedo(){ var a=redo.pop(); if(!a) return; if(a.col){ a.col.items.forEach(function(it){ it.color=a.col.neu; }); } else if(a.adds){ a.adds.forEach(function(x){ data.items.push(x); }); } else if(a.xf){ a.xf.items.forEach(function(it,n){ restoreIt(it,a.xf.a[n]); }); } else if(a.add){ data.items.push(a.add); } else if(a.mv){ shiftItems(a.mv.items,a.mv.dx,a.mv.dy); } else { if(a.rep) a.rep.forEach(function(q){ data.items=data.items.filter(function(x){return x!==q.rm;}); q.add.forEach(function(x){ data.items.push(x); }); }); data.items=data.items.filter(function(x){return a.del.indexOf(x)<0;}); } undo.push(a); save(); if(selection) clearSel(); redrawAll(); }
  $q("#aun").onclick=doUndo; $q("#are").onclick=doRedo;
  /* إيماءات: لمسة بإصبعين = تراجع، ثلاث أصابع = إعادة */
  var g=null;
  function ts(e){ if(e.touches.length>=2&&!penBusy()){ if(!g) g={n:e.touches.length,t:Date.now(),moved:false,x:e.touches[0].clientX,y:e.touches[0].clientY}; else g.n=Math.max(g.n,e.touches.length); } }
  function tm(e){ if(g&&e.touches.length&&(Math.abs(e.touches[0].clientX-g.x)>14||Math.abs(e.touches[0].clientY-g.y)>14)) g.moved=true; }
  function te(e){ if(g&&e.touches.length===0){ var ok=!g.moved&&Date.now()-g.t<380; var n=g.n; g=null; if(ok){ if(n===2) doUndo(); else if(n===3) doRedo(); else if(n>=4){ pref.tb=!pref.tb; save(); applyTb(); updBars(); } } } }
  function kd(e){ var typing=e.target.closest&&e.target.closest("input,textarea,select");
    if((fsOn||paged)&&!typing){ if(e.key==="ArrowLeft"){ go(curI+1); return; } if(e.key==="ArrowRight"){ go(curI-1); return; } if(e.key==="Escape"&&fsOn){ exitFs(); return; } }
    if(!typing&&selection&&(e.key==="Delete"||e.key==="Backspace")){ e.preventDefault(); delSel(); return; }
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!typing){ e.preventDefault(); if(e.shiftKey) doRedo(); else doUndo(); } }
  document.addEventListener("touchstart",ts,{passive:true}); document.addEventListener("touchmove",tm,{passive:true}); document.addEventListener("touchend",te); document.addEventListener("keydown",kd);
  AN.off=function(){ if(fsOn) exitFs(); stopGlide(); liveClear(); window.removeEventListener("scroll",onScrQ); window.removeEventListener("scroll",clearRects); if(pgbar) pgbar.remove(); pop.remove(); selbar.remove(); showBtn.remove(); menu.remove(); pal.remove(); document.removeEventListener("pointerdown",onPalDown,true); document.removeEventListener("pointerdown",onMenuDown,true); document.body.classList.remove("hide-ov","tb-off"); document.removeEventListener("pointerdown",onDocDown,true); document.removeEventListener("touchstart",ts); document.removeEventListener("touchmove",tm); document.removeEventListener("touchend",te); document.removeEventListener("keydown",kd); ros.forEach(function(r){r.disconnect();}); };

  /* ---- ورق مريح للعين ---- */
  var PAPERS=[["","ورق أبيض"],["cream","ورق كريمي"],["dark","ورق داكن"]];
  function applyPaper(){ PAPERS.forEach(function(p){ if(p[0]) stage.classList.toggle("paper-"+p[0],pref.paper===p[0]); }); var nm=(PAPERS.filter(function(p){return p[0]===(pref.paper||"");})[0]||PAPERS[0])[1]; $q("#apa").innerHTML=svg("paper")+"<span>"+nm+" (اضغط للتبديل)</span>"; }
  $q("#apa").onclick=function(){ var k=0; PAPERS.forEach(function(p,j){ if(p[0]===(pref.paper||"")) k=j; }); pref.paper=PAPERS[(k+1)%PAPERS.length][0]; save(); applyPaper(); if(pref.paper==="dark"&&(st.color==="#111111")){ setColor("#e8eaed"); } };
  /* ---- إشارات مرجعية (نجمة على كل شريحة) + فهرس ---- */
  S.bm=S.bm||{}; var bmBase=(location.hash||"").slice(1), stName=stage.getAttribute("data-name")||"";
  function bmKey(i){ return bmBase+"#"+i; }
  function titleOf(i){ var t=slides[i].querySelector(".s-title"); return t?t.textContent.trim():("شريحة "+(i+1)); }
  var stars=[];
  slides.forEach(function(s,i){ var b=document.createElement("button"); b.className="bmk"; b.setAttribute("aria-label","إشارة مرجعية"); b.title="إشارة مرجعية"; b.innerHTML=svg("star"); s.appendChild(b); stars[i]=b;
    function sync2(){ b.setAttribute("aria-pressed",!!S.bm[bmKey(i)]); }
    b.onclick=function(e){ e.stopPropagation(); var k=bmKey(i); if(S.bm[k]) delete S.bm[k]; else S.bm[k]={h:bmBase,i:i,t:titleOf(i),n:stName,ts:Date.now()}; save(); sync2(); };
    b.addEventListener("pointerdown",function(e){ e.stopPropagation(); }); sync2(); });
  var ol=document.createElement("div"); ol.className="olist"; ol.hidden=true; ol.setAttribute("dir","rtl");
  function openOl(){ ol.innerHTML='<div class="oh"><b>الفهرس</b><button class="oc" aria-label="إغلاق">✕</button></div><div class="ob">'+slides.map(function(s,i){ return '<button class="oi'+(i===curI?' on':'')+'" data-i="'+i+'"><span class="on_">'+(i+1)+'</span><span class="ot">'+esc(titleOf(i))+'</span>'+(S.bm[bmKey(i)]?'<span class="os">★</span>':'')+'</button>'; }).join("")+'</div>'; ol.hidden=false; hideMenu(); pal.hidden=true;
    ol.querySelector(".oc").onclick=function(){ ol.hidden=true; }; [].forEach.call(ol.querySelectorAll(".oi"),function(b){ b.onclick=function(){ ol.hidden=true; go(+b.dataset.i); }; }); var on=ol.querySelector(".oi.on"); if(on&&on.scrollIntoView) on.scrollIntoView({block:"center"}); }
  document.body.appendChild(ol); $q("#aol").onclick=openOl;
  function onOlDown(e){ if(!ol.hidden&&!ol.contains(e.target)) ol.hidden=true; } document.addEventListener("pointerdown",onOlDown,true);
  /* ---- شريط الصفحات الجانبي (مثل Notability) ---- */
  var pill=document.createElement("div"); pill.className="pgpill"; pill.setAttribute("dir","ltr");
  pill.innerHTML='<button class="pu" aria-label="الشريحة السابقة">'+svg("chevu")+'</button><button class="pn_" aria-label="الفهرس"><b></b><i></i><span></span></button><button class="pd" aria-label="الشريحة التالية">'+svg("chevd")+'</button>'; document.body.appendChild(pill);
  pill.querySelector(".pu").onclick=function(){ go(curI-1); }; pill.querySelector(".pd").onclick=function(){ go(curI+1); }; pill.querySelector(".pn_").onclick=openOl;
  function updPill(){ pill.querySelector("b").textContent=curI+1; pill.querySelector("span").textContent=wraps.length; pill.hidden=!!pref.tb||!!paged; }
  var _upd=updBars; updBars=function(){ _upd(); updPill(); };
  /* ---- وضع التركيز: 4 أصابع ---- */
  /* ---- اختصارات لوحة المفاتيح للأدوات ---- */
  function kd2(e){ var typing=e.target.closest&&e.target.closest("input,textarea,select"); if(typing||e.ctrlKey||e.metaKey||e.altKey) return; var m={p:"pen",h:"hl",e:"er",l:"ls",t:"tx"}[e.key.toLowerCase()]; if(m){ var b=bar.querySelector('[data-k="'+m+'"]'); if(b) b.click(); return; } if(e.key==="["||e.key==="]"){ var t=st.tool; if(pref.lv[t]){ pref.lv[t]=Math.max(1,Math.min(10,pref.lv[t]+(e.key==="]"?1:-1))); save(); } } }
  document.addEventListener("keydown",kd2);
  var _off=AN.off; AN.off=function(){ _off(); ol.remove(); pill.remove(); document.removeEventListener("pointerdown",onOlDown,true); document.removeEventListener("keydown",kd2); };

  /* ---- واجهة القراءة البسيطة (مثل Notability) ---- */
  if(pref.hide===undefined){ pref.hide=true; }
  document.body.classList.add("reader");
  var rb=document.createElement("button"); rb.className="rd-back"; rb.setAttribute("aria-label","رجوع"); rb.innerHTML=svg("back"); document.body.appendChild(rb);
  rb.onclick=function(){ if(fsOn){ exitFs(); return; } var p=bmBase.split("-"); if(history.length>1) history.back(); else location.hash=p[0]==="topic"?"#course-"+p[1]:"#courses"; };
  menu.insertAdjacentHTML("beforeend",'<div class="msep"></div><div id="palmrow" style="display:flex;align-items:center;gap:8px;padding:6px 14px;font-size:.85rem"><span>حجم الكف</span><button id="palmM" style="min-width:40px;min-height:36px">−</button><b id="palmv"></b><button id="palmP" style="min-width:40px;min-height:36px">+</button></div>'); (function(){ var pv=menu.querySelector("#palmv"); function sh(){ pv.textContent=window.PALM; } sh(); function set(d){ window.PALM=Math.max(30,Math.min(200,window.PALM+d)); try{ localStorage.setItem("palmBig",window.PALM); }catch(_e){} sh(); } menu.querySelector("#palmM").onclick=function(e){ e.stopPropagation(); set(-10); }; menu.querySelector("#palmP").onclick=function(e){ e.stopPropagation(); set(10); }; })(); menu.insertAdjacentHTML("beforeend",'<div class="msep"></div><div style="padding:4px 14px 6px;font-size:.78rem;color:var(--muted)">الإصدار: '+(window.APP_VER||"?")+'</div>'); menu.insertAdjacentHTML("afterbegin",'<button id="afs2">'+svg("fs")+'<span>ملء الشاشة</span></button><div class="msep"></div>'); menu.querySelector("#afs2").onclick=function(){ hideMenu(); $q("#afs").click(); };
  menu.insertAdjacentHTML("afterbegin",'<button id="azr2">'+svg("fs")+'<span>عرض مناسب لعرض الشاشة (100%)</span></button>'); menu.querySelector("#azr2").onclick=function(){ hideMenu(); zbtn.click(); };
  var _off3=AN.off; AN.off=function(){ _off3(); document.body.classList.remove("reader"); rb.remove(); zl.remove(); };

  /* ---- ضغطة واحدة تكفي: الأزرار تستجيب فور اللمس (بدون انتظار click) ---- */
  var fastLast=0;
  function fast(root){ if(!root) return; root.addEventListener("pointerdown",function(e){ if(e.pointerType==="mouse"||e.button>0) return; var b=e.target.closest&&e.target.closest("button"); if(!b||!root.contains(b)||b.disabled||b.hidden) return; e.preventDefault(); fastLast=Date.now(); b.click(); },true); }
  function swallowClick(e){ if(e.isTrusted&&Date.now()-fastLast<700&&e.target.closest&&e.target.closest("button")&&(bar.contains(e.target)||menu.contains(e.target)||pal.contains(e.target)||pill.contains(e.target)||ol.contains(e.target)||rb.contains(e.target)||selbar.contains(e.target))){ e.stopPropagation(); e.preventDefault(); } }
  document.addEventListener("click",swallowClick,true);
  [bar,menu,pal,pill,ol,rb,selbar].forEach(fast);
  var _off4=AN.off; AN.off=function(){ _off4(); window.removeEventListener("scroll",reposSel); document.removeEventListener("click",swallowClick,true); };
  /* مكان القراءة محلي لكل جهاز (ما يتزامن) حتى ما تقفز الشاشة لمكان جهاز ثاني */ var LP={}; try{ LP=JSON.parse(localStorage.getItem("nb-pos")||"{}"); }catch(_e){} var posT=0; function onPos(){ clearTimeout(posT); posT=setTimeout(function(){ LP[bmBase]=Math.round(window.scrollY); try{ localStorage.setItem("nb-pos",JSON.stringify(LP)); }catch(_e){} },400); }
  window.addEventListener("scroll",onPos,{passive:true}); var _off2=AN.off; AN.off=function(){ _off2(); document.removeEventListener("pointermove",erRingMove,true); document.removeEventListener("pointerdown",erRingMove,true); document.removeEventListener("pointerup",erRingHide,true); document.removeEventListener("pointercancel",erRingHide,true); if(erRing.parentNode) erRing.parentNode.removeChild(erRing); document.body.classList.remove("annot-on"); ["pointerdown","pointermove","pointerup","pointercancel"].forEach(function(t){ document.removeEventListener(t,onPenEv,true); }); document.removeEventListener("touchmove",onTmPalm); document.removeEventListener("selectstart",noSel); document.removeEventListener("contextmenu",noSel); document.removeEventListener("gesturestart",noSel); window.removeEventListener("scroll",onPos); clearTimeout(posT); };
  sync(); applyView(); applyHide(); applyTb(); zLabel(); applyPaper(); updBars();
  if(window.__autoShare){ window.__autoShare=false; toast("جاري تجهيز الملف للمشاركة…",0); var tries=0; (function wait(){ tries++; if((document.documentElement.classList.contains("mj-wait")||!document.querySelector(".stage mjx-container"))&&tries<80) return setTimeout(wait,100); setTimeout(function(){ exportPdf(); },80); })(); }
  /* المزامنة تعيد رسم الصفحة: نرجّع نفس الزوم بدل ما يرجع 100% */
  var nz=window.__nbZ; if(nz&&nz.h===location.hash&&Math.abs(nz.z-1)>0.001){ Z=nz.z; stage.style.setProperty("--zoom",Z); fixH(); sizersBlank.forEach(function(f){ f(); }); schedSizers(); zbtn.hidden=false; zbtn.textContent=Math.round(Z*100)+"%"; }
  var jp=window.__jump; window.__jump=null; if(jp!=null){ setTimeout(function(){ go(jp); },700); } 
}

/* ---------- router ---------- */
function route(){
  if(AN.off){ AN.off(); AN.off=null; }
  var h=(location.hash||"").slice(1); window.scrollTo(0,0);
  var seen=false; try{seen=sessionStorage.getItem("dua")==="1";}catch(e){}
  if(!h && !seen) h="dua";
  if(!h) h="home";
  var p=h.split("-");
  if(h==="dua") return vDua();
  if(h==="home") return vHome();
  if(h==="plan") return vPlan();
  if(h==="courses") return vCourses();
  if(h==="notes") return vNotes();
  if(p[0]==="questions") return vQuestions(p[1]);
  if(p[0]==="q") return vQuestion(p.slice(1).join("-"));
  if(p[0]==="course") return vCourse(p[1]);
  if(p[0]==="topic"||p[0]==="page") return vTopicPage(p[1],p[2]);
  if(p[0]==="prevplan") return vPrevPlan(p.slice(1).join("-"));
  if(window.SBX&&window.SBX.route&&window.SBX.route(h,p)) return;
  vHome();
}
window.addEventListener("hashchange",route);
window.addEventListener("load",function(){ setTimeout(function(){window.typeset(view);},50); });
window.addEventListener("pagehide",flush);
/* theme toggle */
document.getElementById("themeBtn").onclick=function(){ var r=document.documentElement, cur=r.getAttribute("data-theme");
  var sysDark=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches; var now=cur||(sysDark?"dark":"light"); r.setAttribute("data-theme",now==="dark"?"light":"dark"); };
window.SB={C:C,ORDER:ORDER,S:S,save:save,flush:flush,esc:esc,view:view,setTitle:setTitle,tab:tab,bankItems:bankItems,openPdf:openPdf,isDone:isDone,today:today,iso:iso,diff:diff,parse:parse,courseDot:courseDot,route:route,CN:CN};
route();
})();

/* آخر لمسة للمستخدم: لا نصحّح التمرير أثناء تمريره */
(function(){ var lt=function(){ window.__lt=Date.now(); }; ["touchstart","touchmove","touchend","wheel","pointerdown"].forEach(function(t){ document.addEventListener(t,lt,{passive:true,capture:true}); }); })();

/* أولوية المعادلات حسب مكانك: عند توقف التمرير نعيد ترتيب التحميل ليبدأ من الشرائح القريبة منك */
(function(){ var t=0; function near(){ var vh=window.innerHeight, ss=document.querySelectorAll(".stage .slide:not([data-ty])"); for(var i=0;i<ss.length;i++){ var r=ss[i].getBoundingClientRect(); if(r.width&&r.bottom>-vh&&r.top<vh*2) return true; } return false; }
  function sched(){ clearTimeout(t); t=setTimeout(function(){ if(document.hidden||!window.typeset) return; if(near()){ try{ window.typeset(); }catch(e){} } },220); }
  window.addEventListener("scroll",sched,{passive:true}); document.addEventListener("scroll",sched,{passive:true,capture:true}); })();
