// 日本（沖縄など）をものさしにした比べ方。文は型に数字を入れて作る
const M=typeof module!=='undefined'?{...require('./countries.js'),...require('./calc.js'),...require('./origin.js')}:{C,O,spans,SRC};
const MT=[[599,'高尾山'],[877,'筑波山'],[1377,'伊吹山'],[1729,'鳥取の大山'],[2017,'雲取山'],[2171,'草津の本白根山'],[2486,'男体山']]; // 国土地理院の標高
const near=m=>{const q=MT.slice().sort((a,b)=>Math.abs(a[0]-m)-Math.abs(b[0]-m))[0];return Math.abs(q[0]-m)<=130?q:null};
const fm=n=>n.toLocaleString('ja-JP');
const mons=c=>{const o=new Set;for(const h of M.C[c].h){if(h[2])continue;const[a,b]=M.spans(h,Date.UTC(2027,6,1))[2];for(let t=a+3*864e5;t<=b-3*864e5;t+=5*864e5)o.add(new Date(t).getUTCMonth()+1)}return o};
const runs=s=>{const a=[...s];if(!a.length)return'';const st=a.filter(m=>!s.has((m+10)%12+1));return st.length?st.map(m=>{let e=m;while(s.has(e%12+1))e=e%12+1;return m==e?`${m}月`:`${m}〜${e}月`}).join('と'):'一年中'};
const times=r=>{const k=10**(Math.floor(Math.log10(r))-1);r=Math.round(r/k)*k;return r>=1e4?`${fm(r/1e4)}万倍`:`${fm(r)}倍`};
const base=v=>v.replace(/^(レッド|イエロー)(?=ブルボン)/,'');
function cmp(c){const a=M.O[c],j=M.O.jp,R=[],lo=a.e[0],hi=a.e[1],t=near(hi);
 let d,s=0;if(lo>j.e[1])d=`いちばん低い畑でも、日本のいちばん高い畑より${fm(lo-j.e[1])}m高い。`;else{s=1;d='低い所の畑は、日本と同じくらいの高さ。'}
 if(t)d+=`高い所の畑は、${t[1]}（${fm(t[0])}m）くらいの高さにある。`;R.push({k:'畑の標高',a:`${fm(lo)}〜${fm(hi)}m`,j:`${j.e[0]}〜${j.e[1]}m`,d,s,src:a.es});
 const la=Math.abs(a.lat),dl=j.lat-la;R.push({k:'赤道からの離れ方',a:`${a.lat<0?'南緯':'北緯'}${la.toFixed(0)}度`,j:`北緯${j.lat.toFixed(0)}度`,s:dl<8,d:dl<8?'日本に近い緯度。赤道からやや離れた、産地としては端のほう。':la<10?'赤道のすぐ近く。日本は、産地の中ではかなり北にある。':'日本より赤道に近い。'});
 const x=mons(c),y=mons('jp'),z=new Set([...x].filter(m=>y.has(m)));R.push({k:'収穫の月',a:runs(x),j:runs(y),s:z.size>=3,d:z.size>=3?`${runs(z)}は、日本でも同じころに摘んでいる。`:z.size?`重なるのは${runs(z)}だけ。`:'日本とは重ならない。',src:M.C[c].hs});
 const sv=a.v.filter(v=>j.v.some(w=>base(w)==base(v))).map(base);R.push({k:'品種',a:a.v.join('、')+(a.vn?`（${a.vn}）`:''),j:j.v.join('、'),s:sv.length>0,d:sv.length?`${[...new Set(sv)].join('と')}は、日本の畑にもある${sv[0]=='ブルボン'?'系統':'品種'}。`:a.rob?'中心はロブスタ。日本で育てているのは、ほぼアラビカ。':'日本の主な品種とは重ならない。',src:a.vs});
 R.push({k:'精製',a:a.p,j:j.p,s:0,n:1,d:a.pd,src:a.ps});
 if(a.t)R.push({k:'1年の生産量',a:`約${a.t>=1e4?fm(Math.round(a.t/1e4*10)/10)+'万':fm(Math.round(a.t/100)*100)}トン`,j:'約4トン（沖縄）',s:0,d:`沖縄の約${times(a.t/4)}。`,src:a.ts||'fao'});
 return R}
// 投稿に添える1行。高さのちがいと、似ている所を1つ
function cmpLine(c){const a=M.O[c];if(c=='jp')return'';const r=cmp(c),e=r[0],q=r.slice(1,4).filter(x=>x.s),t=near(a.e[1]);
 const h=a.e[0]>M.O.jp.e[1]?`畑の標高は${e.a}で、日本の畑（${e.j}）より${a.e[0]-M.O.jp.e[1]>=300?'ずっと':''}高い所です。`:`畑の標高は${e.a}で、低い所は日本の畑（${e.j}）と同じくらいです。`;
 const s=q.find(x=>x.k=='品種')||q.find(x=>x.k=='収穫の月')||q[0];
 return h+(s?(s.k=='品種'?s.d.replace('。','です。').replace('ある','ある'):s.k=='収穫の月'?s.d.replace('いる。','います。'):'赤道からの離れ方は、日本に近い産地です。'):'')}
if(typeof module!=='undefined')module.exports={cmp,cmpLine,mons,runs,MT};
