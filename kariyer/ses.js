/* Sakaryaspor Kariyer: maçın tribün sesi. Dört kat: beste, davul (yalnız deplasmanda), ıslık ve gol sesi. Hepsi Web Audio'dan geçer, çünkü iPhone Audio kutusunun sesini koddan kısmaya izin vermez.
   Geçişler yumuşaktır (kullanıcı, 25 Aralık 2026): ıslık yavaşça söner, kısa bir sessizlik olur, beste yavaşça yükselir; top rakibe geçince beste yavaşça azalır.
   Bütün sesler kullanıcının gönderdiği kayıtlardan: davul4.mp3 dört tribün videosundan (27 Aralık 2026) ayıklanan dört ayrı davulun tek vuruşu, gol.mp3 aynı günkü kayıt, islik.mp3 25 Aralık 2026 ekran kaydı. */
import { VURUŞ } from './vurus.js';

/* düzey: kaydın tam sesine göre. ses/ içindeki dosyalar zaten yarıya (.5) kısılmış */
export const DÜZEY = .1; const DOSYA = .5;
/* geçiş süreleri, saniye: beste yükselir, azalır, sonuna doğru söner; ıslık yükselir, söner; ıslıktan sonra sessizlik */
export const GEÇ = { aç: 3.4, kapa: 1.6, son: 1.8, ıAç: 1.8, ıKapa: 1.5, sus: .7 };
const yol = n => new URL(`ses/${String(n).padStart(2, '0')}.mp3`, document.baseURI).href;

/* besteler belleğe tek kanal ve 32 kHz açılır (30 saniyelik beste 4 MB; iki dakikalık olan 22 kHz, 12 MB); en çok iki tanesi durur: çalan ve sıradaki */
const HZ = 32000, HAZIR = new Map();
async function besteÇöz(n) {
  const r = await fetch(yol(n)); if (!r.ok) throw Error(r.status); const v = await r.arrayBuffer(), OA = window.OfflineAudioContext || window.webkitOfflineAudioContext, çz = x => new Promise((t, h) => { const q = x.decodeAudioData(v.slice(0), t, h); q?.catch?.(h); });
  let b; try { b = await çz(new OA(1, 1, v.byteLength > 1.2e6 ? 22050 : HZ)); } catch { b = await çz(c); } if (b.numberOfChannels < 2) return b;
  const x = b.getChannelData(0), y = b.getChannelData(1), t = new AudioBuffer({ length: b.length, numberOfChannels: 1, sampleRate: b.sampleRate }), z = t.getChannelData(0); for (let i = 0; i < z.length; i++) z[i] = (x[i] + y[i]) / 2; return t;
}
function besteAl(n) { let q = HAZIR.get(n); if (q) HAZIR.delete(n); else { q = besteÇöz(n); q.catch(() => HAZIR.delete(n)); } HAZIR.set(n, q); while (HAZIR.size > 2) HAZIR.delete(HAZIR.keys().next().value); return q; }

/* telefon sessizdeyken de duyulsun diye maç boyunca arkada sessiz bir kayıt döner */
let SUS = null; const susEl = () => SUS ??= (() => { const H = 44100, n = H * 2, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), y = (o, s) => [...s].forEach((c, i) => (b[o + i] = c.charCodeAt(0))); y(0, 'RIFF'); d.setUint32(4, 36 + n, true); y(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, H, true); d.setUint32(28, H, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); y(36, 'data'); d.setUint32(40, n, true); const a = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); a.loop = true; return a; })();

/* düzeyi yumuşak yazar: 50 ms'de bir, değiştiyse */
const yaz = (g, v, z) => { const n = c.currentTime; if (z.v === v || n - z.n < .05 && v > .0005 && n >= z.n) return; z.v = v; z.n = n; g.gain.setTargetAtTime(v, n, .04); };

