/* Futbol Ustası: çalımın sahadaki karşılığı. mac.js çağırır: m maç, p topu kullanan oyuncu. Ekrana bir şey çizmez.
   p.dr 'z' iken oyuncunun hızını ve topun yerini calim.js'deki tarif belirler; hareketin can alıcı anında yakındaki rakipler aldanıp aldanmadıklarına bakar ('u' durumu). */
import { iz, ÇBUL, çalımSeç } from './calim.js';
const D = Math.PI / 180, TAU = Math.PI * 2, G = 9.81, sınır = (x, a, b) => (x < a ? a : x > b ? b : x), uz = (a, b, c, d) => Math.hypot(a - c, b - d), açıF = a => a - TAU * Math.round(a / TAU);
const yolu = (q, t) => (q.h.y ? iz(q.h.y, t, 1) * (q.h.yönlü ? Math.abs(q.aç) : 1) : 0) * q.s;

/* a0: hareketin ölçüldüğü yön (radyan), s: 1 sola -1 sağa çıkış, aç: yönlü harekette varılacak yön (derece, sola artı), koş: başlarken koşuyor muydu */
export function çalımBaşla(m, p, h, s, a0, aç = 0, koş = false, n = 0) {
  const eski = p.dr == 'z' ? p.ç : null, top = m.top, t0 = eski ? Math.min(p.dt, h.baş ?? .16) : 0, v0 = Math.hypot(p.vx, p.vz), q = { h, s, a0, aç, koş, n, t0, V: Math.min(p.hız, h.Vm ?? 99, Math.max(h.Vn ?? 3.2, eski ? eski.V : v0)), bıraktı: false, işledi: false, hata: false };
  /* gövde ve top bir anda sıçramasın diye aradaki fark yavaşça erir */ q.yo = açıF(a0 - Math.atan2(p.yz, p.yx)) / D - yolu(q, t0); const c = Math.cos(a0), i = Math.sin(a0), dx = top.x - p.x, dz = top.z - p.z; q.bo = [(dx * i - dz * c) * s - iz(h.b, t0, 1, 1), top.y - iz(h.b, t0, 2, 1), dx * c + dz * i - iz(h.b, t0, 3, 1)];
  /* zor hareket, tekniği düşük oyuncuda bazen ayağından açılır */ q.hata = !m.alış && m.r() < Math.max(0, h.zor - 2) * .05 * (1.2 - p.be); p.ç = q; p.dr = 'z'; p.dt = t0; p.dv = 0; p.ha = null; p.kon = 0; p.wf = null; m.fin = null; p.en = Math.max(30, p.en - (eski ? .2 : .35) * h.zor); return q;
}
/* bir adım: hız ve gövde yönü */
export function çalımYürü(m, p, dt) {
  const q = p.ç, h = q.h, t = Math.min(p.dt, h.T), a = q.a0 - (yolu(q, t) + q.yo * Math.exp(-(t - q.t0) * 15)) * D, c = Math.cos(a), i = Math.sin(a), vi = iz(h.h, t, 1, 1) * q.V, vs = iz(h.h, t, 2, 1) * q.s, dx = c * vi + i * vs - p.vx, dz = i * vi - c * vs - p.vz, l = Math.hypot(dx, dz), e = 48 * dt; if (l > e) { p.vx += dx / l * e; p.vz += dz / l * e; } else { p.vx += dx; p.vz += dz; }
  const b = a - (h.d ? iz(h.d, t, 1) * q.s : 0) * D; p.yx = Math.cos(b); p.yz = Math.sin(b); q.a = a;
}
/* top ayağın gittiği yerde; süresi gelince ayaktan çıkar */
export function çalımTop(m, p, dt) {
  const q = p.ç, h = q.h, top = m.top, t = Math.min(p.dt, h.T), k = Math.exp(-(t - q.t0) * 20), ox = top.x, oz = top.z, x = (iz(h.b, t, 1, 1) + q.bo[0] * k) * q.s, y = iz(h.b, t, 2, 1) + q.bo[1] * k, z = iz(h.b, t, 3, 1) + q.bo[2] * k, c = Math.cos(q.a0), i = Math.sin(q.a0);
  top.x = p.x + c * z + i * x; top.z = p.z + i * z - c * x; top.y = Math.max(.11, y); top.vx = (top.x - ox) / dt; top.vz = (top.z - oz) / dt; top.vy = 0; top.son = p.t; top.sonP = p;
  if (!q.işledi && t >= h.an) { q.işledi = true; if (q.hata) return açıl(m, p, q); if (!h.s) kandır(m, p, q); } if (h.s && !q.bıraktı && t >= h.s.t) at(m, p, q);
}
const serbest = (m, p) => { const top = m.top; top.s = null; top.son = p.t; top.sonP = p; top.fx = top.gs = 0; m.alıcı = p; m.alT = m.vurT = m.t; m.vurP = p; m.kros = m.pasA = m.ofs = m.ofsK = m.şutB = m.fin = null; m.yolT = 0; };
/* ayağından açıldı: top yakına kaçar, kim yetişirse */
function açıl(m, p, q) { const a = q.a + (m.r() - .5) * 1.1, v = 5.5 + m.r() * 2.5; q.bıraktı = true; serbest(m, p); m.top.vx = Math.cos(a) * v; m.top.vz = Math.sin(a) * v; p.cd = .55; m.bildir('çalım', { t: p.t, id: q.h.id, adı: q.h.ad, n: 0, hata: true }); }
/* topu öne, yana ya da havaya atma: oyuncu arkasından koşup yetişecek hızda */
function at(m, p, q) {
  const h = q.h, S = h.s, top = m.top, top0 = top.y; let a = q.a0 - (S.yönlü ? q.aç : (S.aç || 0) * q.s) * D, bk = null; q.bıraktı = true;
  /* çubuk aynı yöne yakın tutuluyorsa top oraya gider */ const g = p.t ? null : m.çG; if (g && !S.yönlü && !S.aç && Math.hypot(g.x, g.z) > .5) { const f = açıF(Math.atan2(g.z, g.x) - a); if (Math.abs(f) < .8) a += f; }
  if (S.bacak) { let b = 9; for (const r of m.o[1 - p.t]) { if (r.dışarı || r.b == 'K') continue; const dx = r.x - p.x, dz = r.z - p.z, d = Math.hypot(dx, dz); if (d < 3.6 && d < b && (dx * Math.cos(a) + dz * Math.sin(a)) / d > .7) { b = d; bk = r; } } if (bk) { a = Math.atan2(bk.z + bk.vz * .15 - top.z, bk.x + bk.vx * .15 - top.x); bk.cd = Math.max(bk.cd, .85); } }
  const hz = p.hız * (h.ç?.v || 1) * .95, v0 = Math.hypot(p.vx, p.vz), c = Math.cos(a), i = Math.sin(a); let sn = S.sn, d;
  if (S.uç) { sn = (S.vy + Math.sqrt(S.vy * S.vy + 2 * G * Math.max(0, top0 - .35))) / G; } d = hz * sn - Math.min(2.6, (hz - v0) ** 2 / 25) + (S.uç ? .1 : .5);
  /* top sahanın dışına atılmaz */ const kx = 51.6, kz = 33.2, sx = c > 0 ? (kx - top.x) / c : c < 0 ? (-kx - top.x) / c : 99, sz = i > 0 ? (kz - top.z) / i : i < 0 ? (-kz - top.z) / i : 99, son = Math.max(1.2, Math.min(sx, sz)); if (d > son) d = son;
  const v = S.uç ? d / sn : Math.min(17, m.yerHızı(d, sn)); serbest(m, p); top.vx = c * v; top.vz = i * v; top.vy = S.vy || 0; if (S.uç) top.gs = 1; p.cd = S.uç ? Math.max(.3, sn - .22) : S.vy > 2 ? .5 : .32; hızlan(m, p, h.ç); q.işledi = true; kandır(m, p, q, bk);
}
const hızlan = (m, p, ç) => { if (!ç || ç.v <= 1) return; if (p.hzK) p.hız /= p.hzK; p.hzK = ç.v; p.hzT = m.t + ç.sn; p.hız *= ç.v; };
/* hareketin can alıcı anı: önündeki ve yanındaki rakipler aldanır mı. Aynı çalım üst üste yapılırsa rakip ezberler */
function kandır(m, p, q, bk) {
  const h = q.h, c = Math.cos(q.a0), i = Math.sin(q.a0), T = (m.çTek ??= {}), e = T[h.id], tek = e ? Math.max(0, e.n - (m.t - e.t) / 25) : 0; T[h.id] = { n: tek + 1, t: m.t }; let n = 0;
  if (h.e > 0) for (const r of m.o[1 - p.t]) {
    if (r.dışarı || r.b == 'K' || !'nctv'.includes(r.dr)) continue; const dx = r.x - p.x, dz = r.z - p.z, d = Math.hypot(dx, dz); if (d > (m.ant ? 5 : 3.8) || d > 1.6 && (dx * c + dz * i) / d < -.25) continue;
    const zr = p.t == 0 && m.insan ? m.Z.kap - .9 : 0, ya = (r.vx * -dx + r.vz * -dz) / (d || 1), uy = d < .8 ? .7 : d < 2.5 ? 1 : 1 - (d - 2.5) * .5; let ş = (h.e + (p.be - r.be) * .45 - tek * .2 - zr * .22 + (ya > 2.5 ? .08 : 0)) * uy; if (r == bk) ş += .3; if (p.t && r == m.aktif) ş *= .6; /* kullanıcının oyuncusu daha zor aldanır */ if (m.ant) ş = ş * 1.5 + .2; /* antrenmanda savunmacı kolay aldanır */ const u = m.r(); if (u >= sınır(ş, .04, .93)) continue;
    let ux = 0, uz_ = 0; if (h.al == 'ileri') { const l = Math.hypot(r.vx, r.vz); if (l > 1) { ux = r.vx / l; uz_ = r.vz / l; } else { ux = c; uz_ = i; } } else if (typeof h.al == 'number' && h.al) { const y = h.al * q.s; ux = i * y; uz_ = -c * y; }
    n++; if (h.zor > 2 && u < ş * .1) { r.dr = 'd'; r.dt = 0; r.cd = 1.5; continue; } r.dr = 'u'; r.dt = 0; r.us = .48 + (ş - u) * .5 + (h.zor - 1) * .035; r.ux = ux; r.uz = uz_; r.cd = r.us + .12; r.ha = null; r.va = ux * r.yz - uz_ * r.yx >= 0 ? 1 : -1; if (!ux && !uz_) r.va = m.r() < .5 ? 1 : -1;
  }
  if (n) (m.ist.çalım ??= [0, 0])[p.t] += n; m.bildir('çalım', { t: p.t, id: h.id, adı: h.ad, n });
}
/* aldanan rakip: yanlış yana hamle yapar, sonra ağırlığını toplar */
export function aldanYürü(p, dt) { const f = p.dt / p.us, h = f < .3 ? 3.1 : 0, e = 1 - Math.exp(-dt * (f < .3 ? 14 : 6)); p.vx += (p.ux * h - p.vx) * e; p.vz += (p.uz * h - p.vz) * e; }
/* hareket bitti (ya da pas, şut için kesildi): çıkış hızı kısa süre korunur, çubuk ortadaysa oyuncu durup kalmaz */
export function çalımBitir(m, p) { const q = p.ç; p.dr = 'n'; p.dt = 0; p.ha = null; p.ç = null; p.dv = 0; if (!q) return; const v = Math.hypot(p.vx, p.vz); if (q.h.d || v > .5) { p.yx = Math.cos(q.a ?? q.a0); p.yz = Math.sin(q.a ?? q.a0); } if (m.top.s == p && v > 2.2) { p.çx = p.vx / v; p.çz = p.vz / v; p.çT = m.t + .38; } if (!q.bıraktı && m.top.s == p) hızlan(m, p, q.h.ç); }

