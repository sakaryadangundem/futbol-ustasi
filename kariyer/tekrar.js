/* Futbol Ustası: gol tekrarı ekranı. Maçta atılan goller başka açılardan ve ağır çekimde izlenir, telefonda videoya çevrilip kaydedilir ya da paylaşılır.
   Hiçbir yere gönderilmez: video telefonun kendi kaydedicisiyle hazırlanır. */
import { el } from './el.js';
import { ik } from './ikon.js';
import { SX } from './mac.js';
import { videoSesi, golSus } from './ses.js';

const ÖNCE = 3.6, SONRA = 1.1, EN_ÇOK = 12, lerp = (a, b, t) => a + (b - a) * t, sınır = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------- Kameralar ----------
   K: sahnenin kamerası, z: yumuşatılmış top yeri {x, y, z, a: topun kaleye bakan yönü}, Y: gol olan kalenin yönü (1 ya da -1), sg: kameranın durduğu yan, d: dik görüntü mü */
const KAM = {
  yayın: ['Yayın', (K, { x, z }, Y, sg, d) => { K.x = x; K.y = 22; K.z = -54 + z * .8; K.bx = x; K.by = .9; K.bz = z + 1; K.fov = d ? 27 : 17; const D = K.bz - K.z, H = K.y - K.by; K.yakın = Math.max(.3, ((-37.6 - K.z) * D + K.y * H) / Math.hypot(D, H)); }],
  kale: ['Kale arkası', (K, { x, y, z }, Y, sg, d) => { K.x = Y * (SX + 7.6); K.y = 3.9; K.z = z * .3 + sg * 1.2; K.bx = Math.abs(x) > SX - 3 ? Y * (SX - 3) : x; K.by = 1 + y * .35; K.bz = z * .92; const u = Math.hypot(K.x - K.bx, K.z - K.bz); K.fov = d ? sınır(74 - u * .95, 38, 62) : sınır(56 - u * .8, 24, 46); }],
  yan: ['Çizgi', (K, { x, y, z }, Y, sg, d) => { K.x = Y * Math.min(SX + 4.5, Y * x + (d ? 15 : 24)); K.y = 3.3; K.z = sg * 8.5 + z * .45; K.bx = x; K.by = .8 + y * .3; K.bz = z; const u = Math.hypot(K.x - x, K.z - z); K.fov = d ? sınır(66 - u * .6, 46, 60) : sınır(46 - u * .5, 22, 44); }],
  top: ['Topun peşinde', (K, { x, y, z, a }, Y, sg, d) => { const c = Math.cos(a), s = Math.sin(a), g = d ? 8.4 : 7; K.x = x - c * g; K.y = 2.7 + y * .55; K.z = z - s * g; K.bx = x + c * 6; K.by = .9 + y * .45; K.bz = z + s * 6; K.fov = d ? 60 : 46; }],
  üst: ['Yukarıdan', (K, { x, z }, Y, sg, d) => { K.x = x - Y * 7; K.y = 23; K.z = z; K.bx = x + Y * 1.5; K.by = 0; K.bz = z; K.fov = d ? 46 : 34; }],
};
/* çekim listesi: [kamera, hız, başlangıç, bitiş]. Karışık: önce yayın hızında baştan sona, sonra gol anı iki açıdan ağır çekim */
const çekimler = (kam, ağır, g) => (kam == 'hepsi' ? [['yayın', 1, 0, g.süre], ['top', .55, Math.max(0, g.an - 1.7), g.an + .15], ['kale', .42, Math.max(0, g.an - 1.15), g.süre]] : [[kam, ağır ? .5 : 1, 0, g.süre]]);

/* biten golün görüntüsünü ve o anki skoru saklar */
export function golSakla(S, m, L, e, skor) {
  const A = S.golAralık(ÖNCE, SONRA); if (!A) return; const R = S.kayıt.kes(A[0], A[1]); let an = 0, süre = 0; for (let k = A[0] + 1; k <= A[1]; k++) { süre += S.kayıt.dt(k); if (k <= A[2]) an = süre; }
  L.push({ e, skor, R, an, süre, Y: Math.sign(S.kayıt.top(A[2], 0)) || 1, o: m.o.map(T => T.map(p => ({ no: p.no, g: p.g }))) }); if (L.length > EN_ÇOK) L.splice(Math.max(0, L.findIndex(g => g.e.t == 1)), 1);
}

