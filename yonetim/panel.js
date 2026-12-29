/* Dijital tribün yönetim paneli. Yetki burada değil veritabanı kurallarında: ../firebase/firestore.rules (yonetici, ekli).
   Veri: koltuk/{blok} oturanlar (herkes okur), kisi/{uid} gerçek ziyaretçinin kaydı, ekli/{id} panelden eklenenler (yalnız yönetici),
   ani/{uid} onay bekleyen anılar, duvar/{son, 1, 2..} kabul edilenler (../mazi/anikayit.js), lig/{hepsi, sezon} Mazi ligi sıralaması, ligengel/{uid} listeye giremeyenler (../mazi/puankayit.js) */
import * as F from './fb.js';
import {isimler} from './isim.js';
import {TRİBÜN, belge, no, yer, yerAdı, boşYerler, bul} from './koltuk.js';
import {adSüz} from '../adsuz.js';
import {aniPaneli} from '../mazi/anipanel.js';

const $ = i => document.getElementById(i), tr = n => n.toLocaleString('tr'), küçük = a => a.toLocaleLowerCase('tr'), kat = (e, a, ...c) => { const x = Object.assign(document.createElement(e), a); x.append(...c.filter(c => c != null)); return x; };
const O = window.ORTAK, app = F.initializeApp(O, 'yonetim'); /* ayrı ad: oyundaki koltuk hesabına karışmaz */
const auth = F.initializeAuth(app, { persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence] }), db = F.getFirestore(app);
if (O.deneme) { F.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8088); }
const K = b => F.doc(db, 'koltuk', b), alan = n => new F.FieldPath('k', n), BELGE = ['00', '01', '02', '03', '10', '11', '12', '13', '14', '15', '20', '21', 'd'];

/* ---------- Şifre: anahtar telefonda türetilir, şifrenin kendisi hiçbir yere gitmez ---------- */
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), bayt = s => new TextEncoder().encode(s);
const anahtar = async s => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bayt('futbol-ustasi/yonetim/1'), iterations: 6e5 }, await crypto.subtle.importKey('raw', bayt(s.normalize('NFC')), 'PBKDF2', false, ['deriveBits']), 256));
const özet = async s => hex(await crypto.subtle.digest('SHA-256', bayt(s)));
const HATA = { 'permission-denied': 'Bu iş için yetki yok. Çıkış yapıp yeniden gir.', 'resource-exhausted': 'Firebase\'in günlük ücretsiz sınırı doldu, yarın yeniden dene.', 'değişti': 'Bu anı az önce geri çekildi ya da değişti, liste yenilendi.' };
const hata = e => { console.warn(e); return HATA[e?.code] || 'Bağlantı kurulamadı, internetine bakıp yeniden dene.'; };
const göster = (e, y) => { e.textContent = y || ''; e.hidden = !y; };

