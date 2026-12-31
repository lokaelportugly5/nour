(function(){
function addApp(icon,label,fn){
 var grid=document.querySelector('.gridapps');if(!grid)return;
 if(document.getElementById('app_'+label))return;
 var b=document.createElement('button');b.className='app';b.id='app_'+label;
 b.innerHTML='<span class="ic">'+icon+'</span><span>'+label+'</span>';
 b.onclick=fn;grid.appendChild(b);
}
function show(id){
 document.querySelectorAll('.pn').forEach(function(el){el.classList.remove('on');});
 var el=document.getElementById(id);if(el)el.classList.add('on');
 window.scrollTo({top:0});
}
function panel(id,title,inner){
 if(document.getElementById(id))return;
 var p=document.createElement('div');p.className='pn';p.id=id;
 p.innerHTML='<div class="row"><button class="g" onclick="goTab(\'home\')">‹ الرئيسية</button></div><h2 style="color:#fbbf24">'+title+'</h2>'+inner;
 document.body.appendChild(p);
}
/* 1) الختمة */
panel('pkhatma','الختمة','<div class="card"><div>عدد الصفحات اليومية:</div><input type="number" id="khatmaInput" value="20" style="width:100%;margin:8px 0"><button class="b" onclick="(function(){var v=+document.getElementById(\'khatmaInput\').value||20;localStorage.setItem(\'nour_khatma\',v);document.getElementById(\'khatmaDaily\').textContent=v;})()">حفظ</button><div style="margin-top:8px">الصفحات اليومية: <b id="khatmaDaily">20</b></div></div>');
/* 2) حاسبة الزكاة */
panel('pzakat','حاسبة الزكاة','<div class="card"><div>المال:</div><input type="number" id="zMoney" value="0" style="width:100%;margin:8px 0"><button class="b" onclick="(function(){var m=+document.getElementById(\'zMoney\').value||0;document.getElementById(\'zRes\').textContent=\'الزكاة: \'+(m*0.025).toFixed(2)+\' جنيه\';})()">احسب</button><div id="zRes" style="margin-top:8px;color:#34d399"></div></div>');
/* 3) بنك الصدقات */
panel('pbank','بنك الصدقات','<div class="card"><div>أضف صدقة:</div><input type="number" id="sadaqaAmount" placeholder="المبلغ" style="width:100%;margin:8px 0"><button class="b" onclick="(function(){var a=+document.getElementById(\'sadaqaAmount\').value||0;var t=+(localStorage.getItem(\'nour_sadaqa\')||0)+a;localStorage.setItem(\'nour_sadaqa\',String(t));document.getElementById(\'sadaqaTotal\').textContent=\'الإجمالي: \'+t+\' جنيه\';})()">أضف</button><div id="sadaqaTotal" style="margin-top:8px;color:#34d399"></div></div>');
/* 4) تقويم هجري */
panel('phijri','التقويم الهجري','<div class="card" id="hijriBox"></div>');
/* 5) سجل الصلوات */
panel('psalatlog','سجل الصلوات','<div class="card"><div>سجل صلواتك اليوم</div><div id="salatList"></div></div>');
/* 6) بوصلة القبلة */
panel('pqibla2','بوصلة القبلة','<div class="card" style="text-align:center"><div id="qd2" style="font-size:1.5rem;color:#34d399">—°</div><small>اتجاه القبلة من موقعك</small><div class="row" style="justify-content:center;margin-top:8px"><button class="b" onclick="locate()">📍 موقعي</button></div></div>');
/* 7) أذكار الصلاة */
panel('psalatadhkar','أذكار الصلاة','<div class="card"><b>أذكار الصلاة</b><div>سبحان ربي العظيم (في الركوع)</div><div>سبحان ربي الأعلى (في السجود)</div><div>التحيات لله والصلوات والطيبات</div><div>اللهم صل على محمد وعلى آل محمد</div></div><div class="card"><b>أذكار بعد الصلاة</b><div>أستغفر الله (3)</div><div>اللهم أنت السلام ومنك السلام</div><div>سبحان الله 33، الحمد لله 33، الله أكبر 33</div></div>');
/* 8) إعدادات نور */
panel('pnourSettings','إعدادات نور','<div class="card"><div>المدينة:</div><input id="nourCity" placeholder="مثال: الإسكندرية" style="width:100%;margin:8px 0"><button class="b" onclick="openNourSettings()">حفظ / موقعي</button></div>');
/* أزرار الاختصارات */
addApp('📖','الختمة',function(){show('pkhatma');});
addApp('🧮','حاسبة الزكاة',function(){show('pzakat');});
addApp('❤️','بنك الصدقات',function(){show('pbank');});
addApp('🕌','التقويم الهجري',function(){show('phijri');});
addApp('🗂️','سجل الصلوات',function(){show('psalatlog');});
addApp('🧭','بوصلة القبلة',function(){show('pqibla2');});
addApp('🤲','أذكار الصلاة',function(){show('psalatadhkar');});
addApp('⚙️','إعدادات نور',function(){show('pnourSettings');});
/* تعبئة التقويم الهجري */
function fillHijri(){
 var el=document.getElementById('hijriBox');if(!el)return;
 var d=new Date();var h='';
 try{h=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(d)+' هـ';}catch(e){}
 var g='';
 try{g=d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}catch(e){}
 el.innerHTML='<div style="font-size:1.15rem;color:#fbbf24">'+h+'</div><div style="color:#93a89c;margin-top:6px">'+g+'</div>';
}
/* سجل الصلوات */
function fillSalatLog(){
 var el=document.getElementById('salatList');if(!el)return;
 var names=['الفجر','الظهر','العصر','المغرب','العشاء'];
 var key='nour_salat_log_'+new Date().toISOString().slice(0,10);
 var st={};try{st=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
 el.innerHTML=names.map(function(n){
  return '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0"><span>'+n+'</span><button class="g" data-n="'+n+'">'+(st[n]?'✓ تم':'تسجيل')+'</button></div>';
 }).join('');
 el.querySelectorAll('button[data-n]').forEach(function(b){b.onclick=function(){
  st[b.dataset.n]=!st[b.dataset.n];
  localStorage.setItem(key,JSON.stringify(st));
  fillSalatLog();
 };});
}
/* عند فتح الأقسام */
document.addEventListener('click',function(e){
 if(!e.target)return;
 if(e.target.id==='app_التقويم الهجري')fillHijri();
 if(e.target.id==='app_سجل الصلوات')fillSalatLog();
});
fillHijri();
})();