/* beste kutusu: play() ister, kare() her karede sesi yavaşça açıp kısar. sv 0..1 düzeydir, duyulan ses onun karesi (kulağa düz yükselir) */
export function besteKutusu() {
  let buf = null, k = null, yer = 0, t0 = 0, sv = 0, iste = false, bitti = true, hız = GEÇ.kapa, yeni = false;
  const konum = () => (k ? Math.min(buf.duration, yer + Math.max(0, c.currentTime - t0)) : yer);
  /* çalan parçayı bırakır: sn saniyede söner, sesi patlatmaz */
  const bırak = sn => { if (!k) return; yer = konum(); const q = k, n = c.currentTime; k = null; q.g.gain.cancelScheduledValues(n); q.g.gain.setTargetAtTime(0, n, sn / 4); q.s.onended = () => q.g.disconnect(); q.s.stop(n + sn + .05); };
  const a = {
    no: 0, dosya: 0, sn: 0, iniyor: false, onended: null, onduyul: null,
    get paused() { return !iste; }, get ended() { return bitti; }, get duyulur() { return !!k; }, get sv() { return sv; }, get currentTime() { return konum(); }, get src() { return yol(a.dosya); }, get süre() { return buf ? buf.duration : 0; },
    play() { if (!bitti) iste = true; }, /* sn verilirse hemen (mola, çıkış), verilmezse yavaşça susar */ pause(sn) { iste = false; if (sn) { bırak(sn); sv = 0; } else hız = GEÇ.kapa; },
    koy(n, sonra) { bırak(.6); const no = ++a.sn; a.dosya = n; a.iniyor = true; buf = null; yer = 0; sv = 0; bitti = false; yeni = true; besteAl(n).then(b => { if (a.sn != no) return; buf = b; a.iniyor = false; if (sonra) besteAl(sonra).catch(() => {}); }, e => { if (a.sn != no) return; console.warn('beste', e); a.iniyor = false; bitti = true; setTimeout(() => a.sn == no && a.onended?.(), 1500); }); },
    /* yalnız sınama: bestenin son sn saniyesine atlar */ sınaSon(sn) { if (!k) return; bırak(.1); yer = buf.duration - sn; const n = c.currentTime + .02, s = c.createBufferSource(), g = c.createGain(); g.gain.value = sv * sv; s.buffer = buf; s.connect(g).connect(bG); s.start(n, yer); t0 = n; k = { s, g, z: { v: 0, n: -1 } }; },
    /* izin: ıslık bitti, sessizlik doldu */
    kare(dt, düzey, izin) {
      if (!buf || !c || c.state != 'running') return; const h = iste && izin ? 1 : 0; /* yarım kalan bestenin sonu yaklaştıysa öteki besteye geçilir */ if (h && !k && yer && buf.duration - yer < 5) { bitti = true; iste = false; return a.onended?.(1); }
      if (h && !k) { const n = c.currentTime + .02, s = c.createBufferSource(), g = c.createGain(); /* kaldığı yerin bir buçuk saniye gerisinden: sözler sessizken kaybolmasın */ yer = Math.max(0, yer - 1.5); s.buffer = buf; g.gain.value = 0; s.connect(g).connect(bG); s.start(n, yer); t0 = n; k = { s, g, z: { v: 0, n: -1 } }; if (yeni) { yeni = false; a.onduyul?.(); } }
      if (!k) return; bG.gain.value = düzey / DOSYA; sv = h ? Math.min(1, sv + dt / GEÇ.aç) : Math.max(0, sv - dt / hız); const p = konum(), kal = buf.duration - p, e = sv * Math.min(1, Math.max(0, kal - .05) / GEÇ.son);
      yaz(k.g, e * e, k.z); a.duy = e; if (kal <= .06) { bırak(.05); bitti = true; iste = false; sv = 0; a.onended?.(); } else if (!sv && !h) bırak(.05); if (!k) a.duy = 0;
    },
    /* maç bitti: açılmış sesler bellekten çıkar */ boşalt() { bırak(.4); a.sn++; buf = null; yer = sv = a.duy = 0; iste = false; bitti = true; HAZIR.clear(); },
  }; a.duy = 0; return a;
}

