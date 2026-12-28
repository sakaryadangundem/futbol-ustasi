/* Futbol Ustası: çalımların gövdesi. calim.js'deki tariften (topun yolu, değen ayak, gövde) o anki duruşu çıkarır; insan.js'deki çözücü 27 kemiğe çevirir.
   Ayak topa kendisi uzanır: tarifte yalnız hangi ayağın ne zaman, nasıl değdiği yazılıdır. Hepsi sola çıkış için kurulur, sağa çıkışta duruş aynalanır. */
import { KIT } from './insan.js';
import { ÇALIM, iz } from './calim.js';
const { çöz, koş, yür, yum, karış, ayna } = KIT, D = Math.PI / 180, lerp = (a, b, k) => a + (b - a) * k, kes = (x, a, b) => Math.min(b, Math.max(a, x));
/* topa değen ayağın bileği topa göre nerede [x, y, z] ve nasıl durur {p: burun aşağı, y: burun yana}; sağ ayak için, solda x ve y aynalanır */
const DEĞ = {
  iç: [[-.15, -.0, -.05], -4, -52], dış: [[.15, .0, -.08], 14, 24], taban: [[.0, .2, -.05], -10, -4], topuk: [[-.0, .02, .2], 4, -6], topukY: [[-.12, .03, .13], 10, -30], topukK: [[0, .0, .1], 52, -4], üst: [[-.02, .0, -.21], 26, -6], alt: [[-.02, -.03, -.17], 2, -6],
};
/* ayağın topun çevresinde dolaşması: içten dışa (makas) ve tersi; topa göre [x, y, z] */
const YAY = [[.02, .12, -.3], [.2, .24, -.08], [.12, .3, .2], [-.12, .3, .24], [-.32, .22, .06], [-.34, .1, -.16]], yay = (u, c) => { const n = YAY.length - 1, x = kes(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, p = YAY[Math.max(0, i - 1)][c], a = YAY[i][c], b = YAY[i + 1][c], q = YAY[Math.min(n, i + 2)][c]; return a + .5 * f * (b - p + f * (2 * p - 5 * a + 4 * b - q + f * (3 * (a - b) + q - p))); };
const kol = (x, y, z) => [{ h: [x, y, z], d: [.45, -.35, -.9], k: 16 }, { h: [-x, y, z], d: [-.45, -.35, -.9], k: 16 }];
const HAZ = { kök: [0, -.07, 0], kökR: [9, 0, 0], bel: [5, 0, 0], gög: [6, 0, 0], boy: [-2, 0, 0], baş: [2, 0, 0], ay: [{ h: [.16, .09, .02], y: 13 }, { h: [-.16, .09, -.02], y: -13 }], el: kol(.36, 1.08, .1) };

/* h: hareket, t: başından beri geçen süre, ad: adım evresi, v: hız. Döner: {P, y} */
export function çalımTarif(h, t, ad, v) {
  /* koşu ne kadar hızlıysa bacaklar o kadar koşar; yavaşta hazır duruş */
  const g = yum(v, 4.4, 7.4), k = yum(v, 1.2, 3.4), B = k <= 0 ? HAZ : k >= 1 ? koş(ad, g) : karış(HAZ, koş(ad, g), k), P = { ...B, ay: B.ay.map(a => ({ ...a })), el: B.el };
  const yaw = ((h.y ? iz(h.y, t, 1) : 0) * (h.yönlü ? 0 : 1) + (h.d ? iz(h.d, t, 1) : 0)) * D, cs = Math.cos(yaw), sn = Math.sin(yaw), tx = iz(h.b, t, 1, 1), ty = iz(h.b, t, 2, 1), tz = iz(h.b, t, 3, 1), X = tx * cs - tz * sn, Z = tx * sn + tz * cs, G = c => iz(h.g, t, c);
  const kx = G(1), ky = G(2), kz = G(3), öne = G(4), yat = G(5), bel = G(6), w = Math.min(1, yum(t, 0, .1)) * (1 - yum(t, h.T - .1, h.T));
  P.kök = [lerp(B.kök[0], kx, w), lerp(B.kök[1], ky, w) - .015 * w, lerp(B.kök[2], kz, w)]; P.kökR = [lerp(B.kökR[0], öne * .6, w), lerp(B.kökR[1], bel * .5, w), lerp(B.kökR[2], -yat * .55, w)]; P.bel = [lerp(B.bel[0], öne * .25, w), lerp(B.bel[1], bel * .4, w), lerp(B.bel[2], -yat * .3, w)]; P.gög = [lerp(B.gög[0], öne * .25 + 3, w), lerp(B.gög[1], bel * .7, w), lerp(B.gög[2], -yat * .3, w)];
  /* baş topa bakar, gövde dönerken geride kalmaz */ P.boy = [lerp((B.boy || [0])[0], 6, w * .8), -bel * .4 * w, yat * .25 * w]; P.baş = [lerp((B.baş || [0])[0], 9, w * .8), -bel * .5 * w, yat * .3 * w];
  /* kollar denge için açılır, yattığı yanın tersi yükselir */ const q = h.k * w, E = i => { const s = i ? -1 : 1, yk = s * yat * .008; return { h: [s * lerp(.38, .6, kes(q, 0, 1.2)), 1.1 + .2 * q + yk, .06 - .12 * q * (s * bel > 0 ? 1 : -.6)], d: [s * .4, -.45, -.9], k: 14 }; }; P.el = [0, 1].map(i => { const a = B.el[i], b = E(i), m = Math.min(1, .35 + q) * w, z = (n, u) => (a[n] || u).map((x, j) => lerp(x, (b[n] || u)[j], m)); return { h: z('h'), d: z('d', [(i ? -1 : 1) * .35, -.5, -.8]), ...(m < .5 && a.y ? { y: a.y, a: a.a } : {}), k: lerp(a.k ?? 18, b.k, m) }; });
  let hava = h.z ? iz(h.z, t, 1) : 0; const uzan = [0, 0];
  for (const [t0, t1, ay, tür, ek] of h.a) {
    const i = ay == 'R' ? 1 : 0, s = i ? 1 : -1, yol = tür == 'yol' || tür == 'çevre' || tür == 'ters' || tür == 'bas', gir = yol ? .07 : .1, w_ = yum(t, t0 - gir, t0 + (yol ? .05 : .02)) * (1 - yum(t, t1, t1 + .12)); if (w_ <= .001) continue; const u = kes((t - t0) / (t1 - t0), 0, 1); let H, p = 0, y = -4;
    if (tür == 'yol') { H = [iz(ek, t, 1, 1), iz(ek, t, 2, 1), iz(ek, t, 3, 1)]; p = iz(ek, t, 4, 1); if (!i) H[0] = -H[0]; }
    else if (tür == 'bas') { H = [...ek]; H[1] += .12 * Math.sin(Math.PI * Math.min(1, u * 2.2)) * (u < .45 ? 1 : 0); p = 0; y = i ? -26 : 26; y *= s; }
    else if (tür == 'çevre' || tür == 'ters') { const f = tür == 'ters' ? 1 - u : u, e = f * f * (3 - 2 * f) * .5 + f * .5; H = [X + yay(e, 0) * s, Math.max(.1, yay(e, 1)), Z + yay(e, 2)]; p = 12; y = -10 + 22 * Math.sin(Math.PI * f); }
    else { const q = DEĞ[tür]; H = [X + q[0][0] * s, Math.max(.075, ty - .02 + q[0][1]), Z + q[0][2]]; p = q[1]; y = q[2]; }
    /* bacak yetişmeyecek kadar uzağa uzanmaz */ const dx = H[0] - P.kök[0] + s * .11, dz = H[2] - P.kök[2], l = Math.hypot(dx, dz), üs = .78; if (l > üs) { H[0] = P.kök[0] - s * .11 + dx * üs / l; H[2] = P.kök[2] + dz * üs / l; }
    const a = P.ay[i]; a.h = a.h.map((x, j) => lerp(x, H[j], w_)); a.p = lerp(a.p || 0, p, w_); a.t = lerp(a.t || 0, tür == 'üst' || tür == 'topukK' ? 0 : -4, w_); a.y = lerp(a.y ?? (i ? -9 : 9), y * s, w_); if (a.d) delete a.d; uzan[i] = Math.max(uzan[i], w_);
  }
  /* duran ayak yerde kalır: koşu evresi ne olursa olsun, öbür ayak topla uğraşırken gövdenin altına basar */
  for (const i of [0, 1]) { const m = uzan[1 - i] * (1 - uzan[i]) * (hava > .02 ? .4 : 1); if (m < .01) continue; const s = i ? -1 : 1, a = P.ay[i], H = [P.kök[0] * .5 + s * .13, .09, P.kök[2] - .04 + .05 * Math.cos(ad * Math.PI * 2 + i * Math.PI) * k]; a.h = a.h.map((x, j) => lerp(x, H[j], m)); a.p = lerp(a.p || 0, 4, m); a.t = lerp(a.t || 0, 0, m); a.y = lerp(a.y ?? s * 9, s * 14, m); }
  return { P, y: hava };
}
/* rakibin aldanması: yanlış yana hamle, ağırlık o ayakta kalır, sonra toparlanır. f: 0-1 */
export function aldanTarif(f) { const k = yum(f, 0, .28) * (1 - yum(f, .55, 1)), s = yum(f, .1, .4) * (1 - yum(f, .6, 1)); return { P: { kök: [.16 * k, -.07 - .17 * k, 0], kökR: [9 + 5 * k, 10 * k, -13 * k], bel: [5, -4 * k, -6 * s], gög: [6 + 4 * s, -10 * k, 8 * s], boy: [-2, -10 * k, 4 * s], baş: [0, -18 * k, 6 * s], ay: [{ h: [.16 + .34 * k, .09, .04 + .06 * k], y: 13 + 14 * k }, { h: [-.16 - .02 * k, .09 + .05 * s, -.03 - .1 * k], p: 26 * k, t: -8 * k, y: -13 }], el: [{ h: [.38 + .22 * k, 1.08 + .24 * s, .1 - .08 * k], d: [.5, -.4, -.9], k: 14 }, { h: [-.38 - .2 * k, 1.08 + .34 * s, .1 + .1 * k], d: [-.5, -.4, -.8], k: 14 }] }, y: 0 }; }

const yaz = (o, P) => { const B = çöz(P); for (let b = 0; b < 27; b++) { const e = B[b].elements, s = b * 12; for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) o[s + c * 4 + r] = e[r * 4 + c]; } };
/* o'ya 27 kemiği yazar; s: 1 sola çıkış, -1 sağa. Döner: yerden yükseklik */
export function çalımPoz(o, i, t, s, ad, v) { const h = ÇALIM[i], q = çalımTarif(h, Math.min(t, h.T), s < 0 ? ad + .5 : ad, v); yaz(o, s < 0 ? ayna(q.P) : q.P); return q.y; }
export function aldanPoz(o, f, s) { const q = aldanTarif(f); yaz(o, s < 0 ? ayna(q.P) : q.P); return 0; }
