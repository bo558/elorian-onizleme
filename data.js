/* Elorian v2: veri ve mantık (alışveriş işlevleri önceki prototipten korunmuştur) */
const E=window.E={cat:[],byId:{},fav:new Set(),cart:[],f:{type:[],color:[],size:[],price:[],stock:false},sort:'onerilen',q:'',pdp:null};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
E.$=$;E.$$=$$;
const TL=n=>Number(n).toLocaleString('tr-TR')+' ₺';E.TL=TL;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));E.esc=esc;
const nz=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');E.nz=nz;
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---- sabit veri ---- */
E.HEX={Siyah:'#1c1a19',Kırmızı:'#b3202e',Bordo:'#6b1d2c',Beyaz:'#f4f1ea',Pembe:'#e7a7b5',Fuşya:'#c2336f',Kobalt:'#2a4aa0',Mavi:'#9fc1e4',Yeşil:'#2f6b46',Krem:'#eadcc0',Lila:'#b9a1d6',Mor:'#6d3c8e',Kahverengi:'#6b4630',Gri:'#8c8c8c',Bej:'#d8c1a4',Leopar:'repeating-radial-gradient(circle at 30% 30%,#2b1d12 0 2px,#b98a4e 2px 6px)',Çiçek:'radial-gradient(circle at 30% 30%,#e7a7b5 0 30%,#f4f1ea 31% 55%,#9fc1a0 56%)'};
E.COLS=[
 {k:'maison-desir',n:'Maison Désir',l:'Bordo ve siyah dantel, eldivenli bodysuit ve sabahlık.'},
 {k:'lumiere-luxe',n:'Lumiére Luxe',l:'Dantel jartiyer takımları ve bodysuit.'},
 {k:'moroccan-muse',n:'Moroccan Muse',l:'Leopar desen; saçak, zincir ve kafes detayları.'},
 {k:'floral-whispers',n:'Floral Whispers',l:'Çiçekli dantel ve işlemeler.'},
 {k:'satin-serenity',n:'Satin Serenity',l:'Saten bodysuit, takım ve gece elbisesi.'},
 {k:'petite-poison',n:'Petite Poison',l:'Babydoll ve renkli dantel takımlar.'},
 {k:'prive',n:'Privé',l:'Seçili tasarımlardan oluşan koleksiyon.'},
 {k:'save-the-date',n:'Save The Date',l:'Çapraz askılı saten takımlar.'}];
E.COLG=E.COLS.filter(c=>c.k!=='moroccan-muse'); /* menü, liste ve aramada gösterilenler */
E.TYPEGROUPS={takimlar:{n:'Takımlar',types:['sutyen','bustiyer','jartiyer','bralet','cupless','korse']},bodysuit:{n:'Bodysuit',types:['bodysuit']},'babydoll-elbise':{n:'Ev Giyim',types:['babydoll','elbise','sabahlik','evgiyimi']},aksesuar:{n:'Aksesuar',types:['aksesuar']}};
E.TYPENAME={sutyen:'Sütyen takımları',bustiyer:'Büstiyer takımları',jartiyer:'Jartiyer takımları',bralet:'Bralet takımları',cupless:'Cupless takımlar',korse:'Korse takımları',bodysuit:'Bodysuit',babydoll:'Babydoll',elbise:'Elbise & gecelik',sabahlik:'Sabahlık',evgiyimi:'Pijama',aksesuar:'Aksesuar'};
E.SIZE={S:[86,90,66,70,90,94],M:[90,94,70,74,94,98],L:[94,100,74,80,98,104],XL:[100,106,80,86,104,110]};
E.CUP=[['A',7.5,10],['B',10,12.5],['C',12.5,15],['D',15,17.5],['E',17.5,20],['F',20,22.5],['G',22.5,25]];

/* ---- veri yükleme ---- */
E.load=async()=>{
  const r=await fetch('catalog.json');E.cat=await r.json();
  E.cat.forEach(p=>{E.byId[p.id]=p});
  (store.get('ecl_fav',[])||[]).forEach(i=>{if(E.byId[i])E.fav.add(i)});
  E.cart=(store.get('ecl_cart',[])||[]).filter(l=>E.byId[l.id]);
};
const avail=p=>p.c.some(c=>Object.values(c.z).some(Boolean));E.avail=avail;
const colAvail=c=>Object.values(c.z).some(Boolean);
E.soldOut=p=>!avail(p);
E.minPrice=p=>p.p;
E.sizesOf=p=>p.sz.filter(s=>s!=='Tek Beden').length?p.sz:['Tek Beden'];
E.colName=c=>c.n||'Tek renk';