async function gir(şifre) {
  const s = await anahtar(şifre);
  if (!auth.currentUser) await F.signInAnonymously(auth);
  await F.setDoc(F.doc(db, 'yonetici', auth.currentUser.uid), { s });
}
const kapı = e => { $('uyg').hidden = true; $('kapi').hidden = false; $('giris').hidden = e != 'giris'; $('kurulum').hidden = e != 'kurulum'; scrollTo(0, 0); };
$('gKur').onclick = () => kapı('kurulum'); $('kGeri').onclick = () => kapı('giris');
$('giris').onsubmit = async e => {
  e.preventDefault(); const b = $('gBas'); if (b.disabled) return; b.disabled = true; b.textContent = 'Bakılıyor…'; göster($('gHata'));
  try { await gir($('gSifre').value); $('gSifre').value = ''; await başla(); } catch (x) { göster($('gHata'), x?.code == 'permission-denied' ? 'Şifre yanlış ya da kurulum daha yapılmadı.' : hata(x)); }
  b.disabled = false; b.textContent = 'Giriş yap';
};
let kural = '';
$('kSifre').oninput = () => { kural = ''; $('kKopya').disabled = $('kGir').disabled = true; $('kMetin').hidden = true; for (const i of ['k2', 'k3', 'k4']) $(i).classList.add('sönük'); };
$('kForm').onsubmit = async e => {
  e.preventDefault(); const s = $('kSifre').value, b = $('kHazir'); göster($('kHata')); if (s.length < 10) return göster($('kHata'), 'Şifre en az 10 karakter olsun.'); if (/^(.)\1*$|^(0?123456789\d*|sakarya(spor)?(54|1965|5454)*)$/i.test(s)) return göster($('kHata'), 'Bu şifre kolay tahmin edilir, başka bir şey yaz.');
  b.disabled = true; b.textContent = 'Hazırlanıyor…';
  try {
    const r = await fetch('../firebase/firestore.rules', { cache: 'no-store' }), m = r.ok ? await r.text() : ''; if (m.split('@@OZET@@').length != 2) throw 0;
    kural = m.replace('@@OZET@@', await özet(await anahtar(s))); $('kKopya').disabled = false; $('k2').classList.remove('sönük'); $('kSifre').blur(); $('k2').scrollIntoView({ block: 'center', behavior: 'smooth' });
  } catch { göster($('kHata'), 'Kurallar indirilemedi, yeniden dene.'); }
  b.disabled = false; b.textContent = 'Kuralları hazırla';
};
$('kKopya').onclick = async () => {
  const b = $('kKopya'); for (const i of ['k3', 'k4']) $(i).classList.remove('sönük'); $('kGir').disabled = false;
  try { await navigator.clipboard.writeText(kural); b.textContent = 'Kopyalandı'; setTimeout(() => b.textContent = 'Yeniden kopyala', 2500); } catch { const t = $('kMetin'); t.hidden = false; t.value = kural; t.focus(); t.select(); b.textContent = 'Kutudaki yazıyı elle kopyala'; }
};
$('kGir').onclick = async () => {
  const b = $('kGir'); b.disabled = true; b.textContent = 'Bakılıyor…'; göster($('kHata2'));
  try { await gir($('kSifre').value); $('kSifre').value = ''; await başla(); } catch (x) { göster($('kHata2'), x?.code == 'permission-denied' ? 'Yeni kurallar henüz görünmüyor. Publish\'e bastığından emin ol, bir dakika bekleyip yeniden dene.' : hata(x)); }
  b.disabled = false; b.textContent = 'Yayınladım, giriş yap';
};
$('aSifre').onclick = () => kapı('kurulum');
$('aÇık').onclick = async () => { try { await F.deleteDoc(F.doc(db, 'yonetici', auth.currentUser.uid)); } catch { /* kayıt kalsa da oturum kapanır */ } await auth.signOut(); kapı('giris'); };

/* ---------- Veri ---------- */
let L = [], EK = [], ENG = [], seç = new Set(), süz = 'hep', açık = 60;
/* süzgecin kaçırdığı, kelime içine gizlenmiş küfürler; yalnız işaretler, kendiliğinden bir şey silmez */
const KÖTÜ = /s[iı]?ken|s[iı]km|s[iı]kt|anan[iı]|am[iı]na|am[iı]n[iı]|yarra|g[öo]t[üu]?n|g[öo]tveren|ibne|p[iı]ç|puşt|gavat|kahpe|orosp|şeref|serefs|haysiyet|salak|aptal|gerizek|dangalak|kaşar|sürtük|yavşak|t[aı]şş?ak|penis|sex|porn/, KOC = /korfez|kocaeli|izmit|gebze|golcuk|(^|\D)41$|^41(\D|$)/;
/* aramada büyük küçük, ı i, ş s farkı aranmaz */
const yalın = a => küçük(a).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
const düz = a => küçük(a).replace(/0/g, 'o').replace(/1(?=\p{L})/gu, 'i').replace(/3(?=\p{L})/gu, 'e').replace(/4(?=\p{L})/gu, 'a').replace(/[ ._-]/g, '');
const kötüMü = a => !!adSüz(a) || KÖTÜ.test(düz(a));
async function oku() {
  $('yenile').classList.add('dön');
  try {
    const [k, e, n] = await Promise.all([F.getDocs(F.collection(db, 'koltuk')), F.getDocs(F.collection(db, 'ekli')), F.getDocs(F.query(F.collection(db, 'kisi'), F.where('e', '>', '')))]);
    EK = e.docs.map(d => ({ id: d.id, t: d.data().t?.toMillis?.() || Date.now(), b: d.data().b || '', k: d.data().k || {} })).sort((a, b) => b.t - a.t);
    const ek = new Map(EK.flatMap(x => Object.entries(x.k).map(([n, a]) => [n, [a, x.id]])));
    L = k.docs.flatMap(d => Object.entries(d.data().k || {}).map(([n, a]) => { const e = ek.get(n); return { n, ad: String(a), y: yer(n), yad: yerAdı(yer(n)), ek: e && e[0] == a ? e[1] : '', kötü: kötüMü(String(a)), koc: KOC.test(yalın(String(a))) }; }));
    L.sort((a, b) => b.kötü - a.kötü || a.ad.localeCompare(b.ad, 'tr') || a.y - b.y); ENG = n.docs.map(d => ({ id: d.id, ad: d.data().e })).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    await aniOku(); await ligOku(); const var_ = new Set(L.map(x => x.n)); for (const s of seç) if (!var_.has(s)) seç.delete(s); çiz();
  } finally { $('yenile').classList.remove('dön'); }
}
const görünen = () => { const a = yalın($('aS').value.trim()); return L.filter(x => (süz == 'hep' || süz == 'kötü' && x.kötü || süz == 'koc' && x.koc || süz == 'ek' && x.ek || süz == 'ziy' && !x.ek) && (!a || yalın(x.ad).includes(a) || yalın(x.yad).includes(a))); };

