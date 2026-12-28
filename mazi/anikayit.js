/* ANI DUVARI kaydı. Yayındaki sitede window.ORTAK vardır ve anılar Firestore'da durur (düz fetch ile, ek kitaplık inmez). ORTAK yoksa (taslak) her şey yalnız bu telefonda kalır.
   ani/{uid}: {m, ad, k, t} onay bekleyen anı. Yalnız yazan ve yönetici okur, bir kişinin aynı anda tek bekleyeni olur.
   duvar/son: {l:[{k, m, ad, t}], n} kabul edilen en yeni anılar; duvar/{1..n}: dolunca ayrılan eski sayfalar. Herkes okur, yalnız yönetim paneli yazar (../yonetim).
   Kurallar: ../firebase/firestore.rules */
const O = window.ORTAK || null, D = O?.deneme, P = O && `projects/${O.projectId}/databases/(default)/documents`;
const FS = (D ? 'http://127.0.0.1:8088' : 'https://firestore.googleapis.com') + '/v1/', KT = D ? 'http://127.0.0.1:9099/identitytoolkit.googleapis.com' : 'https://identitytoolkit.googleapis.com', JT = D ? 'http://127.0.0.1:9099/securetoken.googleapis.com' : 'https://securetoken.googleapis.com';
export const YEREL = !O, EN = { m: 280, ad: 24, az: 10 };
const oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, yaz = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* gizli sekme */ } };
const KİM = 'futbolustasi-ani-kim', BEN = 'futbolustasi-ani-ben', YR = 'futbolustasi-ani-yerel';
/* satır sonları ve art arda boşluklar tek boşluk olur; görünmeyen ve yön değiştiren işaretler atılır */
export const sade = s => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim();
const anahtar = () => [...crypto.getRandomValues(new Uint8Array(9))].map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');

/* ---------- Ağ ---------- */
async function iste(u, o = {}) {
  let r; try { r = await fetch(u, { ...o, signal: AbortSignal.timeout?.(15e3) }); } catch { throw 'bağlantı'; }
  if (r.ok) return r.json(); if (r.status == 404) return null; throw r.status == 403 || r.status == 401 ? 'ret' : r.status == 429 ? 'sınır' : 'bağlantı';
}
let jet = '', uid = '', biter = 0;
/* yeni: kimliği olmayana adsız kimlik açılır; yalnız anı gönderilirken istenir */
async function kimlik(yeni) {
  if (jet && Date.now() < biter) return true; const k = oku(KİM), al = (j, r, u, s) => { jet = j; uid = u; biter = Date.now() + (s - 120) * 1e3; yaz(KİM, { r, u }); return true; };
  if (k?.r) { try { const y = await iste(`${JT}/v1/token?key=${O.apiKey}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: k.r }) }); if (y) return al(y.id_token, y.refresh_token, y.user_id, +y.expires_in); } catch (e) { if (e == 'bağlantı' && !navigator.onLine) throw e; } }
  if (!yeni) return false; const y = await iste(`${KT}/v1/accounts:signUp?key=${O.apiKey}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}' }); if (!y) throw 'bağlantı'; return al(y.idToken, y.refreshToken, y.localId, +y.expiresIn);
}
const B = () => ({ authorization: 'Bearer ' + jet, 'content-type': 'application/json' }), çöz = v => 'stringValue' in v ? v.stringValue : 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'timestampValue' in v ? Date.parse(v.timestampValue) : v.arrayValue ? (v.arrayValue.values || []).map(çöz) : v.mapValue ? alan(v.mapValue.fields) : null, alan = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, çöz(v)]));
const belge = async (yol, h) => { const y = await iste(FS + P + '/' + yol, h ? { headers: B() } : {}); return y && alan(y.fields); };
/* sıralama (puankayit.js) aynı kimliği ve ağı kullanır */
export const ağ = { iste, kimlik, belge, FS, P, B, uid: () => uid || oku(KİM)?.u || '' };