/* ---- favoriler ---- */
E.toggleFav=id=>{if(E.fav.has(id)){E.fav.delete(id);E.toast('Favorilerden çıkarıldı')}else{E.fav.add(id);E.toast('Favorilere eklendi')}
 store.set('ecl_fav',[...E.fav]);
 $$(`[data-act="fav"][data-id="${id}"]`).forEach(b=>{const on=E.fav.has(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Favorilerden çıkar':'Favorilere ekle')});
 E.updateCounts();if(E.route&&E.route.name==='favoriler')E.render()};

/* ---- sepet ---- */
E.TOTE='elorian-saklama-kesesi-aksesuar';
E.cartCount=()=>E.cart.reduce((s,l)=>l.id===E.TOTE?s:s+l.qty,0);
E.cartFix=()=>{if(!E.cart.some(l=>l.id!==E.TOTE)&&E.cart.length){E.cart.length=0;E.saveCart();return true}return false};
E.toteOn=()=>E.cart.some(l=>l.id===E.TOTE);
E.toteToggle=on=>{E.cart=E.cart.filter(l=>l.id!==E.TOTE);if(on&&E.byId[E.TOTE])E.cart.push({id:E.TOTE,ci:0,size:E.sizesOf(E.byId[E.TOTE])[0]||'Tek Beden',qty:1});E.saveCart();E.updateCounts();E.renderCart()};
E.cartTotal=()=>E.cart.reduce((s,l)=>s+l.qty*E.byId[l.id].p,0);
E.saveCart=()=>store.set('ecl_cart',E.cart);
E.addLine=(id,ci,size)=>{const _p=E.byId[id];if(_p&&_p.c[ci]&&size&&_p.c[ci].z&&!_p.c[ci].z[size])return false;const k=E.cart.find(l=>l.id===id&&l.ci===ci&&l.size===size);if(k)k.qty=Math.min(k.qty+1,9);else E.cart.push({id,ci,size,qty:1})};
E.addToCart=(id,ci,size)=>{E.addLine(id,ci,size);E.saveCart();E.updateCounts();E.renderCart();E.openDrawer('cartD')};
E.addMany=(lines,open=true)=>{lines.forEach(l=>E.addLine(l.id,l.ci,l.size));E.saveCart();E.updateCounts();E.renderCart();if(E.route.name==="sepet")E.render(true);if(open)E.openDrawer("cartD")};
/* uyumlu parça önerileri: rec.js */
/* öneri kartı: renk + beden seçimi, tek dokunuşla ekleme */
E.sizeOpts=(p,ci)=>{const c=p.c[ci]||p.c[0];return E.sizesOf(p).filter(s=>c.z[s])};
E.setQty=(i,d)=>{const l=E.cart[i];if(!l)return;l.qty+=d;if(l.qty<1)E.cart.splice(i,1);if(l&&l.qty>9)l.qty=9;E.saveCart();E.updateCounts();E.renderCart();if(E.route.name==='sepet')E.render()};
E.rmLine=i=>{E.cart.splice(i,1);E.saveCart();E.updateCounts();E.renderCart();if(E.route.name==='sepet')E.render()};
E.updateCounts=()=>{const n=E.cartCount();$$('.cnt-cart').forEach(e=>e.textContent=n||'');$$('.cnt-fav').forEach(e=>e.textContent=E.fav.size||'')};
/* ---- çekmeceler ---- */
E.openDrawer=id=>{closeAll(true);const d=$('#'+id);d.classList.add('on');if(id!=='srch')setInert(true);$('#bg').classList.add('on');document.body.style.overflow='hidden';E._focus=document.activeElement;setTimeout(()=>{const f=$('button,a,input',d);f&&f.focus()},50)};
const setInert=v=>['#proto','#hdr','#icerik','#ftr','#sticky'].forEach(s=>{const e=document.querySelector(s);if(e){if(v)e.setAttribute('inert','');else e.removeAttribute('inert')}});const closeAll=quiet=>{setInert(false);$$('.drawer.on,.search.on').forEach(d=>d.classList.remove('on'));$('#bg').classList.remove('on');$('#zoom').classList.remove('on');document.body.style.overflow='';if(!quiet&&E._focus&&E._focus.focus){try{E._focus.focus()}catch(e){}}};E.closeAll=closeAll;
/* ---- beden hesaplayıcı (gerçek tabloya göre) ---- */
E.calc=(bust,under,waist)=>{if(!bust)return null;let size=null;for(const [k,v] of Object.entries(E.SIZE)){if(bust<=v[1]){size=k;break}}
 let note='';if(bust<86){size=null;note='Ölçünüz tablodaki en küçük aralığın (86 cm) altında. Size uygun bedeni birlikte belirleyelim.'}else if(!size){size=null;note='Ölçünüz tablodaki en büyük aralığın (106 cm) üstünde. Size uygun bedeni birlikte belirleyelim.'}
 let cup=null;if(under){const d=bust-under;const c=E.CUP.find(x=>d>=x[1]&&d<x[2]);cup=c?c[0]:(d<7.5?'A’dan küçük':'G üzeri')}
 let wn='';if(waist&&size&&E.SIZE[size]&&(waist>E.SIZE[size][3]||waist<E.SIZE[size][2]))wn='Bel ölçünüz bu bedenin aralığı dışında; bel ve göğüs farklı bedenlere düşüyorsa büyük olanı tercih etmeniz önerilir.';
 return{size,cup,note,wn}};
E.calcHTML=r=>!r?'Ölçülerinizi girin; bedeninizi gösterelim.':!r.size?`<b>Tablo dışı ölçü</b><span>${r.note} <a href="#sayfa-iletisim">Bize yazın</a>.</span>`:`<b>${r.size} beden${r.cup?` · ${r.cup} kap`:''}</b><span>${[r.note,r.wn].filter(Boolean).join(' ')||'Beden tablomuzdaki göğüs aralığına göre hesaplanır.'}</span>`;
/* ---- tarih yardımcıları ---- */
E.addBiz=(d,n)=>{const x=new Date(d);while(n>0){x.setDate(x.getDate()+1);const w=x.getDay();if(w!==0&&w!==6)n--}return x};
E.subBiz=(d,n)=>{const x=new Date(d);while(n>0){x.setDate(x.getDate()-1);const w=x.getDay();if(w!==0&&w!==6)n--}return x};
E.fd=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
E.fdy=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
E.sure=r=>r[0]+'–'+r[1]+' gün';
E.eta=p=>{const pr=E.HAZIRLIK_ISTISNA[p.id]||E.HAZIRLIK;return{prod:pr,from:E.addBiz(new Date(),pr[0]),to:E.addBiz(new Date(),pr[1])}};
/* ---- liste mantığı ---- */
E.listing=key=>{let items=E.cat.slice(),title='Tüm koleksiyon',desc='Elorian’ın tüm tasarımları.',col=null,pills=null,crumbs=[];
 const tg=E.TYPEGROUPS[key];
 if(key==='tum'){}
 else if(key==='yeni'){items=items.filter(p=>p.nw);title='Yeni gelenler';desc='Son koleksiyondan parçalar.'}
 else if(key==='cok-satanlar'){items=items.filter(p=>p.best);title='Çok satanlar';desc='Mağazanın çok satan parçaları.'}
 else if(key==='gelin'){items=items.filter(p=>p.br);title='Gelin Seçkisi';desc='Beyaz, fildişi ve özel gün parçaları.'}
 else if(key==='tekrar-stokta'){items=items.filter(p=>p.back);title='Tekrar stokta';desc='Yeniden stoğa giren tasarımlar.'}
 else if(tg){items=items.filter(p=>tg.types.includes(p.ty));title=tg.n;desc=({takimlar:'Sütyen, büstiyer, jartiyer, bralet, cupless ve korse takımları.',bodysuit:'Dantel, tül ve saten bodysuit’ler.','babydoll-elbise':'Babydoll, gece elbisesi, sabahlık ve pijama.',aksesuar:'Çorap, bacak aksesuarı, saklama kesesi ve tamamlayıcı parçalar.'})[key];if(tg.types.length>1)pills=tg.types.map(t=>({k:t,n:E.TYPENAME[t]}))}
 else if(E.TYPENAME[key]){items=items.filter(p=>p.ty===key);title=E.TYPENAME[key];desc=''}
 else{const c=E.COLS.find(c=>c.k===key);if(c){col=c;items=items.filter(p=>p.col.includes(key));title=c.n;desc=c.l}else return null}
 return{key,title,desc,col,items,pills}};
E.applyFilters=items=>{const f=E.f;let r=items.filter(p=>{
  if(f.type.length&&!f.type.includes(p.ty))return false;
  if((f.color.length||f.size.length)&&!p.c.some(c=>(!f.color.length||f.color.includes(c.n))&&(!f.size.length||f.size.some(s=>c.z[s]))))return false;
  if(f.price.length&&!f.price.some(b=>{const[lo,hi]=b.split('-').map(Number);return p.p>=lo&&p.p<=hi}))return false;
  if(f.stock){const ok=p.c.some(c=>(!f.color.length||f.color.includes(c.n))&&Object.values(c.z).some(v=>v>0));if(!ok)return false}return true});
 const s=E.sort;if(s==='fiyat-artan')r.sort((a,b)=>a.p-b.p);else if(s==='fiyat-azalan')r.sort((a,b)=>b.p-a.p);else if(s==='yeni')r.sort((a,b)=>b.pub.localeCompare(a.pub));else r.sort((a,b)=>(avail(b)-avail(a))||(b.best-a.best)||b.pub.localeCompare(a.pub));
 return r};
E.PRICES=[['0-1499','1.500 ₺ altı'],['1500-2499','1.500 – 2.499 ₺'],['2500-2999','2.500 – 2.999 ₺'],['3000-99999','3.000 ₺ ve üstü']];
E.activeCount=()=>E.f.type.length+E.f.color.length+E.f.size.length+E.f.price.length+(E.f.stock?1:0);
E.resetFilters=()=>{E.f={type:[],color:[],size:[],price:[],stock:false}};
/* ---- arama ---- */
E.PAGES=[{t:'Bakım rehberi',h:'#sayfa-bakim-rehberi',k:'bakim yikama dantel elde yikama utu kurutma'},{t:'Kargo ve teslimat',h:'#sayfa-kargo-teslimat',k:'kargo teslimat uretim sure takip yurt disi'},{t:'İade ve değişim',h:'#sayfa-iade-degisim',k:'iade degisim hijyen muhur iptal'},{t:'Sık sorulan sorular',h:'#sayfa-sss',k:'sss soru odeme guvenli uretim'},{t:'Hikâyemiz',h:'#sayfa-hikayemiz',k:'hakkimizda hikaye kurucu lale paris istanbul elif'},{t:'Hediye rehberi',h:'#sayfa-hediye-rehberi',k:'hediye sevgili yildonumu yilbasi'},{t:'İletişim',h:'#sayfa-iletisim',k:'iletisim mail ulas magaza showroom'}];
E.search=q=>{const t=nz(q).trim();if(!t)return{p:[],c:[],g:[]};const words=t.split(/\s+/);
 const hay=p=>nz([p.n,p.tl,p.ty,E.TYPENAME[p.ty],p.c.map(c=>c.n).join(' '),p.col.map(k=>(E.COLS.find(c=>c.k===k)||{}).n).join(' '),p.br?'gelin bridal dugun':'',p.feats.join(' '),p.fabs.join(' '),p.tpl==='set'?'takim set':''].join(' '));
 const sc=p=>{const h=hay(p),n=nz(p.n);let s=0;for(const w of words){if(!h.includes(w))return 0;s+=n.startsWith(w)?5:n.includes(w)?3:1}return s};
 const prods=E.cat.map(p=>[p,sc(p)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||avail(b[0])-avail(a[0])).map(x=>x[0]);
 const cols=E.COLG.filter(c=>words.every(w=>nz(c.n+' '+c.l).includes(w)));
 const pages=E.PAGES.filter(g=>words.every(w=>nz(g.t+' '+g.k).includes(w)));
 return{p:prods,c:cols,g:pages}};