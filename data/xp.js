/* طبقة شرح جديدة: تستبدل explain و summary لكل موضوع فقط (الأمثلة والتمارين تبقى). لإرجاع القديم: احذف سطور xp-*.js من index.html. */
window.XP=function(c,arr){ var C=window.COURSES[c]; if(!C) return; arr.forEach(function(t){ var i=C.topics.map(function(x){return x.id;}).indexOf(t.id); if(i<0) return; var n={}, o=C.topics[i]; for(var k in o) n[k]=o[k]; if(t.explain&&t.explain.length) n.explain=t.explain; if(t.summary&&t.summary.length) n.summary=t.summary; C.topics[i]=n; }); };

/* عزل الكلمات الإنجليزية داخل النص العربي حتى لا تنقلب علامات الترقيم ولا يختلط ترتيب الجملة */
window.XPB=function(t){ if(t==null) return t; return String(t).split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$|<[^>]*>)/).map(function(seg,i){ if(i%2) return seg; return seg.replace(/[A-Za-z][A-Za-z0-9'’\-\/·]*(?: [A-Za-z0-9][A-Za-z0-9'’\-\/·]*)*/g,function(m){ return '<bdi dir="ltr">'+m+'</bdi>'; }); }).join(""); };
(function(){ var o=window.XP; window.XP=function(c,arr){ arr.forEach(function(t){ if(t.explain) t.explain=t.explain.map(function(b){ return {h:b.h,p:window.XPB(b.p),tip:b.tip?window.XPB(b.tip):b.tip,w:b.w?window.XPB(b.w):b.w}; }); if(t.summary) t.summary=t.summary.map(window.XPB); }); o(c,arr); }; })();

/* فهم أعمق لكل قانون: WHY(course,topic,{رقم_الشريحة:نص}) يضيف الحقل w للشريحة بعد تحميل ملفات الشرح */
window.WHY=function(c,id,m){ var C=window.COURSES[c]; if(!C) return; var t=C.topics.filter(function(x){return x.id===id;})[0]; if(!t||!t.explain) return; t.explain=t.explain.map(function(b,i){ if(m[i]==null) return b; return {h:b.h,p:b.p,tip:b.tip,w:window.XPB(m[i])}; }); };
