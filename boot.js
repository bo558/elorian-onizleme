/* Elorian v2: yönlendirme ve olaylar */
(()=>{
const {$,$$,esc,TL}=E;
const parse=()=>{const h=(location.hash||'#home').slice(1);
 if(h==='icerik'||h==='beden')return null;
 if(h===''||h==='home')return{name:'home',key:'home'};
 if(h.startsWith('liste-'))return{name:'liste',key:h};
 if(h.startsWith('urun-'))return{name:'urun',key:h,id:h.slice(5)};
 if(h.startsWith('sayfa-'))return{name:'sayfa',key:h,slug:h.slice(6)};
 if(h==='sepet'){setTimeout(()=>{history.replaceState(null,'','#home');E.renderCart();E.openDrawer('cartD')},0);return{name:'home',key:'home'}}
 if(['ara','favoriler','hesap'].includes(h))return{name:h,key:h};
 return{name:'404',key:'404'}};
const TITLES={home:'Elorian Couture Lingerie',ara:'Arama',favoriler:'Favoriler',sepet:'Sepet',hesap:'Hesabım','404':'Sayfa bulunamadı'};
const PT={'beden-rehberi':'Beden rehberi','bakim-rehberi':'Bakım rehberi','kargo-teslimat':'Kargo ve teslimat','iade-degisim':'İade ve değişim',sss:'Sık sorulan sorular',iletisim:'İletişim',hikayemiz:'Hikâyemiz',atolye:'Atölye ve üretim','hediye-rehberi':'Hediye rehberi',gelin:'Gelin',gizlilik:'Gizlilik politikası','mesafeli-satis':'Mesafeli satış sözleşmesi',cerez:'Çerez politikası'};
E.render=keep=>{const r=E.route;const m=$('#icerik');let html='',title=TITLES[r.name]||'';
 switch(r.name){
  case'home':html=E.home();break;
  case'liste':{const L=E.listing(r.key.slice(6));html=E.listPage(r.key.slice(6));title=L?L.title:'Sayfa bulunamadı';E._listItems=L?L.items:[];break}
  case'urun':{const p=E.byId[r.id];html=E.productPage(r.id);title=p?`${p.n}, ${p.tl}`:'Ürün bulunamadı';break}
  case'sayfa':html=E.staticPage(r.slug);title=PT[r.slug]||'Sayfa bulunamadı';break;
  case'ara':html=E.searchPage();break;
  case'favoriler':html=E.favPage();break;
  case'hesap':html=E.accountPage();break;
  default:html=E.p404()}
 const y=window.scrollY;m.innerHTML=html;
 document.title=title&&r.name!=='home'?`${title} · Elorian`:'Elorian Couture Lingerie';
 if(keep)window.scrollTo(0,y);
 $$('.nav-i>a').forEach(a=>a.classList.toggle('on',a.dataset.nav===r.key));
 initPage();E.updateCounts();if(r.name==='home')(window.requestIdleCallback||setTimeout)(()=>setTimeout(()=>E.startHero&&E.startHero(),1200),{timeout:3000})};
const galWatch=()=>{const g=$('#gal');if(!g)return;g.addEventListener('scroll',()=>{if(g.scrollWidth<=g.clientWidth+2)return;const i=Math.round(g.scrollLeft/g.clientWidth)+1;const c=$('#gcount');if(c)c.textContent=i+' / '+$$('.gi',g).length},{passive:true})};
const initPage=()=>{
 if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)$$('.hero video').forEach(v=>{v.pause();v.removeAttribute('autoplay')});
 galWatch();stickyCheck();$$('.tape').forEach(t=>{});
 const mk=$('[data-mk]');if(mk&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){/* tek açılış hareketi: işaretçi şerit boyunca gezinip durur */const t=$('.tape');if(t&&!t.dataset.done&&!$('[data-tb]',t).value){t.dataset.done=1;mk.style.opacity=1;const mn=E.TAPE.min,mx=E.TAPE.max;let k=0;const steps=[0.12,0.62,0.36];const id=setInterval(()=>{if(k>=steps.length||$('[data-tb]',t).value){clearInterval(id);if(!$('[data-tb]',t).value)mk.style.opacity=0;return}mk.style.left=(steps[k++]*100)+'%'},520)}}};
const galTop=()=>{const g=$("#gwrap");const r=document.documentElement.style;if(!g||innerWidth<=1100){r.removeProperty("--galtop");return}const top=Math.min(100,innerHeight-g.offsetHeight-16);const v=Math.round(top)+"px";if(r.getPropertyValue("--galtop")!==v)r.setProperty("--galtop",v)};
const stickyCheck=()=>{galTop();const s=$('#sticky');if(!s)return;const b=$('#addBtn');const buy=$('#pdpTop .buy');const show=buy&&(b?b.getBoundingClientRect().bottom<0:buy.getBoundingClientRect().bottom<0);const bd=$('#bundle');const inB=bd&&(r=>r.top<innerHeight&&r.bottom>0)(bd.getBoundingClientRect());s.classList.toggle('on',!!show&&!inB);
 const p=E.pdp&&E.byId[E.pdp.id];const sb=$('#stickyBtn');if(sb&&p){const single=E.sizesOf(p).length===1;sb.textContent=(!E.pdp.size&&!single)?'Beden seç':'Sepete ekle';const ss=$('#stickySub');if(ss)ss.textContent=TL(p.p)+(E.pdp.size&&!single?' · '+E.szl(E.pdp.size,p):'')}};
const refreshPDP=()=>{const p=E.byId[E.pdp.id];const op=$$('.det details').map(d=>d.open);const y=window.scrollY;$('#pdpTop').outerHTML=E.pdpTop(p);$$('.det details').forEach((d,i)=>{if(op[i]!==undefined)d.open=op[i]});window.scrollTo(0,y);galWatch();refreshBundle();stickyCheck();E.updateCounts()};
const refreshBundle=focus=>{const b=$('#pair');if(!b)return;const p=E.byId[E.pdp.id];const t=document.createElement('div');t.innerHTML=E.pairHTML(p);const n=t.firstElementChild;if(!n)return;const sc=$('.pt',b);const x=sc?sc.scrollLeft:0;b.replaceWith(n);const s2=$('#pair .pt');if(s2)s2.scrollLeft=x;if(focus){const el=$(focus);el&&el.focus({preventScroll:true})}};
const pairAdd=id=>{const b=E.bun[id],q=E.byId[id],err=$('#berr');const say=m=>{if(err)err.textContent=m};
 if(!b.size){say('Lütfen bir beden seçin.');return}if(!q.c[b.ci].z[b.size]){say('Seçili renk ve bedende tükendi.');return}
 say('');E.pairOpen=null;E.addToCart(id,b.ci,b.size);refreshBundle()};
const pairOpen=id=>{const q=E.byId[id],b=E.bun[id];const av=q.c.filter(colAvail).length,szs=E.sizesOf(q);
 if(av<2&&szs.length===1&&q.c[b.ci].z[szs[0]]){E.pairOpen=null;E.addToCart(id,b.ci,szs[0]);refreshBundle();return}
 E.pairOpen=E.pairOpen===id?null:id;refreshBundle('[data-act="pairOpen"][data-id="'+id+'"]')};
const addCurrent=()=>{const st=E.pdp,p=E.byId[st.id];if(st.size&&p.c[st.ci]&&p.c[st.ci].z&&!p.c[st.ci].z[st.size]){const e=$('#err');if(e)e.textContent='Bu beden bu renkte tükendi.';return}if(!st.size){const e=$('#err');if(e)e.textContent='Lütfen bir beden seçin.';const z=$('.tsz');if(z){z.scrollIntoView({block:'center',behavior:'smooth'});z.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:300})}return}
 E.addToCart(st.id,st.ci,st.size)};
