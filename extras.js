/* إضافات: بحث، إشارات مرجعية، بطاقات مراجعة متباعدة، اختبار بمؤقّت، إحصائيات */
(function(){
"use strict";
var X=window.SBX={};
function B(){ return window.SB; }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function plain(h){ return String(h==null?"":h).replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); }
function norm(s){ return String(s).toLowerCase().replace(/[ً-ٰٟـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه"); }
function iso(d){ return B().iso(d); }
function dayN(off){ var d=B().today(); d.setDate(d.getDate()+(off||0)); return iso(d); }
function typeset(el){ try{ if(window.typeset) window.typeset(el); }catch(e){} }
function S(){ var s=B().S; s.sr=s.sr||{}; s.log=s.log||{}; s.mist=s.mist||{}; s.quiz=s.quiz||[]; s.bm=s.bm||{}; return s; }
function save(){ B().save(); }

/* حفظ ملف: تحميل مباشر أو مشاركة (خارج Claude) */
window.SBsaveFile=function(req){ var blob=req.data, name=req.filename||"file";
  try{ var f=new File([blob],name,{type:blob.type||"application/octet-stream"}); if(navigator.canShare&&navigator.canShare({files:[f]})) return navigator.share({files:[f],title:name}).then(function(){ return {status:"saved"}; },function(e){ if(e&&e.name==="AbortError") throw {code:"declined"}; return dl(); }); }catch(e){}
  return dl(); function dl(){ var u=URL.createObjectURL(blob), a=document.createElement("a"); a.href=u; a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); URL.revokeObjectURL(u); },4000); return {status:"saved"}; } };
function backupExport(){ var b=B(); b.save(); var data=JSON.stringify(b.S); var blob=new Blob([data],{type:"application/json"}); var d=(window.claude&&claude.use)?claude.use("downloads"):Promise.resolve(null);
  Promise.resolve(d).then(function(x){ return (x||{save:window.SBsaveFile}).save({filename:"study-backup-"+dayN(0)+".json",data:blob}); }).catch(function(){}); }
function backupImport(file){ var r=new FileReader(); r.onload=function(){ try{ var o=JSON.parse(r.result); var b=B(); if(!o||typeof o!=="object") throw 0; Object.keys(o).forEach(function(k){ if(k==="ink"&&b.S.ink) Object.assign(b.S.ink,o.ink); else if(k==="done"||k==="notes"||k==="sr"||k==="log"||k==="mist"||k==="bm"||k==="pos"||k==="days"||k==="score") b.S[k]=Object.assign(b.S[k]||{},o[k]); else if(k==="quiz"&&Array.isArray(o.quiz)) b.S.quiz=o.quiz; else if(k==="pref") b.S.pref=Object.assign(b.S.pref||{},o.pref); }); b.save(); location.reload(); }catch(e){ alert("ملف النسخة الاحتياطية غير صالح."); } }; r.readAsText(file); }

/* تحميل مسبق لمكتبات التصدير حتى تكون جاهزة عند أول مشاركة */
var exLibs=false;
window.loadExportLibs=function(){ if(exLibs) return; exLibs=true; ["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"].forEach(function(u){ if(document.querySelector('script[src="'+u+'"]')) return; var s=document.createElement("script"); s.src=u; s.async=true; document.head.appendChild(s); }); };
window.addEventListener("load",function(){ setTimeout(window.loadExportLibs,2500); });

/* ---------- البطاقات ---------- */
var cardCache=null;
function cards(){
  if(cardCache) return cardCache; var b=B(), out=[];
  b.ORDER.forEach(function(c){ b.C[c].topics.forEach(function(t){
    var lab=t.ar||t.title;
    (t.practice||[]).forEach(function(p,i){ out.push({id:c+":"+t.id+":p"+i,c:c,t:t.id,kind:"q",label:lab,front:p.q,back:p.ans||"",src:p.src||""}); });
    (t.examples||[]).forEach(function(e,i){ var back=(e.steps||[]).map(function(s){ return "<div class='cstep'><b>"+s[0]+"</b> "+s[1]+"</div>"; }).join("")+(e.answer?"<div class='cstep'><b>Answer</b> "+e.answer+"</div>":""); out.push({id:c+":"+t.id+":e"+i,c:c,t:t.id,kind:"q",label:lab,front:e.problem,back:back,src:e.src||e.title||""}); });
    (t.explain||[]).forEach(function(x,i){
      var parts=[];
      if(x.lead) parts.push("<div class='cstep'>"+x.lead+"</div>");
      if(x.p) parts.push("<div class='cstep'>"+x.p+"</div>");
      if(x.cards&&x.cards.length) parts.push(x.cards.map(function(cd){ return "<div class='cstep'><b>"+cd.t+":</b> "+cd.d+"</div>"; }).join(""));
      if(parts.length) out.push({id:c+":"+t.id+":x"+i,c:c,t:t.id,kind:"c",label:lab,front:"<span class='cq'>اشرح وتذكّر:</span> <b>"+x.h+"</b>",back:parts.join(""),src:t.title});
      if(x.check&&x.check.q&&x.check.opts){
        var ansTxt=x.check.opts[x.check.ans]||"";
        out.push({id:c+":"+t.id+":ck"+i,c:c,t:t.id,kind:"c",label:lab,front:"<span class='cq'>اختبار سريع:</span> "+x.check.q,back:"<div class='cstep'><b>الإجابة الصحيحة:</b> "+ansTxt+"</div><div class='cstep'>"+(x.check.why||"")+"</div>",src:t.title});
      }
    });
  }); });
  cardCache=out; return out;
}
var INT=[0,1,3,7,16,35];
function dueCards(filter){ var s=S(), td=dayN(0); return cards().filter(function(c){ if(filter&&filter(c)===false) return false; var r=s.sr[c.id]; return r&&r.d<=td; }); }
function newCards(filter){ var s=S(); return cards().filter(function(c){ if(filter&&filter(c)===false) return false; return !s.sr[c.id]; }); }
function rate(card,g){ var s=S(), r=s.sr[card.id]||{b:0,n:0}; r.n=(r.n||0)+1; if(g===2) r.b=Math.min(5,r.b+1); else if(g===1) r.b=Math.max(1,r.b); else r.b=0; r.d=dayN(INT[r.b]); s.sr[card.id]=r;
  if(g===0) s.mist[card.id]=1; else if(g===2&&r.b>=2) delete s.mist[card.id];
  var td=dayN(0); s.log[td]=(s.log[td]||0)+1; save(); }
function streak(){ var s=S(), n=0, off=0; if(!s.log[dayN(0)]&&!(B().S.days&&B().S.days[dayN(0)])) off=-1; for(var i=0;i<400;i++){ var k=dayN(off-i); if(s.log[k]||(B().S.days&&B().S.days[k])) n++; else break; } return n; }
function stats(filter){ var s=S(), all=cards().filter(function(c){ return !filter||filter(c)!==false; }), learned=0, due=0, fresh=0, td=dayN(0); all.forEach(function(c){ var r=s.sr[c.id]; if(!r) fresh++; else { if(r.b>=3) learned++; if(r.d<=td) due++; } }); return {total:all.length,learned:learned,due:due,fresh:fresh}; }

/* ---------- صفحة المراجعة ---------- */
var fc="all", mode="home", sess=null, qz=null;
function chips(){ var b=B(); return '<div class="chips">'+[["all","الكل"]].concat(b.ORDER.map(function(c){ return [c,b.C[c].ar]; })).map(function(x){ return '<button class="chip'+(fc===x[0]?' on':'')+'" data-f="'+x[0]+'">'+esc(x[1])+'</button>'; }).join("")+'</div>'; }
function flt(){ return fc==="all"?null:function(c){ return c.c===fc; }; }
function vReview(){
  var b=B(), view=b.view; b.tab("review"); b.setTitle("مراجعة"); mode="home";
  var st=stats(flt()), s=S(), mc=Object.keys(s.mist).filter(function(id){ return fc==="all"||id.split(":")[0]===fc; }).length;
  var h='<div class="stats"><div class="st"><b>'+streak()+'</b><span>أيام متتالية</span></div><div class="st"><b>'+(s.log[dayN(0)]||0)+'</b><span>بطاقة اليوم</span></div><div class="st"><b>'+st.due+'</b><span>مستحقة اليوم</span></div><div class="st"><b>'+st.learned+'/'+st.total+'</b><span>متقنة</span></div></div>';
  h+=chips();
  var nNew=Math.min(10,st.fresh), nTot=Math.min(40,st.due)+nNew;
  h+='<div class="card"><h3>مراجعة متباعدة</h3><p class="muted">تُعاد البطاقة بعد 1 ثم 3 ثم 7 ثم 16 يوماً إذا عرفتها، وترجع لليوم إذا نسيتها.</p><div class="row"><button class="btn" id="rvGo"'+(nTot?'':' disabled')+'>ابدأ ('+nTot+' بطاقة)</button><button class="btn ghost" id="rvMist"'+(mc?'':' disabled')+'>دفتر الأخطاء ('+mc+')</button></div></div>';
  h+='<div class="card"><h3>اختبار بمؤقّت</h3><p class="muted">أسئلة عشوائية من المادة بنفس أسلوب الامتحان، وبعدها تصحّح نفسك وتنتقل الأخطاء لدفتر الأخطاء.</p><div class="row"><select id="qzN"><option value="5">5 أسئلة</option><option value="8" selected>8 أسئلة</option><option value="12">12 سؤال</option></select><select id="qzM"><option value="10">10 دقائق</option><option value="20" selected>20 دقيقة</option><option value="35">35 دقيقة</option><option value="60">60 دقيقة</option></select><button class="btn" id="qzGo">ابدأ الاختبار</button></div></div>';
  var hist=(s.quiz||[]).slice(-5).reverse(); if(hist.length) h+='<div class="card"><h3>آخر الاختبارات</h3>'+hist.map(function(q){ return '<div class="row hist"><span>'+esc(q.d)+' · '+esc(q.cn)+'</span><b>'+q.s+'/'+q.n+'</b></div>'; }).join("")+'</div>';
  h+='<h2>التقدّم حسب المادة</h2><div class="grid">'+b.ORDER.map(function(c){ var x=stats(function(k){return k.c===c;}), pct=x.total?Math.round(100*x.learned/x.total):0; return '<div class="card"><div class="row" style="justify-content:space-between">'+b.courseDot(c)+'<b>'+esc(b.C[c].ar)+'</b><span class="pill">'+x.due+' مستحقة</span></div><div class="bar"><i style="width:'+pct+'%;background:'+b.C[c].color+'"></i></div><div class="muted">'+x.learned+' متقنة من '+x.total+' · جديد '+x.fresh+'</div></div>'; }).join("")+'</div>';
  h+='<p><a class="btn ghost sm" href="#saved" style="text-decoration:none">★ الشرائح المحفوظة ('+Object.keys(s.bm).length+')</a></p>';
  h+='<div class="card"><h3>نسخة احتياطية</h3><p class="muted">احفظ رسوماتك ومراجعاتك وإشاراتك في ملف، واستورده على جهاز أو موقع آخر.</p><div class="row"><button class="btn ghost sm" id="bkEx">تصدير</button><label class="btn ghost sm" style="cursor:pointer">استيراد<input type="file" id="bkIm" accept="application/json,.json" hidden></label></div></div>';
  view.innerHTML=h;
  view.querySelector("#bkEx").onclick=backupExport; view.querySelector("#bkIm").onchange=function(){ if(this.files[0]) backupImport(this.files[0]); };
  [].forEach.call(view.querySelectorAll(".chip"),function(x){ x.onclick=function(){ fc=x.dataset.f; vReview(); }; });
  view.querySelector("#rvGo").onclick=function(){ var f=flt(); var q=dueCards(f).slice(0,40).concat(newCards(f).slice(0,10)); startSession(q,"مراجعة اليوم"); };
  view.querySelector("#rvMist").onclick=function(){ var f=flt(), s2=S(); startSession(cards().filter(function(c){ return s2.mist[c.id]&&(!f||f(c)!==false); }),"دفتر الأخطاء"); };
  view.querySelector("#qzGo").onclick=function(){ startQuiz(+view.querySelector("#qzN").value,+view.querySelector("#qzM").value); };
}
function startSession(q,title){ if(!q.length) return; for(var i=q.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=q[i]; q[i]=q[j]; q[j]=t; } sess={q:q.slice(),n:q.length,done:0,again:{},title:title,shown:false}; mode="sess"; showCard(); }
function showCard(){
  var b=B(), view=b.view; if(!sess.q.length) return endSession(); var c=sess.q[0], course=b.C[c.c];
  view.innerHTML='<div class="rvtop"><button class="btn ghost sm" id="rvX">✕ إنهاء</button><span class="pill">'+esc(sess.title)+' · '+sess.done+'/'+sess.n+'</span></div><div class="prog"><i style="width:'+Math.round(100*sess.done/sess.n)+'%"></i></div>'+
  '<div class="fcard" dir="auto"><div class="fmeta">'+b.courseDot(c.c)+esc(course.ar)+' · '+esc(c.label)+(c.src?' · '+esc(c.src):'')+'</div><div class="fq"'+(c.kind==="q"?' dir="ltr"':'')+'>'+c.front+'</div><div class="fa" hidden>'+c.back+'</div></div>'+
  '<div class="fbtns"><button class="btn" id="rvShow">أظهر الجواب</button><div class="rates" hidden><button class="btn r0" data-g="0">نسيتها</button><button class="btn r1" data-g="1">تقريباً</button><button class="btn r2" data-g="2">عرفتها</button></div></div><p class="muted" style="text-align:center">اكتب جوابك على ورقة أولاً ثم قارن</p>';
  typeset(view);
  view.querySelector("#rvX").onclick=function(){ endSession(true); };
  view.querySelector("#rvShow").onclick=function(){ view.querySelector(".fa").hidden=false; view.querySelector(".rates").hidden=false; this.hidden=true; typeset(view); };
  [].forEach.call(view.querySelectorAll(".rates button"),function(x){ x.onclick=function(){ var g=+x.dataset.g, cd=sess.q.shift(); rate(cd,g); if(g===0&&!sess.again[cd.id]){ sess.again[cd.id]=1; sess.q.push(cd); } else sess.done++; showCard(); }; });
}
function endSession(early){ var s=sess; sess=null; mode="home"; var b=B(); b.view.innerHTML='<div class="card" style="text-align:center"><h2>'+(early?'تم الإيقاف':'أحسنت! خلّصت الجلسة')+'</h2><p>راجعت '+(s?s.done:0)+' بطاقة. استمر يومياً حتى تكبر سلسلة أيامك.</p><div class="row" style="justify-content:center"><button class="btn" id="rvBack">رجوع للمراجعة</button></div></div>'; b.view.querySelector("#rvBack").onclick=vReview; }

/* ---------- اختبار بمؤقّت ---------- */
var qTimer=0;
function startQuiz(n,mins){ var b=B(), f=flt(), pool=cards().filter(function(c){ return c.kind==="q"&&(!f||f(c)!==false); }); if(pool.length<2){ return; }
  for(var i=pool.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
  qz={q:pool.slice(0,Math.min(n,pool.length)),i:0,end:Date.now()+mins*60000,mins:mins,phase:"run",grade:{}}; mode="quiz"; quizRun(); }
function fmtT(ms){ ms=Math.max(0,ms); var s=Math.round(ms/1000), m=Math.floor(s/60); return m+":"+(s%60<10?"0":"")+(s%60); }
function quizRun(){ var b=B(), view=b.view; clearInterval(qTimer); var cd=qz.q[qz.i], c=b.C[cd.c];
  view.innerHTML='<div class="rvtop"><button class="btn ghost sm" id="qzX">✕ إنهاء</button><span class="pill qt" id="qzT">'+fmtT(qz.end-Date.now())+'</span><span class="pill">سؤال '+(qz.i+1)+' / '+qz.q.length+'</span></div><div class="prog"><i style="width:'+Math.round(100*qz.i/qz.q.length)+'%"></i></div><div class="fcard"><div class="fmeta">'+b.courseDot(cd.c)+esc(c.ar)+' · '+esc(cd.label)+'</div><div class="fq" dir="ltr">'+cd.front+'</div></div><p class="muted" style="text-align:center">حلّه على ورقة. الإجابات تظهر بعد الانتهاء.</p><div class="row" style="justify-content:space-between"><button class="btn ghost" id="qzP"'+(qz.i?'':' disabled')+'>→ السابق</button><button class="btn" id="qzNx">'+(qz.i<qz.q.length-1?'التالي ←':'انتهيت ✓')+'</button></div>';
  typeset(view); var tt=view.querySelector("#qzT");
  qTimer=setInterval(function(){ var left=qz.end-Date.now(); tt.textContent=fmtT(left); tt.classList.toggle("warn",left<120000); if(left<=0){ clearInterval(qTimer); quizGrade(); } },500);
  view.querySelector("#qzX").onclick=function(){ clearInterval(qTimer); qz=null; vReview(); };
  view.querySelector("#qzP").onclick=function(){ qz.i--; quizRun(); };
  view.querySelector("#qzNx").onclick=function(){ if(qz.i<qz.q.length-1){ qz.i++; quizRun(); } else { clearInterval(qTimer); quizGrade(); } }; }
function quizGrade(){ var b=B(), view=b.view, used=Math.round((Date.now()-(qz.end-qz.mins*60000))/60000);
  view.innerHTML='<div class="card"><h2>صحّح نفسك</h2><p class="muted">الوقت المستخدم '+Math.min(used,qz.mins)+' دقيقة. افتح كل جواب وقارن ثم اضغط صح أو غلط.</p></div>'+qz.q.map(function(cd,k){ return '<div class="fcard" data-k="'+k+'"><div class="fmeta">'+(k+1)+' · '+esc(b.C[cd.c].ar)+' · '+esc(cd.label)+'</div><div class="fq" dir="ltr">'+cd.front+'</div><details><summary>الجواب</summary><div class="fa">'+cd.back+'</div></details><div class="row gr"><button class="btn sm ghost" data-v="1">✓ صح</button><button class="btn sm ghost" data-v="0">✗ غلط</button></div></div>'; }).join("")+'<div class="row" style="justify-content:center;margin:14px 0"><button class="btn" id="qzFin">أنهِ وسجّل النتيجة</button></div>';
  typeset(view); [].forEach.call(view.querySelectorAll(".gr button"),function(x){ x.onclick=function(){ var par=x.closest(".fcard"); qz.grade[par.dataset.k]=+x.dataset.v; [].forEach.call(par.querySelectorAll(".gr button"),function(y){ y.setAttribute("aria-pressed",y===x); }); }; });
  view.querySelector("#qzFin").onclick=function(){ var s=S(), ok=0; qz.q.forEach(function(cd,k){ if(qz.grade[k]===1){ ok++; var r=s.sr[cd.id]||{b:0,n:0}; } else { s.mist[cd.id]=1; } }); s.quiz.push({d:dayN(0),cn:fc==="all"?"كل المواد":b.C[fc].ar,s:ok,n:qz.q.length,m:qz.mins}); s.log[dayN(0)]=(s.log[dayN(0)]||0)+qz.q.length; save(); var res='<div class="card" style="text-align:center"><h2>'+ok+' / '+qz.q.length+'</h2><p>'+(ok===qz.q.length?'ممتاز!':'الأخطاء انضافت لدفتر الأخطاء لتراجعها.')+'</p><button class="btn" id="qzB">رجوع للمراجعة</button></div>'; qz=null; mode="home"; view.innerHTML=res; view.querySelector("#qzB").onclick=vReview; }; }

/* ---------- المحفوظات ---------- */
function vSaved(){ var b=B(), view=b.view, s=S(); b.tab("review"); b.setTitle("المحفوظات",true);
  var ks=Object.keys(s.bm).sort(function(x,y){ return (s.bm[y].ts||0)-(s.bm[x].ts||0); });
  if(!ks.length){ view.innerHTML='<div class="card"><p>ما في شرائح محفوظة بعد. اضغط ★ أعلى أي شريحة لحفظها هنا.</p></div>'; return; }
  view.innerHTML='<div class="card">'+ks.map(function(k){ var x=s.bm[k]; return '<div class="row bmrow" data-k="'+esc(k)+'"><button class="btn ghost sm go">فتح</button><span class="bmt"><b>'+esc(x.t||"شريحة")+'</b><br><span class="muted">'+esc(x.n||"")+' · شريحة '+(x.i+1)+'</span></span><button class="iconbtn del" aria-label="حذف">✕</button></div>'; }).join("")+'</div>';
  [].forEach.call(view.querySelectorAll(".bmrow"),function(r){ var k=r.dataset.k; r.querySelector(".go").onclick=function(){ jumpTo(s.bm[k].h,s.bm[k].i); }; r.querySelector(".del").onclick=function(){ delete s.bm[k]; save(); vSaved(); }; }); }
function jumpTo(h,i){ window.__jump=i; if(location.hash==="#"+h) B().route(); else location.hash="#"+h; }

/* ---------- البحث ---------- */
var idx=null;
function buildIdx(){ if(idx) return idx; var b=B(); idx=[];
  b.ORDER.forEach(function(c){ b.C[c].topics.forEach(function(t){ var f=[]; function add(w,txt){ txt=plain(txt); if(txt) f.push({w:w,t:txt,n:norm(txt)}); }
    add(6,t.title); add(6,t.ar);
    (t.explain||[]).forEach(function(x){
      add(4,x.h); add(3,x.lead); add(2,x.p); add(2,x.w); add(2,x.tip);
      if(x.cards) x.cards.forEach(function(cd){ add(3,cd.t); add(2,cd.d); });
      if(x.table){ (x.table.cols||[]).forEach(function(cl){ add(2,cl); }); (x.table.rows||[]).forEach(function(rw){ rw.forEach(function(cl){ add(1,cl); }); }); }
      if(x.check){ add(2,x.check.q); add(1,x.check.why); }
    });
    (t.summary||[]).forEach(function(x){ add(2,x); });
    (t.examples||[]).forEach(function(e){ add(3,e.title); add(2,e.problem); (e.steps||[]).forEach(function(s){ add(1,s[1]); }); }); (t.practice||[]).forEach(function(p){ add(2,p.q); add(1,p.ans); });
    idx.push({c:c,t:t.id,title:t.ar||t.title,sub:t.title,f:f}); }); });
  ((window.PDFS)||{}) && Object.keys(window.PDFS||{}).forEach(function(c){ (window.PDFS[c]||[]).forEach(function(p){ if(!p.file) return; var tx=(p.ar||"")+" "+(p.ts||p.t||""); idx.push({pdf:p.file,c:c,title:(p.ar||p.file),sub:"ملف أسئلة",f:[{w:6,t:tx,n:norm(tx)}]}); }); });
  return idx; }
function snippet(f,terms){ var t=f.t, n=f.n, p=-1; terms.forEach(function(q){ var k=n.indexOf(q); if(k>=0&&(p<0||k<p)) p=k; }); if(p<0) p=0; var s=Math.max(0,p-30), e=Math.min(t.length,p+90), out=esc(t.slice(s,e)); terms.forEach(function(q){ try{ out=out.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),function(m){ return "<mark>"+m+"</mark>"; }); }catch(e2){} }); return (s>0?"…":"")+out+(e<t.length?"…":""); }
function search(q){ var terms=norm(q).split(/\s+/).filter(Boolean); if(!terms.length) return []; var res=[];
  buildIdx().forEach(function(it){ var all=it.f.map(function(x){return x.n;}).join(" "); if(!terms.every(function(t){ return all.indexOf(t)>=0; })) return; var best=null, sc=0; it.f.forEach(function(x){ var m=terms.filter(function(t){ return x.n.indexOf(t)>=0; }).length; var v=m*x.w; if(v>sc){ sc=v; best=x; } }); res.push({it:it,sc:sc,sn:best?snippet(best,terms):""}); });
  return res.sort(function(a,b){ return b.sc-a.sc; }).slice(0,40); }
