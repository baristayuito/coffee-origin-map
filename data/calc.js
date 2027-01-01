// 進み具合の計算。日付は日本時間の「今日」
const DAY=864e5, utc=s=>Date.parse(s+'T00:00:00Z');
const S3=u=>{u=Math.max(0,Math.min(1,u));return 3*u*u-2*u*u*u};          // 始まりと終わりがゆるやかな曲線
function spans([a,b],t){                                                // 今日の前後にある期間を年つきで返す
 const y=new Date(t).getUTCFullYear(),o=[];
 for(let k=y-2;k<=y+1;k++){const s=utc(`${k}-${a}`),e=utc(`${b<a?k+1:k}-${b}`);o.push([s,e])}return o}
function picked(c,s,e,t){
 const o=c.obs; if(o){const q=o.pts.map(([d,v])=>[utc(d),v]);
  if(q[0][0]>=s&&q.at(-1)[0]<=e&&t>=q[0][0]){for(let i=1;i<q.length;i++)if(t<=q[i][0]){const[a,v]=q[i-1],[b,w]=q[i];return v+(w-v)*(t-a)/(b-a)}return 100}}
 return 100*S3((t-s)/(e-s))}
function status(c,t){
 const all=c.h.flatMap(h=>spans(h,t).map(([s,e])=>({s,e,small:!!h[2]})));
 const last=all.filter(x=>!x.small&&x.s<=t).sort((a,b)=>b.s-a.s)[0];
 const proc=x=>[picked(c,x.s,x.e,t),picked(c,x.s,x.e,t-14*DAY),picked(c,x.s,x.e,t-59*DAY)].map(v=>Math.round(v));
 const now=all.filter(x=>x.s<=t&&t<=x.e).sort((a,b)=>a.small-b.small)[0];
 if(now)return{k:'h',p:proc(now)[0],proc:proc(now),small:now.small,s:now.s,e:now.e,basis:c.obs&&!now.small&&t>=utc(c.obs.pts[0][0])&&now.e>=utc(c.obs.pts.at(-1)[0])&&now.s<=utc(c.obs.pts[0][0])?'obs':'cal'};
 const next=all.filter(x=>!x.small&&x.s>t).sort((a,b)=>a.s-b.s)[0];
 let f1,f2,basis;
 if(c.f){const f=spans(c.f,t).filter(x=>x[1]<next.s&&next.s-x[0]<400*DAY).at(-1);[f1,f2]=f;basis=c.near?'near':c.fw?'start':'flower'}
 else{const k=c.back||[6,8];f1=next.s-k[1]*30.4*DAY;f2=next.s-k[0]*30.4*DAY;basis='back'}
 const g=f=>Math.max(0,Math.min(100,100*(t-f)/(next.s-f))),p=g((f1+f2)/2);
 const pr=last&&proc(last);
 return{k:'g',p:Math.round(p),lo:Math.round(g(f2)),hi:Math.round(g(f1)),s:next.s,e:next.e,f1,f2,basis,bloom:t<(f1+f2)/2,after:pr&&pr[2]<97?pr:null}}
const few=(i)=>!i||i.t25<80||!!i.few;
const r5=v=>Math.round(v/5)*5;
const word=s=>s.k=='h'?(s.p<3?'始まり':s.p>=97?'ほぼ終わり':''):(s.p<3?'開花待ち':'');
// 段階：開花から240日で収穫とした論文の日数（56・126・196日）を割合に直したもの
const PH=[[.03,'開花','60〜69'],[56/240,'小さな実','70〜71'],[126/240,'実がふくらむ','73〜75'],[196/240,'豆がつまる','77〜79'],[1.01,'色づく','81〜85']];
const phase=s=>s.k=='h'?{n:s.small?'小さな収穫':'収穫',b:'88',i:5}:s.p<3?{n:'開花の前後',b:'51〜69',i:0}:(i=>({n:PH[i][1],b:PH[i][2],i}))(PH.findIndex(p=>s.p/100<p[0]));
const conf=s=>s.basis=='obs'?'高':s.basis=='cal'||s.basis=='flower'?'中':'低';
const rng=s=>s.k=='h'?(s.basis=='obs'?[s.p,s.p]:[Math.max(0,s.p-15),Math.min(100,s.p+15)]):[s.lo,s.hi];
if(typeof module!=='undefined')module.exports={status,spans,picked,r5,utc,S3,word,phase,conf,rng,DAY,few};
