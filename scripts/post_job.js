// 毎日の投稿の係。使い方: node scripts/post_job.js make|daily|test 置き場
//   make  … 次の水曜からの7日分を作って置く（火曜23:59。できていれば何もしない）
//   daily … 今日の分を「ソーシャル」へ送る（送った日は sent.json に残し、2回送らない）
//   test  … 置いてある最初の1件を、運営のチャンネルへ送る
//   notice… data/notice.json のお知らせを「ソーシャル」へ1回だけ送る（人が頼んだ時だけ、手で動かす）
// 変数 FARM が 1 の時だけ、その日の国の農園を1つ添える（出した農園は farm_sent.json に残す）
// 鍵は環境変数だけで受け取り、表示しない。LIVE が 1 の時だけ本番へ送る
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process'),{HOT}=require('../data/post.js'),{C}=require('../data/countries.js'),{pick}=require('../data/farm_post.js');
const DAY=864e5,iso=t=>new Date(t).toISOString().slice(0,10),E=process.env,jst=()=>(E.NOW?Date.parse(E.NOW):Date.now())+9*36e5;
const read=(f,d)=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):d,write=(f,o)=>fs.writeFileSync(f,JSON.stringify(o,null,1)+'\n');
const wed=()=>{const t=jst();return iso(t+((3-new Date(t).getUTCDay()+7)%7)*DAY)};   // 水曜の夜中にずれ込んだら、その日から
function build(dir,start){const W=dir+'/week.json',old=read(W,[]),today=iso(jst()),sent=read(dir+'/sent.json',{}),h=dir+'/.hist.json',tmp=dir+'/.new',hist={};
 for(const d of Object.keys(sent).sort())hist[sent[d]]=d;for(const w of old)if(w.date>=today&&w.date<start)hist[w.c]=w.date;write(h,hist);let ok=false;
 for(let i=0;i<3&&!ok;i++){fs.rmSync(tmp,{recursive:true,force:true});const r=spawnSync(process.execPath,[path.join(__dirname,'make_week.js'),start,tmp,h],{stdio:'inherit',timeout:12e4,env:{PATH:E.PATH,HOME:E.HOME,CHROME:E.CHROME||''}});ok=r.status===0}
 fs.rmSync(h,{force:true});if(!ok){fs.rmSync(tmp,{recursive:true,force:true});throw Error('画像と文の点検に3回とも通らなかった')}
 const add=read(tmp+'/week.json'),end=add.at(-1).date,all=[...old.filter(w=>w.date>=today&&(w.date<start||w.date>end)),...add].sort((a,b)=>a.date<b.date?-1:1);
 for(const w of add){w.made=iso(jst());fs.copyFileSync(path.join(tmp,w.image),path.join(dir,w.image))}fs.rmSync(tmp,{recursive:true,force:true});
 for(const f of fs.readdirSync(dir))if(/^\d{4}-.*\.png$/.test(f)&&!all.some(w=>w.image==f))fs.unlinkSync(path.join(dir,f));write(W,all);return add}
async function send(key,text,files=[]){const u=E[key]||'';if(!(E.ALLOW_HOOK?u.startsWith(E.ALLOW_HOOK):/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(u)))throw Error(key+' が入っていないか、形が違う');
 for(let i=0;i<4;i++){const b=new FormData();b.append('payload_json',JSON.stringify({content:text,flags:4,allowed_mentions:{parse:[]}}));files.forEach((f,n)=>b.append(`files[${n}]`,new Blob([fs.readFileSync(f)],{type:'image/png'}),path.basename(f)));
  let r;try{r=await fetch(u+'?wait=true',{method:'POST',body:b,signal:AbortSignal.timeout(6e4)})}catch{throw Error(key+' へつながらなかった')}
  if(r.ok)return;if(r.status!=429)throw Error(`${key} への送信が断られた（${r.status}）`);await new Promise(k=>setTimeout(k,1000*Math.min(60,+r.headers.get('retry-after')||2)))}throw Error(key+' が混み合っている')}
