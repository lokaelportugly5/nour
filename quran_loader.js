(function(){
var Q=null;
function init(){
 fetch('quran.json')
 .then(function(r){return r.json();})
 .then(function(d){
  Q=d;
  var ss=document.getElementById('ss');
  if(ss)ss.innerHTML=d.data.surahs.map(function(x){return '<option value="'+x.number+'">'+x.number+'. '+x.name+' ('+x.ayahs.length+')</option>';}).join('');
  var qb=document.getElementById('qb');if(qb)qb.textContent='✅ 114 سورة جاهزة';
  var ay=document.getElementById('homeAyah');
  if(ay){var s2=d.data.surahs.find(function(x){return x.number===2;});if(s2)ay.textContent=s2.ayahs[152].text;}
  var b=document.getElementById('btnShowSurah');
  if(b)b.onclick=showSurah;
 })
 .catch(function(){var qb=document.getElementById('qb');if(qb)qb.textContent='تعذر تحميل القرآن';});
}
function showSurah(){
 if(!Q)return;
 var n=+document.getElementById('ss').value;
 var su=Q.data.surahs.find(function(x){return x.number===n;});
 if(!su)return;
 var box=document.getElementById('qbox');
 box.innerHTML='<div class="card"><b>'+su.name+'</b> — '+su.ayahs.length+' آية</div><div class="card qt">'+su.ayahs.map(function(a){return '<div class="ay">'+a.text+' <small>('+a.numberInSurah+')</small></div>';}).join('')+'</div>';
}
window.showSurah=showSurah;
init();
})();