/* ---------- davul ve ıslık ---------- */
/* ıslık döngüsü: dosyanın başında yarım saniye pay var */
const DÖN = 14.19998, ISLIK = .85;
/* davul4.mp3: ARA saniyede bir, dört davulun birer vuruşu. İlki Sakaryaspor tribününün davulu, önde o çalar */
const VS = 4, ARA = .6;
/* kayıtlardaki tribün kalıbı: iki vuruşluk ölçü sekize bölünür, "düm düm düm, dü-düm". [adım, güç]. Dört ölçüde bir küçük, sekizde bir büyük dolgu */
const KALIP = { ana: [[0, 1], [2, .74], [4, .92], [7, .7]], küçük: [[0, 1], [2, .74], [4, .92], [6, .74], [7, .7]], büyük: [[0, 1], [1, .6], [2, .8], [3, .6], [4, .95], [5, .66], [6, .86], [7, .74]] }, kalıp = n => KALIP[n % 8 == 7 ? 'büyük' : n % 4 == 3 ? 'küçük' : 'ana'];
/* besteler arasında davul yalnız çalar: bir ölçünün süresi */
const SOLOS = .87;
/* deplasmanda davul bestenin iki katı duyulur (beste %2,5, davul %5): davul kaydının aynı sayıya denk gelen kazancı */
const DAVUL = 1.25, GOL = .17;
let c = null, çık, bG, dÇ, gÇ, dG, ıG, davul = null, başlar = [], ısl = null, golB = null, golK = null, kaynak = null, istek = null;
const çöz = v => new Promise((t, r) => { const p = c.decodeAudioData(v, t, r); p?.catch?.(r); }), al = f => fetch(new URL(f, import.meta.url)).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });
/* sıfırdan başlayan yeni ses düğmesi: her ıslık ve davul bölümü yenisini alır, eskisinde biriken ayarlar atılır */
const kısık = (h = çık) => { const g = c.createGain(); g.gain.value = 0; g.connect(h); return g; };
/* yalnız dokunuşun içinden çağrılır (iPhone kuralı) */
export function katAç() {
  try {
    if (!c) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; c = new AC({ latencyHint: 'interactive' }); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* eski iPhone */ } çık = c.createGain(); çık.gain.value = DÜZEY; çık.connect(c.destination); bG = c.createGain(); bG.gain.value = DÜZEY / DOSYA; bG.connect(c.destination); dÇ = c.createGain(); dÇ.gain.value = 0; dÇ.connect(c.destination); gÇ = c.createGain(); gÇ.connect(c.destination); dG = kısık(dÇ); ıG = kısık(); }
    if (c.state != 'running') c.resume()?.catch?.(() => {}); if (susEl().paused) SUS.play().catch(() => {});
    istek ??= Promise.all([al('./davul4.mp3').then(çöz).then(b => { const x = b.getChannelData(0), R = b.sampleRate; başlar = []; for (let k = 0; k < VS; k++) { const i0 = Math.round((.02 + k * ARA) * R), i1 = Math.min(x.length, Math.round((k + 1) * ARA * R)); let e = 0; for (let i = i0; i < i1; i++) e = Math.max(e, Math.abs(x[i])); let i = i0; while (i < i1 && Math.abs(x[i]) < e * .2) i++; başlar.push(Math.max(0, i / R - .004)); } davul = b; }), al('./islik.mp3').then(çöz).then(b => (ısl = b)), al('./gol.mp3').then(çöz).then(b => (golB = b))]).catch(e => { console.warn('kat sesi', e); istek = null; });
  } catch (e) { console.warn('kat sesi', e); }
}
const tek = (t, k, g) => { const s = c.createBufferSource(), v = c.createGain(); v.gain.value = g; s.buffer = davul; s.playbackRate.value = .985 + Math.random() * .03; s.connect(v).connect(dG); s.start(Math.max(t, c.currentTime), başlar[k], .38); };
/* bir vuruş: önde bizim davul, yanında öteki üçünden biri, birkaç milisaniye arkadan. Kalabalık davul takımı gibi duyulur */
let yanD = 1; const vur = (t, g) => { const e = g * (.92 + Math.random() * .16); if (g > .7) yanD = 1 + yanD % (VS - 1); tek(t, 0, e); tek(t + .004 + Math.random() * .012, yanD, e * .72); S_.vuruş++; };
/* gol olunca tribün patlar. düzey: maçın ses ayarı */
export function golÇal(düzey) { if (!golB || !c || c.state != 'running') return 0; golSus(.05); const s = c.createBufferSource(), g = c.createGain(); g.gain.value = Math.min(.9, GOL * Math.pow(düzey / DÜZEY, .8)); s.buffer = golB; s.connect(g).connect(gÇ); s.onended = () => g.disconnect(); s.start(); golK = { s, g }; S_.gol++; return golB.duration; }
export function golSus(sn = .5) { if (!golK) return; const n = c.currentTime; golK.g.gain.setTargetAtTime(0, n, sn / 3); try { golK.s.stop(n + sn + .1); } catch { /* bitmiş */ } golK = null; }
/* gol videosunun sesi: tribün videoya oyundakinden yüksek girer, hoparlörden her zamanki kadar duyulur. Ses kapalıysa ya da hiç açılmadıysa null */
export function videoSesi(düzey) {
  if (!golB || !c?.createMediaStreamDestination || c.state != 'running') return null; const d = c.createMediaStreamDestination(); let s = null;
  return { iz: d.stream.getAudioTracks()[0], çal() { golSus(.05); s = c.createBufferSource(); s.buffer = golB; const v = c.createGain(), g = c.createGain(); v.gain.value = .8; g.gain.value = Math.min(.9, GOL * Math.pow(düzey / DÜZEY, .8)); s.connect(v).connect(d); s.connect(g).connect(gÇ); s.start(); }, bit() { try { s?.stop(); } catch { /* bitmiş */ } } };
}
export const S_ = { vuruş: 0, ıslık: 0, gol: 0, get c() { return c; }, get hazır() { return !!davul && !!ısl; }, get ıG() { return ıG; }, get dG() { return dG; }, kayıt: d => { çık.connect(d); bG.connect(d); dÇ.connect(d); gÇ.connect(d); }, başlar: () => başlar };
export function katKur() {
  let rT = 0, hedef = 0, kay = null, dos = 0, bi = 0, ad = 0, soloT = 0, soloN = 0, ıv = 0, ıh = 0, tepe = 0, sz = 9, dv = 0; const ız = { v: 0, n: -1 }, dz = { v: 0, n: -1 };
  const ıslıkDur = sn => { if (kaynak) { const g = ıG; kaynak.onended = () => g.disconnect(); kaynak.stop(c.currentTime + sn); kaynak = null; } };
  /* ıslık yavaşça yükselir ve söner. true dönerse beste yükselebilir: ıslık bitti, kısa sessizlik doldu */
  const ıslık = (dt, h) => {
    if (h && !kaynak) { ıG = kısık(); ız.v = 0; ız.n = -1; kaynak = c.createBufferSource(); kaynak.buffer = ısl; kaynak.loop = true; kaynak.loopStart = .3; kaynak.loopEnd = .3 + DÖN; kaynak.connect(ıG); kaynak.start(c.currentTime, .3 + Math.random() * DÖN); }
    hedef = h; if (h) ıh = ıh && ıv ? ıh + Math.max(-dt * .4, Math.min(dt * .4, h - ıh)) : h; ıv = h ? Math.min(1, ıv + dt / GEÇ.ıAç) : Math.max(0, ıv - dt / GEÇ.ıKapa); yaz(ıG, ıv * ıv * ıh * ISLIK, ız); if (!ıv && !h) ıslıkDur(.3);
    if (ıv > .02) { tepe = Math.max(tepe, ıv); sz = 0; } else sz += dt; if (h || ıv > .02 || tepe > .25 && sz < GEÇ.sus) return false; tepe = 0; return true;
  };
  return {
    /* q: {düzey: beste ve ıslık, davul: davulun düzeyi (0 ise çalmaz), rakipte: top rakipte mi, gerilim 0..1, a: beste kutusu, solo: besteler arası, davul yalnız çalar} */
    kare(dt, q) {
      if (!c || c.state != 'running') return; if (Math.abs(çık.gain.value - q.düzey) > .001) çık.gain.value = q.düzey; const dD = (q.davul || 0) * DAVUL; if (Math.abs(dÇ.gain.value - dD) > .001) dÇ.gain.value = dD; const n = c.currentTime, a = q.a;
      /* top yarım saniye rakipte kalınca ıslık yükselir */
      rT = q.rakipte ? rT + dt : 0; const izin = ıslık(dt, ısl && rT > .5 ? Math.round((.75 + .25 * q.gerilim) * 10) / 10 : 0); S_.ıslık = hedef; a.kare(dt, q.düzey, izin);
      if (!davul) return; const B = VURUŞ[a.dosya], çal = a.duyulur && B, dh = !q.davul ? 0 : çal ? a.duy : q.solo && izin ? 1 : 0; if (!dv && dh && dz.v === 0 && dz.n > 0) { dG.disconnect(); dG = kısık(dÇ); dz.n = -1; } dv += Math.max(-dt / 1.3, Math.min(dt / 1.6, dh - dv)); yaz(dG, dv * dv, dz);
      if (!q.davul) { kay = null; soloT = 0; return; }
      if (çal) {
        /* ölçü bestenin vuruşlarına oturur: hızlı bestede iki vuruş, ağır bestede bir vuruş bir ölçüdür. bi: ölçünün ilk vuruşu, ad: ölçüdeki sıradaki darbe */
        const V = B[Math.min(8, B.length - 1)] - B[0], öl = V / Math.min(8, B.length - 1) > .68 ? 1 : 2, an = x => { const i = Math.floor(x), p = B[Math.min(i, B.length - 1)], s = i + 1 < B.length ? B[i + 1] : p + (B[B.length - 1] - B[B.length - 2]); return p + (s - p) * (x - i); };
        const k = n - a.currentTime; if (kay == null || dos != a.sn || Math.abs(k - kay) > .12) { kay = k; dos = a.sn; bi = ad = 0; while (bi < B.length && B[bi] + kay < n) bi += öl; } else kay += (k - kay) * .04;
        while (bi < B.length) { const K = kalıp(bi / öl), [s, g] = K[ad], t = an(bi + s * öl / 8) + kay; if (t > n + .15) break; vur(t, g); if (++ad >= K.length) { ad = 0; bi += öl; } } soloT = n + .25; soloN = 0;
      } else { kay = null; if (!q.solo || !izin) { soloT = n + .3; soloN = 0; return; } if (soloT < n - .5) soloT = n + .1; while (soloT < n + .15) { for (const [s, g] of kalıp(soloN + 4)) vur(soloT + s * SOLOS / 8, g); soloT += SOLOS; soloN++; } }
    },
    /* mola ve maç sonu: hepsi çeyrek saniyede susar */
    dur() { kay = null; rT = soloT = soloN = ıv = ıh = tepe = dv = hedef = 0; golSus(.25); sz = 9; SUS?.pause(); if (!c) return; const n = c.currentTime; for (const [g, z] of [[ıG, ız], [dG, dz]]) { g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .06); z.v = 0; z.n = -1; } ıslıkDur(.4); },
  };
}
/* canlı tahtanın arkasındaki tribün, maçtan daha kısık (toplam %3-4): deplasmanda beste ve davul, evimizde yalnız beste.
   a: beste kutusu, sonraki(a, geride): sıradaki besteyi koyar, dep: deplasman mı */
