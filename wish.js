// 要望の掲示板。よくある質問の下に置く。画面が描き直されても、書きかけの文を失わないよう同じ部品を使い回す
const wishMount=(()=>{const URL_='',test=location.hostname=='127.0.0.1'&&new URLSearchParams(location.search).get('wish'),url=test||URL_;if(!url)return()=>{};
const el=document.createElement('div');el.className='wish';el.innerHTML=`<h3>こんな機能がほしい</h3><p>この地図に足してほしいものを、気軽に書いてください。ログインはいりません。</p>
<form novalidate><label for="wt">ほしい機能</label><textarea id="wt" rows="3" maxlength="200" aria-describedby="wh wm"></textarea><div class="wf"><div><label for="wn">呼び名（書かなくても大丈夫）</label><input id="wn" maxlength="20" autocomplete="off"></div><button type="submit">送る</button></div><input class="wz" name="w" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="nt" id="wh">200字まで。送るとすぐに載り、だれでも読めます。本名や連絡先は書かないでください。困る書き込みは、研究所が消すことがあります。</p><p class="wm" id="wm" role="status"></p></form><ul class="wl"></ul>`;
const q=s=>el.querySelector(s),say=(t,bad)=>{q('.wm').textContent=t;q('.wm').classList.toggle('bad',!!bad)},mk=(p,g,c,t)=>{const e=document.createElement(g);if(c)e.className=c;e.textContent=t;p.append(e)};
const draw=l=>{const u=q('.wl');u.textContent='';if(!l.length)return mk(u,'li','','まだ書き込みはありません。最初のひとつをお待ちしています。');for(const x of l){const i=document.createElement('li');mk(i,'p','',x.t);const[,m,d]=x.d.split('-');mk(i,'small','',(x.n||'匿名')+(d?`　${+m}月${+d}日`:''));if(x.s)mk(i,'b','ws'+({'作っています':' on','できました':' dn'}[x.s]||''),x.s);if(x.r)mk(i,'p','re','研究所から：'+x.r);u.append(i)}};
const call=o=>fetch(url,{...o,signal:AbortSignal.timeout(25e3)}).then(r=>{if(!r.ok)throw 0;return r.json()});
let got=false;const load=()=>{if(got)return;got=true;q('.wl').textContent='';mk(q('.wl'),'li','','書き込みを読み込んでいます。');call().then(o=>draw(o.list)).catch(()=>{got=false;q('.wl').textContent='';mk(q('.wl'),'li','','いま書き込みを読み込めません。地図はそのまま使えます。')})};
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))load()},{rootMargin:'600px'});io.observe(el);
el.addEventListener('click',e=>e.stopPropagation());
q('form').addEventListener('submit',async e=>{e.preventDefault();const b=q('form button'),t=q('#wt').value.trim();if(t.length<4){say('ほしい機能を4字以上で書いてください。',1);q('#wt').focus();return}b.disabled=true;say('送っています。');
 try{const o=await call({method:'POST',body:JSON.stringify({t,n:q('#wn').value.trim(),w:q('.wz').value})});if(o.ok){got=true;q('#wt').value='';draw(o.list);say('載せました。ありがとうございます。')}else say(o.msg,1)}catch{say('送れたか確かめられませんでした。ページを開き直して、一覧を見てください。',1)}b.disabled=false});
return()=>{const h=document.getElementById('wishbox');if(h)h.replaceWith(el)}})();
