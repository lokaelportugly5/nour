(function(){
var PT={Fajr:'05:25',Sunrise:'06:49',Dhuhr:'12:03',Asr:'14:42',Maghrib:'17:06',Isha:'18:27'};
function pad(n){return String(n).padStart(2,'0');}
function f24(t){var s=(t||'').split(' ')[0];var m=s.match(/^(\d{1,2}):(\d{2})/);return m?pad(+m[1])+':'+m[2]:s;}
function f12(t){var a=f24(t).split(':').map(Number);return (a[0]%12||12)+':'+pad(a[1])+' '+(a[0]>=12?'م':'ص');}
function toMins(t){var a=f24(t).split(':').map(Number);return a[0]*60+a[1];}
function fmt(m){m=((Math.round(m)%1440)+1440)%1440;return f12(pad(Math.floor(m/60))+':'+pad(m%60));}
function tick(){
 var d=new Date(),cur=d.getHours()*60+d.getMinutes()+d.getSeconds()/60;
 var OR=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
 var nx=null;
 for(var i=0;i<OR.length;i++){var v=toMins(PT[OR[i][0]]);if(v>cur){nx={n:OR[i][1],m:v};break;}}
 if(!nx)nx={n:'الفجر',m:toMins(PT.Fajr)+1440};
 var df=Math.max(0,(nx.m-cur)*60);
 var h=Math.floor(df/3600),m=Math.floor((df%3600)/60),s=Math.floor(df%60);
 var c=document.getElementById('hhCount');if(c)c.textContent=pad(h)+':'+pad(m)+':'+pad(s);
 var l=document.getElementById('hhLabel');if(l)l.textContent='المتبقي على '+nx.n;
 var st=document.getElementById('strip');if(st)st.innerHTML=OR.map(function(o){return '<div class="st"><small>'+o[1]+'</small><b>'+f12(PT[o[0]])+'</b></div>';}).join('');
 var ish=toMins(PT.Isha),faj=toMins(PT.Fajr);
 var night=(faj>ish?faj-ish:faj+1440-ish);
 var mn=document.getElementById('midNight');if(mn)mn.textContent=fmt(ish+night/2);
 var lt=document.getElementById('lastThird');if(lt)lt.textContent=fmt(ish+night*2/3);
}
window.PT=PT;window.tick=tick;
tick();setInterval(tick,1000);
})();