/* kullanıcının parmağından gelen komut. e: {g, L: sahadaki yönler [[x, z]], tür, s, yön, a0: ilk kaydırmadaki gidiş yönü, hız}. Döner: başlayan hareket ya da null */
export function çalımVer(m, e) {
  if (m.faz != 'oyun') return null; const top = m.top, p = top.s, L = (e.L || []).map(q => Math.atan2(q[1], q[0]));
  if (!p) { /* pas gelirken iki kez kaydırma: ilk dokunuşta sombrero */ if (m.alıcı?.t == 0 && m.pasA && L.length > 1 && !e.g && Math.abs(açıF(L[0] - L[1])) < .7) m.çKuy = { a: L[1], t: m.t }; return null; }
  if (p.t || p.b == 'K' || p.elde || !m.insan) return null; const z = p.dr == 'z' ? p.ç : null; if (z ? z.bıraktı || p.dt > .42 || !(L.length > z.n || e.tür == 'O') : !'ntc'.includes(p.dr)) return null;
  const a0 = z ? z.a0 : e.a0 ?? Math.atan2(p.yz, p.yx), koş = z ? z.koş : e.hız > 2.4, r = çalımSeç(e, L, a0, koş); if (!r?.h || z && z.h == r.h) return null; let s = r.s || 1;
  if (r.h.id == 'sakla') { const q = m.enYakın(1, p.x, p.z); if (q) s = (q.x - p.x) * Math.sin(a0) - (q.z - p.z) * Math.cos(a0) > 0 ? -1 : 1; } return çalımBaşla(m, p, r.h, s, a0, 0, koş, L.length);
}
/* top ayağa geldi: bekleyen sombrero varsa ilk dokunuşta yapılır */
export function ilkDokunuş(m, p) { const k = m.çKuy; m.çKuy = null; if (!k || m.t - k.t > 1.6 || p.b == 'K' || m.top.y > 1.1) return false; const a0 = Math.atan2(p.yz, p.yx), aç = açıF(a0 - k.a) / D; çalımBaşla(m, p, ÇBUL.sombrero, aç < 0 ? -1 : 1, a0, aç, false, 2); return true; }
