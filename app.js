const $=s=>document.querySelector(s),P=$('#panel'),qd=new URLSearchParams(location.search).get('d');
const TZ={mx:'America/Mexico_City',gt:'America/Guatemala',sv:'America/El_Salvador',hn:'America/Tegucigalpa',ni:'America/Managua',cr:'America/Costa_Rica',pa:'America/Panama',co:'America/Bogota',ec:'America/Guayaquil',pe:'America/Lima',bo:'America/La_Paz',br:'America/Sao_Paulo',cd:'Africa/Lubumbashi',rw:'Africa/Kigali',bi:'Africa/Bujumbura',et:'Africa/Addis_Ababa',ke:'Africa/Nairobi',tz:'Africa/Dar_es_Salaam',in:'Asia/Kolkata',vn:'Asia/Ho_Chi_Minh',id:'Asia/Jakarta',pg:'Pacific/Port_Moresby'};
const today=()=>utc(qd||new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date()));
const md=t=>{const d=new Date(t);return`${d.getUTCMonth()+1}月${d.getUTCDate()}日`},mon=t=>new Date(t).getUTCMonth()+1,ymd=s=>`${+s.slice(4,6)}月${+s.slice(6)}日`;
const hm=z=>new Intl.DateTimeFormat('ja-JP',{timeZone:z,hour:'numeric',minute:'2-digit',hourCycle:'h23'}).format(new Date());
let T=today(),W={},I={},cur=null,loc=false;const ST={};
const calc=()=>{T=today();for(const c in C)ST[c]=status(C[c],T)};calc();
const src=k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`,flag=c=>`<img class="fl" src="flags/${c}.svg" alt="">`;
const day=c=>isDay(POS[c][0],POS[c][1],sun(Date.now())),word=s=>s.k=='h'?(s.p<3?'始まり':s.p>=97?'ほぼ終わり':''):(s.p<3?'開花待ち':'');
function head(){const d=new Date(T),k=Object.keys(C),h=k.filter(c=>ST[c].k=='h').length;$('#date').textContent=`日本時間 ${md(T)}（${'日月火水木金土'[d.getUTCDay()]}）`;$('#time').textContent=hm('Asia/Tokyo');$('#now').innerHTML=`いま<b>${h}</b>の国で摘まれ、<b>${k.length-h}</b>の国で育っています。<br class="wd">どれも、いつか飲む1杯になります。`}
const rule=s=>{const c=s.k=='h'?'#b8402c':'#7f9f45';return`<svg class="rl" viewBox="0 0 200 9" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8.500H200" stroke="#1c2a30" stroke-width=".7" vector-effect="non-scaling-stroke"/>${d3.range(21).map(i=>`<path d="M${i*10} ${i%5?6:3}V8.500" stroke="#1c2a30" stroke-width=".7" vector-effect="non-scaling-stroke"/>`).join('')}<rect x="0" y="4.500" width="${s.p*2}" height="4" fill="${c}"/></svg>`};
const row=c=>{const s=ST[c],w=word(s);return`<li><button data-c="${c}">${flag(c)}<span><strong>${C[c].n}</strong><small>${sky(day(c))}現地 ${hm(TZ[c])}${s.small?'　小さな収穫':''}</small></span><span class="pv ${w?'w':''}">${w||`<b>${r5(s.p)}</b><i>%</i>`}</span>${rule(s)}</button></li>`};
function list(){cur=SEL=null;loc=false;const g=k=>Object.keys(C).filter(c=>ST[c].k==k).sort((a,b)=>ST[b].p-ST[a].p),h=g('h'),w=g('g');
 P.innerHTML=`${h.length?`<h2>摘み取りの進み具合</h2><ul>${h.map(row).join('')}</ul>`:''}${w.length?`<h2>次の収穫までの育ち具合</h2><ul>${w.map(row).join('')}</ul>`:''}
 <div class="about"><h2>この図の見かた</h2>
 <p>％は、計算で出した<b>推定</b>です。産地の全部の木を毎日見ているわけではありません。</p>
 <p>育ち具合の％は、開花から収穫の始まりまでを100として、今日がどこかを表します。摘み取りの％は、例年の収穫期間から計算し、現地の報告がある国はその数字に合わせています。</p>
 <p>摘み取りの計算を、ブラジル・ベトナム・中米で報告された実績10件と比べると、ずれは平均15ポイント、いちばん大きくて27ポイントでした。育ち具合の計算は、まだ実績と比べられていません。</p>
 <p>日本に入る時期は、2021〜2025年の輸入量から出した<b>予測</b>です。通関した月の話で、店に並ぶ日や、新豆かどうかは分かりません。</p>
 <p>昼と夜の影と現地の時刻は、いまこの瞬間のものです。</p>
 <p class="nt">収穫の時期：${src('merc')}、${src('naeb')}<br>天気：NASA POWER（実績）、MET Norway（予報・CC BY 4.0）<br>輸入量：財務省貿易統計（品目0901.11-000）を加工<br>地図：Natural Earth　国旗：flag-icons<br>ウガンダなど、収穫時期の出典がそろっていない国は載せていません。</p></div>`}
