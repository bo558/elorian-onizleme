/* Müşteri revizyonu (Aralık 2026): menü, footer, ana sayfa akışı, koleksiyon kaydırması, kampanya şeridi,
   statik bannerlar, Elorian Girls, hediye çeki, beden etiketleri, ürün açıklamaları.
   Veri ve içerik ayarlarının tamamı ayarlar.js içindedir. boot.js'den sonra yüklenir. */
(()=>{
const {$,$$,esc,TL}=E;
const I=E.I;

/* ---------- ortak yardımcılar ---------- */
const src=g=>{if(!g)return'';if(g.f)return'm/ig/'+g.f+'.jpg';const p=E.byId[g.p[0]];if(!p)return'';const c=p.c[g.p[1]]||p.c[0];return c.i[g.p[2]]||c.i[0]};
E.gorsel=src;
/* beden etiketi: yalnızca ekrandaki yazı değişir. Tek beden ve sütyen ölçüsüyle ilgisiz ürünlerde olduğu gibi kalır. */
E.szl=(s,p)=>{if(!E.SIZELABEL[s])return s;if(p&&(p.tpl==='acc'||E.SIZELABEL_DISI.includes(p.id)))return s;return E.SIZELABEL[s]};
E.descOf=p=>(E.DESC&&E.DESC[p.id])||[...p.fabs.slice(0,2),...p.feats.slice(0,3)].join(', ');
const colName=k=>((E.COLS.find(c=>c.k===k))||{}).n||k;

/* ---------- iç giyim alt kategorileri (katalogdaki gerçek türlerle eşleşir) ---------- */
E.IC=[
 {k:'sutyen-takimlari',n:'Sütyen Takımları',f:p=>['sutyen','bustiyer','bralet'].includes(p.ty),d:'Sütyen, büstiyer ve bralet takımları.',pv:['after-midnight-sutyen',0,1]},
 {k:'jartiyer-takimlari',n:'Jartiyer Takımları',f:p=>p.ty==='jartiyer',d:'Jartiyer detaylı takımlar.',pv:['chambre-secrete-jartiyer',0,1]},
 {k:'etekli-takimlar',n:'Etekli Takımlar',f:p=>p.feats.includes('Etek parçası')&&!['babydoll','elbise','sabahlik','evgiyimi'].includes(p.ty),d:'Etek parçası bulunan takımlar.',pv:['dear-secret-sutyen',0,1]},
 {k:'bodysuit-takimlari',n:'Bodysuit Takımları',f:p=>p.ty==='bodysuit',d:'Dantel, tül ve saten bodysuit’ler.',pv:['darelia-bodysuit',0,1]},
 {k:'kapsiz-takimlar',n:'Kapsız Takımlar',f:p=>p.ty==='cupless',d:'Açık ön tasarımlı cupless takımlar.',pv:['rosalia-cupless',0,0]}];
const icAll=p=>['sutyen','bustiyer','bralet','jartiyer','bodysuit','cupless','korse'].includes(p.ty);
const eskiListing=E.listing;
E.listing=key=>{
 if(key==='ev-giyim')return eskiListing('babydoll-elbise');
 if(key==='ic-giyim'){const items=E.cat.filter(icAll);return{key,title:'İç Giyim',desc:'Takım, bodysuit ve korse tasarımları.',col:null,items,pills:E.IC.map(x=>({k:x.k,n:x.n})),rootKey:'ic-giyim'}}
 const s=E.IC.find(x=>x.k===key);
 if(s)return{key,title:s.n,desc:s.d,col:null,items:E.cat.filter(p=>icAll(p)&&s.f(p)),pills:E.IC.map(x=>({k:x.k,n:x.n})),rootKey:'ic-giyim',parent:{t:'İç Giyim',h:'#liste-ic-giyim'}};
 return eskiListing(key)};
/* "ev giyim" ve "iç giyim" aramalarında ürünler bulunsun */
const eskiSearch=E.search;
E.search=q=>{const r=eskiSearch(q),t=E.nz(q).trim();if(!t)return r;
 const ev=['babydoll','elbise','sabahlik','evgiyimi'];
 if(/^(ev|ev giyim|evgiyim)$/.test(t)){r.p=E.cat.filter(p=>ev.includes(p.ty))}
 else if(/^(ic|ic giyim|icgiyim)$/.test(t)){r.p=E.cat.filter(icAll)}
 return r};
E.PAGES.push({t:'Hediye çeki',h:'#sayfa-hediye-ceki',k:'hediye ceki kart'});

/* ---------- koleksiyon görselleri: menü, koleksiyon sayfası ve kartlar aynı seriden ---------- */
const eskiColImg=E.colImg;
E.colImg=k=>{const c=E.KOLEKSIYON_KARTLARI.find(x=>x.k===k);return c?src(c.gorsel):eskiColImg(k)};
const eskiListPage=E.listPage;
E.listPage=key=>{const h=eskiListPage(key),g=E.LISTE_GORSEL[key];if(!g||!src(g))return h;
 return h.replace('</div></header>',()=>'</div><img class="lci" src="'+src(g)+'" alt="'+esc((E.listing(key)||{}).title||'')+' seçkisinden bir çekim"></header>')};

/* ---------- üst menü ---------- */
const pvA=(h,g,t)=>`<a href="${h}" data-pv="${src(g)}">${t}</a>`;
E.header=()=>{
 const colImg=E.colImg;
 const pv=(h,img,t)=>`<a href="${h}" data-pv="${img}">${t}</a>`;
 const mIc=`<div class="mega"><div class="wrap mg"><ul>${E.IC.map(x=>`<li>${pvA('#liste-'+x.k,{p:x.pv},x.n)}</li>`).join('')}<li>${pvA('#liste-ic-giyim',{p:E.IC[0].pv},'<b>Tüm İç Giyim</b>')}</li></ul><div class="mpv"><img src="${src({p:E.IC[0].pv})}" alt="" loading="lazy"></div></div></div>`;
 const mKol=`<div class="mega"><div class="wrap mg"><ul class="two">${E.COLG.map(c=>`<li>${pv('#liste-'+c.k,colImg(c.k),c.n)}</li>`).join('')}</ul><div class="mpv"><img src="${colImg('maison-desir')}" alt="" loading="lazy"></div></div></div>`;
 const dd=(t,m)=>`<div class="nav-i"><button type="button" aria-haspopup="true" aria-expanded="false">${t}</button>${m}</div>`;
 const ln=(h,t)=>`<div class="nav-i"><a href="${h}" data-nav="${h.slice(1)}">${t}</a></div>`;
 const S=E.SEZON;
 return`<div class="hbar"><button class="ib burger" data-act="openMenu" aria-label="Menüyü aç">${I.menu}</button>
 <a class="logo" href="#home" aria-label="Elorian Couture Lingerie ana sayfa"><img src="m/logo.png" alt="Elorian Couture Lingerie"></a>
 <nav class="nav" aria-label="Ana menü">${S.gorunur?ln(S.href,esc(S.baslik)):''}${ln('#liste-yeni','Yeni Gelenler')}${ln('#liste-cok-satanlar','Çok Satanlar')}${dd('İç Giyim',mIc)}${ln('#liste-ev-giyim','Ev Giyim')}${ln('#liste-gelin','Gelin Seçkisi')}${dd('Koleksiyonlar',mKol)}</nav>
 <div class="hr"><button class="ib srch" data-act="openSearch" aria-label="Ara">${I.search}<span>Ara</span></button><a class="ib hide-m" href="#favoriler" aria-label="Favoriler">${I.heart}<span class="cnt cnt-fav"></span></a><a class="ib hide-m" href="#hesap" aria-label="Hesap">${I.user}</a><button class="ib" data-act="openCart" aria-label="Sepet">${I.bag}<span class="cnt cnt-cart"></span></button></div></div>`};
E.menuDrawer=()=>{const acc=(t,items)=>`<div class="acc"><button type="button" data-act="acc" aria-expanded="false">${t}</button><div class="pn">${items}</div></div>`;
 const lk=(h,t)=>`<a href="${h}" data-act="closeAll">${t}</a>`;
 const one=(h,t)=>`<div class="acc"><a href="${h}" data-act="closeAll">${t}</a></div>`;const S=E.SEZON;
 return`<div class="dh"><b>Menü</b><button class="ib" data-act="closeAll" aria-label="Kapat">${I.close}</button></div><div class="db">
 ${S.gorunur?one(S.href,esc(S.baslik)):''}${one('#liste-yeni','Yeni Gelenler')}${one('#liste-cok-satanlar','Çok Satanlar')}
 ${acc('İç Giyim',E.IC.map(x=>lk('#liste-'+x.k,x.n)).join('')+lk('#liste-ic-giyim','Tüm İç Giyim'))}
 ${one('#liste-ev-giyim','Ev Giyim')}${one('#liste-gelin','Gelin Seçkisi')}
 ${acc('Koleksiyonlar',E.COLG.map(c=>lk('#liste-'+c.k,c.n)).join(''))}
 ${one('#sayfa-hediye-rehberi','Hediye Rehberi')}
 <div class="mm2"><a href="#sayfa-hikayemiz" data-act="closeAll">Hikâyemiz</a><a href="#sayfa-atolye" data-act="closeAll">Atölye</a><a href="#favoriler" data-act="closeAll">Favoriler</a><a href="#hesap" data-act="closeAll">Hesabım</a></div></div>`};

/* ---------- footer: sol marka ve kurumsal bilgiler, sağ bağlantılar ---------- */
E.footer=()=>{const L=(h,t)=>`<li><a href="${h}">${t}</a></li>`;
 return`<div class="wrap"><div class="fz2">
 <div class="fz2-l"><a class="fz2-logo" href="#home" aria-label="Elorian Couture Lingerie ana sayfa"><img src="m/logo.png" alt="Elorian Couture Lingerie"></a>
  <div class="fz2-b"><p class="fz-h">İletişim</p><ul><li><a href="mailto:info@eloriancouturelingerie.com">info@eloriancouturelingerie.com</a></li><li><a href="tel:+905321613940">+90 532 161 39 40</a></li><li class="fz-ad">Fenerbahçe Mah. İğrip Sk., Kadıköy, İstanbul</li><li class="fz-ad">Showroom: Paris, Marakeş</li></ul></div>
  <div class="fz2-b"><p class="fz-h">Kurumsal</p><ul>${L('#sayfa-hikayemiz','Hikâyemiz')}${L('#sayfa-atolye','Atölye')}${L('#sayfa-iletisim','İletişim ve showroom')}</ul></div>
  <div class="fz2-b"><p class="fz-h">Sosyal medya</p><ul><li><a href="https://www.instagram.com/eloriancouturelingerie/" rel="noopener" target="_blank" aria-label="Instagram">Instagram</a></li></ul></div></div>
 <div class="fz2-r"><div class="fz2-c">
  <div><p class="fz-h">Alışveriş</p><ul>${L('#liste-yeni','Yeni Gelenler')}${L('#liste-cok-satanlar','Çok Satanlar')}${L('#liste-ic-giyim','İç Giyim')}${L('#liste-ev-giyim','Ev Giyim')}${L('#liste-gelin','Gelin Seçkisi')}${L('#liste-aksesuar','Aksesuar')}${L('#liste-tum','Koleksiyonlar')}</ul></div>
  <div><p class="fz-h">Müşteri hizmetleri</p><ul>${L('#sayfa-kargo-teslimat','Kargo ve teslimat')}${L('#sayfa-iade-degisim','İade ve değişim')}${L('#sayfa-iletisim','Bize yazın')}${L('#sayfa-hediye-rehberi','Hediye rehberi')}${L('#sayfa-hediye-ceki','Hediye çeki')}</ul></div>
  <div><p class="fz-h">Yardım</p><ul><li><button type="button" class="fz2-btn" data-act="openSize">Beden rehberi</button></li>${L('#sayfa-bakim-rehberi','Bakım rehberi')}${L('#sayfa-sss','Sık sorulan sorular')}</ul></div>
  <div><p class="fz-h">Yasal</p><ul>${L('#sayfa-mesafeli-satis','Mesafeli satış sözleşmesi')}${L('#sayfa-gizlilik','Gizlilik politikası')}${L('#sayfa-cerez','Çerez politikası')}</ul></div></div>
  <div class="fz2-n"><div><p class="fz-h">E-bülten</p><p class="fz-p">Yeni koleksiyon haberleri e-postanıza gelsin.</p></div>
  <form class="fz-f" data-form="news"><label class="sr" for="ne">E-posta</label><div class="fz-r"><input id="ne" type="email" placeholder="E-posta adresiniz" autocomplete="email" required><button class="btn" type="submit">Kayıt ol</button></div>
  <label class="fz-c"><input type="checkbox" required><span><a href="#sayfa-gizlilik">Gizlilik politikası</a> kapsamında kişisel verilerimin işlenmesini kabul ediyorum.</span></label>
  <label class="fz-c"><input type="checkbox"><span>Kampanya ve yeni ürün e-postaları (ticari elektronik ileti) almak istiyorum.</span></label>
  <p class="fz-s">İstediğiniz zaman e-bültenden ayrılabilirsiniz. Bu önizlemede adres kaydedilmez.</p></form></div></div></div>
 <div class="fz-b"><span>© 2026 Elorian Couture Lingerie</span><a class="fz-by" href="https://cogros.com/" target="_blank" rel="noopener">Design by <img src="m/cogros.png" alt="Cogros" width="90" height="12"></a></div></div>`};

/* ---------- ana sayfa bölümleri ---------- */
const kampanyaSeridi=()=>`<section class="kmp" aria-label="Kampanyalar"><div class="wrap"><ul class="kmp-l">${E.KAMPANYALAR.map(k=>`<li><a class="kmp-i" href="${k.href}" tabindex="-1" aria-hidden="true"><img src="${src(k.gorsel)}" alt="" loading="lazy" decoding="async"></a><div class="kmp-t"><span>${esc(k.ust)}</span><strong>${esc(k.baslik)}</strong><a class="kmp-a" href="${k.href}">${esc(k.baglanti)}</a></div></li>`).join('')}</ul><p class="kmp-n">${esc(E.KAMPANYA_NOT)}</p></div></section>`;

const koleksiyonlar=()=>{const k=E.KOLEKSIYON_KARTLARI;
 return`<section class="kol" aria-labelledby="kolh"><div class="wrap"><div class="sh"><h2 id="kolh">Koleksiyonlar</h2><div class="rarr"><button type="button" data-kol="-1" aria-label="Önceki koleksiyonlar">${I.chev}</button><button type="button" data-kol="1" class="r" aria-label="Sonraki koleksiyonlar">${I.chev}</button></div></div></div>
 <ul class="kol-t" tabindex="0" aria-label="Koleksiyonlar, yatay kaydırılır">${k.map(c=>{const ad=c.ad||colName(c.k),h=c.href||'#liste-'+c.k,p=c.gorsel.p&&E.byId[c.gorsel.p[0]];
  return`<li${c.urun?' class="kol-u"':''}><a href="${h}" draggable="false"><img src="${src(c.gorsel)}" alt="${esc(ad)} koleksiyonundan ${p?esc(p.n)+' ':''}${c.urun?'ürün görseli':'çekimi'}" loading="lazy" decoding="async" draggable="false"><span>${esc(ad)}</span></a></li>`}).join('')}</ul></section>`};

const bannerlar=()=>`<section class="bnr" aria-label="Öne çıkan çekimler"><div class="wrap"><ul class="bnr-l">${E.BANNERLAR.map(b=>{const p=E.byId[b.urun];if(!p)return'';return`<li><a href="#urun-${p.id}"><img src="${src(b.gorsel)}" alt="${esc(p.n)} ile Elorian çekimi" loading="lazy" decoding="async"><span>${esc(p.n)}</span></a></li>`}).join('')}</ul></div></section>`;

const film=(f,label)=>`<div class="film"><video muted loop playsinline preload="none" poster="m/ig/${f}.jpg" data-src="m/ig/${f}.mp4" aria-label="${esc(label)}"></video><button type="button" class="film-b" data-film aria-label="Videoyu oynat"></button></div>`;
const girls=()=>`<section class="eg eg-n" aria-labelledby="egh"><header class="wrap sh"><h2 id="egh">Elorian Girls</h2><a class="lnk" href="https://www.instagram.com/eloriancouturelingerie/" target="_blank" rel="noopener">Instagram’da devamı</a></header>
 <ul class="wrap eg-g">${E.GIRLS.map(g=>{const ps=g.urun.map(i=>E.byId[i]).filter(Boolean);
  const media=g.film?film(g.film,g.alt):`<img src="${src(g)}" alt="${esc(g.alt)}" loading="lazy" decoding="async">`;
  const m=!g.film&&ps.length===1?`<a class="eg-m" href="#urun-${ps[0].id}" tabindex="-1" aria-hidden="true">${media}</a>`:`<div class="eg-m">${media}</div>`;
  const cap=ps.length?ps.map(p=>`<a href="#urun-${p.id}">${esc(p.n)}</a>`).join(' · '):'';
  return`<li><figure class="egc">${m}${cap?`<figcaption>${cap}</figcaption>`:''}</figure></li>`}).join('')}</ul></section>`;

const eskiHome=E.home;
E.home=()=>{const h=eskiHome();
 const m=s=>h.indexOf(s);const iHero=m('<section class="hero"'),iYb=m('<section class="yb"'),iNew=m('<section class="sec w nws"'),iGln=m('<section class="gln"'),iIdx=m('<section class="sec idx"'),iEg=m('<section class="eg"'),iBest=h.indexOf('<section class="sec w">',iIdx);
 if([iHero,iNew,iGln,iIdx,iEg,iBest].some(x=>x<0))return h;
 const cut=(a,b)=>h.slice(a,b);
 const hero=cut(iHero,iYb>=0?iYb:iNew),yb=iYb>=0?cut(iYb,iNew):'';
 return hero+yb+cut(iNew,iGln)+kampanyaSeridi()+cut(iGln,iIdx)+koleksiyonlar()+bannerlar()+cut(iBest)+girls()};

/* ---------- koleksiyon kaydırması ---------- */
E.initKol=()=>{const t=$('.kol-t');if(!t||t.dataset.init)return;t.dataset.init=1;
 const rm=matchMedia('(prefers-reduced-motion:reduce)');const arr=$$('[data-kol]');
 let auto=!rm.matches,raf=0,vis=false,hov=false,acc=0,drag=null,moved=false;
 const upd=()=>{const max=t.scrollWidth-t.clientWidth-2;arr.forEach(b=>b.disabled=Number(b.dataset.kol)<0?t.scrollLeft<=2:t.scrollLeft>=max)};
 const stop=()=>{auto=false;cancelAnimationFrame(raf);t.classList.remove('auto')};
 const step=()=>{if(!auto)return;if(vis&&!hov&&!document.hidden){acc+=.35;if(acc>=1){const n=Math.floor(acc);t.scrollLeft+=n;acc-=n}if(t.scrollLeft>=t.scrollWidth-t.clientWidth-1){stop();return}}raf=requestAnimationFrame(step)};
 if(auto){t.classList.add('auto');new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.5}).observe(t);raf=requestAnimationFrame(step)}
 ['wheel','touchstart','keydown','focusin'].forEach(e=>t.addEventListener(e,stop,{passive:true}));
 t.addEventListener('mouseenter',()=>{hov=true});t.addEventListener('mouseleave',()=>{hov=false});
 t.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
 arr.forEach(b=>b.addEventListener('click',()=>{stop();const w=($('li',t).offsetWidth+parseFloat(getComputedStyle(t).columnGap||0))*2;t.scrollBy({left:Number(b.dataset.kol)*w,behavior:rm.matches?'auto':'smooth'})}));
 t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;stop();drag={x:e.clientX,s:t.scrollLeft};moved=false});
 window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){moved=true;t.classList.add('drag')}if(moved)t.scrollLeft=drag.s-dx});
 window.addEventListener('pointerup',()=>{if(!drag)return;drag=null;t.classList.remove('drag')});
 t.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)};
