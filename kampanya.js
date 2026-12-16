/* SEZON KAMPANYASI: ana sayfa, ürün sayfaları ve kampanya listesi yalnızca buradan beslenir.
   Kampanya bitince: anaSayfa / urunSayfasi değerlerini false yapın.
   Yeni kampanya: metinleri ve öğeleri değiştirin (renk: styles.css içindeki .yb). */
(()=>{
const {esc,TL}=E;
const K=E.KAMPANYA={
 anaSayfa:true,
 urunSayfasi:true,
 liste:'yilbasi',
 baslik:'Yılbaşı',vurgu:'kırmızısı',
 metin:'Biraz nostalji, biraz ışıltı, bolca yılbaşı kırmızısı.',
 dugme:'Yılbaşı seçkisi',
 listeMetni:'Bu yılın yılbaşı çekimindeki parçalar.',
 listeRengi:'Kırmızı',
 not:'Parçaların çoğu sipariş üzerine hazırlandığı için teslimat yılbaşından sonraya kalabilir. Tahmini tarih her ürün sayfasında yazar.',
 /* görsel -> paylaşım açıklamasında adı geçen ürün. İlk görsel büyük gösterilir;
    ürün sayfasında ilk beş öğe, ana sayfada tamamı yer alır. */
 ogeler:[
  {f:'yb-dotted',id:'dotted-romance-babydoll',alt:'Yılbaşı ağacının önünde kırmızı Dotted Romance seti'},
  {f:'yb-matilda',id:'matilda-bodysuit',alt:'Beyaz kürk şapka ve çam dalıyla kırmızı Matilda Bodysuit'},
  {f:'yb-fiorenne',id:'fiorenne-bodysuit',alt:'Kırmızı perdelerin önünde Fiorenne Bodysuit'},
  {f:'yb-after',id:'after-midnight-sutyen',alt:'Kırmızı çoraplı bacaklar ve kırmızı topuklularla After Midnight takımı'},
  {f:'yb-marvelle',id:'marvelle-sutyen',alt:'Yılbaşı ağacının altında kırmızı Marvelle takımı'},
  {f:'yb-scandale',id:'scandale-teddy-bodysuit',alt:'Şöminenin önünde kurdeleli Scandale bodysuit'},
  {f:'yb-fleur',id:'fleur-sauvage-jartiyer',alt:'Şeker bastonuyla kırmızı Fleur Sauvage'}]
};

const img=(f,alt)=>`<img src="m/ig/${f}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const oge=(x,i)=>{const p=E.byId[x.id];return p?`<li class="yb${i}"><a href="#urun-${p.id}" tabindex="-1" aria-hidden="true">${img(x.f,x.alt)}</a><a class="tg" href="#urun-${p.id}"><span>${esc(p.n)}</span><small>${esc(p.tl)} · ${TL(p.p)}</small></a></li>`:''};

/* yer: 'ana' | 'urun' */
E.kampanya=yer=>{
 const ana=yer==='ana';
 if(ana?!K.anaSayfa:!K.urunSayfasi)return'';
 const ek=ana?`<li class="yb-k">${img('yb-kurabiye','Kurabiye tabağıyla kırmızı ve beyaz yılbaşı stili')}</li><li class="yb-g2"><b>Hediye mi seçiyorsunuz?</b><span>Bütçeye ve parça türüne göre süzebilirsiniz.</span><a href="#sayfa-hediye-rehberi">Hediye rehberi</a></li>`:'';
 return`<section class="yb${ana?'':' yb-u'}" aria-labelledby="ybh"><div class="wrap">
 <header class="yb-h"><div><h2 id="ybh">${K.baslik} <em>${K.vurgu}</em></h2><p>${K.metin}</p></div><a class="btn light" href="#liste-${K.liste}">${K.dugme}</a></header>
 <ul class="yb-g">${(ana?K.ogeler:K.ogeler.slice(0,5)).map(oge).join('')}${ek}</ul>
 <p class="yb-n">${K.not}</p>
</div></section>`};

const eskiListe=E.listing;
E.listing=key=>{if(key!==K.liste)return eskiListe(key);
 const ids=K.ogeler.map(x=>x.id);
 return{key,title:K.dugme,desc:K.listeMetni,col:null,pills:null,items:E.cat.filter(p=>ids.includes(p.id)).map(p=>({...p,c:[...p.c].sort((a,b)=>(b.n===K.listeRengi)-(a.n===K.listeRengi))}))}};

/* ürün sayfasında: satın alma alanı ve ürün detayından sonra, yorumlar ile öneri şeritlerinden önce */
const eskiUrun=E.productPage;
E.productPage=id=>{const html=eskiUrun(id),p=E.byId[id],blok=p?E.kampanya('urun'):'';
 if(!blok)return html;
 const yorum=E.reviewsHTML(p);
 return html.replace(yorum,()=>'</div>'+blok+'<div class="wrap">'+yorum)};
})();
