(function(){
var KEY='nour_mousaly';
var CITY={lat:31.2001,lon:29.9187,label:'الإسكندرية'};
var st={lat:CITY.lat,lon:CITY.lon,label:CITY.label};
try{var raw=localStorage.getItem(KEY);if(raw)st=JSON.parse(raw);}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function pad(n){return String(n).padStart(2,'0');}
function f24(t){var s=(t||'').split(' ')[0];var m=s.match(/^(\d{1,2}):(\d{2})/);return m?pad(+m[1])+':'+m[2]:s;}
function f12(t){var a=f24(t).split(':').map(Number);return (a[0]%12||12)+':'+pad(a[1])+' '+(a[0]>=12?'م':'ص');}
function toMins(t){var a=f24(t).split(':').map(Number);return a[0]*60+a[1];}
function fmt(m){m=((Math.round(m)%1440)+1440)%1440;return f12(pad(Math.floor(m/60))+':'+pad(m%60));}
function today(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}

function applyTimes(t,label){
 window.PT={Fajr:t.Fajr,Sunrise:t.Sunrise,Dhuhr:t.Dhuhr,Asr:t.Asr,Maghrib:t.Maghrib,Isha:t.Isha};
 var OR=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
 var strip=document.getElementById('strip');
 if(strip)strip.innerHTML=OR.map(function(o){return '<div class="st"><small>'+o[1]+'</small><b>'+f12(window.PT[o[0]])+'</b></div>';}).join('');
 var box=document.getElementById('pbox');
 if(box)box.innerHTML=OR.map(function(o){return '<div class="pr"><span>'+o[1]+'</span><b>'+f12(window.PT[o[0]])+'</b></div>';}).join('');
 var ish=toMins(window.PT.Isha),faj=toMins(window.PT.Fajr);
 var night=(faj>ish?faj-ish:faj+1440-ish);
 var mn=document.getElementById('midNight');if(mn)mn.textContent=fmt(ish+night/2);
 var lt=document.getElementById('lastThird');if(lt)lt.textContent=fmt(ish+night*2/3);
 var cb=document.getElementById('cb');if(cb)cb.textContent=label||'الإسكندرية';
 var hc=document.getElementById('hhCity');if(hc)hc.textContent=(label||'الإسكندرية')+'، مصر';
 if(typeof tick==='function')tick();
}
function fetchTimes(lat,lon,label){
 fetch('https://api.aladhan.com/v1/timings?latitude='+lat+'&longitude='+lon+'&method=5')
 .then(function(r){return r.json();})
 .then(function(d){
  if(!d||!d.data)return;
  var t=d.data.timings;
  applyTimes(t,label);
  try{localStorage.setItem(KEY+'_last',JSON.stringify({date:today(),times:t,label:label}));}catch(e){}
 }).catch(function(){});
}
function run(){
 var last=null;try{last=JSON.parse(localStorage.getItem(KEY+'_last'));}catch(e){}
 if(last&&last.date===today())applyTimes(last.times,last.label);
 else fetchTimes(st.lat,st.lon,st.label);
}
function locate(){
 if(!navigator.geolocation){run();return;}
 navigator.geolocation.getCurrentPosition(function(p){
  st.lat=p.coords.latitude;st.lon=p.coords.longitude;st.label='موقعي';save();
  fetchTimes(st.lat,st.lon,'موقعي');
 },function(){run();},{enableHighAccuracy:true,timeout:15000});
}
window.locate=locate;
window.openMousalySettings=function(){
 var label=prompt('اكتب اسم المدينة أو اتركه فارغاً لتحديد موقعك:',st.label||'الإسكندرية');
 if(label===null)return;
 if(label.trim()===''||label.trim()==='موقعي'){locate();return;}
 var cities={'القاهرة':{lat:30.0444,lon:31.2357},'الإسكندرية':{lat:31.2001,lon:29.9187},'المنصورة':{lat:31.0409,lon:31.3785},'أسيوط':{lat:27.1809,lon:31.1837},'أسوان':{lat:24.0889,lon:32.8998},'المنيا':{lat:28.1099,lon:30.7503},'سوهاج':{lat:26.5591,lon:31.6956},'طنطا':{lat:30.7865,lon:31.0004},'بورسعيد':{lat:31.2653,lon:32.3019},'السويس':{lat:29.9668,lon:32.5498}};
 var c=cities[label.trim()];
 if(c){st.lat=c.lat;st.lon=c.lon;st.label=label.trim();save();fetchTimes(st.lat,st.lon,st.label);}
 else fetchTimes(st.lat,st.lon,st.label);
};
run();
setInterval(function(){var last=null;try{last=JSON.parse(localStorage.getItem(KEY+'_last'));}catch(e){}if(!last||last.date!==today())run();},60000);
setInterval(run,3600000);
})();
