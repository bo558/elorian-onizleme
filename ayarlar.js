/* MERKEZİ AYARLAR: menü sezon başlığı, kampanya şeridi, statik bannerlar, koleksiyon kartları, Elorian Girls,
   beden etiketleri. İçerik değişince yalnızca bu dosya düzenlenir.
   Görsel gösterimi: {f:'dosya'} = m/ig/dosya.jpg · {p:['ürün-id',renk,görsel]} = katalogdaki ürün görseli. */

/* 1) Sezonluk menü başlığı (menünün ilk sırası). gorunur:false yapılırsa menüden kalkar.
   Başlık, bağlantı ve görseller değiştirilebilir; Yılbaşı'nın ürün listesi kampanya.js içinde tanımlıdır.
   Örnek: {baslik:'Sevgililer Günü', href:'#liste-sevgililer-gunu', gorunur:true} */
E.SEZON={baslik:'Yılbaşı',href:'#liste-yilbasi',gorunur:true,gorseller:['yb-dotted','yb-matilda','yb-fiorenne']};

/* Süreler (iş günü). HAZIRLIK standarttır; sipariş üzerine üretilen ürünler marka bildirince
   HAZIRLIK_ISTISNA içine {'ürün-id':[en az,en çok]} olarak eklenir. KARGO_TR ayrı bir süredir. */
E.HAZIRLIK=[1,3];
E.HAZIRLIK_ISTISNA={};
E.KARGO_TR=[5,7];

/* 2) Beden gösterimi: yalnızca ekrandaki etiket değişir. Varyant kimliği, stok ve sepet mantığı S/M/L/XL ile devam eder.
   Bu etiket sütyen ölçüsüyle ilişkisi olmayan ürünlerde (külot, aksesuar, tek beden) kullanılmaz: bkz. E.szl. */
E.SIZELABEL={S:'S/75B',M:'M/80B',L:'L/85B',XL:'XL/90B'};
E.SIZELABEL_DISI=['l-essentiel-brazilian-aksesuar','divine-curve-amour-babydoll']; /* külot ve büyük beden (XL/XXL/XXXL) babydoll: sütyen ölçüsü etiketi marka onayına kadar uygulanmaz */

/* 3) Kampanya şeridi (Yeni Gelenler'in altı). Yalnızca marka tarafından iletilen iki kampanya vardır.
   Kod, alt sepet tutarı, kapsam, birleştirme ve bitiş tarihi marka tarafından iletilmediği için yazılmaz. */
E.KAMPANYALAR=[
 {ust:'İlk siparişe özel',baslik:'%10 İndirim',gorsel:{f:'marka-paket'},alt:'Elorian paketi',href:'#liste-yeni',baglanti:'Tümünü Gör'},
 {ust:'New Year',baslik:'%30 İndirim',gorsel:{f:'yb-kurabiye'},alt:'Kırmızı ve beyaz yılbaşı stili',href:'#liste-yilbasi',baglanti:'Tümünü Gör'}];
E.KAMPANYA_NOT='Kampanya kapsamı ve koşulları marka onayıyla netleşecek. Bu önizlemede indirim uygulanmaz.';

/* 4) Koleksiyon kartları ve koleksiyon görselleri: tek seri (aynı stüdyo, aynı manken görünümü, aynı ışık).
   Uyumlu çekimi olmayan koleksiyonlar (urun:true) mankensiz ürün görseliyle, serinin sonunda durur. */
E.KOLEKSIYON_KARTLARI=[
 {k:'maison-desir',gorsel:{p:['belladonna-babydoll',0,3]}},
 {k:'lumiere-luxe',gorsel:{p:['novara-babydoll',1,7]}},
 {k:'satin-serenity',gorsel:{p:['marvelle-sutyen',0,1]}},
 {k:'prive',gorsel:{p:['fleurette-bralet',1,1]}},
 {k:'save-the-date',gorsel:{p:['aveline-babydoll',0,1]}},
 {k:'floral-whispers',gorsel:{p:['mia-sutyen',0,1]}},
 {k:'gelin',ad:'Gelin Seçkisi',href:'#liste-gelin',gorsel:{p:['lyria-rouge-bodysuit',1,2]}},
 {k:'moroccan-muse',urun:true,gorsel:{p:['obsidian-jartiyer',0,0]}},
 {k:'petite-poison',urun:true,gorsel:{p:['darling-kiss-sutyen',0,0]}}];

/* 4b) Kategori sayfalarının başlık görseli. */
E.LISTE_GORSEL={
 'yeni':{p:['dear-sinner-bodysuit',0,2]},
 'ic-giyim':{p:['selvya-bralet',2,3]},
 'ev-giyim':{p:['saphira-babydoll',0,1]},
 'gelin':{p:['fiorenne-bodysuit',0,1]},
 'cok-satanlar':{p:['marvelle-sutyen',0,2]}};

/* 5) Statik bannerlar (Alternatif A: Koleksiyonlar'ın altında yan yana iki görsel). */
E.BANNERLAR=[
 {gorsel:{p:['dear-secret-sutyen',0,1]},urun:'dear-secret-sutyen'},
 {gorsel:{p:['whispercut-dentelle-noire-bodysuit',0,1]},urun:'whispercut-dentelle-noire-bodysuit'}];

/* 6) Elorian Girls (ana sayfanın son içerik bölümü). urun: görselde doğrulanan ürün kimlikleri; boşsa eşleşme onay bekliyor. */
E.GIRLS=[
 {f:'dunya-organze',alt:'Organze kollarla siyah dantel bodysuit, güneş aynasının önünde',urun:[]},
 {film:'film-marvelle',alt:'Siyah beyaz bahçe çekiminde Marvelle takımı',urun:['marvelle-sutyen']},
 {f:'dunya-yelpaze',alt:'Elinde yelpazeyle siyah dantel içinde bir kadın',urun:[]},
 {p:['cyrena-bodysuit',0,1],alt:'Yılbaşı ağacının yanında kırmızı Cyréna bodysuit',urun:['cyrena-bodysuit']},
 {f:'dunya-korse',alt:'Gün ışığında siyah dantel korse',urun:[]},
 {p:['reverie-bodysuit',0,1],alt:'Siyah dantel Reverie bodysuit ile bir kadın',urun:['reverie-bodysuit']},
 {p:['charme-boucle-bustiyer',0,1],alt:'Kırmızı saten Charme Bouclé büstiyer takımı',urun:['charme-boucle-bustiyer']},
 {p:['fiorenne-bodysuit',0,1],alt:'Fiorenne dantel ve kurdele bodysuit',urun:['fiorenne-bodysuit']}];
