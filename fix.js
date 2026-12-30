(function(){
var REC=[
['محمد صديق المنشاوي','https://server10.mp3quran.net/minsh/'],
['المنشاوي (مجود)','https://server10.mp3quran.net/minsh_mjwd/'],
['عبد الباسط عبد الصمد','https://server7.mp3quran.net/basit/'],
['عبد الباسط (مجود)','https://server7.mp3quran.net/basit_mjwd/'],
['محمود خليل الحصري','https://server13.mp3quran.net/husr/'],
['الحصري (مجود)','https://server13.mp3quran.net/husr_mjwd/'],
['محمد محمود الليثي','https://server6.mp3quran.net/laithi/'],
['محمد رفعت','https://server12.mp3quran.net/refat/'],
['مصطفى إسماعيل','https://server8.mp3quran.net/mustafa/'],
['محمود علي البنا','https://server8.mp3quran.net/banna/'],
['أبو بكر الشاطري','https://server11.mp3quran.net/shatri/'],
['ماهر المعيقلي','https://server12.mp3quran.net/maher/'],
['عبد الرحمن السديس','https://server11.mp3quran.net/sds/'],
['سعود الشريم','https://server7.mp3quran.net/shur/'],
['مشاري راشد العفاسي','https://server8.mp3quran.net/afs/'],
['أحمد النفيس','https://server8.mp3quran.net/ahmad_nufais/'],
['يوسف الدوسري','https://server11.mp3quran.net/yasser/'],
['علي جابر','https://server11.mp3quran.net/ali/'],
['ناصر القطامي','https://server6.mp3quran.net/qtm/'],
['محمد أيوب','https://server8.mp3quran.net/ayyub/'],
['أحمد العجمي','https://server10.mp3quran.net/ajm/'],
['خالد الجليل','https://server10.mp3quran.net/jleel/'],
['صلاح بو خاطر','https://server8.mp3quran.net/bukhatir/'],
['عبد الله بصفر','https://server6.mp3quran.net/bsfr/'],
['إدريس أبكر','https://server6.mp3quran.net/abkr/']
];
var RUQ=[
['العفاسي','https://server8.mp3quran.net/afs/ruqyah.mp3'],
['المنشاوي','https://server10.mp3quran.net/minsh/ruqyah.mp3'],
['الحصري','https://server13.mp3quran.net/husr/ruqyah.mp3'],
['عبد الباسط','https://server7.mp3quran.net/basit/ruqyah.mp3'],
['السديس','https://server11.mp3quran.net/sds/ruqyah.mp3'],
['الشريم','https://server7.mp3quran.net/shur/ruqyah.mp3'],
['المعيقلي','https://server12.mp3quran.net/maher/ruqyah.mp3'],
['أحمد النفيس','https://server8.mp3quran.net/ahmad_nufais/ruqyah.mp3'],
['محمد رفعت','https://server12.mp3quran.net/refat/ruqyah.mp3'],
['مصطفى إسماعيل','https://server8.mp3quran.net/mustafa/ruqyah.mp3'],
['البنا','https://server8.mp3quran.net/banna/ruqyah.mp3']
];
var RADIO=[
['إذاعة القرآن الكريم','https://qurango.net/radio/tarateel'],
['المنشاوي','https://qurango.net/radio/minshawi'],
['الحصري','https://qurango.net/radio/alhusari'],
['عبد الباسط','https://qurango.net/radio/abdulbasit'],
['محمد رفعت','https://qurango.net/radio/mohamed_refaat'],
['مصطفى إسماعيل','https://qurango.net/radio/mustafa_ismail'],
['المنشاوي مجود','https://qurango.net/radio/minshawi_mojawad'],
['الحصري مجود','https://qurango.net/radio/alhusari_mojawad'],
['الشريم','https://qurango.net/radio/shuraim'],
['السديس','https://qurango.net/radio/sudais'],
['العفاسي','https://qurango.net/radio/afasy'],
['أذكار ودعاء','https://qurango.net/radio/athkar']
];
var ADHKAR_ALL=[
['أذكار الصلاة','سبحان ربي العظيم، سبحان ربي الأعلى، التحيات لله والصلوات والطيبات...','مرة'],
['أذكار بعد الصلاة','أستغفر الله (3)، اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.','3'],
['أذكار دخول الحمام','اللهم إني أعوذ بك من الخبث والخبائث.','مرة'],
['أذكار الخروج من الحمام','غفرانك.','مرة'],
['أذكار قبل الطعام','بسم الله.','مرة'],
['أذكار بعد الطعام','الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة.','مرة'],
['أذكار السفر','سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون.','مرة'],
['أذكار دخول المسجد','اللهم افتح لي أبواب رحمتك.','مرة'],
['أذكار الخروج من المسجد','اللهم إني أسألك من فضلك.','مرة'],
['أذكار النوم','باسمك اللهم أموت وأحيا.','مرة'],
['أذكار الاستيقاظ','الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.','مرة'],
['ذكر الصباح','أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له.','مرة'],
['ذكر المساء','أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له.','مرة'],
['سيد الاستغفار','اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت.','مرة'],
['سبحان الله وبحمده','سبحان الله وبحمده، سبحان الله العظيم.','100'],
['لا حول ولا قوة إلا بالله','لا حول ولا قوة إلا بالله.','مرة'],
['اللهم صل على محمد','اللهم صل وسلم على نبينا محمد.','10'],
['آية الكرسي','اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...','مرة']
];
function fill(id,list){
 var s=document.getElementById(id);if(!s)return;
 s.innerHTML=list.map(function(x,i){return '<option value="'+i+'">'+x[0]+'</option>';}).join('');
}
fill('reciterSel',REC);fill('rqReciter',RUQ);fill('radioSel',RADIO);
var qa=new Audio();
window.playCurrent=function(){
 var i=+document.getElementById('reciterSel').value;
 var n=+document.getElementById('ss').value||1;
 var u=REC[i][1];if(!u.endsWith('/'))u+='/';
 qa.src=u+String(n).padStart(3,'0')+'.mp3';
 qa.play().catch(function(){});
 document.getElementById('nowPlaying').textContent='يعمل: '+REC[i][0];
};
window.stopAudio=function(){qa.pause();qa.currentTime=0;};
var rqA=document.getElementById('rqAudio');
document.getElementById('rqPlay').onclick=function(){rqA.src=RUQ[+document.getElementById('rqReciter').value][1];rqA.play().catch(function(){});};
document.getElementById('rqStop').onclick=function(){rqA.pause();rqA.currentTime=0;};
var rdA=document.getElementById('radioAudio'),rp=false;
window.toggleRadio=function(){
 if(rp){rdA.pause();rp=false;document.getElementById('radioBtn').textContent='▶ تشغيل';}
 else{rdA.src=RADIO[+document.getElementById('radioSel').value][1];rdA.play();rp=true;document.getElementById('radioBtn').textContent='⏹ إيقاف';}
};
/* الأذكار الكاملة */
var zBox=document.getElementById('zbox');
if(zBox){
 zBox.innerHTML=ADHKAR_ALL.map(function(z){return '<div class="card"><b style="color:#34d399">'+z[0]+'</b><div>'+z[1]+'</div><small>التكرار: '+z[2]+'</small></div>';}).join('');
}
/* التاريخ الهجري والميلادي */
var dtEl=document.getElementById('homeDate');
if(dtEl){
 var d=new Date();
 var g='',h='';
 try{g=d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}catch(e){}
 try{h=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d)+' هـ';}catch(e){}
 dtEl.textContent=(h?h+' • ':'')+g;
}
/* القبلة */
function qibla(lat,lon){
 var K={lat:21.4225,lon:39.8262};
 var r=function(x){return x*Math.PI/180;},d=function(x){return x*180/Math.PI;};
 var f1=r(lat),f2=r(K.lat),dl=r(K.lon-lon);
 return (d(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl)))+360)%360;
}
window.setQibla=function(lat,lon,label){
 var g=qibla(lat,lon);
 var q=document.getElementById('qd');if(q)q.textContent=g.toFixed(1)+'°';
 var l=document.getElementById('ql');if(l)l.textContent='اتجاه القبلة — '+label;
};
window.locate=function(){
 if(!navigator.geolocation){window.setQibla(31.2001,29.9187,'الإسكندرية');return;}
 navigator.geolocation.getCurrentPosition(function(p){
  window.setQibla(p.coords.latitude,p.coords.longitude,'موقعك');
  fetch('https://api.aladhan.com/v1/timings?latitude='+p.coords.latitude+'&longitude='+p.coords.longitude+'&method=5').then(function(r){return r.json();}).then(function(d){
   var t=d.data.timings;PT.Fajr=t.Fajr;PT.Sunrise=t.Sunrise;PT.Dhuhr=t.Dhuhr;PT.Asr=t.Asr;PT.Maghrib=t.Maghrib;PT.Isha=t.Isha;
   if(typeof tick==='function')tick();
  });
 },function(){window.setQibla(31.2001,29.9187,'الإسكندرية');},{enableHighAccuracy:true,timeout:15000});
};
window.setQibla(31.2001,29.9187,'الإسكندرية');
/* الأذان */
var adAudio=new Audio('adhan.mp3');window.adOn=false;window.adAudio=adAudio;
window.playAdhan=function(){adAudio.currentTime=0;adAudio.play().catch(function(){});};
window.toggleAdhan=function(){
 window.adOn=!window.adOn;
 var st=document.getElementById('ast');if(st)st.textContent=window.adOn?'الأذان التلقائي: مفعّل ✅':'الأذان: متوقف';
 if(window.adOn){
  if('Notification' in window&&Notification.permission==='default')Notification.requestPermission();
  window.playAdhan();
 }
};
var lastAd='';
setInterval(function(){
 if(!window.adOn||typeof PT==='undefined')return;
 var d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 [['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].forEach(function(o){
  if((PT[o[0]]||'').split(' ')[0]===hm){
   var k=d.toDateString()+o[1];
   if(k!==lastAd){lastAd=k;window.playAdhan();
    if('Notification' in window&&Notification.permission==='granted')new Notification('نور — الأذان',{body:'حان الآن وقت صلاة '+o[1]});
   }
  }
 });
},20000);
/* طاعاتك */
var TASKS=[['أذكار الصباح',5,'z'],['أذكار المساء',5,'z'],['أذكار بعد الصلاة',5,'z'],['تسبيح 100',3,'s'],['قراءة قرآن',3,'q'],['سماع تلاوة',3,'q'],['سماع رقية',3,'r'],['قراءة حديث',1,'h'],['قراءة دعاء',2,'z']];
var st={p:0,d:{}};
try{st=JSON.parse(localStorage.getItem('ta3at')||'{"p":0,"d":{}}');}catch(e){}
function renderT3(){
 var pts=document.getElementById('t3Points');if(pts)pts.textContent=st.p;
 var box=document.getElementById('t3Tasks');if(!box)return;
 box.innerHTML=TASKS.map(function(t,i){return '<div class="card" style="display:flex;justify-content:space-between;align-items:center"><span>'+t[0]+' ('+t[1]+')</span>'+(st.d[i]?'<b style="color:#34d399">تم</b>':'<button class="b" data-i="'+i+'">سابق إلى الخير</button>')+'</div>';}).join('');
 box.querySelectorAll('button[data-i]').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;st.d[i]=true;st.p+=TASKS[i][1];localStorage.setItem('ta3at',JSON.stringify(st));renderT3();if(typeof goTab==='function')goTab(TASKS[i][2]);};});
}
renderT3();
})();
