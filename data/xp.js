/* طبقة شرح جديدة: تستبدل explain و summary (واختيارياً examples/practice/meta) لكل موضوع. */
window.XP=function(c,arr){
  var C=window.COURSES[c]; if(!C) return;
  arr.forEach(function(t){
    var i=C.topics.map(function(x){return x.id;}).indexOf(t.id);
    if(i<0) return;
    var n={}, o=C.topics[i];
    for(var k in o) n[k]=o[k];
    if(t.title) n.title=t.title;
    if(t.ar) n.ar=t.ar;
    if(t.lec) n.lec=t.lec;
    if(t.mins) n.mins=t.mins;
    if(t.explain&&t.explain.length) n.explain=t.explain;
    if(t.summary&&t.summary.length) n.summary=t.summary;
    if(t.examples&&t.examples.length) n.examples=t.examples;
    if(t.practice&&t.practice.length) n.practice=t.practice;
    C.topics[i]=n;
  });
};

/* عزل الكلمات الإنجليزية داخل النص العربي حتى لا تنقلب علامات الترقيم ولا يختلط ترتيب الجملة */
window.XPB=function(t){
  if(t==null) return t;
  return String(t).split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$|<[^>]*>)/).map(function(seg,i){
    if(i%2) return seg;
    return seg.replace(/[A-Za-z][A-Za-z0-9'’\-\/·]*(?: [A-Za-z0-9][A-Za-z0-9'’\-\/·]*)*/g,function(m){
      return '<bdi dir="ltr">'+m+'</bdi>';
    });
  }).join("");
};
(function(){
  var o=window.XP;
  function xb(v){ return v?window.XPB(v):v; }
  window.XP=function(c,arr){
    arr.forEach(function(t){
      if(t.explain) t.explain=t.explain.map(function(b){
        var nb={
          h:b.h,
          lead:xb(b.lead),
          p:xb(b.p),
          tip:xb(b.tip),
          w:xb(b.w),
          viz:b.viz
        };
        if(b.cards) nb.cards=b.cards.map(function(cd){ return {t:xb(cd.t),d:xb(cd.d),tag:xb(cd.tag),c:cd.c}; });
        if(b.table) nb.table={
          cols:b.table.cols.map(xb),
          rows:b.table.rows.map(function(rw){ return rw.map(xb); })
        };
        if(b.check) nb.check={
          q:xb(b.check.q),
          opts:b.check.opts.map(xb),
          ans:b.check.ans,
          why:xb(b.check.why)
        };
        return nb;
      });
      if(t.summary) t.summary=t.summary.map(window.XPB);
    });
    o(c,arr);
  };
})();

/* فهم أعمق لكل قانون: WHY(course,topic,{رقم_الشريحة:نص}) يضيف الحقل w للشريحة بعد تحميل ملفات الشرح */
window.WHY=function(c,id,m){
  var C=window.COURSES[c]; if(!C) return;
  var t=C.topics.filter(function(x){return x.id===id;})[0];
  if(!t||!t.explain) return;
  t.explain=t.explain.map(function(b,i){
    if(m[i]==null) return b;
    var nb={}; for(var k in b) nb[k]=b[k];
    nb.w=window.XPB(m[i]);
    return nb;
  });
};