/* ---------- Oturanlar ---------- */
const ikon = k => { const s = 'http://www.w3.org/2000/svg', v = document.createElementNS(s, 'svg'), u = document.createElementNS(s, 'use'); v.setAttribute('class', 'ik'); v.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#i-' + k); v.append(u); return v; };
function çiz() {
  const ek = L.filter(x => x.ek).length; $('ozet').textContent = `${tr(L.length)} kişi oturuyor` + (ek ? `, ${tr(ek)} tanesi eklediğin` : '');
  const S = [['hep', 'Hepsi', L.length], ['kötü', 'Şüpheli', L.filter(x => x.kötü).length], ['koc', 'Kocaeli', L.filter(x => x.koc).length], ...(ek ? [['ek', 'Eklediklerin', ek], ['ziy', 'Ziyaretçiler', L.length - ek]] : [])];
  if (!S.some(s => s[0] == süz)) süz = 'hep';
  $('süz').replaceChildren(...S.map(([v, ad, n]) => { const b = kat('button', { onclick() { süz = v; açık = 60; çiz(); } }, ad, kat('small', { textContent: tr(n) })); b.setAttribute('aria-pressed', v == süz); return b; }));
  const G = görünen(), hep = G.length > 0 && G.every(x => seç.has(x.n)); $('lSay').textContent = G.length == L.length ? 'Kaldıracağını işaretle' : `${tr(G.length)} kişi`; $('lHep').textContent = hep ? 'Seçimi bırak' : 'Görünenleri seç'; $('lHep').hidden = !G.length || süz == 'hep' && !$('aS').value.trim() && !hep;
  $('lHep').onclick = () => { for (const x of G) hep ? seç.delete(x.n) : seç.add(x.n); çiz(); };
  $('liste').replaceChildren(...G.slice(0, açık).map(x => { const b = kat('button', { onclick() { seç.has(x.n) ? seç.delete(x.n) : seç.add(x.n); b.setAttribute('aria-checked', seç.has(x.n)); seçimÇiz(); } }, kat('i', {}, ikon('tik')), kat('span', {}, kat('b', { textContent: x.ad }), kat('small', { textContent: x.yad })), x.kötü ? kat('em', { className: 'kötü', textContent: 'şüpheli' }) : x.ek ? kat('em', { textContent: 'eklenen' }) : null); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', seç.has(x.n)); return kat('li', {}, b); }), ...(G.length > açık ? [kat('li', {}, kat('button', { id: 'lDaha', className: 'yan', style: 'display:block;text-align:center', textContent: `${tr(G.length - açık)} kişi daha göster`, onclick() { açık += 200; çiz(); } }))] : []));
  $('liste').hidden = !G.length; göster($('lBoş'), G.length ? '' : L.length ? { kötü: 'Şüpheli görünen isim yok.', koc: 'Kocaeli ile ilgili isim yok.' }[$('aS').value ? '' : süz] || 'Bu aramaya uyan kimse yok.' : 'Tribünde kimse yok.'); seçimÇiz(); ekliÇiz(); engelÇiz();
}
function seçimÇiz() { $('seçili').hidden = !seç.size || !document.querySelector('[data-v=liste][aria-current]'); $('sSay').textContent = `${tr(seç.size)} kişi seçili`; const G = görünen(), hep = G.length && G.every(x => seç.has(x.n)); if (!$('lHep').hidden) $('lHep').textContent = hep ? 'Seçimi bırak' : 'Görünenleri seç'; }
$('aS').oninput = () => { süz = 'hep'; açık = 60; çiz(); }; /* arama herkeste arar */ $('aS').onkeydown = e => { if (e.key == 'Enter') $('aS').blur(); };
$('sVaz').onclick = () => { seç.clear(); çiz(); };
$('sSil').onclick = async () => {
  const X = L.filter(x => seç.has(x.n)), z = X.filter(x => !x.ek).length, r = await sor(X.length == 1 ? `${X[0].ad} kaldırılsın mı?` : `${tr(X.length)} kişi kaldırılsın mı?`, X.length == 1 ? X[0].yad : X.slice(0, 40).map(x => x.ad).join(', ') + (X.length > 40 ? ` ve ${tr(X.length - 40)} kişi daha` : ''), 'Kaldır', z > 0);
  if (r) await iş(async () => { const g = await kaldır(X, r.engel); seç.clear(); await oku(); bildir(`${tr(X.length)} kişi kaldırıldı`, g); });
};

/* seçilenleri kaldırır; gerçek ziyaretçinin kendi kaydı da boşaltılır ki eski yerine karışamasın. Döner: geri alma işi */
async function kaldır(X, engel) {
  const U = []; const z = X.filter(x => !x.ek).map(x => x.n);
  for (let i = 0; i < z.length; i += 30) U.push(...(await F.getDocs(F.query(F.collection(db, 'kisi'), F.where('yer', 'in', z.slice(i, i + 30))))).docs.map(d => ({ id: d.id, yer: d.data().yer, ad: d.data().ad })));
  const silinen = [];
  for (let i = 0; i < X.length; i += 200) {
    const P = X.slice(i, i + 200), blok = [...new Set(P.map(x => belge(x.y)))], pu = U.filter(u => P.some(x => x.n == u.yer)), pe = [...new Set(P.map(x => x.ek).filter(Boolean))], s = [];
    await F.runTransaction(db, async t => {
      s.length = 0; const oku = async r => (await t.get(r)).data(), kd = await Promise.all(blok.map(b => oku(K(b)))), ud = await Promise.all(pu.map(u => oku(F.doc(db, 'kisi', u.id)))), ed = await Promise.all(pe.map(e => oku(F.doc(db, 'ekli', e))));
      blok.forEach((b, j) => { const v = P.filter(x => belge(x.y) == b && kd[j]?.k?.[x.n] === x.ad); if (v.length) { t.update(K(b), ...v.flatMap(x => [alan(x.n), F.deleteField()])); s.push(...v); } });
      pu.forEach((u, j) => { if (ud[j]?.yer == u.yer) t.update(F.doc(db, 'kisi', u.id), { yer: '', ad: '', ...(engel ? { e: u.ad || 'isimsiz' } : {}) }); });
      pe.forEach((e, j) => { if (!ed[j]) return; const v = P.filter(x => x.ek == e && x.n in ed[j].k); if (v.length == Object.keys(ed[j].k).length) t.delete(F.doc(db, 'ekli', e)); else if (v.length) t.update(F.doc(db, 'ekli', e), ...v.flatMap(x => [alan(x.n), F.deleteField()])); });
    });
    silinen.push(...s);
  }
  return async () => { /* geri al: yeri hâlâ boşsa eskisi gibi oturur */
    const blok = [...new Set(silinen.map(x => belge(x.y)))], ekler = Map.groupBy ? Map.groupBy(silinen.filter(x => x.ek), x => x.ek) : silinen.filter(x => x.ek).reduce((m, x) => m.set(x.ek, [...(m.get(x.ek) || []), x]), new Map());
    await F.runTransaction(db, async t => {
      const kd = await Promise.all(blok.map(async b => (await t.get(K(b))).data()?.k || {})), ud = await Promise.all(U.map(async u => (await t.get(F.doc(db, 'kisi', u.id))).data())), ed = await Promise.all([...ekler.keys()].map(async e => (await t.get(F.doc(db, 'ekli', e))).data())), döndü = new Set();
      blok.forEach((b, j) => { const v = silinen.filter(x => belge(x.y) == b && !(x.n in kd[j]) && !U.some((u, i) => u.yer == x.n && ud[i]?.yer)); if (v.length) { t.update(K(b), ...v.flatMap(x => [alan(x.n), x.ad])); v.forEach(x => döndü.add(x.n)); } });
      U.forEach((u, i) => { if (!ud[i]) return; if (döndü.has(u.yer)) t.update(F.doc(db, 'kisi', u.id), { yer: u.yer, ad: u.ad, e: F.deleteField() }); else if (ud[i].e) t.update(F.doc(db, 'kisi', u.id), { e: F.deleteField() }); });
      [...ekler].forEach(([e, v], j) => { const k = Object.fromEntries(v.filter(x => döndü.has(x.n)).map(x => [x.n, x.ad])); const eski = EK0.get(e) || {}; if (!Object.keys(k).length) return; if (ed[j]) t.update(F.doc(db, 'ekli', e), ...Object.entries(k).flatMap(([n, a]) => [alan(n), a])); else t.set(F.doc(db, 'ekli', e), { t: new Date(eski.t || Date.now()), b: eski.b || '', k }); });
    });
    await oku(); bildir('Geri alındı');
  };
}
const EK0 = new Map(); /* kaldırılan toplu eklemenin tarihi, geri almak için */

/* ---------- Kişi ekle ---------- */
let eTür = 'r', eN = 100, eT = -1, ad_ = [];
const uygun = a => !adSüz(a) && !KÖTÜ.test(düz(a)), basılı = (e, f) => { for (const b of e.children) b.setAttribute('aria-pressed', f(b)); };
const kaçKişi = () => eTür == 'y' ? yazılan().iyi.length : eN || Math.min(1000, Math.max(0, Math.floor(+$('eNi').value || 0)));
const yazılan = () => { const T = $('eYm').value.split(/[\n,;]+/).map(a => a.replace(/\s+/g, ' ').trim()).filter(Boolean); return { iyi: T.filter(a => a.length < 15 && uygun(a)).slice(0, 1000), kötü: T.filter(a => a.length > 14 || !uygun(a)) }; };
function ekleÇiz(yeni) {
  basılı($('eTür'), b => b.dataset.v == eTür); basılı($('eN'), b => +b.dataset.n == eN); basılı($('eT'), b => +b.dataset.t == eT); $('eR').hidden = $('eÖn').hidden = eTür != 'r'; $('eY').hidden = eTür != 'y'; $('eNk').hidden = !!eN;
  const n = kaçKişi(); if (eTür == 'r' && (yeni || ad_.length != n)) ad_ = isimler(n, L.map(x => x.ad), uygun);
  $('eÖr').textContent = ad_.slice(0, 24).join(', ') + (ad_.length > 24 ? ` ve ${tr(ad_.length - 24)} isim daha` : ''); $('eÖn').hidden = eTür != 'r' || !n;
  const k = eTür == 'y' ? yazılan().kötü : []; göster($('eYh'), k.length ? `Bunlar eklenmez, uzun ya da uygun değil: ${k.slice(0, 6).join(', ')}${k.length > 6 ? '…' : ''}` : '');
  $('eBas').disabled = !n; $('eBas').textContent = n ? `${tr(n)} kişi ekle` : eTür == 'y' ? 'İsim yaz' : 'Sayı yaz';
}
$('eT').append(...['Karışık', ...TRİBÜN].map((ad, i) => { const b = kat('button', { textContent: ad }); b.dataset.t = i - 1; return b; }));
const dokun = (i, f) => $(i).onclick = e => { const b = e.target.closest('button'); if (b) f(b.dataset); };
dokun('eTür', d => { eTür = d.v; ekleÇiz(); }); dokun('eN', d => { eN = +d.n; ekleÇiz(); if (!eN) $('eNi').focus(); }); dokun('eT', d => { eT = +d.t; ekleÇiz(); });
$('eNi').oninput = $('eYm').oninput = () => ekleÇiz(); $('eKar').onclick = () => ekleÇiz(true);
$('eBas').onclick = () => iş(async () => {
  const A = eTür == 'y' ? yazılan().iyi : ad_; if (!A.length) return; const t0 = eT, id = await ekleYaz(A, t0);
  if (eTür == 'y') $('eYm').value = ''; ad_ = []; await oku(); ekleÇiz(); const e = EK.find(x => x.id == id);
  bildir(`${tr(A.length)} kişi tribüne oturdu`, e && (async () => { await topluKaldır([e]); await oku(); bildir('Geri alındı'); }));
});
/* koltuklar işlemin içinde okunup seçilir: o sırada biri oturursa işlem baştan alınır, kimsenin yeri alınmaz */
async function ekleYaz(A, t0) {
  const r = F.doc(F.collection(db, 'ekli')); let az = 0;
  await F.runTransaction(db, async t => {
    const D = BELGE.filter(b => b != 'd'), kd = new Map(await Promise.all(D.map(async b => { const s = await t.get(K(b)); return [b, s.exists() ? s.data().k || {} : null]; }))), Y = boşYerler(A.length, y => no(y) in (kd.get(belge(y)) || {}), t0); az = Y.length;
    if (az < A.length) throw { code: 'yer-yok' };
    const k = Object.fromEntries(Y.map((y, i) => [no(y), A[i]])); for (const b of D) { const v = Object.entries(k).filter(([n]) => n.startsWith(b + '-')); if (!v.length) continue; if (kd.get(b)) t.update(K(b), ...v.flatMap(([n, a]) => [alan(n), a])); else t.set(K(b), { k: Object.fromEntries(v) }); }
    t.set(r, { t: F.serverTimestamp(), b: t0 < 0 ? 'Karışık' : TRİBÜN[t0], k });
  }); return r.id;
}
async function topluKaldır(E) {
  for (const e of E) await F.runTransaction(db, async t => {
    const s = await t.get(F.doc(db, 'ekli', e.id)); if (!s.exists()) return; const k = s.data().k || {}, D = [...new Set(Object.keys(k).map(n => n.split('-')[0]))], kd = await Promise.all(D.map(async b => (await t.get(K(b))).data()?.k || {}));
    D.forEach((b, j) => { const v = Object.keys(k).filter(n => n.startsWith(b + '-') && kd[j][n] === k[n]); if (v.length) t.update(K(b), ...v.flatMap(n => [alan(n), F.deleteField()])); }); t.delete(s.ref);
  });
}
const zaman = t => new Date(t).toLocaleString('tr', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
function ekliÇiz() {
  for (const e of EK) EK0.set(e.id, e); $('eGeç').hidden = !EK.length; $('eHep').hidden = EK.length < 2; const say = e => Object.keys(e.k).length;
  $('eL').replaceChildren(...EK.map(e => kat('li', {}, kat('span', {}, kat('b', { textContent: `${tr(say(e))} kişi, ${e.b || 'Karışık'}` }), kat('small', { textContent: zaman(e.t) })), kat('button', { className: 'yan kır', textContent: 'Kaldır', onclick: () => sorKaldır([e]) }))));
  $('eHep').onclick = () => sorKaldır(EK);
}
async function sorKaldır(E) { const n = E.reduce((t, e) => t + Object.keys(e.k).length, 0); if (await sor(`Eklediğin ${tr(n)} kişi kaldırılsın mı?`, 'Gerçek ziyaretçilere dokunulmaz.', 'Kaldır')) iş(async () => { await topluKaldır(E); await oku(); ekleÇiz(); bildir(`Eklediğin ${tr(n)} kişi kaldırıldı`); }); }

/* ---------- Anı duvarı ----------  Onaylanan anılar duvar/son belgesinde birikir, 40'ı geçince eski 20'si kendi sayfasına ayrılır: ziyaretçi duvarı tek okumayla görür */
const DV = n => F.doc(db, 'duvar', n), AN = u => F.doc(db, 'ani', u), KÖTÜS = new RegExp('^(' + KÖTÜ.source + ')'), sözKötü = m => m.split(/[^\p{L}\p{N}]+/u).some(w => w && KÖTÜS.test(düz(w)));
let AE = []; const sayfadan = f => async a => F.runTransaction(db, async t => { const s = await t.get(DV(a.s)), l = s.data()?.l || [], y = f([...l], a); if (y) t.set(DV(a.s), { ...s.data(), l: y }); });
const aniK = {
  async oku() {
    const [b, w] = await Promise.all([F.getDocs(F.collection(db, 'ani')), F.getDocs(F.collection(db, 'duvar'))]), H = b.docs.map(d => ({ ...d.data(), id: d.id, t: d.data().t?.toMillis?.() || 0 })); AE = H.filter(a => a.e);
    const S = w.docs.map(d => [d.id, d.data().l || []]).sort((a, b) => (b[0] == 'son' ? 1e9 : +b[0]) - (a[0] == 'son' ? 1e9 : +a[0])); return { bekleyen: H.filter(a => !a.e).sort((a, b) => a.t - b.t), duvar: S.flatMap(([s, l]) => l.map((a, i) => ({ ...a, s, i })).reverse()) };
  },
  async kabul(a) {
    try { await F.runTransaction(db, async t => {
      const s = await t.get(AN(a.id)), w = (await t.get(DV('son'))).data() || {}; if (!s.exists() || s.data().m !== a.m || s.data().ad !== a.ad) throw { code: 'değişti' };
      let l = [...(w.l || []).filter(x => x.k != a.k), { k: a.k, m: a.m, ad: a.ad, t: a.t }], n = w.n || 0; if (l.length > 40) { t.set(DV(String(++n)), { l: l.slice(0, 20) }); l = l.slice(20); } t.set(DV('son'), { l, n }); t.delete(AN(a.id));
    }); } catch (e) { if (e?.code == 'değişti') await ANP.oku(); throw e; }
  },
  sil: (a, engel) => engel ? F.setDoc(AN(a.id), { e: a.ad || 'İsimsiz', t: F.serverTimestamp() }) : F.deleteDoc(AN(a.id)),
  kaldır: sayfadan((l, a) => l.filter(x => x.k != a.k)), geriKoy: sayfadan((l, a) => { if (l.some(x => x.k == a.k)) return null; l.splice(a.i, 0, { k: a.k, m: a.m, ad: a.ad, t: a.t }); return l; }),
};
const aniSay = () => { const n = ANP.V.bekleyen.length, r = $('aniR'); r.hidden = !n; r.textContent = n > 99 ? '99+' : n; };
const ANP = aniPaneli($('aniL'), aniK, { iş: f => iş(f), şüpheli: sözKötü, bildir, değişti: () => { aniSay(); engelÇiz(); }, sor: a => sor('Bu anı silinsin mi?', a.m, 'Sil', ['Bir daha yazamasın', 'Aynı tarayıcıdan yeni anı gönderemez']) });
/* veritabanında eski kurallar duruyorsa panelin geri kalanı çalışmaya devam eder */
async function aniOku() { try { await ANP.oku(); $('aniKural').hidden = true; $('aniL').hidden = false; aniSay(); } catch (e) { if (e?.code != 'permission-denied') throw e; $('aniKural').hidden = false; $('aniL').hidden = true; } }
$('aniKur').onclick = () => kapı('kurulum');

/* ---------- Mazi ligi sıralaması ----------  Satır hem bütün sezonların hem kendi sezonunun listesindedir, ikisinden birden kaldırılır */
let LE = []; const LG = n => F.doc(db, 'lig', n), LEN = u => F.doc(db, 'ligengel', u);
async function ligOku() {
  let D; try { const [a, b] = await Promise.all([F.getDocs(F.collection(db, 'lig')), F.getDocs(F.collection(db, 'ligengel'))]); D = a.docs; LE = b.docs.map(d => ({ id: d.id, e: d.data().e })); }
  catch (e) { if (e?.code != 'permission-denied') throw e; $('siL').replaceChildren(); $('siB').hidden = false; $('siB').textContent = 'Sıralama için veritabanı kurallarının yenisi gerekiyor. Ayarlar\'dan şifreni yeniden belirle, kuralları kopyalayıp Firebase\'e yapıştır.'; return; }
  /* kişinin en iyi satırı görünür; ilk 100'e giremeyen yalnız sezon listesinde olabilir */
  const M = new Map; for (const d of D) for (const [u, s] of Object.entries(d.data().k || {})) if (!M.has(u) || M.get(u).p < s.p) M.set(u, { ...s, u }); const S = [...M.values()].sort((a, b) => b.p - a.p || b.a - a.a); $('siB').hidden = !!S.length; $('siB').textContent = 'Listede kimse yok.';
  $('siL').replaceChildren(...S.map(s => kat('li', { className: sözKötü(s.ad) ? 'kötü' : '' }, kat('em', { textContent: s.p }), kat('span', {}, kat('b', { textContent: s.ad }), kat('small', { textContent: `${s.y}-${String(s.y + 1).slice(2)}, ${s.g} galibiyet, ${s.b} beraberlik, ${s.m} yenilgi` })), kat('button', { className: 'yan', textContent: 'Kaldır', onclick: async () => {
    const r = await sor(`${s.ad} listeden kaldırılsın mı?`, `${s.p} puanlık satırı silinir.`, 'Kaldır', ['Bir daha giremesin', 'Aynı tarayıcıdan sıralamaya yazılamaz']); if (!r) return;
    iş(async () => { if (r.engel) await F.setDoc(LEN(s.u), { e: s.ad, t: F.serverTimestamp() }); await F.runTransaction(db, async t => { for (const d of D) if (d.data().k?.[s.u]) t.update(LG(d.id), alan(s.u), F.deleteField()); }); await ligOku(); engelÇiz(); bildir(`${s.ad} listeden kaldırıldı`); }); } }))));
}

/* ---------- Ayarlar ---------- */
function engelÇiz() { $('nBoş').hidden = !!(ENG.length + AE.length + LE.length); $('nL').replaceChildren(...LE.map(x => kat('li', {}, kat('span', {}, kat('b', { textContent: x.e }), kat('small', { textContent: 'Sıralamaya giremiyor' })), kat('button', { className: 'yan', textContent: 'Engeli kaldır', onclick: () => iş(async () => { await F.deleteDoc(LEN(x.id)); await ligOku(); engelÇiz(); bildir(`${x.e} yeniden sıralamaya girebilir`); }) }))), ...AE.map(x => kat('li', {}, kat('span', {}, kat('b', { textContent: x.e }), kat('small', { textContent: 'Anı yazamıyor' })), kat('button', { className: 'yan', textContent: 'Engeli kaldır', onclick: () => iş(async () => { await F.deleteDoc(AN(x.id)); await aniOku(); engelÇiz(); bildir(`${x.e} yeniden anı yazabilir`); }) }))), ...ENG.map(x => kat('li', {}, kat('b', { textContent: x.ad }), kat('button', { className: 'yan', textContent: 'Engeli kaldır', onclick: () => iş(async () => { await F.runTransaction(db, async t => { t.update(F.doc(db, 'kisi', x.id), { e: F.deleteField() }); }); await oku(); bildir(`${x.ad} yeniden oturabilir`); }) })))); }

/* ---------- Ortak ---------- */
let meşgul = 0, bT = 0;
async function iş(f) { if (meşgul) return; meşgul = 1; document.body.style.cursor = 'progress'; const B = ['eBas', 'sSil'].map($), y = $('eBas').textContent; for (const b of B) b.disabled = true; if ($('eBas').offsetParent) $('eBas').textContent = 'Bekle…'; try { await f(); } catch (x) { $('eBas').textContent = y; bildir(x?.code == 'yer-yok' ? 'Bu tribünde o kadar boş koltuk yok.' : hata(x)); } finally { meşgul = 0; document.body.style.cursor = ''; for (const b of B) b.disabled = false; ekleÇiz(); } }
function bildir(y, geri) { const b = $('bildir'), d = b.lastElementChild; clearTimeout(bT); b.firstElementChild.textContent = y; d.hidden = !geri; d.onclick = () => { b.hidden = true; iş(geri); }; b.hidden = false; bT = setTimeout(() => b.hidden = true, geri ? 12000 : 4500); }
function sor(b, y, düğme, engel) { const d = $('onay'); $('oB').textContent = b; $('oY').textContent = y; $('oT').textContent = düğme; $('oE').hidden = !engel; { const [e1, e2] = Array.isArray(engel) ? engel : ['Bir daha oturamasın', 'Aynı tarayıcıdan yeniden koltuk alamaz']; $('oE').firstElementChild.replaceChildren(e1, kat('small', { textContent: e2 })); } $('oEn').checked = false; d.returnValue = ''; d.showModal(); return new Promise(r => { d.onclose = () => r(d.returnValue == 'evet' && { engel: !!engel && $('oEn').checked }); $('oT').onclick = () => d.close('evet'); $('oV').onclick = () => d.close(''); d.onclick = e => { if (e.target == d) d.close(''); }; }); }
document.querySelector('#uyg>nav').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (!v) return; for (const b of document.querySelectorAll('#uyg>nav button')) b.dataset.v == v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); for (const s of document.querySelectorAll('#uyg [data-s]')) s.hidden = s.dataset.s != v; if (v == 'ekle') ekleÇiz(); seçimÇiz(); scrollTo(0, 0); };
$('yenile').onclick = () => iş(oku);
let son = 0; document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('uyg').hidden && !meşgul && Date.now() - son > 6e4) { son = Date.now(); oku().catch(() => {}); } });
async function başla() { await oku(); son = Date.now(); $('kapi').hidden = true; $('uyg').hidden = false; ekleÇiz(); scrollTo(0, 0); }
await auth.authStateReady();
if (!auth.currentUser) kapı(location.hash == '#kurulum' ? 'kurulum' : 'giris');
else try { await başla(); } catch (x) { kapı('giris'); if (x?.code != 'permission-denied') göster($('gHata'), hata(x)); }
if (O.deneme) window.panel = { oku, get L() { return L; }, get EK() { return EK; }, boşYerler, bul };
