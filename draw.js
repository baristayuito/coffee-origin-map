// 図を描く部品（植物の図・観測盤・太陽の位置）
const DEG=Math.PI/180,INK='#1c2a30';
function sun(t){ // 太陽がま上にある地点 [経度,緯度]
 const d=(t-Date.UTC(2000,0,1,12))/864e5,g=(357.529+.98560028*d)*DEG,q=280.459+.98564736*d,l=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*DEG,e=23.439*DEG;
 const ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/DEG,dec=Math.asin(Math.sin(e)*Math.sin(l))/DEG,gm=(18.697374558+24.06570982441908*d)*15;
 return[(((ra-gm)%360)+540)%360-180,dec]}
const isDay=(lat,lon,s)=>Math.sin(lat*DEG)*Math.sin(s[1]*DEG)+Math.cos(lat*DEG)*Math.cos(s[1]*DEG)*Math.cos((lon-s[0])*DEG)>-.0145;
const sky=d=>d?'<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="2.6" fill="currentColor"/><g stroke="currentColor" stroke-width="1">'+[0,45,90,135].map(a=>`<path d="M6 .3v1.6M6 10.1v1.6" transform="rotate(${a} 6 6)"/>`).join('')+'</g></svg>':'<svg viewBox="0 0 12 12"><path d="M8.6 9.9A5 5 0 0 1 6.2 .8 5.2 5.2 0 1 0 11 8.3a5 5 0 0 1-2.4 1.6z" fill="currentColor"/></svg>';
let uid=0;
function cherry(x,y,r,c,hi){const i='c'+uid++;return`<defs><radialGradient id="${i}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d3.color(c).darker(1.3)}"/></radialGradient><clipPath id="${i}k"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.1}"/></clipPath></defs>
<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.1}" fill="url(#${i})" stroke="${INK}" stroke-width="1"/>
<g clip-path="url(#${i}k)" fill="none" stroke="${INK}" stroke-width=".55" opacity=".6">${d3.range(5).map(k=>`<ellipse cx="${x-r*(.32+.1*k)}" cy="${y-r*.15}" rx="${r*(1.2+.045*k)}" ry="${r*(1.14+.02*k)}"/>`).join('')}</g>
<ellipse cx="${x+r*.1}" cy="${y+r*.86}" rx="${r*.2}" ry="${r*.1}" fill="${d3.color(c).darker(2)}" stroke="${INK}" stroke-width=".6"/>`}
const leaf=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C10-13 30-15 46-3 32 8 12 10 0 0z" fill="#8ba463" stroke="${INK}" stroke-width="${1/s}"/><path d="M0 0Q22-5 46-3M9-2l6-6M17-3.300l7-6M26-4l7-5M12-2l7 5M21-3.500l7 5M30-4l6 4" fill="none" stroke="${INK}" stroke-width="${.6/s}"/></g>`;
const twig='<path d="M6 22C30 15 60 17 94 11" fill="none" stroke="#1c2a30" stroke-width="3.400"/><path d="M6 22C30 15 60 17 94 11" fill="none" stroke="#a78b62" stroke-width="1.600"/>';
const stem=(x,y)=>`<path d="M${x} 16L${x} ${y}" stroke="${INK}" stroke-width="1.500"/>`;
const bean=(x,y,a,s,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><ellipse rx="11" ry="7.500" fill="${c}" stroke="${INK}" stroke-width="${.9/s}"/><path d="M-10 .5C-4-2.500 3 3 10-.5" fill="none" stroke="${INK}" stroke-width="${1/s}"/><path d="M-6 4.300Q0 7 6 4.300M-4 3Q0 5 5 2.800" fill="none" stroke="${INK}" stroke-width="${.5/s}" opacity=".6"/></g>`;
const flower=(x,y,s,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${d3.range(5).map(k=>`<path d="M0 0C-7-7-6-19 0-25 6-19 7-7 0 0z" fill="#fffdf7" stroke="${INK}" stroke-width="${.9/s}" transform="rotate(${k*72})"/><path d="M0-5V-18" stroke="${INK}" stroke-width="${.45/s}" transform="rotate(${k*72})"/>`).join('')}${d3.range(5).map(k=>`<path d="M0 0L0-9" stroke="#a9822c" stroke-width="${1.6/s}" transform="rotate(${36+k*72})"/>`).join('')}<circle r="2.200" fill="#d9b54a" stroke="${INK}" stroke-width="${.6/s}"/></g>`;
const ART=[
 ()=>leaf(56,20,24,.9)+twig+flower(36,42,1)+flower(70,56,.78,20),
 ()=>leaf(54,18,30,1)+twig+[[28,32],[38,37],[48,31]].map(([x,y])=>stem(x,y)+cherry(x,y,4.6,'#7c9a45','#c6d695')).join(''),
 ()=>leaf(58,18,34,.95)+twig+[[28,40,11],[50,47,12]].map(([x,y,r])=>stem(x,y-r)+cherry(x,y,r,'#6f9140','#bcd08a')).join(''),
 ()=>leaf(64,18,40,.8)+twig+stem(36,30)+cherry(36,50,20,'#7d9a45','#c3d38c')+`<ellipse cx="36" cy="51" rx="13.500" ry="15.500" fill="#eee5c6" stroke="${INK}" stroke-width=".8"/><path d="M34.500 38.500C24 40 24 62 34.500 63.500zM37.500 38.500C48 40 48 62 37.500 63.500z" fill="#bfc79a" stroke="${INK}" stroke-width=".9"/><path d="M31 42Q28 51 31 60M41 42Q44 51 41 60" fill="none" stroke="${INK}" stroke-width=".5"/>`,
 ()=>leaf(64,18,40,.8)+twig+stem(28,32)+cherry(28,48,17,'#d08a35','#ecd382')+stem(58,40)+cherry(58,55,16,'#c05a33','#e8b06c'),
 ()=>leaf(60,16,24,.95)+twig+stem(26,26)+cherry(26,42,16,'#b8402c','#e88f74')+stem(58,30)+cherry(58,46,16,'#a93526','#e07f66')+cherry(42,63,16,'#b8402c','#e88f74'),
 ()=>`<path d="M6 62H94M14 62V84M86 62V84" stroke="${INK}" stroke-width="2"/><path d="M6 67H94" stroke="${INK}" stroke-width=".7"/>${d3.range(15).map(k=>`<path d="M${10+k*5.7} 62v5" stroke="${INK}" stroke-width=".6"/>`).join('')}`+[[20,55,8],[42,54,-10],[64,55,14],[82,54,-6],[31,43,-22],[53,42,10],[73,43,-14],[43,31,16],[62,31,-8]].map(([x,y,a])=>bean(x,y,a,1,'#e6d3a0')).join(''),
 ()=>`<path d="M26 26C14 44 12 72 20 84H80C88 72 86 44 74 26z" fill="#cfb684" stroke="${INK}" stroke-width="1.200"/><path d="M26 26C34 30 66 30 74 26L82 14C72 20 66 12 58 17 50 12 44 20 36 14 32 20 24 18 18 14z" fill="#dcc79a" stroke="${INK}" stroke-width="1.200"/><g stroke="${INK}" stroke-width=".4" opacity=".55">${d3.range(9).map(k=>`<path d="M${20+k*7.5} ${34+Math.abs(k-4)*-1.2}V82"/>`).join('')}${d3.range(7).map(k=>`<path d="M17 ${40+k*6.5}H83"/>`).join('')}</g><path d="M25 27C36 32 64 32 75 27" fill="none" stroke="${INK}" stroke-width="2.200"/>`+bean(50,58,-28,1.5,'#9aa880')];
const art=i=>`<svg viewBox="0 0 100 90" aria-hidden="true">${ART[i]()}</svg>`;
const ST_N=['花','小さな実','ふくらむ実','豆が育つ','色づく'],ST_P=['摘み終わり','乾燥まで済んだ','船に積める'];
// 観測盤：1周＝1年。外＝育ちと収穫、内＝日本に入る量、針＝今日
const doy=t=>{const d=new Date(t),y=d.getUTCFullYear();return(t-Date.UTC(y,0,1))/(Date.UTC(y+1,0,1)-Date.UTC(y,0,1))};
const pol=(r,f)=>[200+r*Math.sin(f*2*Math.PI),200-r*Math.cos(f*2*Math.PI)].map(v=>v.toFixed(2));
function band(r0,r1,a,b){if(b<=a)b+=1;const A=d3.arc()({innerRadius:r0,outerRadius:r1,startAngle:a*2*Math.PI,endAngle:b*2*Math.PI});return A}
function dial(c,s,im,T,lab,big){
 const hv=c.h.map(h=>{const[x,y]=spans(h,T)[2];return[x,y,h[2]]}),mainS=hv[0][0];
 let f=null;if(c.f){const q=spans(c.f,T).filter(z=>z[1]<mainS).at(-1)||spans(c.f,T)[0];f=q}
 const gs=f?(f[0]+f[1])/2:mainS-7*30.4*DAY,span=mainS-gs,N=46,col=d3.scaleLinear([0,.35,.75,1],['#d5dfb4','#9db667','#7f9f45','#cf8a3c']);
 let o='<defs><pattern id="ht" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#b8402c"/><path d="M0 0H4" stroke="#e6a595" stroke-width=".9"/></pattern></defs>';
 o+=`<circle cx="200" cy="200" r="192" fill="none" stroke="${INK}" stroke-width="1.400"/><circle cx="200" cy="200" r="181" fill="none" stroke="${INK}" stroke-width=".6"/>`;
 for(let k=0;k<12;k++)for(let j=0;j<6;j++){const p=(Date.UTC(2027,k,1+j*5)-Date.UTC(2027,0,1))/864e5/365,[x,y]=pol(192,p),[u,v]=pol(j?186:173,p);o+=`<path d="M${x} ${y}L${u} ${v}" stroke="${INK}" stroke-width="${j?.6:1.1}"/>`}
 const mi=new Date(T).getUTCMonth();
 for(let k=0;k<12;k++){const[x,y]=pol(164,(k+.5)/12);o+=`<text x="${x}" y="${+y+6}" text-anchor="middle" font-size="15" ${k==mi?'font-weight="600"':'opacity=".72"'}>${k+1}</text>`}
 o+='<circle cx="200" cy="200" r="151" fill="none" stroke="#1c2a30" stroke-width=".6"/><circle cx="200" cy="200" r="129" fill="none" stroke="#1c2a30" stroke-width=".6"/><g transform="translate(200 200)">';
 for(let k=0;k<N;k++){const a=doy(gs+span*k/N),b=doy(gs+span*(k+1)/N);o+=`<path d="${band(f?131:135,f?149:145,a,b+.0006)}" fill="${col(k/N)}"/>`}
 for(const[a,b,sm]of hv)o+=`<path d="${band(sm?136:129,sm?144:151,doy(a),doy(b))}" fill="${sm?'#dfa192':'url(#ht)'}" stroke="${INK}" stroke-width=".9"/>`;
 o+='</g>';
 if(f){const n=Math.max(3,Math.round((f[1]-f[0])/DAY/9));for(let k=0;k<n;k++){const[x,y]=pol(140,doy(f[0]+(f[1]-f[0])*(k+.5)/n));o+=flower(+x,+y,.43,k*31)}}
 if(im){const mx=Math.max(...im.m),w=im.w,few=im.t25<160,inn=i=>!few&&w&&(w[0]<=w[1]?i>=w[0]&&i<=w[1]:i>=w[0]||i<=w[1]);o+='<circle cx="200" cy="200" r="90" fill="none" stroke="#1c2a30" stroke-width=".6"/><g transform="translate(200 200)">';
  im.m.forEach((v,i)=>{o+=`<path d="${band(90,90+33*v/mx,(i+.1)/12,(i+.9)/12)}" fill="${inn(i+1)?'#1c6a94':(w||few)?'#b4c6cf':'#6b9ab4'}"/>`});o+='</g>'}
 const t=doy(T),[x,y]=pol(200,t),[u,v]=pol(84,t);
 o+=`<path d="M${x} ${y}L${u} ${v}" stroke="#fbfbf9" stroke-width="5"/><path d="M${x} ${y}L${u} ${v}" stroke="${INK}" stroke-width="1.800"/><g transform="rotate(${t*360} 200 200)"><path d="M200 9L194-4H206z" fill="${INK}"/><circle cx="200" cy="116" r="3.500" fill="${INK}"/></g>`;
 o+=`<text class="j" x="200" y="166" text-anchor="middle" font-size="15">${lab}</text>`+(typeof big=='number'?`<text x="${big>=100?196:194}" y="228" text-anchor="middle" font-size="66" font-weight="300">${big}<tspan font-size="26" dx="3">%</tspan></text>`:`<text class="j" x="200" y="214" text-anchor="middle" font-size="25">${big}</text>`);
 return`<svg class="dial" viewBox="-2 -8 404 408" role="img" aria-label="1年を1周で表した図。針は今日。">${o}</svg>`}
