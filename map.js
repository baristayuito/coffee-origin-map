// 海図ふうの地図（メルカトル図法・日本が中央）
const PL=document.querySelector('#plate'),cv=document.querySelector('#cv'),cx=cv.getContext('2d'),TG=document.querySelector('#tags'),LD=document.querySelector('#lead');
const NM={Mexico:'mx',Guatemala:'gt','El Salvador':'sv','Costa Rica':'cr',Panama:'pa',Ecuador:'ec',Peru:'pe',Bolivia:'bo',Honduras:'hn',Nicaragua:'ni',Colombia:'co',Brazil:'br','Dem. Rep. Congo':'cd',Rwanda:'rw',Burundi:'bi',Ethiopia:'et',Kenya:'ke',Tanzania:'tz',India:'in',Vietnam:'vn',Indonesia:'id','Papua New Guinea':'pg'};
const PR=d3.geoMercator().rotate([-163,0]).scale(1000/(2*Math.PI)).translate([500,500]).precision(.3); // 1周=1000
const X=lo=>PR([lo,0])[0],Y=la=>PR([163,la])[1];
const REG={w:[-12,58,-31,-36],af:[8,24,54,-16],as:[66,30,156,-16],la:[-108,24,-34,-26]}; // 西,北,東,南
let G=null,VW,VH,DP,K=d3.zoomIdentity,snap=null,HIT=[],night=[],onPick=()=>{},SEL=null,REGN='w';
const zm=d3.zoom().filter(e=>!e.button&&(e.type!='wheel'||e.ctrlKey||e.metaKey)).scaleExtent([.2,40]).on('start',()=>PL.classList.add('mv')).on('zoom',e=>{K=e.transform;quick();clearTimeout(zm.t);zm.t=setTimeout(full,90)}).on('end',()=>{clearTimeout(zm.t);zm.t=setTimeout(full,30)});
function pat(h){const c=document.createElement('canvas'),s=6*DP;c.width=c.height=s;const x=c.getContext('2d');x.fillStyle=h?'#b8402c':'#a9bf78';x.fillRect(0,0,s,s);
 if(h){x.strokeStyle='#dd9382';x.lineWidth=.9*DP;x.beginPath();for(const k of[-s,0,s]){x.moveTo(k,s);x.lineTo(k+s,0)}x.stroke()}else{x.fillStyle='#4f6b22';for(const[a,b]of[[.25,.25],[.75,.75]]){x.beginPath();x.arc(a*s,b*s,.75*DP,0,7);x.fill()}}return cx.createPattern(c,'repeat')}
function size(){VW=PL.clientWidth;VH=PL.clientHeight;DP=Math.min(3,devicePixelRatio||1);cv.width=VW*DP;cv.height=VH*DP;if(G){G.h=pat(1);G.g=pat(0)}
 const k=Math.max(VW/1000,VH/(Y(-58)-Y(79)));zm.extent([[0,0],[VW,VH]]).scaleExtent([k,40]).translateExtent([[0,Y(79)],[1000,Y(-58)]])}