// 2つの送り先が、決めたチャンネル（番号の下4けた）を向いているかを、送る前に確かめる
async function check(){let bad='';for(const[k,n,z]of[['WEBHOOK_UNEI','運営','8285'],['WEBHOOK_SOCIAL','ソーシャル','2784']]){let c='';try{const r=await fetch(E[k],{signal:AbortSignal.timeout(3e4)});if(r.ok)c=String((await r.json()).channel_id||'')}catch{}const ok=c.endsWith(z)&&c.length>9;console.log(`${n}：${ok?'正しいチャンネル':c?'別のチャンネルを向いている':'確かめられない'}`);if(!ok)bad+=n+' '}if(bad)throw Error('送り先がちがう：'+bad)}
// 農園の部分が失敗しても、毎朝の投稿は止めない
const farm=(c,used)=>{try{return pick(c,used)}catch(e){console.log('農園を選べなかった：'+e.message)}};
const unei=async(t,f)=>{if(!E.WEBHOOK_UNEI)return console.log('運営への知らせ先が未設定');try{await send('WEBHOOK_UNEI',t,f)}catch(e){console.log('運営へ知らせられなかった：'+e.message)}};
async function run(mode,dir){
 if(mode=='make'){const s=wed();const W=read(dir+'/week.json',[]);if([0,1,2,3,4,5,6].every(i=>W.some(w=>w.date==iso(Date.parse(s)+i*DAY)&&w.made>=iso(Date.parse(s)-DAY))))return console.log(s+' からの分はできている');const a=build(dir,s),n=Object.values(HOT).filter(h=>h[1]>=s).length;
  return unei(`**産地観測図　1週間分ができました**\n${a.map(w=>`${+w.date.slice(5,7)}/${+w.date.slice(8)}　${C[w.c].n}`).join('\n')}\n直したい日がなければ、そのままで大丈夫です。\n-# 使える「産地の知らせ」は残り${n}件`,a.map(w=>path.join(dir,w.image)))}
 const today=iso(jst());
 if(mode=='test'){if(!E.ALLOW_HOOK)await check();const w=read(dir+'/week.json',[])[0];if(!w)throw Error('まだ1週間分ができていない');const f=farm(w.c,read(dir+'/farm_sent.json',{}));return send('WEBHOOK_UNEI','【テスト送信】\n'+w.text+(f?'\n\n'+f.text:''),[path.join(dir,w.image)])}
 if(mode=='notice'){const o=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/notice.json'))),G=dir+'/notice_sent.json',g=read(G,{});if(g[o.id])return console.log('このお知らせは送ってある');await check();await send('WEBHOOK_SOCIAL',o.text);g[o.id]=today;write(G,g);return console.log('お知らせを送った')}
 if(mode!='daily')throw Error('使い方が違う');
 const S=dir+'/sent.json',sent=read(S,{});if(sent[today])return console.log(today+' は送ってある');if(E.LIVE!='1')return console.log('本番のスイッチが入っていないので送らない');if(E.FROM&&today<E.FROM)return console.log(E.FROM+' から始める');
 let w=read(dir+'/week.json',[]).find(w=>w.date==today);if(!w){build(dir,today);w=read(dir+'/week.json').find(w=>w.date==today)}
 const F=dir+'/farm_sent.json',used=read(F,{}),f=E.FARM=='1'&&farm(w.c,used);await send('WEBHOOK_SOCIAL',w.text+(f?'\n\n'+f.text:''),[path.join(dir,w.image)]);sent[today]=w.c;write(S,sent);if(f){used[today]=f.id;write(F,used)}console.log(today+' '+w.c+' を送った')}
const[,,mode,dir]=process.argv;run(mode,dir).catch(async e=>{console.log('失敗：'+e.message);
 if(mode!='test'&&(mode=='make'||new Date(jst()).getUTCHours()>=8))await unei(mode=='make'?`産地観測図：1週間分が作れませんでした（${e.message}）。あとでもう一度試します。`:`産地観測図：今日の分をまだ送れていません（${e.message}）。`);process.exitCode=1});