/* ---------- Duvardakiler ---------- */
const temiz = l => (Array.isArray(l) ? l : []).filter(a => a && typeof a.m == 'string').map(a => ({ k: String(a.k || ''), m: sade(a.m).slice(0, EN.m), ad: sade(a.ad).slice(0, EN.ad), t: +a.t || 0 })).reverse();
let son = null, sonT = 0;
/* en yeni sayfa: {l: yeniden eskiye, n: kaç eski sayfa var} */
export async function duvar(taze) { if (YEREL) { const y = oku(YR) || {}; return { l: temiz(y.duv), n: 0 }; } if (son && !taze && Date.now() - sonT < 6e4) return son; const y = await belge('duvar/son'); sonT = Date.now(); return son = { l: temiz(y?.l), n: y?.n || 0 }; }
export const sayfa = async i => temiz((await belge('duvar/' + i))?.l);

/* ---------- Benim anım ---------- */
export const benim = () => oku(BEN);
/* 'bekliyor' | 'duvarda' | 'yok' (kabul edilmedi) | null. Duvardaki hâli panelden gelir, anı eskidiyse yazanın kaydı da silinir */
export async function durum() {
  const b = benim(); if (!b) return null; if (YEREL) { const y = oku(YR) || {}; return (y.bek || []).some(a => a.k == b.k) ? 'bekliyor' : (y.duv || []).some(a => a.k == b.k) ? 'duvarda' : 'yok'; }
  if (await kimlik(false)) { const d = await belge('ani/' + uid, true); if (d?.k == b.k && !d.e) return 'bekliyor'; }
  const w = await duvar(true); if (w.l.some(a => a.k == b.k)) return 'duvarda'; for (let i = w.n; i > Math.max(0, w.n - 2); i--) if ((await sayfa(i)).some(a => a.k == b.k)) return 'duvarda'; return 'yok';
}
export const unut = () => yaz(BEN, null);
/* döner: 'tamam' | 'ret' | 'sınır' | 'bağlantı' */
export async function gönder({ m, ad }) {
  const a = { k: anahtar(), m: sade(m).slice(0, EN.m), ad: sade(ad).slice(0, EN.ad) };
  if (YEREL) { const y = oku(YR) || {}; yaz(YR, { ...y, bek: [...(y.bek || []), { ...a, t: Date.now() }] }); yaz(BEN, { ...a, t: Date.now() }); return 'tamam'; }
  try {
    await kimlik(true); await iste(`${FS}${P}:commit`, { method: 'POST', headers: B(), body: JSON.stringify({ writes: [{ update: { name: `${P}/ani/${uid}`, fields: Object.fromEntries(Object.entries(a).map(([k, v]) => [k, { stringValue: v }])) }, updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }] }] }) });
    yaz(BEN, { ...a, t: Date.now() }); return 'tamam';
  } catch (e) { return typeof e == 'string' ? e : 'bağlantı'; }
}
export async function geriÇek() { if (YEREL) { const y = oku(YR) || {}, b = benim(); yaz(YR, { ...y, bek: (y.bek || []).filter(a => a.k != b?.k) }); unut(); return true; } try { if (await kimlik(false)) await iste(`${FS}${P}:commit`, { method: 'POST', headers: B(), body: JSON.stringify({ writes: [{ delete: `${P}/ani/${uid}` }] }) }); unut(); return true; } catch { return false; } }

/* ---------- Taslaktaki deneme paneli: gerçek panelin yaptığını bu telefondaki kayıtta yapar ---------- */
export const denemeP = YEREL && {
  oku: async () => { const y = oku(YR) || {}; return { bekleyen: [...(y.bek || [])].sort((a, b) => a.t - b.t).map(a => ({ ...a, id: a.k })), duvar: [...(y.duv || [])].reverse() }; },
  kabul: async a => { const y = oku(YR) || {}; yaz(YR, { bek: (y.bek || []).filter(b => b.k != a.k), duv: [...(y.duv || []).filter(b => b.k != a.k), { k: a.k, m: a.m, ad: a.ad, t: a.t }] }); },
  sil: async a => { const y = oku(YR) || {}; yaz(YR, { ...y, bek: (y.bek || []).filter(b => b.k != a.k) }); },
  kaldır: async a => { const y = oku(YR) || {}; yaz(YR, { ...y, duv: (y.duv || []).filter(b => b.k != a.k) }); },
};
