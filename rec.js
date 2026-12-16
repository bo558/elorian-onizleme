/* Tamamlayıcı ürün önerisi motoru.
   Satış verisi kullanmaz: tür, koleksiyon, renk, stil ve stok kurallarıyla çalışır.
   İki katman: "tamamlayıcı" (gerçekten birlikte kullanılabilir) ve, hiç yoksa, "alternatif" (benzer parçalar). */
(()=>{
const colAvail=c=>Object.values(c.z).some(Boolean);
const avail=p=>p.c.some(colAvail);

const ROLE=p=>{if(p.tpl==='acc'){const t=p.tl;return /Çorap/.test(t)?'corap':/Bacak/.test(t)?'bacak':/Kapatıcı/.test(t)?'kapatici':/Külot/.test(t)?'kulot':'kese'}
 return({sutyen:'ust',bustiyer:'ust',bralet:'ust',cupless:'cupless',korse:'korse',jartiyer:'jartiyer',bodysuit:'bodysuit',babydoll:'gece',elbise:'gece',sabahlik:'sabahlik',evgiyimi:'ev'})[p.ty]||'ust'};

/* Aksesuar hangi parçayla birlikte kullanılır (değer: öncelik puanı) */
const ACC={
 corap:{jartiyer:60,korse:46,bodysuit:42,gece:40},
 bacak:{jartiyer:38,bodysuit:44,ust:30,cupless:40,korse:36},
 kapatici:{cupless:56,gece:34,bodysuit:32},
 kulot:{ust:52,korse:48,gece:36,ev:30,sabahlik:20}};
/* Farklı giysi türleri yalnızca aynı tasarım ailesi / koleksiyon / sabahlık uyumu varsa eşleşir */
const OUTER=['gece','sabahlik','ev'], INNER=['ust','cupless','korse','jartiyer','bodysuit'];
const STYLE=['Dantel','Fransız dantel','Saten','Tül','File','Transparan doku','Nakış','İpek','Fiyonk / kurdele detayı','Çiçek motifi','Zincir / metal halka','Fırfır detayı','Taş işlemeler'];
const sty=p=>STYLE.filter(k=>p.fabs.includes(k)||p.feats.includes(k));
const styleN=(a,b)=>{const s=sty(a);return sty(b).filter(k=>s.includes(k)).length};
const shareCol=(a,b)=>a.col.some(k=>b.col.includes(k));
const colName=k=>((E.COLS||[]).find(c=>c.k===k)||{}).n||'';

/* Renk uyumu: aynı renk, ya da siyah aksesuarın koyu/kırmızı tonlarla kullanımı */
const NEAR={Bordo:['Kırmızı','Siyah'],Kırmızı:['Bordo'],Beyaz:['Krem','Bej'],Krem:['Beyaz','Bej'],Bej:['Krem','Beyaz']};
const leopar=p=>p.feats.includes('Leopar desen')||p.c.some(c=>c.n==='Leopar');
/* mine: ana ürünün renk adları; dönen değer: partnerde kullanılacak stoktaki renk sırası ya da -1 */
const colorFor=(mine,q,near)=>{if(q.c.every(c=>!c.n))return q.c.findIndex(colAvail);
 let i=q.c.findIndex(c=>colAvail(c)&&mine.includes(c.n));if(i>=0)return i;
 if(near){i=q.c.findIndex(c=>colAvail(c)&&mine.some(m=>(NEAR[m]||[]).includes(c.n)));if(i>=0)return i}
 return -1};
const coloursOf=(p,ci)=>{if(ci!=null&&p.c[ci]&&p.c[ci].n)return[p.c[ci].n];const a=p.c.filter(colAvail);return(a.length?a:p.c).map(c=>c.n).filter(Boolean)};

/* Tek bir çift için tamamlayıcı puanı; uyumsuzsa null */
const pair=(p,q,ci)=>{
 if(q.id===p.id||q.id===E.TOTE||!avail(q))return null;
 const rp=ROLE(p),rq=ROLE(q),mine=coloursOf(p,ci),sc=shareCol(p,q),same=q.n===p.n&&q.ty!==p.ty&&p.tpl!=='acc'&&q.tpl!=='acc';
 if(p.id===E.TOTE)return null;
 /* aksesuar ana ürünse, ters yönde aynı kurallar */
 if(p.tpl==='acc'){if(q.tpl==='acc')return null;const w=(ACC[rp]||{})[rq];if(!w)return null;
  if(leopar(p)&&!(leopar(q)||q.c.some(c=>colAvail(c)&&c.n==='Siyah')))return null;
  const i=colorFor(mine,q,true);if(i<0)return null;
  return{p:q,ci:i,w:w+styleN(p,q)*5+(sc?10:0),why:'Bu aksesuarla kullanılabilir'}}
 if(q.tpl==='acc'){const w=(ACC[rq]||{})[rp];if(!w)return null;
  if(rq==='kapatici'&&!(rp==='cupless'||p.feats.includes('Açık sırt')||p.feats.includes('Transparan doku')||p.fabs.includes('Transparan doku')))return null;
  if(leopar(q)&&!(leopar(p)||mine.includes('Siyah')))return null;
  const i=colorFor(mine,q,true);if(i<0)return null;
  return{p:q,ci:i,w:w+styleN(p,q)*5+(sc?10:0),why:{corap:'Çorapla tamamlayın',bacak:'Bacak detayı ekleyin',kapatici:'Altına, görünmeden',kulot:'Alternatif alt parça'}[rq]}}
 /* giysi + giysi */
 if(same)return{p:q,ci:Math.max(0,colorFor(mine,q,true)),w:100,why:'Aynı tasarımın diğer parçası'};
 const cross=(OUTER.includes(rp)&&INNER.includes(rq))||(INNER.includes(rp)&&OUTER.includes(rq));
 if(!cross)return null;
 const robe=rp==='sabahlik'||rq==='sabahlik',i=colorFor(mine,q,false);
 if(sc&&i>=0)return{p:q,ci:i,w:70+styleN(p,q)*6,why:'Aynı koleksiyon, aynı renk'};
 if(robe&&i>=0)return{p:q,ci:i,w:50+styleN(p,q)*6,why:'Üzerine, aynı renkte'};
 if(sc){const j=colorFor(mine,q,true);if(j>=0)return{p:q,ci:j,w:44+styleN(p,q)*6,why:'Aynı koleksiyon'}}
 return null};

/* Katalog genelinde aynı parçaların sürekli öne çıkmasını engellemek için kullanım sayacı */
let usage=null;
const base=(p,ci)=>E.cat.map(q=>pair(p,q,ci)).filter(Boolean);
const buildUsage=()=>{usage={};E.cat.forEach(p=>{base(p).sort((a,b)=>b.w-a.w).slice(0,5).forEach(o=>{usage[o.p.id]=(usage[o.p.id]||0)+1})})};
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
const rank=(p,o)=>o.w-Math.min(12,(usage[o.p.id]||0)/3)+(hash(p.id+'|'+o.p.id)%100)/25;

E.partners=(p,n=5,ci=null)=>{if(!p)return[];if(!usage)buildUsage();
 return base(p,ci).sort((a,b)=>rank(p,b)-rank(p,a)).slice(0,n)};

/* Alternatifler: tamamlayıcı bulunamadığında; aynı tür/grup, koleksiyon, renk, stil ve fiyat yakınlığı */
E.alternatives=(p,n=5,ci=null)=>{const mine=coloursOf(p,ci),rp=ROLE(p);
 const pool=E.cat.filter(q=>q.id!==p.id&&q.id!==E.TOTE&&avail(q));
 return pool.map(q=>{const rq=ROLE(q),grp=rp===rq||(INNER.includes(rp)&&INNER.includes(rq))||(OUTER.includes(rp)&&OUTER.includes(rq));
   if(!grp&&p.tpl!=='acc')return null;
   const i=colorFor(mine,q,true);
   const w=(q.ty===p.ty?30:0)+(shareCol(p,q)?20:0)+(i>=0&&mine.length?18:0)+styleN(p,q)*6-Math.abs(q.p-p.p)/400+(p.tpl==='acc'&&q.tpl==='acc'?20:0)+(hash(p.id+q.id)%100)/25;
   return{p:q,ci:i>=0?i:q.c.findIndex(colAvail),w,why:'Benzer parça'}}).filter(Boolean).sort((a,b)=>b.w-a.w).slice(0,n)};

/* Ürün sayfası için: önce tamamlayıcı, hiç yoksa alternatif */
E.suggest=(p,n=5,ci=null)=>{if(p.id===E.TOTE){return{kind:'kese',list:E.cat.filter(q=>q.tpl==='set'&&avail(q)&&q.fabs.includes('Dantel')).sort((a,b)=>b.best-a.best||hash(a.id)-hash(b.id)).slice(0,n).map(q=>({p:q,ci:q.c.findIndex(colAvail),w:1,why:'Kesede saklanacak parçalar'}))}}
 const c=E.partners(p,n,ci);if(c.length)return{kind:'tamam',list:c};
 return{kind:'alt',list:E.alternatives(p,n,ci)}};

/* Sepet: sepetteki her parçanın tamamlayıcılarını sırayla dağıtır; hiç yoksa benzer parçalar */
E.recsFor=(lines,n=6)=>{const have=new Set(lines.map(l=>l.id));
 const lists=(kind)=>lines.filter(l=>E.byId[l.id]&&l.id!==E.TOTE).map(l=>(kind==='tamam'?E.partners(E.byId[l.id],8,l.ci):E.alternatives(E.byId[l.id],8,l.ci)).filter(o=>!have.has(o.p.id)));
 const merge=ls=>{const out=[],seen=new Set();for(let i=0;i<8&&out.length<n;i++)ls.forEach(L=>{const o=L[i];if(o&&!seen.has(o.p.id)&&out.length<n){seen.add(o.p.id);out.push(o)}});return out};
 const c=merge(lists('tamam'));return c.length?{kind:'tamam',list:c}:{kind:'alt',list:merge(lists('alt'))}};
})();