const eskiRender=E.render;
E.render=keep=>{eskiRender(keep);E.initKol()};

/* ---------- hediye çeki (önizleme tasarımı; tutar, süre, koşul ve teslimat bilgisi marka onayıyla eklenecek) ---------- */
const kart=big=>`<div class="hc${big?' big':''}" role="img" aria-label="Elorian Hediye Çeki kartı"><img src="m/logo.png" alt=""><b>Hediye Çeki</b></div>`;
const hediyeBlok=()=>`<section class="hcs" aria-labelledby="hch"><a class="hc-a" href="#sayfa-hediye-ceki" aria-label="Hediye çeki sayfasına git">${kart()}</a><div class="hcs-t"><h2 id="hch">Hediye Çeki</h2><p>Ürün ya da beden seçmeden, sevdiklerinize Elorian’dan bir hediye.</p><a class="lnk" href="#sayfa-hediye-ceki">Hediye çekini incele</a></div></section>`;
const eskiGift=E.giftPage;
E.giftPage=()=>{const h=eskiGift();const i=h.indexOf('<div class="wiz">');return i<0?h:h.slice(0,i)+hediyeBlok()+h.slice(i)};
const eskiStatic=E.staticPage;
E.staticPage=s=>s==='hediye-ceki'?`<div class="wrap page"><nav class="crumb" aria-label="Sayfa yolu"><a href="#home">Ana sayfa</a> / <a href="#sayfa-hediye-rehberi">Hediye rehberi</a> / Hediye Çeki</nav><div class="hcp"><div>${kart(true)}</div><div class="hcp-t"><h1>Hediye Çeki</h1><p>Ürün ya da beden seçmeden, sevdiklerinize Elorian’dan bir hediye.</p><p class="fine">Tutar seçenekleri, geçerlilik süresi, kullanım koşulları ve teslimat yöntemi yakında bu sayfada yer alacak.</p><a class="btn ghost" href="#sayfa-hediye-rehberi">Hediye rehberine dön</a></div></div></div>`:eskiStatic(s);
})();
