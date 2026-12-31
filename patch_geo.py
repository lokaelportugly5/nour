p='/data/data/com.termux/files/home/nour/nour.html'
s=open(p,encoding='utf-8').read()

js = r'''<script id="geoJs">
(function(){
function setPT(t,label){
 if(typeof PT!=='undefined'){Object.assign(PT,t);}
 var cb=document.getElementById('cb');if(cb)cb.textContent=label;
 if(typeof renderPT==='function')renderPT(t,label,'');
 else if(typeof tick==='function')tick();
}
function getTimes(lat,lon){
 fetch('https://api.aladhan.com/v1/timings?latitude='+lat+'&longitude='+lon+'&method=5')
 .then(function(r){return r.json();})
 .then(function(d){
  if(!d||!d.data)return;
  var t=d.data.timings;
  setPT({Fajr:t.Fajr,Sunrise:t.Sunrise,Dhuhr:t.Dhuhr,Asr:t.Asr,Maghrib:t.Maghrib,Isha:t.Isha},'موقعك ('+lat.toFixed(2)+','+lon.toFixed(2)+')');
  if(typeof setQibla==='function')setQibla(lat,lon,'موقعك');
  try{localStorage.setItem('nour_last_pos',JSON.stringify({lat:lat,lon:lon}));}catch(e){}
 }).catch(function(){});
}
window.locate=function(){
 if(!navigator.geolocation){alert('المتصفح لا يدعم تحديد الموقع');return;}
 navigator.geolocation.getCurrentPosition(
  function(pos){getTimes(pos.coords.latitude,pos.coords.longitude);},
  function(err){alert('تم رفض الموقع أو تعذر تحديده: '+err.message);},
  {enableHighAccuracy:true,timeout:15000,maximumAge:60000}
 );
};
try{var lp=JSON.parse(localStorage.getItem('nour_last_pos')||'null');if(lp)getTimes(lp.lat,lp.lon);}catch(e){}
})();
</script>'''
if 'id="geoJs"' not in s:
    s=s.replace('</body>',js+'\n</body>',1)

# الأذان التلقائي: تشغيل الملف عند دخول الوقت حتى لو الصفحة مفتوحة
auto = r'''<script id="adhanAuto">
(function(){
var ORDER=[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
var lastKey='';
function play(){
 var a=document.getElementById('adhanAudio')||window.adAudio;
 if(!a){a=new Audio('adhan.mp3');window.adAudio=a;}
 a.currentTime=0;a.play().catch(function(){});
 if(navigator.vibrate)navigator.vibrate([200,100,200]);
}
function check(){
 if(typeof PT==='undefined')return;
 var now=new Date();var hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 ORDER.forEach(function(o){
  var t=PT[o[0]];if(!t)return;t=String(t).split(' ')[0];
  if(t===hm){
   var k=now.toDateString()+o[1];
   if(k!==lastKey){lastKey=k;play();
    var st=document.getElementById('ast');if(st)st.textContent='🔔 حان الآن وقت صلاة '+o[1];
   }
  }
 });
}
setInterval(check,30000);
})();
</script>'''
if 'id="adhanAuto"' not in s:
    s=s.replace('</body>',auto+'\n</body>',1)

open(p,'w',encoding='utf-8').write(s)
print('GEO_ADHAN_OK')
