/* Elorian hediye çarkı (prototip). İndirim oranları ÖRNEKTİR; marka onayına bağlıdır. */
(()=>{
const SEG=[{l:'%10',t:'p',v:10},{l:'%5',t:'p',v:5},{l:'Ücretsiz kargo',t:'s',v:0},{l:'%15',t:'p',v:15},{l:'%5',t:'p',v:5},{l:'%10',t:'p',v:10},{l:'Ücretsiz kargo',t:'s',v:0},{l:'%20',t:'p',v:20}];
const WEIGHT=[24,18,12,10,18,24,12,3]; // örnek olasılıklar
const KEY='ecl_wheel',DAYS=7,DELAY=9000;
const rd=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return mem}};
let mem={};const wr=o=>{mem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const rm=()=>{mem={};try{localStorage.removeItem(KEY)}catch(e){}};
const NS='http://www.w3.org/2000/svg',N=SEG.length,A=360/N,R=150;
const pt=(a,r)=>{const t=(a-90)*Math.PI/180;return[(160+r*Math.cos(t)).toFixed(2),(160+r*Math.sin(t)).toFixed(2)]};
const svg=()=>{let s=`<svg viewBox="0 0 320 320" class="wh-svg" aria-hidden="true"><circle cx="160" cy="160" r="156" fill="#fff" stroke="#030302" stroke-width="1"/><g class="wh-rot">`;
 SEG.forEach((g,i)=>{const a0=i*A,a1=(i+1)*A,[x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),dark=i%2===0;
  s+=`<path d="M160 160L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${dark?'#030302':'#f5fbf1'}" stroke="#fff" stroke-width="1"/>`;
  const m=a0+A/2,[tx,ty]=pt(m,g.t==='s'?96:100);
  s+=`<text x="${tx}" y="${ty}" transform="rotate(${m} ${tx} ${ty})" text-anchor="middle" dominant-baseline="middle" fill="${dark?'#f5fbf1':'#030302'}" class="wh-t${g.t==='s'?' s':''}">${g.t==='s'?'<tspan x="'+tx+'" dy="-.6em">Ücretsiz</tspan><tspan x="'+tx+'" dy="1.2em">kargo</tspan>':g.l}</text>`});
 return s+`</g><circle cx="160" cy="160" r="22" fill="#8c1d2c"/><circle cx="160" cy="160" r="3" fill="#f5fbf1"/></svg>`};
let root,rot=0,busy=false,last=null;
const code=()=>{const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=c[Math.floor(Math.random()*c.length)];return'ELR-'+s};
const pick=()=>{const T=WEIGHT.reduce((a,b)=>a+b,0);let r=Math.random()*T;for(let i=0;i<N;i++){r-=WEIGHT[i];if(r<0)return i}return 0};
const label=g=>g.t==='s'?'Ücretsiz kargo':g.l+' indirim';
const view=()=>{const st=rd();
 root.querySelector('.wh-body').innerHTML=st.code?result(st):form();
 if(st.code)root.classList.add('done');else root.classList.remove('done')};
const form=()=>`<h2 id="wh-h">Size özel bir hediye</h2><p class="wh-p">E-posta adresinizi yazın, çarkı çevirin; nasıl göründüğünü deneyin.</p>
 <form class="wh-f" novalidate><label for="wh-m">E-posta</label><input id="wh-m" type="email" autocomplete="email" inputmode="email" placeholder="ornek@eposta.com" required><p class="wh-err" role="alert" aria-live="assertive"></p><button class="btn" type="submit">Çarkı çevir</button></form>
 <button class="wh-no" type="button" data-wh="close">Hayır, teşekkürler</button>
 <p class="wh-sm">Oranlar ve kod örnektir; marka tarafından onaylanmış bir kampanya değildir. Bu önizlemede e-posta adresiniz kaydedilmez.</p>`;
const result=st=>`<h2 id="wh-h">Örnek ödül: ${st.prize}</h2><p class="wh-p">Bu bir tasarım önizlemesidir. Kod gerçek bir indirim tanımlamaz ve ödemede geçerli değildir.</p>
 <div class="wh-code"><output id="wh-c">${st.code}</output><button class="btn ghost" type="button" data-wh="copy">Kopyala</button></div><p class="wh-ok" role="status" aria-live="polite"></p>
 <button class="btn" type="button" data-wh="close">Alışverişe devam et</button>
 <p class="wh-sm">Oranlar örnektir. <button type="button" class="wh-re" data-wh="reset">Yeniden dene</button></p>`;
const spin=(email)=>{if(busy)return;busy=true;const i=pick(),g=SEG[i];
 const center=i*A+A/2,turns=5,target=turns*360+(360-center)+(Math.random()*A*.5-A*.25);
 const el=root.querySelector('.wh-rot'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 root.classList.add('spin');rot=rot-(rot%360)+target;
 el.style.transition=reduce?'transform .01s':'transform 5s cubic-bezier(.12,.6,.1,1)';el.style.transform=`rotate(${rot}deg)`;
 const fin=()=>{const st={code:code(),prize:label(g),email:email,at:Date.now(),spun:true};wr(st);busy=false;root.classList.remove('spin');view();const b=root.querySelector('[data-wh=close]');b&&b.focus();tab()};
 let done=false;const once=()=>{if(done)return;done=true;setTimeout(fin,reduce?0:450)};
 el.addEventListener('transitionend',once,{once:true});setTimeout(once,reduce?60:5300)};
const open=()=>{if(root)return;
 root=document.createElement('div');root.className='wh';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','wh-h');
 root.innerHTML=`<div class="wh-bd" data-wh="close"></div><div class="wh-box"><button class="wh-x" type="button" data-wh="close" aria-label="Kapat"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="1.4"/></svg></button><div class="wh-l"><div class="wh-wheel"><i class="wh-ptr"></i>${svg()}</div></div><div class="wh-body"></div></div>`;
 document.body.appendChild(root);document.documentElement.classList.add('wh-lock');view();
 const t=document.getElementById('wh-tab');t&&t.remove();
 requestAnimationFrame(()=>root.classList.add('on'));
 setTimeout(()=>{const f=root.querySelector('input,[data-wh=close]');f&&f.focus({preventScroll:true})},60);
 root.addEventListener('click',e=>{const a=e.target.closest('[data-wh]');if(!a)return;const k=a.dataset.wh;
  if(k==='close'&&!busy)close();
  else if(k==='copy')copy();
  else if(k==='reset'){rm();last=null;view();}});
 root.addEventListener('submit',e=>{e.preventDefault();const inp=root.querySelector('#wh-m'),er=root.querySelector('.wh-err'),v=inp.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent='Geçerli bir e-posta adresi yazın.';inp.setAttribute('aria-invalid','true');inp.focus();return}
  er.textContent='';inp.removeAttribute('aria-invalid');root.querySelector('button[type=submit]').disabled=true;inp.readOnly=true;spin(v)});
 document.addEventListener('keydown',key)};
const key=e=>{if(!root)return;if(e.key==='Escape'&&!busy){close();return}
 if(e.key==='Tab'){const f=[...root.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
const copy=async()=>{const c=(rd().code)||'',ok=root.querySelector('.wh-ok');
 try{await navigator.clipboard.writeText(c);ok.textContent='Kod kopyalandı.'}catch(e){try{const r=document.createRange();r.selectNodeContents(root.querySelector('#wh-c'));const s=getSelection();s.removeAllRanges();s.addRange(r);const d=document.execCommand('copy');s.removeAllRanges();ok.textContent=d?'Kod kopyalandı.':'Kodu seçip kopyalayın.'}catch(e2){ok.textContent='Kodu seçip kopyalayın.'}}};
const close=()=>{if(!root)return;const st=rd();if(!st.code)wr({dismissed:Date.now()});
 root.classList.remove('on');const r=root;root=null;document.removeEventListener('keydown',key);document.documentElement.classList.remove('wh-lock');
 setTimeout(()=>r.remove(),220);tab()};
const tab=()=>{const o=document.getElementById('wh-tab');o&&o.remove();if(root)return;const st=rd();
 if(!st.code&&!st.dismissed)return;
 const b=document.createElement('button');b.id='wh-tab';b.type='button';b.textContent=st.code?'Kodunuz: '+st.code:'Hediyenizi çevirin';
 b.addEventListener('click',open);document.body.appendChild(b)};
const skip=()=>/sepet|odeme|cart|checkout/i.test(location.hash);
const init=()=>{const st=rd();tab();
 if(st.code)return;
 if(st.dismissed&&Date.now()-st.dismissed<DAYS*864e5)return;
 setTimeout(()=>{if(!root&&!skip()&&!document.querySelector('.drawer.on,.dr.on'))open()},DELAY)};
window.ElWheel={open,reset:()=>{rm();tab()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