const TÜR = ['video/mp4;codecs=avc1.4d002a,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
const türBul = () => (window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? TÜR.find(t => MediaRecorder.isTypeSupported(t)) : null);

/* videonun üstündeki yazılar bir kez çizilir. Dik ölçüde yazılar, hikâyede uygulamanın kendi düğmelerinin altında kalmayan orta bölgededir */
async function yazıKatı(W, H, g, o, aile) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), dik = H > W; try { await Promise.all([600, 700, 800].map(k => document.fonts.load(`${k} 40px ${aile}`, 'Şğİ'))); } catch { /* sistem yazısı kalır */ }
  const yaz = (s, X, Y, b, k, r, h, en) => { x.textAlign = h; x.fillStyle = r; do { x.font = `${k} ${b}px ${aile}`; try { x.letterSpacing = `${-.025 * b}px`; } catch { /* eski Safari */ } } while (en && x.measureText(s).width > en && --b > 14); x.fillText(s, X, Y); return x.measureText(s).width; }, kutu = (X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
  for (const [a, b, k] of [[0, dik ? 330 : 170, 0], [H, H - (dik ? 520 : 300), 1]]) { const z = x.createLinearGradient(0, a, 0, b); z.addColorStop(0, `rgba(2,22,13,${k ? .9 : .62})`); z.addColorStop(k ? .45 : 1, `rgba(2,22,13,${k ? .62 : 0})`); z.addColorStop(1, 'rgba(2,22,13,0)'); x.fillStyle = z; x.fillRect(0, Math.min(a, b), W, Math.abs(a - b)); }
  /* skor kutusu */
  const [s0, s1] = [o.sol, 1 - o.sol], ky = dik ? 176 : 34; let b = dik ? 40 : 34; do x.font = `800 ${b}px ${aile}`; while (x.measureText(o.kod.join('')).width > W * .6 && --b > 18); const yük = b * 1.75, w0 = x.measureText(o.kod[s0]).width, w1 = x.measureText(o.kod[s1]).width, sk = `${g.skor[s0]}-${g.skor[s1]}`, ws = x.measureText(sk).width + 34, top = 26 + 12 + 14 + w0 + 20 + ws + 20 + w1 + 14 + 12 + 26, kx = dik ? (W - top) / 2 : 40;
  x.fillStyle = 'rgba(4,34,22,.92)'; kutu(kx, ky, top, yük, 18); x.fill(); x.strokeStyle = 'rgba(255,255,255,.24)'; x.lineWidth = 1.5; x.stroke(); const şerit = (X, r) => { const z = x.createLinearGradient(0, ky, 0, ky + yük); z.addColorStop(0, r[0]); z.addColorStop(.5, r[0]); z.addColorStop(.5, r[1]); z.addColorStop(1, r[1]); x.fillStyle = z; kutu(X, ky + 15, 12, yük - 30, 5); x.fill(); x.stroke(); };
  x.textBaseline = 'middle'; const oy = ky + yük / 2 + b * .05; let X = kx + 26; şerit(X, o.renk[s0]); X += 26; yaz(o.kod[s0], X, oy, b, 800, '#fff', 'left'); X += w0 + 20; x.fillStyle = '#8dffbd'; kutu(X, ky + 9, ws, yük - 18, 11); x.fill(); yaz(sk, X + ws / 2, oy, b, 800, '#04261a', 'center'); X += ws + 20; yaz(o.kod[s1], X, oy, b, 800, '#fff', 'left'); X += w1 + 14; şerit(X, o.renk[s1]);
  x.textBaseline = 'alphabetic'; const h = dik ? 'center' : 'left', XX = dik ? W / 2 : 40, ay = dik ? H - 292 : H - 92; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 14; yaz(g.ad, XX, ay, dik ? 76 : 62, 800, '#fff', h, dik ? W - 90 : W * .6); yaz(g.alt, XX, ay + (dik ? 52 : 44), dik ? 34 : 29, 600, '#8dffbd', h, dik ? W - 90 : W * .6);
  if (dik) { yaz('Futbol Ustası: Tribünden Sahaya', W / 2, H - 176, 27, 700, '#fff', 'center'); yaz('sakaryadangundem.github.io/futbol-ustasi', W / 2, H - 140, 23, 500, '#cfe3d7', 'center'); } else { yaz('Futbol Ustası: Tribünden Sahaya', W - 40, H - 84, 25, 700, '#fff', 'right'); yaz('sakaryadangundem.github.io/futbol-ustasi', W - 40, H - 50, 21, 500, '#cfe3d7', 'right'); }
  return c;
}