function quick(){if(!snap)return;cx.setTransform(1,0,0,1,0,0);const r=K.k/snap.k.k;cx.fillStyle='#dbe3dd';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(snap.c,(K.x-snap.k.x*r)*DP,(K.y-snap.k.y*r)*DP,cv.width*r,cv.height*r);neat()}
function full(){if(!G)return;const k=K.k,p=1/k,T=()=>cx.setTransform(DP*k,0,0,DP*k,DP*K.x,DP*K.y);cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#dbe3dd';cx.fillRect(0,0,cv.width,cv.height);T();cx.lineJoin='round';
 cx.fillStyle='#e4e9de';cx.fillRect(-1000,Y(25),3000,Y(-25)-Y(25)); // コーヒーベルト
 cx.strokeStyle='#a9b8b3';cx.lineWidth=.5*p;const sp=k>3?5:k>1.6?10:20;cx.beginPath();for(let l=-180;l<180;l+=sp){const x=X(l);cx.moveTo(x,Y(79));cx.lineTo(x,Y(-60))}for(let l=-60;l<80;l+=sp){cx.moveTo(-1000,Y(l));cx.lineTo(2000,Y(l))}cx.stroke();
 cx.strokeStyle='#1c2a30';cx.lineWidth=.8*p;cx.beginPath();cx.moveTo(-1000,Y(0));cx.lineTo(2000,Y(0));cx.stroke();cx.setLineDash([5*p,4*p]);cx.beginPath();for(const l of[25,-25]){cx.moveTo(-1000,Y(l));cx.lineTo(2000,Y(l))}cx.stroke();cx.setLineDash([]);
 const u=VW<600?.62:1;for(const[w,c]of[[13,'#9fb3ae'],[11.8,'#dfe6dd'],[8.6,'#8ea5a1'],[7.4,'#dfe6dd'],[4.8,'#72908e'],[3.6,'#dfe6dd']]){cx.lineWidth=w*u*p;cx.strokeStyle=c;cx.stroke(G.land)}
 cx.fillStyle='#f4efe1';cx.fill(G.land);cx.strokeStyle='#b9b19c';cx.lineWidth=.6*p;cx.stroke(G.bor);
 for(const c in G.c){const q=ST[c].k=='h'?G.h:G.g;q.setTransform(new DOMMatrix([p/DP,0,0,p/DP,0,0]));cx.fillStyle=q;cx.fill(G.c[c]);cx.strokeStyle='#f4efe1';cx.lineWidth=.9*p;cx.stroke(G.c[c])}
 cx.strokeStyle='#1c2a30';cx.lineWidth=.8*p;cx.stroke(G.land);
 cx.globalCompositeOperation='multiply';cx.fillStyle='rgba(52,92,116,.17)';for(const n of night)cx.fill(n);cx.globalCompositeOperation='source-over';
 if(SEL){cx.strokeStyle='#1c2a30';cx.lineWidth=2.4*p;cx.stroke(G.c[SEL])}
 cx.setTransform(DP,0,0,DP,0,0);cx.font=`500 ${VW<600?10:12}px "Shippori Mincho B1",serif`;cx.fillStyle='#33464b';cx.textAlign='left';
 const lx=20;for(const[t,l]of[['赤道',0],['コーヒーベルトの北端（北緯25度）',25],['南端（南緯25度）',-25]]){const y=K.applyY(Y(l));if(VW>=600&&y>24&&y<VH-20){const m=K.applyX(X(168));if(m>0&&m<VW-60)cx.fillText(t,m,y-5)}}
 const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);snap={c,k:K};neat();label();PL.classList.remove('mv')}
function neat(){ // 図のふち：経度・緯度の目盛り
 cx.setTransform(DP,0,0,DP,0,0);const b=VW<600?5:8,st=K.k>3?5:10;cx.fillStyle='#f2eee3';cx.fillRect(0,0,VW,b);cx.fillRect(0,VH-b,VW,b);cx.fillRect(0,0,b,VH);cx.fillRect(VW-b,0,b,VH);cx.fillStyle='#1c2a30';
 for(let i=0;i<360/st;i+=2){const a=K.applyX(500+(i*st-180-163+180)*1000/360%1000),w=st*1000/360*K.k;for(const o of[-1000,0,1000]){const z=a+o*K.k;if(z>VW||z+w<0)continue;cx.fillRect(z,1,w,b-2);cx.fillRect(z,VH-b+1,w,b-2)}}
 for(let l=-80;l<80;l+=2*st){const t=K.applyY(Y(l+st)),h=K.applyY(Y(l))-t;if(t>VH||t+h<0)continue;cx.fillRect(1,Math.max(b,t),b-2,Math.min(h,VH-b-t));cx.fillRect(VW-b+1,Math.max(b,t),b-2,Math.min(h,VH-b-t))}
 cx.strokeStyle='#1c2a30';cx.lineWidth=.8;cx.strokeRect(b,b,VW-2*b,VH-2*b)}