export function arkaSes({ a, sonraki, düzey, dep }) {
  const kat = katKur(); let bek = 0, solo = false, dur = false, geride = false; const yeni = () => { bek = 0; solo = false; sonraki(a, geride); if (!dur) a.play(); };
  a.onduyul = null; a.onended = yarım => { if (yarım || !dep) yeni(); else { bek = 6; solo = true; } }; yeni();
  return {
    kare(dt) { if (dur) return; if (bek > 0 && (bek -= dt) <= 0) yeni(); kat.kare(dt, { düzey: düzey * (dep ? .2 : .35), davul: dep ? düzey * .35 : 0, a, solo: solo && bek > 0, gerilim: 0, rakipte: false }); },
    durdur(v) { if (v == dur) return; dur = v; if (v) { a.pause(.3); kat.dur(); } else { katAç(); if (bek <= 0) a.play(); } },
    /* biz attıysak tribün patlar, sonra yeni beste */
    gol(biz, g) { geride = g; if (!biz || !golÇal(düzey * (dep ? .3 : .5))) return; a.pause(.4); solo = false; bek = 6.8; },
    bitir() { a.onended = null; a.boşalt(); kat.dur(); },
  };
}
/* arka plana geçince ses motoru durur; dönünce ilk dokunuşta katAç yeniden başlatır */
document.addEventListener('visibilitychange', () => { if (document.hidden && c?.state == 'running') c.suspend().catch(() => {}); });
