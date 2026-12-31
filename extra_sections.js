(function(){
function addApp(icon,label,fn){
 var grid=document.querySelector('.gridapps');if(!grid)return;
 var b=document.createElement('button');b.className='app';
 b.innerHTML='<span class="ic">'+icon+'</span><span>'+label+'</span>';
 b.onclick=fn;grid.appendChild(b);
}
function panel(id,html){
 if(document.getElementById(id))return;
 var p=document.createElement('div');p.className='pn';p.id=id;
 p.innerHTML='<div class="row"><button class="g" onclick="goTab(\'home\')">‹ الرئيسية</button></div>'+html;
 document.body.appendChild(p);
}
panel('pkhatma','<h2 style="color:#fbbf24">الختمة</h2><div class="card"><div>عدد الصفحات اليومية: <b id="khatmaDaily">20</b></div><input type="number" id="khatmaInput" value="20" style="width:100%;margin:8px 0"><button class="b" onclick="(function(){document.getElementById(\'khatmaDaily\').textContent=document.getElementById(\'khatmaInput\').value;})()">حفظ</button></div>');
panel('pzakat','<h2 style="color:#fbbf24">حاسبة الزكاة</h2><div class="card"><div>المال: <input type="number" id="zMoney" value="0"></div><div style="margin-top:8px">النسبة: 2.5%</div><button class="b" style="margin-top:8px" onclick="(function(){var m=+document.getElementById(\'zMoney\').value||0;document.getElementById(\'zRes\').textContent=\'الزكاة: \'+(m*0.025).toFixed(2)+\' جنيه\';})()">احسب</button><div id="zRes" style="margin-top:8px;color:#34d399"></div></div>');
panel('pbank','<h2 style="color:#fbbf24">بنك الصدقات</h2><div class="card"><div>سجل الصدقات</div><input type="number" id="sadaqaAmount" placeholder="المبلغ"><button class="b" style="margin-top:8px" onclick="(function(){var a=+document.getElementById(\'sadaqaAmount\').value||0;var t=+(localStorage.getItem(\'nour_sadaqa\')||0)+a;localStorage.setItem(\'nour_sadaqa\',String(t));document.getElementById(\'sadaqaTotal\').textContent=\'الإجمالي: \'+t+\' جنيه\';})()">أضف</button><div id="sadaqaTotal" style="margin-top:8px;color:#34d399"></div></div>');

addApp('📖','الختمة',function(){document.querySelectorAll('.pn').forEach(function(el){el.classList.remove('on');});var p=document.getElementById('pkhatma');if(p)p.classList.add('on');window.scrollTo({top:0});});
addApp('🧮','حاسبة الزكاة',function(){document.querySelectorAll('.pn').forEach(function(el){el.classList.remove('on');});var p=document.getElementById('pzakat');if(p)p.classList.add('on');window.scrollTo({top:0});});
addApp('❤️','بنك الصدقات',function(){document.querySelectorAll('.pn').forEach(function(el){el.classList.remove('on');});var p=document.getElementById('pbank');if(p)p.classList.add('on');window.scrollTo({top:0});});
})();
