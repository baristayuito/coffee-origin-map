"""産地の天気を取り直して data/weather.json に書く（標準ライブラリだけで動く）"""
import json,pathlib,urllib.request,datetime as D,concurrent.futures as F
ROOT=pathlib.Path(__file__).resolve().parent.parent
UA={'User-Agent':'coffee-origin-map/1.0 github.com/baristayuito/coffee-origin-map'}
P=json.loads((ROOT/'data/points.json').read_text())
def get(u):
    for i in range(2):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        except Exception:
            if i: raise
def one(c):
    la,lo=P[c]; o={}; t=D.datetime.now(D.timezone.utc).date()
    try:
        q=get(f'https://power.larc.nasa.gov/api/temporal/daily/point?parameters=PRECTOTCORR,T2M&community=AG&longitude={lo}&latitude={la}&start={t-D.timedelta(20):%Y%m%d}&end={t:%Y%m%d}&format=JSON')['properties']['parameter']
        d=[k for k in sorted(q['PRECTOTCORR']) if q['PRECTOTCORR'][k]>=0 and q['T2M'][k]>-90][-7:]
        if len(d)==7: o['obs']={'from':d[0],'to':d[-1],'rain':round(sum(q['PRECTOTCORR'][k] for k in d),1),'temp':round(sum(q['T2M'][k] for k in d)/7,1)}
    except Exception as e: o['obs_error']=type(e).__name__
    try:
        p=get(f'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat={la}&lon={lo}')['properties']; end=None; r=0; T=[]; t0=None
        for x in p['timeseries']:
            a=D.datetime.fromisoformat(x['time'].replace('Z','+00:00')); t0=t0 or a
            if a>=t0+D.timedelta(days=5): break
            T.append(x['data']['instant']['details']['air_temperature'])
            if end and a<end: continue
            for k,h in (('next_1_hours',1),('next_6_hours',6)):
                if k in x['data']: r+=x['data'][k]['details']['precipitation_amount']; end=a+D.timedelta(hours=h); break
        o['fc']={'issued':p['meta']['updated_at'],'rain':round(r,1),'min':round(min(T)),'max':round(max(T))}
    except Exception as e: o['fc_error']=type(e).__name__
    return c,o
with F.ThreadPoolExecutor(5) as ex: R=dict(ex.map(one,P))
f=ROOT/'data/weather.json'; old=json.loads(f.read_text())['c'] if f.exists() else {}
for c,o in R.items():                       # 取れなかった分は前回の値を残す（日付で古さが分かる）
    for k in ('obs','fc'):
        if k not in o and k in old.get(c,{}): o[k]=old[c][k]
bad=[c for c,o in R.items() if 'obs_error' in o or 'fc_error' in o]
f.write_text(json.dumps({'updated':D.datetime.now(D.timezone.utc).isoformat(timespec='minutes'),'c':R},ensure_ascii=False,indent=0))
print('取れなかった国:',bad or 'なし')
if len(bad)>len(P)//2: raise SystemExit('半分以上の国で天気が取れませんでした')