const sizeDrawer=()=>{$('#sizeD').innerHTML=`<div class="dh"><b>Beden rehberi</b><button class="ib" data-act="closeAll" aria-label="Kapat">${E.I.close}</button></div><div class="db">${E.tape('d')}<div class="scrollx"><table class="tbl"><tr><th>Beden</th><th>Göğüs (cm)</th><th>Bel (cm)</th></tr>${Object.entries(E.SIZE).map(([k,v])=>`<tr class="${E.pdp&&E.pdp.size===k?'hl':''}"><td>${E.szl(k)}</td><td>${v[0]}–${v[1]}</td><td>${v[2]}–${v[3]}</td></tr>`).join('')}</table></div><p class="fine">Ölçünüz iki beden arasındaysa genellikle büyük bedeni öneriyoruz.</p><details class="q"><summary>Ölçü nasıl alınır?</summary><div><p><b>Göğüs çevresi:</b> Göğsünüzün en dolgun noktasından, mezura yere paralel olacak şekilde ölçün.</p><p><b>Göğüs altı:</b> Sütyen bandının oturacağı yerden, göğüslerinizin hemen altından ölçün.</p><p><b>Kap bedeni:</b> Göğüs çevresi ile göğüs altı arasındaki farktır; örneğin 12 cm fark B kapıdır.</p></div></details></div>`};
const setupShell=()=>{$('#hdr').innerHTML=E.header();$('#ftr').innerHTML=E.footer();$('#menuD').innerHTML=E.menuDrawer();E.renderCart();sizeDrawer()};
const goList=()=>{if(location.hash==='#liste-tum')E.render();else location.hash='#liste-tum'};