function label(){const sm=VW<600,fo=sm&&K.k<1.1,M=sm?9:13,box=[],pts=[];HIT=[];let h='',l='';
 const ls=Object.keys(C).map(c=>{const q=K.apply(PR([POS[c][1],POS[c][0]]));return{c,x:q[0],y:q[1]}}).filter(q=>q.x>M&&q.x<VW-M&&q.y>M&&q.y<VH-M);ls.forEach(q=>pts.push([q.x-3,q.y-3,q.x+3,q.y+3]));
 const j=K.apply(PR([138,36.5]));if(j[0]>20&&j[0]<VW-50&&j[1]>20&&j[1]<VH-20){box.push([j[0]-5,j[1]-11,j[0]+44,j[1]+11]);h+=`<span class="jp" style="left:${j[0]}px;top:${j[1]}px">日本</span>`;l+=`<circle cx="${j[0]}" cy="${j[1]}" r="3.5" style="fill:#1c2a30"/>`}
 const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],segs=[],cross=(a,b)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a[0],a[1],b[0])*o(a[0],a[1],b[1])<0&&o(b[0],b[1],a[0])*o(b[0],b[1],a[1])<0};
 ls.sort((a,b)=>(b.c==SEL)-(a.c==SEL)||((I[b.c]||{}).t25||0)-((I[a.c]||{}).t25||0));
 for(const q of ls){const w=fo?24:38+C[q.c].n.length*(sm?13:14.2),H=fo?19:24;let best=null;
  for(const d of fo?[12,19,27,36]:[20,32,46,62,82,104]){for(let a=0;a<16&&!best;a++){const t=(q.c=='br'?0:-Math.PI/2)+(a%2?1:-1)*Math.ceil(a/2)*Math.PI/8,ux=Math.cos(t),uy=Math.sin(t),X0=q.x+ux*(d+w/2*Math.abs(ux)*.9),Y0=q.y+uy*(d*.8+H/2),r=[X0-w/2,Y0-H/2,X0+w/2,Y0+H/2];
    if(r[0]<M||r[1]<M||r[2]>VW-M||r[3]>VH-M)continue;const R=[r[0]-3,r[1]-3,r[2]+3,r[3]+3];if(box.some(b=>hit(R,b))||pts.some(b=>hit(R,b)))continue;const sg=[[q.x,q.y],[X0,Y0]];if(segs.some(s=>cross(s,sg)))continue;
    if(box.some(b=>d3.range(1,9).some(i=>{const px=q.x+(X0-q.x)*i/9,py=q.y+(Y0-q.y)*i/9;return px>b[0]&&px<b[2]&&py>b[1]&&py<b[3]})))continue;best={r,sg}}if(best)break}
  if(best){box.push(best.r);segs.push(best.sg);l=`<line x1="${q.x}" y1="${q.y}" x2="${best.sg[1][0]}" y2="${best.sg[1][1]}"/>`+l;h+=`<button class="tag${fo?' fo':''}${q.c==SEL?' on':''}" data-c="${q.c}" aria-label="${C[q.c].n}" style="left:${best.r[0]}px;top:${best.r[1]}px"><img src="flags/${q.c}.svg" alt="">${fo?'':`<span>${C[q.c].n}</span>`}</button>`}
  l+=`<circle cx="${q.x}" cy="${q.y}" r="${sm?2.2:3}"/>`}
 TG.innerHTML=h;LD.innerHTML=l}
function view(b,ms=650){const x0=X(b[0]),x1=X(b[2]),y0=Y(b[1]),y1=Y(b[3]),[a]=zm.scaleExtent(),k=Math.max(a,Math.min(40,.96*Math.min(VW/(x1-x0),VH/(y1-y0)))),t=d3.zoomIdentity.translate(VW/2-k*(x0+x1)/2,VH/2-k*(y0+y1)/2).scale(k),s=d3.select(cv);
 if(ms&&!matchMedia('(prefers-reduced-motion:reduce)').matches)s.transition().duration(ms).call(zm.transform,t,[VW/2,VH/2]);else s.call(zm.transform,t)}
function region(r,ms){REGN=r;document.querySelectorAll('#reg [data-r]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==r));view(REG[r],ms)}
function focusC(c,ms){const[la,lo]=POS[c],d={br:30,in:20,id:20,cd:19,mx:18,pg:15,pe:18,et:15,tz:14,vn:15,co:15}[c]||(['rw','bi'].includes(c)?7:12);document.querySelectorAll('#reg [data-r]').forEach(b=>b.setAttribute('aria-pressed','false'));REGN=null;view([lo-d*1.5,la+d*.8,lo+d*1.5,la-d*.8],ms)}
function dusk(t){const s=sun(t),P=d3.geoPath(PR);night=[90,84,78].map(r=>new Path2D(P(d3.geoCircle().center([s[0]+180,-s[1]]).radius(r).precision(2)())))}
async function mapInit(){const W=await fetch('data/world.json').then(r=>r.json()),P=d3.geoPath(PR),o=W.objects.countries;
 G={land:new Path2D(P(topojson.merge(W,o.geometries.filter(g=>g.properties.name!='Antarctica')))),bor:new Path2D(P(topojson.mesh(W,o,(a,b)=>a!==b))),c:{}};G.f={};
 for(const f of topojson.feature(W,o).features){const c=NM[f.properties.name];if(c){G.c[c]=new Path2D(P(f));G.f[c]=f}}
 size();dusk(Date.now());d3.select(cv).call(zm).on('dblclick.zoom',null);
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),q=PR.invert(K.invert([e.clientX-r.left,e.clientY-r.top]));const c=Object.keys(G.f).find(c=>d3.geoContains(G.f[c],q));if(c)onPick(c)});
 TG.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)onPick(b.dataset.c)});
 let w=VW;addEventListener('resize',()=>{if(PL.clientWidth==w)return;w=PL.clientWidth;size();SEL?focusC(SEL,0):region(REGN||'w',0)});
 document.querySelector('#reg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z)d3.select(cv).transition().duration(300).call(zm.scaleBy,+b.dataset.z);else region(b.dataset.r)})}