var sov=null;
function openSearch(){ if(sov) return; var b=B(); sov=document.createElement("div"); sov.className="sov"; sov.setAttribute("dir","rtl");
  sov.innerHTML='<div class="sbox"><div class="srow"><input type="search" id="sq" placeholder="ابحث في كل المواد: قانون، كلمة، معادلة…" autocomplete="off"><button class="iconbtn" id="sx" aria-label="إغلاق">✕</button></div><div class="sres" id="sr"><p class="muted">اكتب كلمة أو أكثر. البحث يشمل الشرح والأمثلة والأسئلة وأسماء الملفات.</p></div></div>';
  document.body.appendChild(sov); var inp=sov.querySelector("#sq"), out=sov.querySelector("#sr"); setTimeout(function(){ inp.focus(); },50);
  function close(){ if(sov){ sov.remove(); sov=null; document.removeEventListener("keydown",kd); } }
  function kd(e){ if(e.key==="Escape") close(); } document.addEventListener("keydown",kd);
  sov.querySelector("#sx").onclick=close; sov.addEventListener("pointerdown",function(e){ if(e.target===sov) close(); });
  var tm=0; inp.oninput=function(){ clearTimeout(tm); tm=setTimeout(function(){ var r=search(inp.value); if(!inp.value.trim()) return; out.innerHTML=r.length?r.map(function(x,k){ var c=b.C[x.it.c]; return '<button class="sri" data-k="'+k+'">'+b.courseDot(x.it.c)+'<span class="srt"><b>'+esc(x.it.title)+'</b><span class="muted"> · '+esc(c.ar)+(x.it.sub?' · '+esc(x.it.sub):'')+'</span><span class="srs">'+x.sn+'</span></span></button>'; }).join(""):'<p class="muted">ما لقيت نتيجة. جرّب كلمة أبسط.</p>';
    [].forEach.call(out.querySelectorAll(".sri"),function(bt){ bt.onclick=function(){ var x=r[+bt.dataset.k].it; close(); if(x.pdf) b.openPdf(x.pdf,x.title); else location.hash="#topic-"+x.c+"-"+x.t; }; }); },120); };
}
document.addEventListener("keydown",function(e){ var typing=e.target.closest&&e.target.closest("input,textarea,select"); if(((e.key==="/"&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"))&&window.SB){ e.preventDefault(); openSearch(); } });
document.addEventListener("click",function(e){ if(e.target.closest&&e.target.closest("#searchBtn")) openSearch(); });

/* ---------- الصفحة الرئيسية ---------- */
X.home=function(view){ var st=stats(), s=S(), n=Object.keys(s.bm).length;
  var h='<div class="card hrv"><div class="row" style="justify-content:space-between"><div><b>مراجعة اليوم</b><div class="muted">'+st.due+' بطاقة مستحقة · '+st.fresh+' جديدة · سلسلة '+streak()+' يوم</div></div><a class="btn sm" style="text-decoration:none" href="#review">ابدأ</a></div>'+(n?'<div style="margin-top:8px"><a href="#saved" class="muted">★ '+n+' شريحة محفوظة</a></div>':'')+'</div>';
  view.insertAdjacentHTML("afterbegin",h); };
X.route=function(h,p){ if(h==="review"){ vReview(); return true; } if(h==="saved"){ vSaved(); return true; } return false; };
})();