/* ---- olaylar ---- */
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');
 if(!t){const n=e.target.closest('.nav-i>button');if(n){const it=n.parentElement;const o=it.classList.contains('open');$$('.nav-i.open').forEach(x=>{x.classList.remove('open');$('button',x)&&$('button',x).setAttribute('aria-expanded','false')});if(!o){it.classList.add('open');n.setAttribute('aria-expanded','true')}}else if(!e.target.closest('.mega'))$$('.nav-i.open').forEach(x=>x.classList.remove('open'));
  const a=e.target.closest('a[href^="#"]');if(a)$$('.nav-i.open').forEach(x=>x.classList.remove('open'));return}
 const a=t.dataset.act;
 switch(a){
  case'closeAll':E.closeAll();break;
  case'openMenu':E.openDrawer('menuD');break;
  case'openCart':E.renderCart();E.openDrawer('cartD');break;
  case'openSearch':E.searchPanel();E.closeAll(true);$('#search').classList.add('on');$('#bg').classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>$('#sq')&&$('#sq').focus(),80);break;
  case'openFilters':$('#filtD').innerHTML=E.filterSheet(E._listItems||[]);E.openDrawer('filtD');break;
  case'openSize':sizeDrawer();E.openDrawer('sizeD');break;
  case'fav':e.preventDefault();E.toggleFav(t.dataset.id);break;
  case'acc':{const w=t.parentElement;w.classList.toggle('on');t.setAttribute('aria-expanded',w.classList.contains('on'));break}
  case'toTape':{const el=$('#beden');if(el)el.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});const i=$('[data-tb]');i&&setTimeout(()=>i.focus({preventScroll:true}),400);break}
  case'sizeShop':E.closeAll(true);E.resetFilters();E.f.size=[t.dataset.s];E._keep=true;goList();break;
  case'add':addCurrent();break;
  case'stickyAdd':addCurrent();break;
  case'pairOpen':pairOpen(t.dataset.id);break;case'pairClose':{const id=E.pairOpen;E.pairOpen=null;refreshBundle(id?'[data-act="pairOpen"][data-id="'+id+'"]':'');break}case'pairAdd':pairAdd(t.dataset.id);break;
  case'recAdd':{const p=E.byId[t.dataset.id];E.addMany([{id:p.id,ci:Number(t.dataset.ci),size:t.dataset.s}],false);E.toast(p.n+' sepete eklendi');break}
  case'recCol':{const p=E.byId[t.dataset.id];const card=t.closest('.rc');const n=document.createElement('div');n.innerHTML=E.recCard(p,Number(t.dataset.i));card.replaceWith(n.firstElementChild);break}
  case'size':E.pdp.size=t.dataset.s;refreshPDP();break;
  case'bsz':{const id=t.dataset.id;E.bun[id].size=t.dataset.s;refreshBundle('[data-act="bsz"][data-id="'+id+'"][data-s="'+t.dataset.s+'"]');break}
  case'bcol':{const id=t.dataset.id,b=E.bun[id],q=E.byId[id];b.ci=Number(t.dataset.i);if(b.size&&!q.c[b.ci].z[b.size])b.size='';refreshBundle('[data-act="bcol"][data-id="'+id+'"][data-i="'+t.dataset.i+'"]');break}
  case'color':{E.pdp.ci=Number(t.dataset.i);E.pdp.gi=0;refreshPDP();break}
  case'gthumb':{const i=Number(t.dataset.i)||0;E.pdp.gi=i;$$('#gal .gi').forEach((x,k)=>x.classList.toggle('on',k===i));$$('#gwrap .gt').forEach((x,k)=>{x.classList.toggle('on',k===i);x.setAttribute('aria-pressed',k===i)});const c=$('#gcount');if(c)c.textContent=(i+1)+' / '+$$('#gal .gi').length;requestAnimationFrame(galTop);break}
  case'rail':{const l=t.closest('.rail').querySelector('.rlist');l.scrollBy({left:Number(t.dataset.d)*l.clientWidth*.85,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});break}
  case'zoom':{const p=E.byId[E.pdp.id];const z=$('#zoom');$('img',z).src=p.c[E.pdp.ci].i[Number(t.dataset.i)||0];$('img',z).alt=p.n;z.classList.add('on');break}
  case'zoomClose':$('#zoom').classList.remove('on');break;
  case'qty':E.setQty(Number(t.dataset.i),Number(t.dataset.d));break;
  case'rm':E.rmLine(Number(t.dataset.i));break;
  case'checkout':E.checkout();break;
  case'modalClose':$('#modal').classList.remove('on');break;
  case'resetFilters':E.resetFilters();E.render(true);$$('#filtD input').forEach(i=>i.checked=false);break;
  case'rmf':{const n=t.dataset.n;if(n==='stock')E.f.stock=false;else E.f[n]=E.f[n].filter(x=>x!==t.dataset.v);E.render(true);break}
  case'sq':e.preventDefault();{const i=$('#sq');i.value=t.dataset.q;E.q=t.dataset.q;E.searchRes(E.q)}break;
  case'goSearch':e.preventDefault();E.closeAll();if(location.hash==='#ara')E.render();else location.hash='#ara';break;
  case'pauseHero':{const v=[...$$('.hero video')].find(x=>x.offsetParent);if(!v)break;if(!v.src&&v.dataset.src){startHero(true);break}const paused=v.paused;paused?v.play():v.pause();t.classList.toggle('p',!paused);t.setAttribute('aria-label',paused?'Videoyu duraklat':'Videoyu oynat');break}
  case'gift':E._gift=E._gift||{b:'all',t:'all'};E._gift[t.dataset.k]=t.dataset.v;E.render(true);break;
  case'acct':E._acct=t.dataset.t;E.render(true);break}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.filter){const n=t.dataset.filter;E.f[n]=t.checked?[...E.f[n],t.value]:E.f[n].filter(x=>x!==t.value);E.render(true);return}
 if('filterStock' in t.dataset){E.f.stock=t.checked;E.render(true)}
 else if('sort' in t.dataset){E.sort=t.value;E.render(true)}
 else if('tote' in t.dataset)E.toteToggle(t.checked)});