const SAY=['花が咲き、実がつくのを待つころです。','花のあとに、小さな実がついたころです。','緑の実が、少しずつ大きくなっています。','実の中で、豆がふくらみ、かたくなっています。','緑の実が色づき、収穫が近づいています。'];
const three=(p,lb)=>`<div class="st three" style="grid-template-columns:repeat(3,1fr)">${p.map((v,i)=>`<div>${art(5+i)}<b class="${v>=97&&!loc?'j':''}">${v>=97?(loc?'~100<i>%</i>':'ほぼ全部'):`${r5(v)}<i>%</i>`}</b><span ${loc?'data-loc':''}>${lb[i]}</span></div>`).join('')}</div>`;
function show(c){cur=SEL=c;const k=C[c],s=ST[c],l=L[k.lang],w=W[c]||{},im=I[c],p=r5(s.p),wd=word(s);
 const lab=s.k=='h'?(s.small?'小さな収穫':'摘み取り'):'育ち具合',est=!k.f,dl=dial(k,s,im,T,loc?'':lab,wd&&!loc?wd:p);
 const dk=loc?'':`<p class="dk">${k.f?'<span><i style="background:#fffdf7;border:1px solid #1c2a30"></i>開花</span>':''}<span><i style="background:#7f9f45"></i>実が育つ${est?'（逆算）':''}</span><span><i style="background:#b8402c"></i>収穫</span><span><i style="background:${im&&im.w?'#1f4354':'#6f8994'}"></i>日本に入る量${im&&im.w?'（濃い＝多い時期）':''}</span></p>`;
 let b='';
 if(loc)b+=`<p class="say" data-loc lang="${l.t}">${(s.k=='h'?l.harv:l.grow).replace('{p}',p)}</p>${s.k=='h'?three(s.proc,l.b):''}<p class="nt"><span lang="${l.t}">${l.est}</span>　${l.j}の文はAIによる訳で、話せる人の確認はまだです。</p>`;
 else if(s.k=='h')b+=`<p class="say">${wd=='始まり'?'収穫が始まったころです。':wd?'今季の収穫は、ほぼ終わりました。':`約${p}%を摘み終え、${s.proc[2]<3?'先に摘んだ実を乾かしています。':'先に摘んだ豆は、船に積めるころです。'}`}</p>${three(s.proc,ST_P)}<p class="nt">${s.basis=='obs'?`${src(k.obs.s)}の報告（${k.obs.asof}時点）に合わせ、その後は完了予定日まで均等に進むとした推定です。`:`例年の収穫期間（${md(s.s)}〜${md(s.e)}ごろ）からの推定です。15ポイントほどずれることがあります。`}乾燥は2週間、豆を休ませる期間は約45日として計算しています。</p>`;
 else{const i=s.p<8?0:s.p<25?1:s.p<50?2:s.p<80?3:4;b+=`<p class="say">${s.p<3?'次の花が咲くのを待つころです。':SAY[i]}</p><div class="st" style="grid-template-columns:repeat(5,1fr)">${ST_N.map((n,j)=>`<div class="${j==i?'on':'off'}">${art(j)}${n}</div>`).join('')}</div>
  <p class="nt">開花から収穫の始まりまでの約${p}%（幅 ${r5(s.lo)}〜${r5(s.hi)}%）。収穫は${mon(s.s)}月ごろからの見込みです。${s.basis=='back'?`開花の時期の出典が見つかっていないため、実が熟すまで${(k.back||[6,8]).join('〜')}か月として逆算した、粗い推定です。`:s.basis=='near'?`となりの${k.near}の開花時期（${src(k.fs)}）から計算しました。`:`開花の時期は${src(k.fs)}から。`}</p>`;
  if(s.after)b+=`<section><h3>前の収穫の豆</h3>${three(s.after,ST_P)}</section>`}
 if(!loc&&k.note)b+=`<p class="nt">${k.note}</p>`;
 if(im&&!loc){const m=new Date(T).getUTCMonth()+1,wi=im.w,inn=wi&&(wi[0]<=wi[1]?m>=wi[0]&&m<=wi[1]:m>=wi[0]||m<=wi[1]),few=im.t25<100||c=='cd'||c=='bo';
  b+=`<section><h3>日本での旬</h3><p>${few?`日本に入る量が年${im.t25}トン（2025年）と少なく、時期の予測は出していません。`:!wi?'日本には、ほぼ一年中入ってきます。':inn?`<b>いま、日本に多く入る時期です。</b>${wi[0]}〜${wi[1]}月ごろに集まります（予測）。`:`日本に多く入るのは、<b>${wi[0]}〜${wi[1]}月ごろ</b>の予測です。`}</p><p class="nt">上の図の内側の棒が、月ごとの輸入量の割合です（2021〜2025年の平均）。2025年は${im.t25.toLocaleString()}トン。財務省貿易統計を加工。</p></section>`}
 if(!loc&&k.news)b+=`<section><h3>今季の話題</h3><p>${k.news[0]}</p><p class="nt">${k.news.slice(1).map(src).join('、')}</p></section>`;
 const o=w.obs,f=w.fc;
 b+=loc?(o?`<section><p data-loc lang="${l.t}">${l.rain.replace('{x}',Math.round(o.rain))}</p></section>`:''):`<section><h3>産地の天気</h3><div class="wx"><p>${o?`${ymd(o.from)}〜${ymd(o.to)}の実績<span>雨 <b>${Math.round(o.rain)}</b> mm</span><span>平均 <b>${Math.round(o.temp)}</b> ℃</span>`:'実績は未計測です。'}</p><p>${f?`${md(Date.parse(f.issued)+324e5)}から5日間の予報<span>雨 <b>${Math.round(f.rain)}</b> mm</span><span><b>${f.min}〜${f.max}</b> ℃</span>`:'予報は取れていません。'}</p></div><p class="nt">${k.p}付近の1地点。実績はNASA POWER、予報はMET Norway。</p></section><p class="nt">収穫の時期：${src(k.hs)}</p>`;
 P.innerHTML=`<div class="bar"><button data-back>すべての産地</button><button class="lg" data-lang lang="${loc?'ja':l.t}" aria-label="${loc?'日本語に戻す':l.j+'に切り替える'}">${loc?'日本語':l.a}</button></div>
 <div class="det"><div><div class="name">${flag(c)}<div><h2 ${loc?`data-loc lang="${l.t}"`:''}>${loc?k.ln:k.n}</h2><p>${loc?`${k.n}（${l.j}）`:k.p}　${sky(day(c))} 現地 ${hm(TZ[c])}</p></div></div>${dl}${dk}</div><div>${b}</div></div>`}
