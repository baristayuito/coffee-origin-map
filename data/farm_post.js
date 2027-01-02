// 毎日の投稿に添える農園の一言。農園図のデータを決めた型に入れるだけで、自由な作文はしない
const D=require('./farms.json'),PN={w:'水洗式',h:'ハニー',n:'ナチュラル',x:'特殊発酵'};
const slug=(c,n)=>{let h=5381;for(const ch of n)h=(h*33^ch.codePointAt(0))>>>0;return c+'-'+h.toString(36)};   // 農園ごとのリンクの目印
const kind=t=>t.includes('農園')?'農園':t.includes('精製所')?'精製所':'組合';
function text(c,r,m){const ps=m.p?[...m.p].map(p=>PN[p]).join('・'):m.pt||'',same=m.n==m.o||m.n==m.o+'の農園';
 const who=same?'':`${m.role}は${m.o}。`,how=ps&&m.k?`${['','得意な精製','品評会で入賞した精製','扱う精製'][m.k]}は${ps}。`:'';
 const aw=(m.f||[]).map(f=>[f[0],/2026年 ?([^／]*\d+位（[\d.]+点）)/.exec(f[1]||'')]).filter(x=>x[1]).slice(0,2).map(([n,a])=>`2026年の${a[1].includes('品評会')?'':'品評会 '}${a[1]}：${n}`);
 return[`**きょうの${kind(m.t)}　${m.n}**（${r.ja}）`,who+how,m.d||'',...aw,`https://baristayuito.github.io/coffee-origin-map/farms.html#${slug(c,m.n)}`].filter(Boolean).join('\n')}
// used＝{日付:目印}。まだ出していない中で中身の多い農園から。全部出したら、いちばん前に出した農園へ戻る
function pick(c,used={}){const last={};for(const d of Object.keys(used).sort())last[used[d]]=d;
 const a=(D[c]?D[c].regions:[]).flatMap(r=>r.items.map(m=>({id:slug(c,m.n),text:text(c,r,m),v:(m.d?2:0)+(m.p||m.pt?2:0)+(m.f||[]).length*.1})));
 return a.sort((x,y)=>(last[x.id]||'').localeCompare(last[y.id]||'')||y.v-x.v)[0]}
module.exports={pick,slug,text};
