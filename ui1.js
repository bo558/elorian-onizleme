/* Elorian v2: ortak bileşenler, kabuk, ölçü şeridi, ana sayfa */
(()=>{
const {$,$$,esc,TL}=E;
const cnt=f=>E.cat.filter(f).length;
const colImg=k=>`c_${k}.jpg`;
E.colImg=colImg;
E.I={chev:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3L5 9l6 6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
 search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9-9.3C2 7.9 4 5 7.2 5c1.9 0 3.5 1 4.8 2.8C13.3 6 14.9 5 16.8 5 20 5 22 7.9 21 11.2c-1.5 4.7-9 9.3-9 9.3z"/></svg>',
 user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.2-6.5 8-6.5s7 2 8 6.5"/></svg>',
 bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
 menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>',
 close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'};
const I=E.I;
E.toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(E._t);E._t=setTimeout(()=>t.classList.remove('on'),2600)};
E.note=()=>''; /* iç notlar sayfaya basılmaz */
E.draft=()=>'';
E.modal=h=>{const m=$('#modal');m.innerHTML=`<div class="box">${h}</div>`;m.classList.add('on');const b=$('button,a',m);b&&b.focus()};
E.checkout=()=>{E.modal(`<h3>Ödeme adımı</h3><p>Bu önizlemede sipariş oluşturulmaz ve ödeme alınmaz.</p><button class="btn" data-act="modalClose">Anladım</button>`)};

/* ---------- ürün kartı ---------- */
E.favBtn=id=>`<button class="fav${E.fav.has(id)?' on':''}" data-act="fav" data-id="${id}" aria-label="${E.fav.has(id)?'Favorilerden çıkar':'Favorilere ekle'}" aria-pressed="${E.fav.has(id)}">${I.heart}</button>`;
E.dots=p=>{if(p.c.length<2||!p.c[0].n)return'';const sh=p.c.slice(0,5);return`<span class="dots" aria-label="${p.c.length} renk">${sh.map(c=>`<i class="dot" title="${esc(c.n)}" style="background:${E.HEX[c.n]||'#ccc'}"></i>`).join('')}${p.c.length>5?`<small>+${p.c.length-5}</small>`:''}</span>`};
E.card=(p,o={})=>{const c=p.c[0],a=c.i[0],b=c.i[1]||c.i[0];const so=E.soldOut(p);
 return`<article class="pc${o.big?' big':''}"><a class="pi" href="#urun-${p.id}"><img class="a" src="${a}" alt="${esc(p.n)} ${esc(p.tl)}" ${o.eager?'':'loading="lazy"'} decoding="async"><img class="b" src="${b}" alt="" loading="lazy" decoding="async">${so?'<span class="so">Tükendi</span>':''}</a>${E.favBtn(p.id)}<div class="pm"><a class="pn" href="#urun-${p.id}">${esc(p.n)}</a><span class="pt">${esc(p.tl)}</span><span class="pp">${TL(p.p)}</span>${E.dots(p)}</div></article>`};
E.grid=(items,eager)=>`<div class="grid">${items.map((p,i)=>E.card(p,{eager:eager&&i<4})).join('')}</div>`;

/* ---------- ölçü şeridi (imza bileşeni) ---------- */
E.TAPE={min:80,max:115};
E.tape=(id='t')=>{const {min,max}=E.TAPE,span=max-min;const lab=[];for(let v=min;v<=max;v+=5)lab.push(`<span style="left:${(v-min)/span*100}%">${v}</span>`);
 const bands=Object.entries(E.SIZE).map(([k,v])=>`<span class="tb" style="left:${(v[0]-min)/span*100}%;width:${(v[1]-v[0])/span*100}%" data-band="${k}"><b>${k}</b></span>`).join('');
 return`<form class="tape" data-form="tape" onsubmit="return false" aria-label="Beden bulucu"><div class="tape-in"><div class="fld"><label for="${id}b">Göğüs çevresi</label><span class="u"><input id="${id}b" data-tb inputmode="decimal" placeholder="92" autocomplete="off"><em>cm</em></span></div><div class="fld"><label for="${id}u">Göğüs altı <small>(kap için, isteğe bağlı)</small></label><span class="u"><input id="${id}u" data-tu inputmode="decimal" placeholder="78" autocomplete="off"><em>cm</em></span></div></div>
 <div class="rule"><div class="rl">${lab.join('')}</div><div class="rt"><input type="range" data-tr min="${min}" max="${max}" step="0.5" value="${(min+max)/2}" aria-label="Göğüs çevresi, santimetre"><i class="mk" data-mk></i></div><div class="bands">${bands}</div></div>
 <div class="tres" data-tres aria-live="polite">${E.tapeRes(null)}</div></form>`};
E.tapeRes=r=>{if(!r)return`<p>Ölçünüzü yazın ya da şeridi kaydırın. Beden, Elorian beden tablosundaki göğüs aralığına göre bulunur.</p>`;if(!r.size)return`<p class="big"><b>Tablo dışı</b></p><p>${r.note} <a href="#sayfa-iletisim">Bize yazın</a>.</p>`;
 const n=E.cat.filter(p=>p.tpl!=='acc'&&p.c.some(c=>c.z[r.size])).length;
 return`<p class="big"><b>${E.szl(r.size)}</b>${r.cup?` <span>${r.cup} kap</span>`:''}</p><p>${[r.note,r.wn].filter(Boolean).join(' ')||'Göğüs ölçünüz bu bedenin aralığında.'}</p><button type="button" class="lnk" data-act="sizeShop" data-s="${r.size}">${E.szl(r.size)} bedende stokta ${n} tasarımı gör</button>`};
E.tapeSet=(root,bust,under)=>{const {min,max}=E.TAPE;const mk=$('[data-mk]',root),tr=$('[data-tr]',root),res=$('[data-tres]',root);
 if(!bust){mk.style.opacity=0;res.innerHTML=E.tapeRes(null);$$('.tb',root).forEach(b=>b.classList.remove('on'));return}
 const v=Math.min(max,Math.max(min,bust));mk.style.opacity=1;mk.style.left=((v-min)/(max-min)*100)+'%';tr.value=v;
 const r=E.calc(bust,under);$$('.tb',root).forEach(b=>b.classList.toggle('on',r&&b.dataset.band===r.size));res.innerHTML=E.tapeRes(r)};

/* ---------- üst ve alt bölümler ---------- */
E.header=()=>{
 const tk=E.TYPEGROUPS.takimlar.types;
 const pv=(h,img,t)=>`<a href="${h}" data-pv="${img}">${t}</a>`;
 const mTak=`<div class="mega"><div class="wrap mg"><ul>${tk.map(t=>`<li>${pv('#liste-'+t,colImg('bra-sets'),`${E.TYPENAME[t]}<small>${cnt(p=>p.ty===t)}</small>`)}</li>`).join('')}<li>${pv('#liste-takimlar',colImg('bra-sets'),'<b>Tüm takımlar</b>')}</li></ul><div class="mpv"><img src="${colImg('bra-sets')}" alt="" loading="lazy"></div></div></div>`;
 const mGece=`<div class="mega"><div class="wrap mg"><ul><li>${pv('#liste-babydoll',colImg('dress'),`Babydoll<small>${cnt(p=>p.ty==='babydoll')}</small>`)}</li><li>${pv('#liste-elbise',colImg('dress'),`Elbise ve gecelik<small>${cnt(p=>p.ty==='elbise')}</small>`)}</li><li>${pv('#liste-sabahlik',colImg('dress'),`Sabahlık<small>${cnt(p=>p.ty==='sabahlik')}</small>`)}</li><li>${pv('#liste-evgiyimi',colImg('dress'),`Pijama<small>${cnt(p=>p.ty==='evgiyimi')}</small>`)}</li><li>${pv('#liste-aksesuar',colImg('accessories'),`Aksesuar<small>${cnt(p=>p.ty==='aksesuar')}</small>`)}</li></ul><div class="mpv"><img src="${colImg('dress')}" alt="" loading="lazy"></div></div></div>`;
 const mKol=`<div class="mega"><div class="wrap mg"><ul class="two">${E.COLS.map(c=>`<li>${pv('#liste-'+c.k,colImg(c.k),c.n)}</li>`).join('')}</ul><div class="mpv"><img src="${colImg('maison-desir')}" alt="" loading="lazy"></div></div></div>`;
 const dd=(t,m)=>`<div class="nav-i"><button type="button" aria-haspopup="true" aria-expanded="false">${t}</button>${m}</div>`;
 return`<div class="hbar"><button class="ib burger" data-act="openMenu" aria-label="Menüyü aç">${I.menu}</button>
 <a class="logo" href="#home" aria-label="Elorian Couture Lingerie ana sayfa"><img src="m/logo.png" alt="Elorian Couture Lingerie"></a>
 <nav class="nav" aria-label="Ana menü"><div class="nav-i"><a href="#liste-yilbasi" data-nav="liste-yilbasi">Yılbaşı</a></div><div class="nav-i"><a href="#liste-yeni" data-nav="liste-yeni">Yeni</a></div>${dd('Takımlar',mTak)}<div class="nav-i"><a href="#liste-bodysuit" data-nav="liste-bodysuit">Bodysuit</a></div>${dd('Gece ve ev',mGece)}${dd('Koleksiyonlar',mKol)}</nav>
 <div class="hr"><button class="ib srch" data-act="openSearch" aria-label="Ara">${I.search}<span>Ara</span></button><a class="ib hide-m" href="#favoriler" aria-label="Favoriler">${I.heart}<span class="cnt cnt-fav"></span></a><a class="ib hide-m" href="#hesap" aria-label="Hesap">${I.user}</a><button class="ib" data-act="openCart" aria-label="Sepet">${I.bag}<span class="cnt cnt-cart"></span></button></div></div>`};
E.menuDrawer=()=>{const acc=(t,items)=>`<div class="acc"><button type="button" data-act="acc" aria-expanded="false">${t}</button><div class="pn">${items}</div></div>`;
 const lk=(h,t,n)=>`<a href="${h}" data-act="closeAll">${t}${n!=null?`<small>${n}</small>`:''}</a>`;
 return`<div class="dh"><b>Menü</b><button class="ib" data-act="closeAll" aria-label="Kapat">${I.close}</button></div><div class="db">
 <div class="acc"><a href="#liste-yilbasi" data-act="closeAll">Yılbaşı seçkisi</a></div>
 <div class="acc"><a href="#liste-yeni" data-act="closeAll">Yeni gelenler</a></div>
 ${acc('Takımlar',E.TYPEGROUPS.takimlar.types.map(t=>lk('#liste-'+t,E.TYPENAME[t],cnt(p=>p.ty===t))).join('')+lk('#liste-takimlar','Tüm takımlar'))}
 <div class="acc"><a href="#liste-bodysuit" data-act="closeAll">Bodysuit</a></div>
 ${acc('Gece ve ev',['babydoll','elbise','sabahlik','evgiyimi','aksesuar'].map(t=>lk('#liste-'+t,E.TYPENAME[t],cnt(p=>p.ty===t))).join(''))}
 ${acc('Koleksiyonlar',E.COLS.map(c=>lk('#liste-'+c.k,c.n)).join(''))}
 <div class="acc"><a href="#sayfa-hediye-rehberi" data-act="closeAll">Hediye rehberi</a></div>
 <div class="mm2"><a href="#sayfa-hikayemiz" data-act="closeAll">Hikâyemiz</a><a href="#sayfa-atolye" data-act="closeAll">Atölye</a><a href="#favoriler" data-act="closeAll">Favoriler</a><a href="#hesap" data-act="closeAll">Hesabım</a></div></div>`};
E.footer=()=>{const L=(h,t,x='')=>'<li><a href="'+h+'"'+x+'>'+t+'</a></li>';
 return'<div class="wrap"><div class="fz">'
 +'<div class="fz-n"><p class="fz-h">E-bülten</p><p class="fz-p">Yeni koleksiyon haberleri e-postanıza gelsin.</p>'
 +'<form class="fz-f" data-form="news"><label class="sr" for="ne">E-posta</label><div class="fz-r"><input id="ne" type="email" placeholder="E-posta adresiniz" autocomplete="email" required><button class="btn" type="submit">Kayıt ol</button></div>'
 +'<label class="fz-c"><input type="checkbox" required><span><a href="#sayfa-gizlilik">Gizlilik politikası</a> kapsamında kişisel verilerimin işlenmesini kabul ediyorum.</span></label>'
 +'<label class="fz-c"><input type="checkbox"><span>Kampanya ve yeni ürün e-postaları (ticari elektronik ileti) almak istiyorum.</span></label></form>'
 +'<p class="fz-s">İstediğiniz zaman e-bültenden ayrılabilirsiniz. Bu önizlemede adres kaydedilmez.</p></div>'
 +'<div class="fz-l">'
 +'<div><p class="fz-h">Öne çıkan kategoriler</p><ul>'+L('#liste-yeni','Yeni gelenler')+L('#liste-takimlar','Takımlar')+L('#liste-bodysuit','Bodysuit')+L('#liste-babydoll-elbise','Babydoll ve elbise')+L('#liste-aksesuar','Aksesuar')+L('#sayfa-hediye-rehberi','Hediye rehberi')+'</ul></div>'
 +'<div><p class="fz-h">Sözleşmeler ve politikalar</p><ul>'+L('#sayfa-mesafeli-satis','Mesafeli satış sözleşmesi')+L('#sayfa-gizlilik','Gizlilik politikası')+L('#sayfa-cerez','Çerez politikası')+L('#sayfa-iade-degisim','İade ve değişim')+L('#sayfa-kargo-teslimat','Kargo ve teslimat')+'</ul></div>'
 +'<div><p class="fz-h">Kurumsal</p><ul>'+L('#sayfa-hikayemiz','Hikâyemiz')+L('#sayfa-atolye','Atölye')+L('#sayfa-sss','Sık sorulan sorular')+L('#sayfa-bakim-rehberi','Bakım rehberi')+'</ul></div>'
 +'<div><p class="fz-h">İletişim</p><ul>'+L('mailto:info@eloriancouturelingerie.com','info@eloriancouturelingerie.com')+L('tel:+905321613940','+90 532 161 39 40')+'<li class="fz-ad">Fenerbahçe Mah. İğrip Sk., Kadıköy, İstanbul</li>'+L('#sayfa-iletisim','İletişim formu ve showroom')+'</ul></div>'
 +'</div></div>'
 +'<div class="fz-b"><span class="fz-soc"><a href="https://www.instagram.com/eloriancouturelingerie/" rel="noopener" target="_blank" aria-label="Instagram">Instagram</a></span><span>© 2026 Elorian Couture Lingerie</span>'+E.draft('Hukuki metinler marka ve hukuk onayıyla eklenecek')+'<a class="fz-by" href="https://cogros.com/" target="_blank" rel="noopener">Design by <img src="m/cogros.png" alt="Cogros" width="90" height="12"></a></div></div>'};

/* ---------- ana sayfa ---------- */
E.home=()=>{
 const nw=E.cat.filter(p=>p.nw&&E.avail(p)).slice(0,5);
 const best=E.cat.filter(p=>p.best&&E.avail(p)).slice(0,8);
  return`
 <section class="hero" aria-label="Elorian kampanya videosu">
  <div class="hv"><img class="hp d" src="m/hero-masaustu.jpg" alt="" width="1600" height="800" fetchpriority="high" decoding="async"><img class="hp m" src="m/hero-mobil.jpg" alt="" width="600" height="1070" fetchpriority="high" decoding="async">
  <video class="d" muted loop playsinline preload="none" data-src="m/hero-masaustu.mp4" aria-hidden="true"></video>
  <video class="m" muted loop playsinline preload="none" data-src="m/hero-mobil.mp4" aria-hidden="true"></video>
  <button class="pause" data-act="pauseHero" aria-label="Videoyu duraklat"></button></div>
  <h1 class="vh">Elorian Couture Lingerie</h1>
 </section>
 ${E.note('Hero: Shopify “Video hero” bölümü. Başlık ve düğmeler tema ayarlarından düzenlenir.')}

 <section class="sec w nws"><div class="wrap nwrap"><div class="sh"><h2>Yeni gelenler</h2><a class="lnk" href="#liste-yeni">Tümü (${cnt(p=>p.nw)})</a></div>
  <div class="newgrid">${nw.map((p,i)=>E.card(p,{big:i===0,eager:i<2})).join('')}</div></div></section>

 <section class="sec idx"><div class="wrap"><h2>Koleksiyonlar</h2><div class="ix"><ul class="ixl">${E.COLS.map(c=>`<li><a href="#liste-${c.k}" data-pv="${colImg(c.k)}"><span class="ixn">${c.n}</span><span class="ixd">${esc(c.l)}</span><span class="ixc">${cnt(p=>p.col.includes(c.k))} tasarım</span><img class="ixt" src="${colImg(c.k)}" alt="" loading="lazy"></a></li>`).join('')}</ul><div class="ixp" aria-hidden="true"><img id="ixImg" src="${colImg(E.COLS[0].k)}" alt=""></div></div>
  ${E.note('Koleksiyon görselleri 600 px kaynaktan geliyor; büyük ekranda yeni çekim gerekir.')}</div></section>

 <section class="sec w"><div class="wrap"><div class="sh"><h2>Çok satanlar</h2><a class="lnk" href="#liste-cok-satanlar">Tümü (${cnt(p=>p.best)})</a></div>
  <ol class="sheet">${best.map(p=>`<li><a class="sr1" href="#urun-${p.id}"><img src="${p.c[0].i[0]}" alt="" loading="lazy"><span class="sn"><b>${esc(p.n)}</b><small>${esc(p.tl)}</small></span><span class="sd">${E.dots(p)}</span><span class="spr">${TL(p.p)}</span></a></li>`).join('')}</ol>
  ${E.note('Koleksiyon: mevcut “Best Seller” etiketi. Gerçek satış verisiyle doğrulanmalıdır.')}</div></section>`};
})();
