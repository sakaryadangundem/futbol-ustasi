/* Sakaryaspor Kariyer: maçtan ve haftadan sonra olanların sırası. Para, antrenman, sakatlık ve mesaj kutusuna düşen haberler burada birleşir. Ekrana hiçbir şey çizmez. */
import { BİZ, MEVKİ, zarla, bölge, maçSonrası, sıradaki, sezonSonuç, sezonKapat } from './lig.js';
import { haftaPara, geriGelen, sezonPara, işlem, para, yuv } from './pazar.js';
import { AVR, avrHak, avrKur } from './avrupa.js';
import { kovBak, maçGeliri, sponsor, haftaKulüp, güvenMaç, güvenEkle, gençÇıkar, rekorYaz, hedefSonuç, sözleşmeBitti, kiradanDön, yeniSezonKulüp } from './kulup.js';
import { sözBak } from './olay.js';
import { YOĞ, planı, sakatla, haftaTakım, yazTatili, merkez } from './takim.js';
import { haberVer, maçİzi, zayıfMevki } from './kutu.js';

const SKT = { hafif: 'sakatHafif', ağır: 'sakatAgir', sezon: 'sakatSezon' };
/* maç bitti: yorgunluk, moral, gelişim, kartlar, sakatlık, verilen sözler. bilgi: { oynayan, gol, asist, sarı, kırmızı, pay, sakat: {k, sk} } */
export function maçAkış(d, s, sk, bilgi, { fark, oynandı = false, büyük = 0 }) {
  const olay = (a, v) => haberVer(d, a, v), cezalı = d.kadro.filter(o => o.ceza), kır = new Set(bilgi.kırmızı); maçİzi(d, s, sk, bilgi); rekorYaz(d, { sk, rk: s.ev == BİZ ? s.dep : s.ev }, bilgi);
  const art = maçSonrası(d, { ...bilgi, fark, yenen: sk[1], oynandı, büyük, gel: YOĞ[planı(d).y].gel * merkez(d) }), söz = sözBak(d, bilgi.oynayan);
  for (const o of cezalı) if (!o.ceza) olay('cezaBitti', { o }); for (const i of kır) if (d.kadro[i]) olay('cezaAldi', { o: d.kadro[i], n: 2 }); for (const i of new Set(bilgi.sarı)) if (d.kadro[i]?.ceza == 1 && !kır.has(i)) olay('cezaSari', { o: d.kadro[i] });
  const q = bilgi.sakat, o = q && d.kadro[q.k]; if (o && !o.sk) { sakatla(d, q.k, q.sk); olay(SKT[q.sk.t], { o, n: q.sk.h }); } return { art, söz, sakat: o || null };
}
/* taraftarın o maç için bildikleri (platform.js): fr: penaltılar dahil sonuç, by: önemli maç, gf: rakibin gücü eksi bizimki, lg: lig maçı, kp: kupa */
const maçı = (m, lg) => ({ fr: Math.sign(m.fark), by: m.büyük ? 1 : 0, gf: Math.round(m.güçF || 0), lg: lg ? 1 : 0, kp: m.kupa ? 1 : 0 });
/* hafta kapandı. m: haftaPara'nın maçı (boş haftada null); ek: { aşama, hafta: maçtan önceki hâl, tur: kupada geçtik mi, hakem: 'hata' | 'var', kar } */
export function haftaAkış(d, m, ek = {}) {
  const olay = (a, v) => haberVer(d, a, v), r = zarla(d), eski = new Set(d.gelen), kasa = d.kasa, hb = haftaPara(d, m, { bilet: r => maçGeliri(d, m, r), sponsor: () => sponsor(d) }), kişi = id => d.kadro.find(o => o.id == id), gün = d.gün;
  if (m) olay('macSonrasi', maçı(m, ek.aşama == 'lig' && !m.kupa)); if (ek.hakem) olay(ek.hakem == 'var' ? 'varKarar' : 'hakemHata'); if (ek.kar) olay('karDurdu');
  /* transfer masası */
  for (const g of geriGelen(d, r)) { eski.add(g); if (!g.k) olay('teklifYukseldi', { o: kişi(g.id), t: g.t, x: g.x }); } for (const g of d.gelen) if (!eski.has(g)) olay(g.k ? 'teklifKira' : 'teklif', { o: kişi(g.id), t: g.t, x: g.x }); else if (g.h - gün == 1) olay('teklifSon', { o: kişi(g.id), t: g.t, x: g.x });
  for (const g of hb.geçti) if (kişi(g.id)) olay('teklifCekildi', { o: kişi(g.id), t: g.t }); for (const p of d.havuz) if (p.karşı && !p.hbr) { p.hbr = 1; olay('bizimKarsi', { o: p, t: p.t, x: p.karşı }); }
  haftaKulüp(d, m, olay, r); hb.para = d.kasa - kasa;
  /* antrenman, sakatlar, scout */
  hb.art = haftaTakım(d, olay); if (r() < .3) olay('antrenman'); const yor = d.onbir.map(i => d.kadro[i]).filter(o => o.en < 55).sort((a, b) => a.en - b.en)[0]; if (yor && r() < .4) olay('sakatRisk', { o: yor });
  if (gün % 6 == 2) { const [z, f] = zayıfMevki(d); if (f > 2.5) olay('takviye', { m: MEVKİ[z], b: bölge(z) }); } if (gün % 4 == 0 && r() < .5) olay('sponsor');
  /* kupa, play-off, sezon */
  const k = d.kupa; if (ek.tur != null) olay(ek.tur ? 'kupaTur' : 'kupaElendik'); if (k && !k.bitti && d.aşama == 'lig' && (ek.tur || !k.geçmiş.length && k.hafta - d.hafta == 2 && ek.hafta != d.hafta)) olay('kupaKura', { t: k.rakip });
  if (d.aşama == 'lig' && ek.hafta != d.hafta && d.hafta == d.haftalar.length >> 1) { olay('devreArasi'); hb.genç = gençÇıkar(d, r); for (const o of hb.genç) olay('altyapidanCikti', { o, yaş: o.yaş, m: MEVKİ[o.m] }); } if (d.aşama == 'po' && ek.aşama == 'lig') olay('playoff');
  if (d.aşama == 'bitti') { const son = sezonSonuç(d); if (son == 'şampiyon' || son == 'çıktı' && d.yer == 1) olay('sampiyon'); if (son == 'çıktı') olay('yukseldik'); else if (son == 'düştü') olay('dustuk'); else if (son == 'kaldı') olay('yukselemedik'); olay('sezonSonu'); }
  else önce(d, r, olay);
  olay('hafta'); return hb;
}
/* sıradaki maçın haberleri */
function önce(d, r, olay) { const s = sıradaki(d), rk = s && !s.bay ? (s.ev == BİZ ? s.dep : s.ev) : null, e = rk && d.kadro.find(o => o.et == rk); if (s?.avr) { if (r() < .6) olay('avrupaMac', { t: rk, ev: s.ev == BİZ && !s.tarafsız ? 1 : 0 }); } else if (rk && r() < .75) olay('macOncesi'); if (e) olay('eskiTakim', { o: e }); }
/* Hafta arasındaki Avrupa maçından sonra. Lig haftası ilerlemez: maaş, inşaat, teklif ve sakatlık süresi olduğu gibi kalır. m: haftaAkış'taki gibi; ek.av: avrBitir'in verdiği */
export function araAkış(d, m, ek) {
  const olay = (a, v) => haberVer(d, a, v), r = zarla(d), kasa = d.kasa, v = d.avr, { tur, para: P } = ek.av; if (m.ev && !m.tarafsız) işlem(d, 'Bilet geliri (Avrupa)', maçGeliri(d, m, r)); for (const [y, x] of P) işlem(d, `${AVR[v.k].ad}, ${y}`, x * 1e6);
  güvenMaç(d, m, m.güçF || 0); if (v.bitti == 'kazandı') güvenEkle(d, 15); olay('macSonrasi', maçı(m, false)); if (ek.hakem) olay(ek.hakem == 'var' ? 'varKarar' : 'hakemHata'); if (ek.kar) olay('karDurdu');
  if (v.bitti == 'kazandı') olay('avrupaSampiyon'); else if (tur) olay('avrupaTur'); else if (v.bitti) olay('avrupaElendik'); if (!v.bitti && v.faz != 'lig' && !v.n) olay('avrupaKura', { t: v.rk }); önce(d, r, olay); return { para: d.kasa - kasa, art: [] };
}
/* yeni sezona geçiş. Dönen: sezon başında okunacak satırlar; yönetim hocayı gönderdiyse null */
export function sezonAkış(d) {
  const kr = d.kadro.filter(o => o.kira).map(o => o.ad), lig = d.lig, tk = d.kupa?.bitti == 'kazandı', av = d.avr?.bitti == 'kazandı' ? d.avr.k : null, tuttu = hedefSonuç(d, sezonSonuç(d)); if (kovBak(d)) return null; const H = avrHak(d), v = d.avr, sl = d.lig == 's';
  /* kiradakiler döner, sözleşmesi biten gider, sonra lig yenilenir */
  yazTatili(d); const dön = kiradanDön(d, zarla(d)), git = sözleşmeBitti(d), son = sezonKapat(d), g = d.geçmiş.at(-1); if (tk) g.tk = 1; if (av) g.av = av; if (v) g.avr = [v.k, v.bitti ? v.faz : 'lig'];
  const L = [tuttu ? 'Yönetimin hedefi tuttu, sana güvenleri arttı.' : 'Yönetimin hedefi tutmadı.', ...sezonPara(d, son, kr)]; d.geri = []; yeniSezonKulüp(d, lig); avrKur(d, H);
  if (d.avr) { const P = AVR[d.avr.k]; haberVer(d, 'avrupa'); if (d.avr.faz == 'lig') { işlem(d, `${P.ad}, katılım payı`, P.kat * 1e6); L.push(`${P.ad} lig aşamasındasın. Katılım payı: ${para(yuv(P.kat * 1e6))}`); } else { haberVer(d, 'avrupaKura', { t: d.avr.rk }); L.push(`${P.ad} ön elemesindesin. Rakip: ${d.avr.rk}`); } } if (sl && H.kupa != BİZ) L.push(`Türkiye Kupası'nı ${H.kupa} kazandı.`);
  if (dön.length) L.push(`Kiradan dönenler: ${dön.join(', ')}`); if (git.length) L.push(`Sözleşmesi bitip ayrılanlar: ${git.join(', ')}`); haberVer(d, 'sezonBasi'); haberVer(d, 'hafta'); return L;
}
