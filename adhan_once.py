import json, subprocess, urllib.request, os, datetime

BASE = os.path.expanduser('~/nour')
CACHE = os.path.join(BASE, 'times.json')
STATE = os.path.join(BASE, '.adhan_state')

PRAYERS = [
    ('Fajr', '\u0627\u0644\u0641\u062c\u0631'),
    ('Dhuhr', '\u0627\u0644\u0638\u0647\u0631'),
    ('Asr', '\u0627\u0644\u0639\u0635\u0631'),
    ('Maghrib', '\u0627\u0644\u0645\u063a\u0631\u0628'),
    ('Isha', '\u0627\u0644\u0639\u0634\u0627\u0621')
]
DEFAULT = {'Fajr':'05:25','Dhuhr':'12:03','Asr':'14:42','Maghrib':'17:06','Isha':'18:27'}

def norm(t):
    h, m = (t or '').split(' ')[0].split(':')[:2]
    return f"{int(h):02d}:{m}"

def get_loc():
    try:
        out = subprocess.check_output(['termux-location','-p','network'], text=True, timeout=20)
        j = json.loads(out)
        return j['latitude'], j['longitude']
    except Exception:
        return 31.2001, 29.9187

def fetch(lat, lon):
    try:
        url = f"https://api.aladhan.com/v1/timings?latitude={lat}&longitude={lon}&method=5"
        with urllib.request.urlopen(url, timeout=20) as r:
            d = json.load(r)
        tm = d['data']['timings']
        return {k: norm(tm[k]) for k, _ in PRAYERS}
    except Exception:
        return None

today = datetime.date.today().isoformat()
cache = {}
if os.path.exists(CACHE):
    try: cache = json.load(open(CACHE))
    except Exception: cache = {}

if cache.get('date') != today or not cache.get('times'):
    lat, lon = get_loc()
    t = fetch(lat, lon) or cache.get('times') or DEFAULT
    cache = {'date': today, 'times': t}
    json.dump(cache, open(CACHE,'w'))

state = {}
if os.path.exists(STATE):
    try: state = json.load(open(STATE))
    except Exception: state = {}

now = datetime.datetime.now()
now_min = now.hour*60 + now.minute

for key, name in PRAYERS:
    tm = cache['times'].get(key)
    if not tm: continue
    h, m = map(int, tm.split(':'))
    target = h*60 + m
    if target <= now_min <= target + 10:
        tag = today + ':' + key
        if state.get('last') == tag: continue
        state['last'] = tag
        json.dump(state, open(STATE,'w'))
        title = '\u0646\u0648\u0631 \u2014 \u0627\u0644\u0623\u0630\u0627\u0646'
        content = '\u062d\u0627\u0646 \u0627\u0644\u0622\u0646 \u0648\u0642\u062a \u0635\u0644\u0627\u0629 ' + name
        subprocess.run([
            'termux-notification',
            '--id', 'adhan',
            '--title', title,
            '--content', content,
            '--priority', 'high',
            '--sound',
            '--vibrate', '500'
        ], check=False)
        subprocess.run(['termux-media-player', 'play', os.path.join(BASE,'adhan.mp3')], check=False)