/* kök: maç ekranı; sahne: () => o anki 3D sahne; L: saklanan goller; i: ilk açılacak gol; o: {kod, renk, sol, düzey, ses, yazı: e => {ad, alt}, m, forma}; bitti: ekran kapanınca.
   Döner: {kare(dt), geri()} — kare maçın döngüsünden çağrılır */
export function tekrarAç({ kök, sahne, L, i, o, bitti }) {
  let kam = 'hepsi', ağır = true, dur = false, kapalı = false, g, T, no = 0, t = 0, bek = 0, K, z = null, sg = 1, vid = null, adr = null, noL = o.m.o.map(T => T.map(p => p.no)), değişti = false; const hak = { ...sahne().hak }, tür = türBul();
  const düğ = (c, ikon, yazı, iş) => { const b = el('button', { c, onclick: iş, h: ik(ikon) + '<span></span>' }); b.lastChild.textContent = yazı; return b; };
  const ad = el('b'), alt = el('span'), ilk = el('button', { c: 'gtO', 'aria-label': 'Önceki gol', h: ik('geri'), onclick: () => seç(i - 1) }), son = el('button', { c: 'gtO', 'aria-label': 'Sonraki gol', h: ik('ileri'), onclick: () => seç(i + 1) }), kpt = el('button', { c: 'kp', 'aria-label': 'Kapat', h: ik('carpi'), onclick: () => kapat() });
  const kams = el('div', { c: 'kms', role: 'group', 'aria-label': 'Kamera' }, [['hepsi', 'Karışık'], ...Object.entries(KAM).map(([k, v]) => [k, v[0]])].map(([k, y]) => el('button', { 'data-k': k, onclick: () => { kam = k; başa(); } }, y))), çub = el('i'), yol = el('div', { c: 'yol' }, çub);
  const hz = düğ('iki', 'sure', '', () => { ağır = !ağır; başa(); }), oyn = düğ('iki', 'duraklat', 'Durdur', () => { dur = !dur; yaz(); }), kay = tür ? düğ('ana', 'video', 'Videoyu kaydet', () => ölçüSor()) : null, alan = el('div', { c: 'gtA' }, yol, kams, el('div', { c: 'gtD' }, oyn, hz, kay), tür ? null : el('p', {}, 'Bu telefon videoyu kaydedemiyor. Ekran kaydı açıp tekrarı izleyerek alabilirsin.'));
  const üst = el('div', { c: 'gtÜ' }, ilk, el('div', {}, ad, alt), son, kpt), k = el('div', { id: 'gt', role: 'dialog', 'aria-label': 'Gol tekrarı' }, üst, alan); kök.append(k); kök.classList.add('gtV_');
  const yaz = () => { for (const b of kams.children) b.setAttribute('aria-pressed', b.dataset.k == kam); hz.hidden = kam == 'hepsi'; hz.lastChild.textContent = ağır ? 'Ağır çekim' : 'Normal hız'; oyn.innerHTML = ik(dur ? 'oyna' : 'duraklat') + `<span>${dur ? 'Oynat' : 'Durdur'}</span>`; ilk.disabled = i == 0; son.disabled = i == L.length - 1; ilk.hidden = son.hidden = L.length < 2; };
  /* oyuncu değiştiyse goldeki numaralar geri gelir */
  const forma = q => { if (q.some((T, t) => T.some((p, n) => p.no != noL[t][n]))) { sahne().takımKur({ o: q }, o.forma); noL = q.map(T => T.map(p => p.no)); değişti = true; } };
  /* b: kaydın kaçıncı saniyesine gidilecek */
  const çekim = n => { const S = sahne(); no = n; t = 0; K = { n: 0, f: 0, bit: g.R.n - 1 }; const b = T[n][2]; while (t < b && K.n < K.bit - 1) t += g.R.dt(++K.n); z = null; S.ağU.value.w = 99; S.H.sıfırla(); if (n) K.ağ = 0; if (vid && !vid.sesO && b > g.an) vid.sesO = 1; };
  const başa = () => { T = çekimler(kam, ağır, g); dur = false; bek = 0; çekim(0); yaz(); };
  const seç = n => { i = sınır(n, 0, L.length - 1); g = L[i]; Object.assign(g, o.yazı(g.e)); ad.textContent = g.ad; alt.textContent = `${g.skor[o.sol]}-${g.skor[1 - o.sol]}, ${g.alt}`; sg = -Math.sign(g.R.top(g.R.n - 1, 2) || 1); forma(g.o); başa(); };
  /* düğmeler görüntünün altını kapatır: ekranda izlerken görüntü yukarı kayar, videoda yalnız alttaki yazı kadar */
  const kaydır = (S, v = vid ? (S.dik ? .06 : 0) : S.dik ? .1 : .13) => { if (v == S.gtK) return; S.gtK = v; if (v) S.cam.setViewOffset(1, 1, 0, v, 1, 1); else S.cam.clearViewOffset(); };
  const kare = dt => {
    if (kapalı) return; const S = sahne(), [ka, hız, , bit] = T[no], h = dur || bek > 0 ? 0 : dt * hız, y = S.kesitÇiz(g.R, K, h), M = S.kam; t += h;
    /* topun yumuşatılmış yeri: çekim değişince sıçrar, çekim içinde yavaşça izler */
    const e = z ? 1 - Math.exp(-dt * (hız < 1 ? 3 : 4.5)) : 1; z ??= { x: y[0], y: y[1], z: y[2], a: 0 }; z.x += (y[0] - z.x) * e; z.y += (y[1] - z.y) * e; z.z += (y[2] - z.z) * e; if (!z.kur || Math.abs(z.x) < SX - 7) { const a = Math.atan2(-z.z * .9, g.Y * SX - z.x), f = Math.atan2(Math.sin(a - z.a), Math.cos(a - z.a)); z.a += f * (z.kur ? e : 1); z.kur = 1; }
    M.yakın = .3; KAM[ka][1](M, z, g.Y, sg, S.dik); M.yeni = 1; M.kip = 'tk'; const s = S.tarM.uniforms.sov.value, biz = (g.e.t == 0) == !!S.biz && t > g.an; s.x = lerp(s.x, biz ? .5 : .2, dt * 2); s.y = lerp(s.y, biz ? .5 : .3, dt * 2); s.z = lerp(s.z, biz ? 1.5 : .3, dt * 4); s.w = 0;
    S.top.scale.setScalar(ka == 'yayın' || ka == 'üst' ? 1.35 : 1.1); S.kamYaz(M); kaydır(S); S.kar?.çiz(M, 'tk'); S.bas(); const top = T.reduce((q, [, h, b, s]) => q + (s - b) / h, 0), geç = T.slice(0, no).reduce((q, [, h, b, s]) => q + (s - b) / h, 0) + Math.max(0, t - T[no][2]) / hız; çub.style.transform = `scaleX(${sınır(geç / top, 0, 1)})`; if (vid) videoKare(sınır(geç / top, 0, 1));
    if (bek > 0) { if ((bek -= dt) <= 0) { if (vid) videoBit(); else başa(); } } else if (t >= bit || K.n >= K.bit - 1) { if (no < T.length - 1) çekim(no + 1); else bek = vid ? .5 : .9; }
  };

  /* ---------- Video ---------- */
  const ölçüSor = () => { dur = true; yaz(); alan.hidden = üst.hidden = true; k.append(el('div', { c: 'gtS' }, el('h2', {}, 'Video nasıl olsun?'), el('div', { c: 'şkl' }, el('button', { onclick: () => kaydet(720, 1280) }, el('i', { c: 'dk' }), 'Dik', el('small', {}, 'Hikâye ve reels için')), el('button', { onclick: () => kaydet(1280, 720) }, el('i'), 'Yatay', el('small', {}, 'Gönderi ve WhatsApp için'))), düğ('iki', 'carpi', 'Vazgeç', () => { sKapat(); dur = false; yaz(); }))); }, sKapat = () => { k.querySelector('.gtS')?.remove(); alan.hidden = üst.hidden = false; };
  const kaydet = async (W, H) => {
    k.querySelector('.gtS')?.remove(); const kt = await yazıKatı(W, H, g, o, getComputedStyle(kök).fontFamily), c = el('canvas', { width: W, height: H }), yz = el('span', {}, 'Video hazırlanıyor'), ses = o.ses && g.e.t == 0 ? videoSesi(o.düzey) : null; if (kapalı) return; üst.hidden = true;
    const kutu = el('div', { c: 'gtV' }, c, el('div', { c: 'gtK' }, yz, el('div', { c: 'yol' }, el('i')), düğ('iki', 'carpi', 'Vazgeç', () => videoİptal()))); k.append(kutu); sahne().boy(W, H); vid = { c, x: c.getContext('2d', { alpha: false }), kt, W, H, ses, kutu, çb: kutu.querySelector('.yol i'), par: [] }; başa();
  };
  const videoKare = ora => {
    const v = vid; v.x.drawImage(sahne().R.domElement, 0, 0, v.W, v.H); v.x.drawImage(v.kt, 0, 0); v.çb.style.transform = `scaleX(${ora})`; if (!v.sesO && t >= g.an - .05) { v.sesO = 1; v.ses?.çal(); }
    if (!v.r) try { const a = v.c.captureStream(30); if (v.ses) a.addTrack(v.ses.iz); v.r = new MediaRecorder(a, { mimeType: tür, videoBitsPerSecond: 8e6, audioBitsPerSecond: 128e3 }); v.r.ondataavailable = e => e.data.size && v.par.push(e.data); v.r.onerror = () => videoHata(); v.r.onstop = () => videoGöster(v); v.r.start(); } catch (e) { console.error(e); videoHata(); }
  };
  const videoBırak = () => { const v = vid; vid = null; if (!v) return; if (v.ses) { v.ses.bit(); golSus(.4); } sahne().boy(0); sahne().kam.yeni = 1; return v; }, videoBit = () => { const v = videoBırak(); dur = true; if (v.r.state != 'inactive') v.r.stop(); };
  const videoİptal = () => { const v = videoBırak(); if (!v) return; if (v.r) { v.r.onstop = null; if (v.r.state != 'inactive') v.r.stop(); } v.kutu.remove(); sKapat(); başa(); }, videoHata = () => { videoİptal(); alan.querySelector('p')?.remove(); alan.append(el('p', {}, 'Video hazırlanamadı. Bir daha dene ya da ekran kaydı al.')); };
  const videoGöster = v => {
    if (kapalı) return; const mp4 = /mp4/.test(tür), b = new Blob(v.par, { type: tür.split(';')[0] }); if (b.size < 2000) { v.kutu.remove(); sKapat(); return videoHata(); } const dosya = `futbol-ustasi-gol-${g.e.dk}.${mp4 ? 'mp4' : 'webm'}`, f = new File([b], dosya, { type: b.type }), ol = !!navigator.canShare?.({ files: [f] }); adr = URL.createObjectURL(b); v.c.width = v.c.height = 1;
    const not = el('p', {}, ol ? 'Açılan ekrandan Videoyu Kaydet’i ya da Instagram’ı seç' : 'Video telefonuna iner'), indir = () => { const a = el('a', { href: adr, download: dosya }); document.body.append(a); a.click(); a.remove(); }, vd = el('video', { src: adr, controls: true, loop: true, muted: true, autoplay: true, playsinline: '' });
    v.kutu.replaceChildren(vd, el('div', { c: 'gtK' }, not, ol ? düğ('ana', 'paylas', 'Kaydet ya da paylaş', () => navigator.share({ files: [f] }).catch(e => { if (e.name != 'AbortError') { not.textContent = 'Paylaşma ekranı açılmadı, video indiriliyor'; indir(); } })) : düğ('ana', 'video', 'Videoyu indir', indir), düğ('iki', 'geri', 'Tekrara dön', () => { URL.revokeObjectURL(adr); adr = null; v.kutu.remove(); sKapat(); başa(); }))); vd.play()?.catch?.(() => {});
  };
  const kapat = () => { if (kapalı) return; if (vid) videoİptal(); kapalı = true; kök.classList.remove('gtV_'); kaydır(sahne(), 0); if (adr) URL.revokeObjectURL(adr); k.remove(); const S = sahne(); S.tk = null; S.ağU.value.w = 99; S.H.sıfırla(); S.kam.yeni = 1; if (değişti) { S.takımKur(o.m, o.forma); S.hak = hak; } bitti(); };
  seç(i);
  return { kare, geri: () => (vid ? videoİptal() : kapat()), kapat, get g() { return { kam, no, t, vid, L, i }; }, ayarla: (k_, a_) => { kam = k_; ağır = a_; başa(); } };
}
