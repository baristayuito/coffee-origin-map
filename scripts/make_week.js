// 7日分の画像と文を作る。使い方: node scripts/make_week.js 2027-01-06 出力先 [履歴.json]
const fs=require('fs'),path=require('path'),http=require('http'),{spawn}=require('child_process'),R=path.join(__dirname,'..'),{plan}=require('../data/post.js');
const[,,start,out,hf]=process.argv,I=JSON.parse(fs.readFileSync(R+'/data/imports.json')).c,hist=hf&&fs.existsSync(hf)?JSON.parse(fs.readFileSync(hf)):{};
const CH=process.env.CHROME||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome'].find(p=>fs.existsSync(p));
const mime={'.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.css':'text/css','.html':'text/html'};
const sv=http.createServer((q,r)=>{const f=path.join(R,path.normalize(decodeURIComponent(q.url.split('?')[0])));if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
// Chromeを1つ開き、表示が終わったのを確かめてから、同じ画面をそのまま撮る
async function browser(){const d=fs.mkdtempSync(require('os').tmpdir()+'/om-'),p=spawn(CH,['--headless=new','--no-sandbox','--hide-scrollbars','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+d,'about:blank']);
 const url=await new Promise((ok,ng)=>{let e='';p.stderr.on('data',x=>{e+=x;const m=e.match(/ws:\/\/\S+/);if(m)ok(m[0])});setTimeout(()=>ng(Error('Chromeが開かない')),20000).unref()});
 const ws=new WebSocket(url),w={};let n=0;await new Promise(ok=>ws.onopen=ok);ws.onmessage=e=>{const m=JSON.parse(e.data);if(w[m.id]){w[m.id](m);delete w[m.id]}};
 const send=(method,params={},sessionId)=>new Promise((ok,ng)=>{const id=++n;w[id]=m=>m.error?ng(Error(method+' '+m.error.message)):ok(m.result);ws.send(JSON.stringify({id,method,params,sessionId}))});
 return{async shot(u,f){const{targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true});
   await send('Emulation.setDeviceMetricsOverride',{width:540,height:540,deviceScaleFactor:2.5,mobile:false},s);await send('Page.navigate',{url:u},s);let r;
   for(let i=0;i<150&&!r;i++){await new Promise(k=>setTimeout(k,200));r=(await send('Runtime.evaluate',{expression:'window.ready'},s)).result.value}
   if(r)fs.writeFileSync(f,Buffer.from((await send('Page.captureScreenshot',{format:'png'},s)).data,'base64'));await send('Target.closeTarget',{targetId});return r||'30秒たっても表示が終わらない'},
  async close(){const gone=new Promise(k=>p.on('close',k));await send('Browser.close').catch(()=>{});await gone;fs.rmSync(d,{recursive:true,force:true})}}}
sv.listen(0,'127.0.0.1',async()=>{fs.mkdirSync(out,{recursive:true});const P=sv.address().port,B=await browser(),week=[];
 for(const o of plan(Date.parse(start+'T00:00:00Z'),I,hist)){const d=new Date(o.t).toISOString().slice(0,10),f=`${d}_${o.c}.png`,t=await B.shot(`http://127.0.0.1:${P}/post.html?d=${d}&c=${o.c}`,path.join(out,f));
  const bad=[t!='OK'&&'画像の点検：'+t,/undefined|NaN|null/.test(o.text)&&'文に欠け'].filter(Boolean);week.push({date:d,c:o.c,image:f,text:o.text,bad})}
 await B.close();
 if(new Set(week.map(w=>w.c)).size!=7)week[0].bad.push('国が重なっている');fs.writeFileSync(path.join(out,'week.json'),JSON.stringify(week,null,1));for(const w of week)console.log(w.date,w.c,w.bad.length?w.bad.join('／'):'OK');sv.close();process.exit(week.some(w=>w.bad.length)?1:0)});
