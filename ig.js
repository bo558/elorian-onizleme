/* Instagram kaynaklı editoryal bölümler. Görseller @eloriancouturelingerie paylaşımlarındandır;
   ürün eşleşmeleri paylaşım açıklamasında adı geçen ürünlerle sınırlıdır. */
(()=>{
const {$,$$,esc,TL}=E;
const M='m/ig/';

const EXTRA={
 'dotted-romance-babydoll':['yb-dotted'],'matilda-bodysuit':['yb-matilda'],'fiorenne-bodysuit':['yb-fiorenne','gelin-fiorenne'],
 'after-midnight-sutyen':['yb-after'],'marvelle-sutyen':['yb-marvelle'],'scandale-teddy-bodysuit':['yb-scandale'],'fleur-sauvage-jartiyer':['yb-fleur']};
const FILM={'marvelle-sutyen':'film-marvelle'};

const img=(f,alt,cls='')=>`<img class="${cls}" src="${M+f}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const film=(f,label)=>`<div class="film"><video muted loop playsinline preload="none" poster="${M+f}.jpg" data-src="${M+f}.mp4" aria-label="${esc(label)}"></video><button type="button" class="film-b" data-film aria-label="Videoyu oynat"></button></div>`;
const elif=()=>`<section class="elf" aria-labelledby="elfh"><div class="wrap elf-g">
 <div class="elf-p phf tall" role="img" aria-label="Elif Hanım’ın portresi için ayrılan alan"><b>Elif Hanım’ın portresi</b><small>Fotoğraf yakında</small></div>
 <div class="elf-t"><h2 id="elfh">Elif’in Elorian’ı</h2>
  <blockquote><p>“Parçaların çoğunu ben tasarlıyorum, terzim küçük partiler hâlinde üretiyor.”</p><cite>Elif, kurucu ve tasarımcı</cite></blockquote>
  <p><a class="btn" href="#sayfa-hikayemiz">Elif’in hikâyesi</a></p></div>
 <figure class="elf-s">${img('atolye-dikis','Siyah dantel parça dikiş makinesinin altında')}</figure>
 <ul class="elf-d">${[['detay-dantel','El üzerinde işlemeli tül dantel','Dantel'],['detay-kopca','Kopça sırası yakın çekim','Kopça'],['detay-tas','Tül üzerinde taş işleme','Taş işleme']].map(d=>`<li>${img(d[0],d[1])}</li>`).join('')}</ul>
</div></section>`;

const gelin=()=>`<section class="gln" aria-labelledby="glnh"><div class="wrap gln-g">
 <figure class="gln-a">${img('gelin-beyaz','Kabarık kollu beyaz pelerin ve beyaz takım')}</figure>
 <div class="gln-v">${film('film-gelin','Bahçede pembe güllerle beyaz gelin takımı')}</div>
 <div class="gln-t"><h2 id="glnh">Gelin seçkisi</h2><p>Hazırlık sabahı ve balayı için beyaz dantel, saten ve tül.</p><a class="lnk" href="#liste-gelin">Gelin parçalarını gör</a></div>
 <figure class="gln-b">${img('gelin-fiorenne','Taş duvarlı odada beyaz Fiorenne Bodysuit ve sabahlık')}<figcaption>${E.byId['fiorenne-bodysuit']?'<a href="#urun-fiorenne-bodysuit">Fiorenne Bodysuit</a>':''}</figcaption></figure>
</div></section>`;

const girls=()=>`<section class="eg" aria-labelledby="egh">
 <header class="wrap sh"><h2 id="egh">Elorian Girls</h2><a class="lnk" href="https://www.instagram.com/eloriancouturelingerie/" target="_blank" rel="noopener">Instagram’da devamı</a></header>
 <div class="wrap eg-r">
  <figure class="eg1">${img('dunya-organze','Organze kollarla siyah dantel bodysuit, güneş aynasının önünde')}</figure>
  <figure class="eg2">${film('film-marvelle','Siyah beyaz bahçe çekiminde Marvelle takımı')}<figcaption><a href="#urun-marvelle-sutyen">Marvelle</a></figcaption></figure>
  <figure class="eg3">${img('dunya-yelpaze','Elinde yelpazeyle siyah dantel içinde bir kadın')}</figure>
  <figure class="eg4">${img('dunya-korse','Gün ışığında siyah dantel korse')}</figure>
 </div></section>`;

const oldHome=E.home;
E.home=()=>{const h=oldHome();
 const iNew=h.indexOf('<section class="sec w nws"'),iIdx=h.indexOf('<section class="sec idx"'),iBest=h.indexOf('<section class="sec w">',iIdx);
 if(iNew<0||iIdx<0||iBest<0)return h;
 return h.slice(0,iNew)+E.kampanya('ana')+h.slice(iNew,iIdx)+elif()+gelin()+h.slice(iIdx,iBest)+girls()+h.slice(iBest)};

/* ürün sayfası: varsa çekim kareleri */
const oldStory=E.pdpStory;
E.pdpStory=p=>{const shots=EXTRA[p.id]||[],f=FILM[p.id];
 const gal=shots.length||f?`<section class="shots" aria-labelledby="shh"><h2 id="shh">Bu parçanın çekiminden</h2><div class="shots-r">${f?film(f,p.n+' çekim videosu'):''}${shots.map(s=>img(s,p.n+' '+p.tl+' kampanya çekimi')).join('')}</div></section>`:'';
 /* çekim ve ürün detayı ikisi de varsa yan yana; biri yoksa diğeri tam genişlikte */
 const story=oldStory(p);
 return(gal&&story.includes('class="ps1"')?'<div class="duo">'+gal+story+'</div>':gal+story)};

const hikaye=()=>`<div class="hk">
 <header class="wrap hk-h"><h1>Elif’in <em>Elorian</em>’ı</h1><p>Elorian, Elif’in aradığı iç giyimi bulamayınca kendisi tasarlamaya başlamasıyla İstanbul’da doğdu.</p></header>
 <div class="wrap hk-a"><div class="phf tall" role="img" aria-label="Elif Hanım’ın portresi için ayrılan alan"><b>Elif Hanım’ın portresi</b><small>Fotoğraf yakında</small></div>
  <div class="hk-t"><p class="big">“Bedenim değişmişti, iç giyim dünyası ise yerinde sayıyordu. Elorian fikri o dönemde doğdu.”</p><p>Gördüklerim bana ya eski moda ya da incitici geliyordu. Ben de aradığımı kendim tasarlamaya başladım.</p><p>Kıyafetlere çocukluğumdan beri tutkunum. Beni heyecanlandıran, dergilerde gördüklerim değil, boş bir sayfada hayal ettiklerimdi. Klasik anlamda çizim bilmesem de ellerim kalıbı da kumaşı da hep anladı.</p></div></div>
 <div class="wrap hk-b"><figure>${img('atolye-dikis','Siyah dantel parça dikiş makinesinin altında')}</figure>
  <div class="hk-t"><h2>Nasıl üretiyoruz</h2><p>Parçaların çoğunu ben tasarlıyorum, terzim küçük partiler hâlinde üretiyor. Seri üretim yapmıyoruz; her parça özenle hazırlanıyor. Baştan beri böyleydi, böyle de kalacak.</p><a class="lnk" href="#sayfa-atolye">Atölye ve üretim</a></div></div>
 <div class="hk-v"><div class="wrap"><div class="phf wide" role="img" aria-label="Elif Hanım’ın anlatım videosu için ayrılan alan"><b>Elif Hanım’ın videosu</b><small>Kısa video yakında</small></div></div></div>
 <div class="wrap hk-c"><div class="hk-t"><h2>Adı ve lalesi</h2><p>“Elorian” adı, çocukluk arkadaşlarımın bana taktığı Elori lakabı ile elegance (zarafet) sözcüğünün son hecesinden geliyor. Bana hem kişisel hem yumuşak, biraz da cesur geldi; tıpkı yaptığımız parçalar gibi.</p><p>Logodaki lalenin de bir hikâyesi var: yıllardır aklımdan çıkmayan Fringe dizisine küçük bir selam. Dizinin finalinde bir baba, oğluna bir lale çizimi verir. O sahnenin Elorian’da da izi olsun istedim.</p></div><figure>${img('marka-canta','Elorian lale logolu bez çanta')}</figure></div>
 <div class="wrap hk-c rev"><div class="hk-t"><h2>İstanbul ve Paris</h2><p>Koleksiyonlar İstanbul’da şekilleniyor; eller burada çalışıyor. Paris’teki Rue Charlot ise fikirlerin nefes aldığı yer. Bugün Elorian; Fas, Slovakya, Türkiye, Azerbaycan, Birleşik Krallık ve Katar’daki kadınlara ulaşıyor.</p><p>Benim için Elorian iç giyimden fazlası: yumuşaklığın güce dönüştüğü yer.</p><p class="sig">Sevgiyle, Elif</p>${E.draft('Canlı sitedeki Hakkımızda yazısının çevirisi · Elif Hanım onayı gerekir')}</div><figure>${img('detay-dantel','El üzerinde işlemeli tül dantel')}</figure></div>
</div>`;

const atolye=()=>`<div class="hk">
 <header class="wrap hk-h"><h1>Atölye ve üretim</h1><p>“Parçaların çoğunu ben tasarlıyorum, terzim küçük partiler hâlinde dikiyor.”</p></header>
 <div class="wrap hk-b"><figure>${img('atolye-dikis','Siyah dantel parça dikiş makinesinin altında')}</figure>
  <dl class="spec lg"><div><dt>Üretim yeri</dt><dd>Türkiye’de, seçilmiş kumaşlar ve el işçiliğiyle.</dd></div><div><dt>Hazırlanma</dt><dd>Genel hazırlık süresi 10–15 iş günü; ürün sayfasında ürüne özel süre yazar.</dd></div><div><dt>Koleksiyonlar</dt><dd>Sınırlı sayıda üretilir.</dd></div><div><dt>Şehirler</dt><dd>Koleksiyonlar İstanbul’da hazırlanıyor. Paris ve Marakeş’te showroom’umuz var.</dd></div></dl></div>
 <div class="wrap"><ul class="elf-d lg">${[['detay-dantel','El üzerinde işlemeli tül dantel','Dantel'],['detay-kopca','Kopça sırası yakın çekim','Kopça'],['detay-tas','Tül üzerinde taş işleme','Taş işleme']].map(d=>`<li>${img(d[0],d[1])}</li>`).join('')}</ul>
  <div class="phrow"><div class="phf" role="img" aria-label="Atölye görselleri için ayrılan alan"><b>Kumaş masası, eskizler ve atölye</b><small>Fotoğraflar yakında</small></div></div>${E.draft('Bilgiler canlı sitedeki Hakkımızda, SSS ve teslimat sayfalarından alındı · marka onayı gerekir')}</div>
</div>`;

const oldPage=E.staticPage;
E.staticPage=s=>s==='hikayemiz'?hikaye():s==='atolye'?atolye():oldPage(s);

/* videolar: yalnızca ekrandayken ve hareket azaltma kapalıyken oynar */
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const load=v=>{if(!v.src)v.src=v.dataset.src};
const sync=b=>{const v=b.previousElementSibling;b.classList.toggle('playing',!v.paused);b.setAttribute('aria-label',v.paused?'Videoyu oynat':'Videoyu duraklat')};
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target,b=v.nextElementSibling;if(e.isIntersecting){if(!reduce.matches&&!v.dataset.stopped){load(v);v.play().then(()=>sync(b)).catch(()=>{})}}else if(!v.paused){v.pause();sync(b)}}),{threshold:.35});
const scan=()=>$$('.film video:not([data-seen])').forEach(v=>{v.dataset.seen=1;io.observe(v)});
new MutationObserver(scan).observe($('#icerik'),{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-film]');if(!b)return;const v=b.previousElementSibling;if(v.paused){delete v.dataset.stopped;load(v);v.play().then(()=>sync(b)).catch(()=>{})}else{v.dataset.stopped=1;v.pause();sync(b)}});
})();
