(function(){
function hijriToGregorian(hy,hm,hd){
 var jd=Math.floor((11*hy+3)/30)+354*hy+30*hm+hd+1948440-385;
 var l=jd+68569,n=Math.floor(4*l/146097);
 l=l-Math.floor((146097*n+3)/4);
 var i=Math.floor(4000*(l+1)/1461001);
 l=l-Math.floor(1461*i/4)+31;
 var j=Math.floor(80*l/2447);
 var day=l-Math.floor(2447*j/80);
 l=Math.floor(j/11);
 var month=j+2-12*l;
 var year=100*(n-49)+i+l;
 return new Date(year,month-1,day);
}
function el(){
 if(document.getElementById('ramadanBox'))return;
 var d=document.createElement('div');
 d.id='ramadanBox';
 d.style.cssText='background:rgba(0,0,0,.22);border:1px solid rgba(212,175,55,.45);border-radius:12px;padding:6px 10px;margin:6px auto 0;text-align:center;color:#ffe9b8;font-weight:800;font-size:.85rem;max-width:90%';
 var head=document.querySelector('.home-head')||document.querySelector('.w');head.appendChild(d);
}
function refresh(){
 var now=new Date();
 var yr=1447;
 try{yr=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{year:'numeric'}).format(now).replace(/[^0-9]/g,'');}catch(e){}
 yr=parseInt(yr,10)||1447;
 var ram=hijriToGregorian(yr,9,1);
 if(ram<now)ram=hijriToGregorian(yr+1,9,1);
 var diff=Math.ceil((ram-now)/86400000);
 el();
 var box=document.getElementById('ramadanBox');
 if(diff<=0){box.textContent='🌙 رمضان مبارك';}
 else{box.textContent='🌙 باقي على رمضان: '+diff+' يوم';}
 try{localStorage.setItem('nour_ramadan',String(diff));}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){el();refresh();setInterval(refresh,600000);});
else{el();refresh();setInterval(refresh,600000);}
})();
