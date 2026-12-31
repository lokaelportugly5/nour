(function(){
/* إعدادات نور */
window.openNourSettings=function(){
 var label=prompt('اختر المدينة (القاهرة، الإسكندرية، المنصورة، أسيوط، أسوان، المنيا، سوهاج، طنطا، بورسعيد، السويس) أو اكتب "موقعي":',(window.__nourCity||'الإسكندرية'));
 if(label===null)return;
 label=(label||'').trim();
 var cities={'القاهرة':{lat:30.0444,lon:31.2357},'الإسكندرية':{lat:31.2001,lon:29.9187},'المنصورة':{lat:31.0409,lon:31.3785},'أسيوط':{lat:27.1809,lon:31.1837},'أسوان':{lat:24.0889,lon:32.8998},'المنيا':{lat:28.1099,lon:30.7503},'سوهاج':{lat:26.5591,lon:31.6956},'طنطا':{lat:30.7865,lon:31.0004},'بورسعيد':{lat:31.2653,lon:32.3019},'السويس':{lat:29.9668,lon:32.5498}};
 if(label===''||label==='موقعي'){
  if(navigator.geolocation){
   navigator.geolocation.getCurrentPosition(function(p){
    fetch('https://api.aladhan.com/v1/timings?latitude='+p.coords.latitude+'&longitude='+p.coords.longitude+'&method=5').then(function(r){return r.json();}).then(function(d){
     if(d&&d.data){
      window.PT={Fajr:d.data.timings.Fajr,Sunrise:d.data.timings.Sunrise,Dhuhr:d.data.timings.Dhuhr,Asr:d.data.timings.Asr,Maghrib:d.data.timings.Maghrib,Isha:d.data.timings.Isha};
      window.__nourCity='موقعي';
      if(typeof tick==='function')tick();
     }
    });
   });
  }
  return;
 }
 var c=cities[label];
 if(c){
  window.__nourCity=label;
  fetch('https://api.aladhan.com/v1/timings?latitude='+c.lat+'&longitude='+c.lon+'&method=5').then(function(r){return r.json();}).then(function(d){
   if(d&&d.data){
    window.PT={Fajr:d.data.timings.Fajr,Sunrise:d.data.timings.Sunrise,Dhuhr:d.data.timings.Dhuhr,Asr:d.data.timings.Asr,Maghrib:d.data.timings.Maghrib,Isha:d.data.timings.Isha};
    if(typeof tick==='function')tick();
    var cb=document.getElementById('cb');if(cb)cb.textContent=label;
    var hc=document.getElementById('hhCity');if(hc)hc.textContent=label+'، مصر';
   }
  });
 }else{
  alert('مدينة غير معروفة');
 }
};
})();