const bridal=v=>{const el=$('#wres');if(!el)return;if(!v){el.textContent='Tarihi seçin; son sipariş gününü gösterelim.';return}
 const p=E.pdp&&E.route.name==='urun'?E.byId[E.pdp.id]:null;const prod=(p?E.eta(p).prod:E.HAZIRLIK)[1];const d=new Date(v+'T12:00:00');const last=E.subBiz(d,prod+7+5);
 el.innerHTML=last<new Date()?'Bu tarih için standart süre yetmiyor. Lütfen <a class="lnk" href="#sayfa-iletisim">bize yazın</a>; hızlandırma seçeneklerini birlikte değerlendirelim.':`<b>Tahmini son sipariş günü: ${E.fdy(last)}</b><span class="fine">${prod} iş günü hazırlık, 7 iş günü kargo ve 5 iş günü güvenlik payı hesaplandı.</span>`};
const num=s=>parseFloat(String(s||'').replace(',','.'))||0;
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='sq'){E.q=t.value;E.searchRes(t.value);return}
 const f=t.closest&&t.closest('.tape');if(!f)return;
 if(t.hasAttribute('data-tr')){const b=$('[data-tb]',f);b.value=t.value;E.tapeSet(f,num(t.value),num($('[data-tu]',f).value));return}
 if(t.hasAttribute('data-tb')||t.hasAttribute('data-tu'))E.tapeSet(f,num($('[data-tb]',f).value),num($('[data-tu]',f).value))});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const k=f.dataset.form;
 if(k==='search'){E.q=$('#sq').value;E.closeAll();if(location.hash==='#ara')E.render();else location.hash='#ara'}
 else if(k==='news'){f.innerHTML='<p><b>Teşekkürler.</b> Bu önizlemede adresiniz kaydedilmez.</p>'}
 else if(k==='notify'){f.innerHTML='<p><b>Tamam.</b> Bu önizlemede adres kaydedilmez.</p>'}
 else if(k==='acct'){E.toast('Bu önizlemede giriş yapılmaz')}
 else if(k==='contact'){E.toast('Bu önizlemede mesaj gönderilmez')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.add('nomega');if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();E.closeAll();$('#modal').classList.remove('on');$$('.nav-i.open').forEach(x=>x.classList.remove('open'))}});
