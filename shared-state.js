/* Browser-safe three-way merge. Arrays (including strokes) are atomic values. */
(function(root){
  "use strict";
  function object(v){ return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v){ return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }
  function same(a,b){ return JSON.stringify(a) === JSON.stringify(b); }
  function safe(k){ return k !== "__proto__" && k !== "constructor" && k !== "prototype"; }
  function merge(base,local,remote){
    if(same(base,local)) return copy(remote);
    if(object(local) && (object(base) || base === undefined) && (object(remote) || remote === undefined)){
      var out=object(remote)?copy(remote):{}, old=base||{};
      Object.keys(Object.assign({},old,local)).filter(safe).forEach(function(k){
        if(!Object.prototype.hasOwnProperty.call(local,k)){ delete out[k]; }
        else if(!same(old[k],local[k])) out[k]=merge(old[k],local[k],out[k]);
      });
      return out;
    }
    return copy(local);
  }
  root.SharedNotebookState={merge:merge,same:same};
})(globalThis);