(function(){
/* 1) المسبحة */
var P=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','أستغفر الله العظيم','أشهد أن لا إله إلا الله وأشهد أن محمداً رسول الله','لا حول ولا قوة إلا بالله','سبحان الله وبحمده','سبحان الله وبحمده، سبحان الله العظيم','اللهم صل وسلم على نبينا محمد','لا إله إلا الله وحده لا شريك له'];
var KEY='nour_tasbih_v2';
var st={idx:0,target:33,count:0,total:0};
try{var r=localStorage.getItem(KEY);if(r)st=JSON.parse(r);}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function drawT(){
 var sel=document.getElementById('tbPhrase');
 if(sel){sel.innerHTML=P.map(function(x,i){return '<option value="'+i+'">'+x+'</option>';}).join('');sel.value=String(st.idx);}
 var t=document.getElementById('tbTarget');if(t)t.value=String(st.target);
 var b=document.getElementById('tbBtn');if(b)b.textContent=String(st.count);
 var info=document.getElementById('tbInfo');if(info)info.textContent=st.count+' / '+st.target;
 var tot=document.getElementById('tbTotal');if(tot)tot.textContent=String(st.total);
 var rnd=document.getElementById('tbRounds');if(rnd)rnd.textContent=String(Math.floor(st.total/st.target));
}
function initT(){
 var b=document.getElementById('tbBtn');
 if(b){
  b.onclick=function(){
   st.count++;st.total++;
   if(st.count>=st.target){st.count=0;try{navigator.vibrate&&navigator.vibrate([0,90,60,90]);}catch(e){}}
   else{try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}}
   save();drawT();
  };
 }
 var sel=document.getElementById('tbPhrase');
 if(sel)sel.onchange=function(){st.idx=+sel.value;save();};
 var t=document.getElementById('tbTarget');
 if(t)t.onchange=function(){st.target=+t.value;st.count=0;save();drawT();};
 var rs=document.getElementById('tbReset');
 if(rs)rs.onclick=function(){st.count=0;st.total=0;save();drawT();};
 drawT();
}
/* 2) الرقية */
var RUQ=[
['مشاري راشد العفاسي','https://server8.mp3quran.net/afs/ruqyah.mp3'],
['محمد صديق المنشاوي','https://server10.mp3quran.net/minsh/ruqyah.mp3'],
['محمود خليل الحصري','https://server13.mp3quran.net/husr/ruqyah.mp3'],
['عبد الباسط عبد الصمد','https://server7.mp3quran.net/basit/ruqyah.mp3'],
['أحمد النفيس','https://server8.mp3quran.net/ahmad_nufais/ruqyah.mp3']
];
function initR(){
 var sel=document.getElementById('rqReciter');var au=document.getElementById('rqAudio');
 if(!sel||!au)return;
 sel.innerHTML=RUQ.map(function(x,i){return '<option value="'+i+'">'+x[0]+'</option>';}).join('');
 var p=document.getElementById('rqPlay'),s=document.getElementById('rqStop');
 if(p)p.onclick=function(){au.src=RUQ[+sel.value][1];au.play().catch(function(){});};
 if(s)s.onclick=function(){au.pause();au.currentTime=0;};
}
/* 3) البث المباشر */
var RAD=[
['إذاعة القرآن الكريم','https://qurango.net/radio/tarateel'],
['المنشاوي','https://qurango.net/radio/minshawi'],
['الحصري','https://qurango.net/radio/alhusari'],
['عبد الباسط','https://qurango.net/radio/abdulbasit']
];
function initRad(){
 var sel=document.getElementById('radioSel');var au=document.getElementById('radioAudio');var btn=document.getElementById('radioBtn');
 if(!sel||!au||!btn)return;
 sel.innerHTML=RAD.map(function(x,i){return '<option value="'+i+'">'+x[0]+'</option>';}).join('');
 var playing=false;
 btn.onclick=function(){
  if(playing){au.pause();playing=false;btn.textContent='▶ تشغيل';}
  else{au.src=RAD[+sel.value][1];au.play().catch(function(){});playing=true;btn.textContent='⏹ إيقاف';}
 };
}
function initAll(){initT();initR();initRad();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initAll);else initAll();
})();