document.addEventListener('mouseover',e=>{const a=e.target.closest('a[data-pv]');if(!a)return;const m=a.closest('.mega');if(m){const i=$('.mpv img',m);if(i&&i.getAttribute('src')!==a.dataset.pv)i.src=a.dataset.pv}else{const i=$('#ixImg');if(i&&i.getAttribute('src')!==a.dataset.pv)i.src=a.dataset.pv}});
document.addEventListener('focusin',e=>{const a=e.target.closest&&e.target.closest('a[data-pv]');if(a&&!a.closest('.mega')){const i=$('#ixImg');if(i)i.src=a.dataset.pv}});
window.addEventListener('scroll',()=>{$('#hdr').classList.toggle('scrolled',window.scrollY>10);stickyCheck()},{passive:true});
window.addEventListener('hashchange',()=>{const r=parse();if(!r)return;if(r.key!==(E.route&&E.route.key)||E._keep){E.closeAll(true);if(r.name==='liste'&&!E._keep){E.resetFilters();E.sort='onerilen'}E._keep=false;if(r.name==='urun')E.pdp=null;E.route=r;E.render();window.scrollTo(0,0);const m=$('#icerik');m.focus({preventScroll:true})}});

/* ---- başlat ---- */
(async()=>{
 try{await E.load()}catch(err){$('#icerik').innerHTML='<div class="wrap page"><h1>Katalog yüklenemedi</h1><p>catalog.json dosyası okunamadı.</p></div>';return}
 if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
 setupShell();E.route=parse()||{name:'home',key:'home'};E.render();
 window.addEventListener('resize',()=>{stickyCheck()});
})();

/* hero video: poster önce, video yük bittikten sonra */
const startHero=force=>{const v=[...$$('.hero video')].find(x=>x.offsetParent);if(!v||!v.dataset.src)return;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;const sd=navigator.connection&&navigator.connection.saveData;const btn=$('.pause');if((rm||sd)&&!force){if(btn){btn.classList.add('p');btn.setAttribute('aria-label','Videoyu oynat')}return}if(!v.src)v.src=v.dataset.src;v.play().then(()=>{v.classList.add('on');if(btn){btn.classList.remove('p');btn.setAttribute('aria-label','Videoyu duraklat')}}).catch(()=>{})};
E.startHero=startHero;
/* yazı tipi seçici (karşılaştırma için) */
const FONTS={A:{d:"'Libre Bodoni','Didot',Georgia,serif",t:"'Geist',system-ui,sans-serif",w:400,ls:'0',q:'family=Libre+Bodoni:wght@400..600&family=Geist:wght@400;500;600'},B:{d:"'Prata',Georgia,serif",t:"'Hanken Grotesk',system-ui,sans-serif",w:400,ls:'0',q:'family=Prata&family=Hanken+Grotesk:wght@400;500;600'},E:{d:"'Newsreader',Georgia,serif",t:"'Geist',system-ui,sans-serif",w:500,ls:'0',q:'family=Newsreader:opsz,wght@6..72,400..600&family=Geist:wght@400;500;600'},D:{d:"'Playfair Display',Georgia,serif",t:"'Geist',system-ui,sans-serif",w:400,ls:'0',q:'family=Playfair+Display:wght@400;500&family=Geist:wght@400;500;600'},C:{d:"'Cormorant Garamond',Georgia,serif",t:"'Jost',system-ui,sans-serif",w:500,ls:'.01em',q:'family=Cormorant+Garamond:wght@500;600&family=Jost:wght@400;500;600'}};
const setFont=k=>{const f=FONTS[k]||FONTS.A,r=document.documentElement.style;r.setProperty('--fd',f.d);r.setProperty('--ft',f.t);r.setProperty('--fdw',f.w);r.setProperty('--fdls',f.ls);const l=document.getElementById('fontlink');if(l)l.href='https://fonts.googleapis.com/css2?'+f.q+'&display=swap';const s=document.getElementById('fontSel');if(s)s.value=k;try{localStorage.setItem('ecl_font',k)}catch(e){}};
(()=>{let k='A';try{k=localStorage.getItem('ecl_font')||'A'}catch(e){}if(k!=='A')setFont(k);const s=document.getElementById('fontSel');if(s){s.value=k;s.addEventListener('change',e=>setFont(e.target.value))}})();
})();

document.addEventListener('mousemove',()=>document.body.classList.remove('nomega'),{passive:true});