const ready=()=>!!G;
function go(c,push=true){if(push){const h=c?'#'+c:'';if(location.hash!=h)history.pushState(null,'',h||location.pathname+location.search)}loc=false;c?show(c):list();if(ready())c?focusC(c):region('w');const y=PL.getBoundingClientRect().top;if(y<-20||c&&y<0)scrollBy({top:y-10})}
onPick=c=>go(c);
P.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c)go(b.dataset.c);else if('back'in b.dataset)go();else{loc=!loc;show(cur)}});
const fromHash=()=>{const c=location.hash.slice(1);go(C[c]?c:null,false)};addEventListener('popstate',fromHash);
(async()=>{head();const[a,b]=await Promise.all(['data/imports.json','data/weather.json'].map(u=>fetch(u,{cache:'no-cache'}).then(r=>r.json()).catch(()=>({c:{}}))));I=a.c;W=b.c;
 const h=location.hash.slice(1);C[h]?show(h):list();
 try{await mapInit();cur?focusC(cur,0):region('w',0);document.fonts&&document.fonts.ready.then(()=>setTimeout(full,50))}catch(e){console.error(e);PL.style.display='none'}
 window.done=1;setInterval(()=>{const t=T;calc();head();if(G){dusk(Date.now());full()}if(t!=T)cur?show(cur):list()},60000)})();
