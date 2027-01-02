(function(){
var POSTS=[
 {type:'hadith',title:'انتبه لكلماتك.. فقد تكون سبب هلاكك',body:'عن أبي هريرة رضي الله عنه أن النبي ﷺ قال: «إن العبد ليتكلم بالكلمة ما يتبين فيها، يزل بها في النار أبعد مما بين المشرق».',ref:'رواه البخاري ومسلم',likes:120,views:17665},
 {type:'fawaid',title:'شعبان موسم الغفلة أم ميدان الاستعداد؟',body:'شهر شعبان فرصتك للاستعداد لرمضان: هدي نبوي، وخطة عملية، وقلب حاضر.',ref:'إيمانية',likes:174,views:17665},
 {type:'ayah',title:'آية اليوم',body:'﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾',ref:'سورة البقرة — الآية 153',likes:88,views:5400},
 {type:'dhikr',title:'ذكر يسير وثواب عظيم',body:'سبحان الله وبحمده، سبحان الله العظيم.',ref:'متفق عليه',likes:65,views:3200},
 {type:'hadith',title:'الكلمة الطيبة صدقة',body:'قال النبي ﷺ: «الكلمة الطيبة صدقة».',ref:'رواه البخاري',likes:54,views:2100}
];

POSTS.push({
 type:'adhkar',
 title:'أذكار الصباح',
 body:'١. أعوذ بالله من الشيطان الرجيم (3 مرات).\n'+
 '٢. اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور (مرة).\n'+
 '٣. أصبحنا وأصبح الملك لله والحمد لله لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير (مرة).\n'+
 '٤. سبحان الله وبحمده (100 مرة).\n'+
 '٥. لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير (10 مرات).\n'+
 '٦. أستغفر الله وأتوب إليه (100 مرة).\n'+
 '٧. اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت (مرة).\n'+
 '٨. حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم (7 مرات).\n'+
 '٩. اللهم إني أسألك العافية في الدنيا والآخرة (مرة).\n'+
 '١٠. اللهم إني أصبحت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمداً عبدك ورسولك (4 مرات).\n'+
 '١١. اللهم صل وسلم وبارك على نبينا محمد (10 مرات).\n'+
 '١٢. اللهم اجعل مساءنا خيراً وتوفيقاً (مرة).\n'+
 '• سورة الإخلاص (3 مرات)، سورة الفلق (3 مرات)، سورة الناس (3 مرات)، آية الكرسي (مرة).',
 ref:'أذكار الصباح والمساء',
 likes:0,views:0
});

POSTS.push({
 type:'adhkar',
 title:'أذكار المساء',
 body:'١. أعوذ بالله من الشيطان الرجيم (3 مرات).\n'+
 '٢. اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك النشور (مرة).\n'+
 '٣. أمسينا وأمسى الملك لله والحمد لله لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير (مرة).\n'+
 '٤. سبحان الله وبحمده (100 مرة).\n'+
 '٥. لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير (10 مرات).\n'+
 '٦. أستغفر الله وأتوب إليه (100 مرة).\n'+
 '٧. اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت (مرة).\n'+
 '٨. حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم (7 مرات).\n'+
 '٩. اللهم إني أسألك العافية في الدنيا والآخرة (مرة).\n'+
 '١٠. اللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمداً عبدك ورسولك (4 مرات).\n'+
 '١١. اللهم صل وسلم وبارك على نبينا محمد (10 مرات).\n'+
 '١٢. اللهم اجعل مساءنا خيراً وطمأنينة وتوفيقاً منك (مرة).\n'+
 '• سورة الإخلاص (3 مرات)، سورة الفلق (3 مرات)، سورة الناس (3 مرات)، آية الكرسي (مرة).',
 ref:'أذكار الصباح والمساء',
 likes:0,views:0
});


POSTS.push({
 type:'adhkar',
 title:'أذكار الصباح والمساء',
 body:'<img src="img/adhkar_morning_evening.jpg" style="width:100%;border-radius:12px;margin:6px 0" alt="أذكار الصباح والمساء">',
 ref:'أذكار الصباح والمساء',
 likes:0,views:0
});

var KEY='nour_community_v1';
var st={likes:{},views:{}};
try{var raw=localStorage.getItem(KEY);if(raw)st=JSON.parse(raw);}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function card(p,i){
 var liked=!!st.likes[i];
 var extra=st.views[i]||0;
 return '<div class="card" style="padding:14px">'+
  '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'+
   '<b style="color:#34d399">مجتمع نور</b><small>الآن</small></div>'+
  '<div style="font-weight:800;font-size:1.05rem;margin-bottom:6px">'+p.title+'</div>'+
  '<div style="background:#0b2a1b;border:1px solid #d4af3755;border-radius:12px;padding:12px;font-family:serif;font-size:1.1rem;line-height:2">'+p.body+'</div>'+
  '<small style="display:block;margin-top:6px">'+p.ref+'</small>'+
  '<div style="display:flex;gap:14px;margin-top:10px;color:#93a89c;font-size:.82rem">'+
   '<span>👁 '+(p.views+extra)+'</span>'+
   '<button class="g" data-like="'+i+'" style="padding:4px 10px">'+(liked?'❤️ ':'🤍 ')+(p.likes+(liked?1:0))+'</button>'+
   '<button class="g" data-share="'+i+'" style="padding:4px 10px">↗ مشاركة</button>'+
  '</div></div>';
}
function render(){
 var box=document.getElementById('commBox');if(!box)return;
 box.innerHTML=POSTS.map(card).join('');
 box.querySelectorAll('[data-like]').forEach(function(b){b.onclick=function(){
  var i=b.dataset.like;st.likes[i]=!st.likes[i];save();render();
 };});
 box.querySelectorAll('[data-share]').forEach(function(b){b.onclick=function(){
  var p=POSTS[+b.dataset.share];
  if(navigator.share)navigator.share({title:p.title,text:p.title+'\n'+p.body+'\n'+p.ref}).catch(function(){});
  else alert('تم تجهيز النص للمشاركة');
 };});
 POSTS.forEach(function(p,i){st.views[i]=(st.views[i]||0)+0;});
 save();
}
function addPanel(){
 if(document.getElementById('pcomm'))return;
 var p=document.createElement('div');
 p.className='pn';p.id='pcomm';
 p.innerHTML='<button class="g" onclick="goTab(\'home\')">‹ الرئيسية</button><h2 style="color:#fbbf24">مجتمع نور</h2>'+
  '<div class="card"><div style="font-weight:800">عرض كل الفوائد</div><button class="b" style="margin-top:8px" onclick="navigator.share&&navigator.share({title:\'نور\',url:location.href}).catch(function(){})">↗ نشر التطبيق</button></div>'+
  '<div id="commBox"></div>'+
  '<div class="card"><b>استباق الخير</b><div style="margin-top:6px">شاركنا فائدة أو حديثاً أو دعاءً لعلها تكون صدقة جارية.</div>'+
  '<button class="b" style="margin-top:8px" onclick="navigator.share&&navigator.share({title:\'مجتمع نور\',text:\'شارك فائدة على تطبيق نور\',url:location.href}).catch(function(){})">أنشر فائدة</button></div>';
 document.body.appendChild(p);
 var grid=document.querySelector('.gridapps');
 if(grid){
  var b=document.createElement('button');
  b.className='app';
  b.innerHTML='<span class="ic">💬</span><span>مجتمع نور</span>';
  b.onclick=function(){if(typeof goTab==='function')goTab('comm');};
  grid.appendChild(b);
 }
}
addPanel();
render();
if(typeof goTab==='function'){
 var old=goTab;
 window.goTab=function(t){
  if(t==='comm'){
   document.querySelectorAll('.pn').forEach(function(el){el.classList.remove('on');});
   var el=document.getElementById('pcomm');if(el)el.classList.add('on');
   window.scrollTo({top:0});return;
  }
  return old(t);
 };
}
})();
