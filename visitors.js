(function(){
var bar=document.createElement('div');
bar.id='visitorBar';
bar.style.cssText='position:fixed;top:0;left:0;right:0;z-index:9999;background:#0d2a1c;color:#fbbf24;font-size:.78rem;text-align:center;padding:6px 10px;border-bottom:1px solid #d4af37;font-family:Tahoma,Arial,sans-serif';
bar.textContent='... جاري جلب الزوار';
document.body.appendChild(bar);
document.body.style.paddingTop='34px';
var KEY='nour_loka_2026';
fetch('https://api.counterapi.dev/v1/'+KEY+'/visits/up')
 .then(function(r){return r.json();})
 .then(function(d){
  var n=(d&&d.count)?d.count:0;
  bar.textContent='👥 إجمالي الزوار: '+n+'  •  🟢 متصل الآن: 1';
  try{localStorage.setItem('nour_last_total',String(n));}catch(e){}
 })
 .catch(function(){
  var last=localStorage.getItem('nour_last_total')||'—';
  bar.textContent='👥 إجمالي الزوار: '+last+' (أوفلاين)';
 });
setInterval(function(){
 fetch('https://api.counterapi.dev/v1/'+KEY+'/visits')
  .then(function(r){return r.json();})
  .then(function(d){if(d&&d.count)bar.textContent='👥 إجمالي الزوار: '+d.count+'  •  🟢 متصل الآن: 1';})
  .catch(function(){});
},30000);
})();
