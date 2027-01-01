// 毎日の投稿：文の組み立てと、1週間分の産地選び。決めた型に計算の数字を入れるだけで、自由な作文はしない
const N=typeof module!=='undefined'?{...require('./countries.js'),...require('./calc.js'),...require('./compare.js')}:{C,status,r5,utc,word,phase,conf,rng,DAY,cmpLine,few};
// 産地の知らせ [文, この日まで使う, 出典]。期限を過ぎたら出さない
const HOT={
 br:['いつもの10月より早く、9月に花が大きく咲いた年です。','2027-04-30','cnn'],
 et:['今季は雨が少なく実が早く熟しましたが、いちばん標高の高い産地では1月も収穫が続く見込みです。','2027-01-31','reut'],
 vn:['12月の現地報告では、乾いた晴れの日が続き、天日干しの仕上がりも良いとのことです。','2027-01-31','simex'],
 in:['今季は晴れの日が多く、一部の産地でアラビカの収穫がいつもより早く始まりました。','2027-02-28','ind'],
 co:['2026年11月の生産は、前の年の同じ月より13%少なくなりました。','2027-01-31','lafm'],
 pe:['2026年の生産は、季節外れの雨と暑さが見られ、地域によって10〜30%減りました。','2027-03-31','rf'],
 rw:['2026/27年度は、精製の方法も広がっていると、訪れた商社が伝えています。','2027-03-31','ef'],
 bi:['2026/27年度の生産は、前の年度から大きく回復する見込みです。','2027-03-31','ef'],
 ke:['今季の競りは10月に始まり、初回は約1.7万袋が売れました。','2027-01-31','nce']};
const AREA={mx:'la',gt:'la',sv:'la',hn:'la',ni:'la',cr:'la',pa:'la',co:'la',ec:'la',pe:'la',bo:'la',br:'la',cd:'af',rw:'af',bi:'af',et:'af',ke:'af',tz:'af',in:'as',vn:'as',id:'as',pg:'as',jp:'as',cn:'as',la:'as',th:'as',ug:'af',ye:'af',jm:'la',us:'pa'};
const month=t=>new Date(t).getUTCMonth()+1,inW=(w,m)=>w[0]<=w[1]?m>=w[0]&&m<=w[1]:m>=w[0]||m<=w[1];
function season(c,t,I){const i=I[c],w=i&&i.w,m=month(t);if(c=='jp')return{k:'in',s:'沖縄や小笠原などで育つ、国内の産地です。畑の標高は50〜300mほどで、世界の産地の中でいちばん低いあたりです。取引量は沖縄で年に約4トンと、とても貴重です。'};if(N.few(i))return{k:'few',s:'日本に入る量は少ないか、年によって大きく変わる産地です。'};
 if(!w)return{k:'all',s:'日本には、ほぼ一年中入ってきます。'};const r=`${w[0]}〜${w[1]}月ごろ`;
 if(inW(w,m))return m==w[1]?{k:'in',s:`日本に多く入る時期は${r}の予測で、そろそろ終わりです。`}:{k:'in',s:`日本にはいま、多く入る時期です（予測は${r}）。`};
 const d=(w[0]-m+12)%12;return d==1?{k:'soon',s:`来月から、日本に多く入る時期を迎えます（予測は${r}）。`}:{k:'off',s:`日本に多く入るのは、${r}の予測です。`}}
const GROW=['花が咲くころで','小さな実がつき','緑の実が大きくふくらみ','緑の実の中で豆がつまり','緑の実が色づき'];
const amt=v=>v>=97?'ほぼ全部':`約${N.r5(v)}%`;
function dried([,d,s]){if(d<3)return'先に摘んだ実は、まだ乾かしている途中です。';if(s>=97)return'乾燥も終わり、船に積める状態です。';
 if(d>=97)return`乾燥がほぼ終わり、${amt(s)}が船に積めるところまで来ました。`;
 return`乾燥まで済んだのは全体の${amt(d)}、船に積めるのは${s<3?'まだこれからです。':amt(s)+'です。'}`}
function post(c,t,I){const k=N.C[c],s=N.status(k,t),f=N.phase(s),p=N.r5(s.p),z=season(c,t,I);let a,b;
 if(s.k=='h'){a=s.p<3?'収穫が始まったころです。':s.p>=97?'今季の収穫は、ほぼ終わりました。':`${s.small?'小さな収穫の時期':'収穫の時期'}で、約${p}%を摘み終えたころです。`;b=dried(s.proc);if(c=='jp')b=b.replace('船に積める','出荷できる')}
 else{a=s.p<3?`次の花を待つころです。収穫は${month(s.s)}月ごろの見込みです。`:`${GROW[f.i]}、開花から収穫までの約${p}%まで来ました。収穫は${month(s.s)}月ごろの見込みです。`;b=s.after?'前の収穫の豆は、'+dried(s.after):''}
 const h=HOT[c],hot=h&&t<=N.utc(h[1])?h[0]:'',d=new Date(t);
 return{c,t,s,f,season:z,hot,a,b,text:[`**${d.getUTCMonth()+1}月${d.getUTCDate()}日の産地　${k.n}**`,`いま${Object.values(N.C).filter(x=>N.status(x,t).k=='h').length}カ国で収穫期を迎えています。`,a+b,N.cmpLine(c),z.s+hot,`-# 割合は推定（確かさ：${N.conf(s)}）`,`https://baristayuito.github.io/coffee-origin-map/#${c}`].filter(Boolean).join('\n')}}
// 7日分を選ぶ。hist＝{国:最後に出した日}。毎日いちばん点の高い国を取る
function plan(start,I,hist={}){const out=[],last={...hist};
 for(let i=0;i<7;i++){const t=start+i*N.DAY,first=i==0&&!Object.keys(hist).length,prev=out.at(-1);const q=Object.keys(N.C).filter(c=>first?c=='jp':!out.some(o=>o.c==c)).map(c=>{const o=post(c,t,I),ago=last[c]?Math.min(70,(t-N.utc(last[c]))/N.DAY):70;
   let v=ago+(o.hot?6:0)+({in:6,soon:7,all:1,off:0,few:-3}[o.season.k])+(o.s.k=='h'?4:2)+(N.conf(o.s)=='低'?-4:0)+Math.min(4,Math.log10((I[c]||{}).t25||1));
   if(prev){if(AREA[prev.c]==AREA[c])v-=7;if(prev.s.k==o.s.k)v-=3}
   return{...o,v}}).sort((a,b)=>b.v-a.v)[0];out.push(q);last[q.c]=new Date(t).toISOString().slice(0,10)}
 return out}
if(typeof module!=='undefined')module.exports={post,plan,HOT,season};
