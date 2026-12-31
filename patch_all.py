import re
p='/data/data/com.termux/files/home/nour/nour.html'
s=open(p,encoding='utf-8').read()

# 1) قائمة الشيوخ الكاملة في التلاوة
rec_list = [
("محمد صديق المنشاوي","https://server10.mp3quran.net/minsh/"),
("محمد صديق المنشاوي (مجود)","https://server10.mp3quran.net/minsh_mjwd/"),
("عبد الباسط عبد الصمد","https://server7.mp3quran.net/basit/"),
("عبد الباسط عبد الصمد (مجود)","https://server7.mp3quran.net/basit_mjwd/"),
("محمود خليل الحصري","https://server13.mp3quran.net/husr/"),
("الحصري (مجود)","https://server13.mp3quran.net/husr_mjwd/"),
("محمد محمود الليثي","https://server6.mp3quran.net/laithi/"),
("محمد رفعت","https://server12.mp3quran.net/refat/"),
("مصطفى إسماعيل","https://server8.mp3quran.net/mustafa/"),
("محمود علي البنا","https://server8.mp3quran.net/banna/"),
("أبو بكر الشاطري","https://server11.mp3quran.net/shatri/"),
("ماهر المعيقلي","https://server12.mp3quran.net/maher/"),
("عبد الرحمن السديس","https://server11.mp3quran.net/sds/"),
("سعود الشريم","https://server7.mp3quran.net/shur/"),
("مشاري راشد العفاسي","https://server8.mp3quran.net/afs/"),
("أحمد النفيس","https://server8.mp3quran.net/ahmad_nufais/"),
("يوسف الدوسري","https://server11.mp3quran.net/yasser/"),
("علي جابر","https://server11.mp3quran.net/ali/"),
("ناصر القطامي","https://server6.mp3quran.net/qtm/"),
("محمد أيوب","https://server8.mp3quran.net/ayyub/"),
("أحمد بن علي العجمي","https://server10.mp3quran.net/ajm/"),
("خالد الجليل","https://server10.mp3quran.net/jleel/"),
("صلاح بو خاطر","https://server8.mp3quran.net/bukhatir/"),
("عبد الله بصفر","https://server6.mp3quran.net/bsfr/"),
("محمود الحصري (معلم)","https://server13.mp3quran.net/husr_moalem/"),
("منصور السالمي","https://server14.mp3quran.net/salmi/"),
("محمد جبريل","https://server8.mp3quran.net/jbrl/"),
("إدريس أبكر","https://server6.mp3quran.net/abkr/")
]
rec_js = "var REC=[" + ",".join([f"{{name:'{n}',server:'{u}'}}" for n,u in rec_list]) + "];"
s = re.sub(r"var REC=\[.*?\];", rec_js, s, count=1, flags=re.S)
if 'var REC=' not in s:
    s = s.replace('</body>', '<script>'+rec_js+'</script>\n</body>', 1)

# 2) قائمة الرقية الكاملة
ruq_list = [
("مشاري راشد العفاسي","https://server8.mp3quran.net/afs/ruqyah.mp3"),
("محمد صديق المنشاوي","https://server10.mp3quran.net/minsh/ruqyah.mp3"),
("محمود خليل الحصري","https://server13.mp3quran.net/husr/ruqyah.mp3"),
("عبد الباسط عبد الصمد","https://server7.mp3quran.net/basit/ruqyah.mp3"),
("عبد الرحمن السديس","https://server11.mp3quran.net/sds/ruqyah.mp3"),
("سعود الشريم","https://server7.mp3quran.net/shur/ruqyah.mp3"),
("ماهر المعيقلي","https://server12.mp3quran.net/maher/ruqyah.mp3"),
("أحمد النفيس","https://server8.mp3quran.net/ahmad_nufais/ruqyah.mp3"),
("محمد رفعت","https://server12.mp3quran.net/refat/ruqyah.mp3"),
("مصطفى إسماعيل","https://server8.mp3quran.net/mustafa/ruqyah.mp3"),
("محمود علي البنا","https://server8.mp3quran.net/banna/ruqyah.mp3"),
("أبو بكر الشاطري","https://server11.mp3quran.net/shatri/ruqyah.mp3"),
("علي جابر","https://server11.mp3quran.net/ali/ruqyah.mp3"),
("ناصر القطامي","https://server6.mp3quran.net/qtm/ruqyah.mp3"),
("محمد أيوب","https://server8.mp3quran.net/ayyub/ruqyah.mp3"),
("خالد الجليل","https://server10.mp3quran.net/jleel/ruqyah.mp3")
]
ruq_js = "var S=[" + ",".join([f"{{name:'{n}',url:'{u}'}}" for n,u in ruq_list]) + "];"
s = re.sub(r"var S=\[.*?\];", ruq_js, s, count=1, flags=re.S)

# 3) طاعاتك: إصلاح
if 'id="t3Tasks"' not in s:
    ta3at_panel = '''<div class="pn" id="pta3at">
<button class="g" onclick="goTab('home')">‹ الرئيسية</button>
<h2 style="color:#fbbf24">طاعاتك</h2>
<div class="card">
<div>النقاط: <b id="t3Points">0</b> — المستوى: <b id="t3Level">1</b></div>
<div id="t3Tasks" style="margin-top:10px"></div>
</div></div>'''
    s = s.replace('<div class="pn" id="pr">', ta3at_panel+'\n<div class="pn" id="pr">', 1)

# 4) إذاعة القرآن + الشيوخ في البث
radio_list = [
("إذاعة القرآن الكريم","https://qurango.net/radio/tarateel"),
("المنشاوي","https://qurango.net/radio/minshawi"),
("الحصري","https://qurango.net/radio/alhusari"),
("عبد الباسط","https://qurango.net/radio/abdulbasit"),
("محمد رفعت","https://qurango.net/radio/mohamed_refaat"),
("مصطفى إسماعيل","https://qurango.net/radio/mustafa_ismail"),
("المنشاوي (مجود)","https://qurango.net/radio/minshawi_mojawad"),
("الحصري (مجود)","https://qurango.net/radio/alhusari_mojawad"),
("أذكار ودعاء","https://qurango.net/radio/athkar"),
("تراويح","https://qurango.net/radio/madina_taraweeh"),
("الشريم","https://qurango.net/radio/shuraim"),
("السديس","https://qurango.net/radio/sudais"),
("العفاسي","https://qurango.net/radio/afasy")
]
radio_js = "var ST=[" + ",".join([f"{{name:'{n}',url:'{u}'}}" for n,u in radio_list]) + "];"
s = re.sub(r"var ST=\[.*?\];", radio_js, s, count=1, flags=re.S)

open(p,'w',encoding='utf-8').write(s)
print('LISTS_OK')
