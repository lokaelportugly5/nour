(function(){
setInterval(function(){
 fetch(location.pathname+'?_='+Date.now(),{cache:'no-store'})
 .then(function(r){return r.text();})
 .then(function(t){
  if(t && t.length>100 && t!==window.__lastHTML){
   window.__lastHTML=t;
  }
 }).catch(function(){});
},60000);
})();
