/* One intentionally public notebook, no email or browser session required. */
(function(){
  "use strict";
  var KEY="studybook.v1", BASE="studybook.shared.base.v1";
  var config=null, base=null, busy=false, timer=null, activity=0, pointers=new Set();
  var rawSet=Storage.prototype.setItem, initial=read(KEY), initialized=false;
  try{ base=JSON.parse(localStorage.getItem(BASE)||"null"); }catch(e){}
  function read(k){ try{ return JSON.parse(localStorage.getItem(k)||"{}"); }catch(e){ return {}; } }
  function status(s){ button.textContent="☁ "+s; }
  function schedule(ms){ clearTimeout(timer); timer=setTimeout(sync,ms||700); }
  Storage.prototype.setItem=function(k,v){
    var old=this===localStorage&&k===KEY?this.getItem(k):null;
    rawSet.call(this,k,v);
    if(this===localStorage&&k===KEY&&old!==v) schedule();
  };
  var button=document.createElement("button");
  button.type="button"; button.className="btn ghost sm shared-sync";
  button.title="مزامنة الدفتر"; button.setAttribute("aria-label","مزامنة الدفتر");
  button.onclick=function(){ schedule(1); };
  var style=document.createElement("style");
  style.textContent=".shared-sync{position:fixed;left:12px;bottom:70px;z-index:9999;max-width:calc(100vw - 24px)}";
  document.head.appendChild(style);
  document.body.appendChild(button); status("جاري الاتصال…");
  ["pointerdown","pointermove","pointerup","pointercancel","keydown","input"].forEach(function(type){
    document.addEventListener(type,function(e){
      if(type==="pointermove"&&!pointers.size) return;
      activity=Date.now();
      if(type==="pointerdown") pointers.add(e.pointerId);
      if(type==="pointerup"||type==="pointercancel") pointers.delete(e.pointerId);
    },{capture:true,passive:true});
  });
  window.addEventListener("blur",function(){ pointers.clear(); });
  async function request(path,body){
    var headers={apikey:config.key};
    var options={headers:headers,cache:"no-store"};
    if(body){ options.method="POST"; headers["Content-Type"]="application/json"; options.body=JSON.stringify(body); }
    var response=await fetch(config.url+"/rest/v1/"+path,options);
    if(!response.ok) throw new Error("Sync request failed");
    return response.json();
  }
  function apply(data){
    if(!window.SB) return;
    var previous=read(KEY);
    // Keep edits made while the network request was in flight.
    var value=SharedNotebookState.merge(data.captured,previous,data.value);
    base=data.value;
    rawSet.call(localStorage,BASE,JSON.stringify(base));
    rawSet.call(localStorage,KEY,JSON.stringify(value));
    if(!SharedNotebookState.same(previous,value)){
      Object.keys(window.SB.S).forEach(function(k){ delete window.SB.S[k]; });
      Object.assign(window.SB.S,value);
      var x=window.scrollX,y=window.scrollY;
      window.SB.route(); window.scrollTo(x,y);
    }
    if(!SharedNotebookState.same(base,value)) schedule();
  }
  async function sync(){
    if(busy||!config||!window.SB||!window.SharedNotebookState) return;
    if(document.visibilityState==="hidden") return;
    if(pointers.size||Date.now()-activity<1600){ schedule(1800); return; }
    busy=true;
    try{
      for(var attempt=0;attempt<4;attempt++){
        window.SB.flush();
        var rows=await request("shared_notebooks?id=eq.main&select=data,revision&limit=1");
        var row=rows[0]; if(!row) throw new Error("Notebook missing");
        window.SB.flush();
        var captured=read(KEY);
        var value=row.data===null?captured:SharedNotebookState.merge(base||initial,captured,row.data);
        if(!initialized&&!base&&row.data!==null&&!SharedNotebookState.same(captured,value)){
          // Preserve the old device's notebook before first adopting the shared one.
          if(!localStorage.getItem("studybook.beforeShared.v1")) rawSet.call(localStorage,"studybook.beforeShared.v1",JSON.stringify(captured));
        }
        if(!SharedNotebookState.same(row.data,value)){
          status("جاري الحفظ…");
          var revision=await request("rpc/save_shared_notebook",{expected_revision:row.revision,notebook_data:value});
          if(revision===null) continue;
        }
        // Delay visual adoption during a new stroke; persist the baseline only on adoption.
        window.SB.flush();
        if(pointers.size||Date.now()-activity<1600){ schedule(1800); break; }
        var focused=document.activeElement;
        if(focused&&(focused.matches("input,textarea")||focused.isContentEditable)&&!SharedNotebookState.same(read(KEY),value)){
          status("جاري المزامنة…"); schedule(1800); break;
        }
        apply({captured:captured,value:value}); initialized=true; status("محفوظ ✓"); break;
      }
      if(attempt===4){ status("جاري المزامنة…"); schedule(1500); }
    }catch(e){ status(navigator.onLine?"تعذّر الاتصال، رح نحاول":"محفوظ على الجهاز · دون اتصال"); schedule(5000); }
    finally{ busy=false; }
  }
  window.addEventListener("online",function(){ schedule(1); });
  document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="visible") schedule(1); });
  window.addEventListener("storage",function(e){ if(e.key===KEY||e.key===BASE){ base=read(BASE); schedule(1); } });
  setInterval(function(){ if(document.visibilityState==="visible") sync(); },5000);
  fetch("sync-config.json",{cache:"no-store"}).then(function(r){ if(!r.ok) throw new Error("Config missing"); return r.json(); }).then(function(c){ config=c; schedule(1); }).catch(function(){ /* لا يوجد إعداد مزامنة على هذا الموقع: نخفي الزر */ clearTimeout(timer); button.remove(); });
})();