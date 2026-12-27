/* Canlı maç tahtası, ekran: "Hızlı geç" denince açılır. Maçı tahta.js oynatır, burası çizer: skor, istatistik, saha, anlatım, değişiklik, talimat.
   A: { kr, kur: Tahta ayarı, kayıt, konuş: devre arası konuşmasını açar (konusma.js), sol: soldaki takım (0 biz), ad, kısa, forma, renk, resim, ton, alt, öteki, durum, tablo, BF, ayar, ayarYaz, sakla, bitti, çık } */
import { Tahta, TALİMAT, EN, BOY } from './tahta.js';
import { MEVKİ, uyum } from './lig.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const HIZ = [1, 2, 4], ANLAYIŞ = [['savunma', 'Savunma'], ['dengeli', 'Dengeli'], ['hücum', 'Hücum']], RW = 960, RH = 642, ORTA_Y = 339, resimler = {};
const resimAl = ad => (resimler[ad] ??= new Promise((ok, ol) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ol; i.src = new URL(`tahta-${ad}.webp`, import.meta.url).href; }));
/* sahadaki yer (metre) -> resimdeki yer: resim aynı kameradan çekildi */
const yer = (x, y, z) => { const w = 119.4528 - .64225 * y + .7665 * z; return [(x * 1.67139 / w * .5 + .5) * RW, (.5 - (.7665 * y + .64225 * z + 2.2414) * 2.50018 / w * .5) * RH, 119.4528 / w]; };
const koyuMu = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return .3 * r + .59 * g + .11 * b < 150; };

export function tahtaAç(A) {
  const t = new Tahta(A.kur); if (A.kayıt) t.yükle(A.kayıt); t.oto = A.ayar.oto !== false; let hız = HIZ.includes(A.ayar.hız) ? A.ayar.hız : 2, dur = false, kapandı = false, sayfa = null, geniş = false, öYer = null;
  const skorY = s => (A.sol ? [s[1], s[0]] : s).join('-'), sırala = (a, b) => (A.sol ? [b, a] : [a, b]), v2 = x => x.toFixed(2).replace('.', ','), son = () => t.faz == 'bitti';

  /* ---------- parçalar ---------- */
  const yv = (i, ad, iş) => el('button', { c: 'yv', 'aria-label': ad, onclick: iş, h: ik(i) }), alt = (i, ad, iş) => el('button', { onclick: iş, h: `${ik(i, 1)}<span>${ad}</span>` });
  const durumY = el('h1'), skor = el('strong'), dakika = el('em'), böyle = el('small'), takımY = i => el('div', { h: A.forma[i] + `<b>${A.ad[i]}</b>` });
  const sayı = ad => { const a = el('b'), b = el('b'); return { k: el('div', {}, el('small', {}, ad), el('span', {}, a, b)), yaz: (x, y) => { const [p, q] = sırala(x, y); a.textContent = p; b.textContent = q; }, a, b }; }, S = { top: sayı('Topla oynama'), şut: sayı('Şut'), isabet: sayı('İsabetli şut'), xg: sayı('xG') }; for (const k in S) (A.sol ? S[k].b : S[k].a).className = 'm';
  const topÇ = el('i'), konÇ = el('i'), konY = el('b'); S.top.k.append(el('s', {}, topÇ));
  const arka = el('canvas'), ön = el('canvas'), önemli = el('span', { c: 'thÖ', hidden: true }), çak = el('div', { c: 'thF', role: 'status' }), nok = i => `<i style="background:${A.renk[i][0]};box-shadow:0 0 0 1.5px ${A.renk[i][1]}"></i>${A.kısa[i]}`;
  const saha = el('div', { c: 'thP' }, arka, ön, önemli, el('span', { c: 'thR', h: sırala(0, 1).map(nok).join('') }), çak), L = el('div', { c: 'thL' }), anlB = el('button', { c: 'thAb', 'aria-expanded': 'false', onclick: () => { geniş = !geniş; kök.classList.toggle('uzunA', geniş); anlB.setAttribute('aria-expanded', String(geniş)); anlB.lastChild.innerHTML = ik(geniş ? 'asagi' : 'yukari'); L.scrollTop = 1e6; if (!geniş) boyutla(); } }, el('b', {}, 'Anlatım'), el('span', { h: ik('yukari') }));
  const hızB = el('button', { c: 'thH', onclick: () => { hız = HIZ[(HIZ.indexOf(hız) + 1) % 3]; A.ayarYaz('hız', hız); yazHız(); } }), yazHız = () => { hızB.textContent = hız + 'x'; hızB.setAttribute('aria-label', `Hız ${hız} kat, değiştir`); }; yazHız();
  const durB = alt('duraklat', 'Duraklat', () => (son() ? bitişS() : t.faz == 'devre' ? devreS() : durdur(!dur)));
  let emin = 0; const sonB = alt('atla', 'Sonuç', () => { if (son()) return bitişS(); if (!emin) { emin = setTimeout(() => { emin = 0; sonB.classList.remove('em'); sonB.lastChild.textContent = 'Sonuç'; }, 3500); sonB.classList.add('em'); sonB.lastChild.textContent = 'Emin misin?'; return; } clearTimeout(emin); emin = 0; sonB.classList.remove('em'); sonB.lastChild.textContent = 'Sonuç'; const n = t.satır.length; t.sonaKadar(); for (const s of t.satır.slice(n)) satır(s); sakla(); yaz(1); bitişS(); });
  const kök = el('div', { id: 'th', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Canlı maç' }, el('header', {}, yv('carpi', 'Çık, maç burada kalsın', () => { sakla(); kapat(); A.çık(); }), el('div', {}, durumY, el('small', {}, A.alt)), A.tablo ? yv('puan', 'Canlı puan durumu', tabloS) : null, yv('ayar', 'Maç ayarları', ayarS)),
    el('div', { c: 'thS' }, takımY(A.sol), el('div', {}, skor, dakika, böyle), takımY(1 - A.sol)), el('div', { c: 'thİ' }, Object.values(S).map(x => x.k)), el('div', { c: 'thK' }, el('small', {}, 'Kondisyon'), el('s', {}, konÇ), konY), saha, el('section', { c: 'thA' }, anlB, L), el('nav', { c: 'thB' }, hızB, alt('kadro', 'Takım', () => takımS()), durB, alt('megafon', 'Talimat', () => talimatS()), sonB));

  /* ---------- yazılar ---------- */
  const KART = { sarı: '#ffd22e', kırmızı: '#e8322b', ikinci: '#e8322b' };
  function satır(s) {
    const alttaydı = L.scrollHeight - L.scrollTop - L.clientHeight < 60, dk = s.dk + "'"; let n;
    if (s.tür == 'gol') n = el('div', { c: 'gol' + (s.t ? ' rk' : '') }, el('b', {}, dk), el('div', {}, el('strong', {}, s.t ? `Gol yedik, ${s.kim}` : `Gol! ${s.kim}`), el('span', {}, s.söz)), el('b', {}, skorY(s.skor)));
    else n = el('div', { c: ['düdük', 'penG', 'penK'].includes(s.tür) ? 'kl' : s.soluk || ['laf', 'tribün', 'bayrak'].includes(s.tür) ? 'sl' : '' }, el('small', {}, dk), KART[s.tür] ? el('i', { c: 'kt', style: 'background:' + KART[s.tür] }) : s.tür == 'değiş' ? el('i', { h: ik('degis') }) : s.tür == 'sakat' ? el('i', { h: ik('saglik') }) : null, el('span', {}, s.söz), s.skor && s.tür != 'düdük' ? el('b', {}, skorY(s.skor)) : null);
    L.append(n); while (L.childElementCount > 140) L.firstChild.remove(); if (alttaydı) L.scrollTop = 1e6;
  }
  const ötekiSkor = () => A.öteki?.map(m => [0, 1].map(k => m.G.filter(g => g[1] == k && (son() || g[0] <= t.dk + .01)).length)), durumŞ = () => (A.durum ? A.durum(t.skor, ötekiSkor()) : null);
  const kazandı = () => { const q = t.sonuç(); return q.pen == null ? t.skor[0] > t.skor[1] : q.pen; };
  let yazT = 0, öS = ''; function yaz(hemen) {
    skor.textContent = skorY(t.skor); dakika.textContent = son() ? 'Maç bitti' : t.faz == 'devre' ? 'Devre arası' : t.faz == 'pen' ? `Penaltılar ${skorY(t.pen.L.map(x => x.reduce((a, b) => a + b, 0)))}` : t.dakika() + "'"; const i = t.ist; S.top.yaz('%' + i.top[0], '%' + i.top[1]); S.şut.yaz(...i.şut); S.isabet.yaz(...i.isabet); S.xg.yaz(v2(i.xg[0]), v2(i.xg[1])); topÇ.style.width = i.top[0] + '%'; if (A.sol) topÇ.style.marginLeft = 100 - i.top[0] + '%';
    const P = t.o[0].filter(p => !p.dışarı), k = Math.round(P.reduce((a, p) => a + p.en, 0) / P.length); konÇ.style.width = k + '%'; konÇ.className = k < 60 ? 'az' : ''; konY.textContent = k; const sy = son() ? 'Bitti' : dur || sayfa || t.faz == 'devre' ? 'Durdu' : 'Canlı'; if (durumY.textContent != sy) { durumY.textContent = sy; durumY.className = sy == 'Canlı' ? 'cn' : ''; }
    const a = skor.textContent + '|' + JSON.stringify(ötekiSkor()); if (a != öS || hemen) { öS = a; if (A.durum) { const y = durumŞ().yer; böyle.textContent = son() ? `${y}. sıradayız` : `Böyle biterse ${y}.`; if (öYer && y != öYer && !öSon && !son()) satır({ dk: t.dakika(), tür: 'laf', söz: y < öYer ? `Öteki maçlardan iyi haber var, ${y}. sıraya çıkıyoruz.` : `Öteki maçlardan gol geldi, ${y}. sıraya iniyoruz.` }); öYer = y; öSon = false; } else böyle.textContent = A.kur.ilk ? `Toplam ${skorY([t.skor[0] + A.kur.ilk[0], t.skor[1] + A.kur.ilk[1]])}` : !A.kur.eleme ? '' : !son() ? 'Kazanan geçer' : kazandı() ? 'Kazandık' : 'Kaybettik'; }
  }
  let öSon = false; /* sıra bizim golle değiştiyse öteki maç haberi yazılmaz */
  let çakT = 0; function çakar(c, baş, y = '', süre = 1.7) { çak.className = 'thF ' + c; çak.replaceChildren(el('div', {}, KART[c] ? el('i', { style: 'background:' + KART[c] }) : null, el('strong', {}, baş), y ? el('span', {}, y) : null)); void çak.offsetWidth; çak.classList.add('ac'); çakT = süre; }

  /* ---------- saha ---------- */
  let W = 0, H = 0, öl = 1, ox = 0, oy = 0; const dpr = Math.min(2, devicePixelRatio || 1), g = ön.getContext('2d');
  function boyutla() {
    const r = saha.getBoundingClientRect(); if (!r.width || !r.height) return; if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return; W = r.width; H = r.height; öl = Math.min(W / 912, Math.max(W / RW, H / RH)); ox = (W - RW * öl) / 2; oy = Math.min(0, Math.max(H - RH * öl, H / 2 - ORTA_Y * öl)); if (H > RH * öl) oy = (H - RH * öl) / 2; for (const c of [arka, ön]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    resimAl(A.resim).then(im => { if (kapandı) return; const a = arka.getContext('2d'); a.setTransform(dpr * öl, 0, 0, dpr * öl, ox * dpr, oy * dpr); a.drawImage(im, 0, 0, RW, RH);
      if (A.ton) { a.save(); a.beginPath(); a.rect(0, 88, RW, RH); [[171, 160], [789, 160], [843, 192], [907, 283], [960, 368], [960, 534], [0, 534], [0, 368], [53, 283], [117, 192]].forEach(([x, y], i) => a[i ? 'lineTo' : 'moveTo'](x, y)); a.closePath(); a.clip('evenodd'); a.globalAlpha = .8; a.globalCompositeOperation = 'color'; a.fillStyle = A.ton; a.fillRect(0, 0, RW, RH); a.globalAlpha = .34; a.globalCompositeOperation = 'overlay'; a.fillRect(0, 0, RW, RH); a.restore(); }
      a.fillStyle = '#02120a24'; a.fillRect(0, 0, RW, RH); }).catch(() => {}); çizS();
  }
  const F_ = '"Plus Jakarta Sans",system-ui,sans-serif', px = (x, y, z) => { const [a, b, k] = yer(x, y, z); return [ox + a * öl, oy + b * öl, k]; };
  function çizS() {
    if (!W) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); const b = t.topu, R0 = Math.max(7.4, W * .0218), sh = t.sahne, tut = sh ? sh.A[Math.min(sh.n, sh.A.length - 1)]?.kim : b.sahip;
    const L = [...t.o[0], ...t.o[1]].filter(p => !p.dışarı).sort((a, c) => c.z - a.z); g.textAlign = 'center'; g.textBaseline = 'middle';
    if (sh && !(sh.bekle > 0)) { const q = sh.A[sh.n], [x0, y0] = px(sh.b0[0], 0, sh.b0[1]), [x1, y1] = px(b.x, b.h, b.z); g.strokeStyle = q?.şut ? '#ffffffb0' : '#ffffff66'; g.lineWidth = q?.şut ? 2.4 : 1.6; g.setLineDash(q?.şut || q?.taşı ? [] : [4, 4]); g.beginPath(); g.moveTo(x0, y0); if (q?.yay) { const [mx, my] = px((sh.b0[0] + b.x) / 2, b.h * 1.3, (sh.b0[1] + b.z) / 2); g.quadraticCurveTo(mx, my, x1, y1); } else g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); }
    const top = () => { const [sx, sy, k] = px(b.x, 0, b.z), [bx, by] = px(b.x, b.h, b.z), r = R0 * .4 * k; g.fillStyle = '#0006'; g.beginPath(); g.ellipse(sx, sy, r * 1.05, r * .5, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.strokeStyle = '#0a1a10'; g.lineWidth = 1; g.beginPath(); g.arc(bx + (b.sahip && !sh ? r * 1.9 : 0), by - r, r * (1 + b.h * .05), 0, 7); g.fill(); g.stroke(); }; let topÇ_ = false;
    for (const p of L) { if (!topÇ_ && p.z < b.z - .4) { top(); topÇ_ = true; } const [x, y, k] = px(p.x, 0, p.z), r = R0 * k, c = y - r * .95, [z, s] = p.b == 'K' ? [A.renk[p.t][2], '#fff'] : A.renk[p.t]; g.fillStyle = '#0006'; g.beginPath(); g.ellipse(x, y, r * 1.05, r * .5, 0, 0, 7); g.fill(); if (p == tut) { g.strokeStyle = '#eafff3'; g.lineWidth = 2; g.beginPath(); g.arc(x, c, r + 3, 0, 7); g.stroke(); } g.fillStyle = z; g.strokeStyle = s; g.lineWidth = 1.5; g.beginPath(); g.arc(x, c, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = koyuMu(z) ? '#fff' : '#08160e'; g.font = `800 ${(r * 1.06).toFixed(1)}px ${F_}`; g.fillText(p.no, x, c + r * .06); if (p.sarı && !p.dışarı) { g.fillStyle = '#ffd22e'; g.fillRect(x + r * .55, c - r * 1.25, r * .48, r * .66); } }
    if (!topÇ_) top();
    if (sh?.öf && tut && !tut.t && !(sh.bekle > 0 && sh.son == 'gol')) { const [x, y, k] = px(tut.x, 0, tut.z), r = R0 * k, m = tut.kısa; g.font = `700 11.500px ${F_}`; const no = tut.no + ' ', wn = g.measureText(no).width, w = wn + g.measureText(m).width + 18, X = Math.min(W - w - 4, Math.max(4, x - w / 2)), Y = Math.max(4, y - r * 2 - 28); g.fillStyle = '#04170ee6'; g.beginPath(); if (g.roundRect) g.roundRect(X, Y, w, 21, 10); else g.rect(X, Y, w, 21); g.fill(); g.textAlign = 'left'; g.fillStyle = '#8dffbd'; g.fillText(no, X + 9, Y + 11); g.fillStyle = '#fff'; g.fillText(m, X + 9 + wn, Y + 11); }
  }

  /* ---------- akış ---------- */
  let önce = 0, sakT = 0; const sakla = () => { sakT = 0; if (t.dk > .3 || t.bölüm > 1) A.sakla(t.kayıt()); };
  function durdur(a) { dur = a; A.arka?.durdur(a); durB.innerHTML = `${ik(a ? 'oyna' : 'duraklat', 1)}<span>${a ? 'Devam' : 'Duraklat'}</span>`; yaz(); }
  function olaylar() {
    for (const e of t.olay.splice(0)) switch (e.ad) {
      case 'satır': satır(e.s); break;
      case 'gol': A.arka?.gol(e.t == 0, t.skor[0] < t.skor[1]); öSon = true; çakar(e.t ? 'yedik' : 'gol', e.t ? 'Gol yedik' : 'GOL!', e.t ? `${A.ad[1]}, ${e.o.no} numara` : `${e.o.no} ${e.o.kısa}`, 1.9); yaz(1); sakla(); break;
      case 'iptal': çakar('iptal', 'Gol iptal', e.vr ? 'VAR inceledi: ofsayt' : 'Bayrak kalktı: ofsayt', 1.9); break;
      case 'kart': çakar(e.tür, e.tür == 'sarı' ? 'Sarı kart' : 'Kırmızı kart', e.t ? `Rakip, ${e.p.no} numara` : `${e.p.no} ${e.p.kısa}`, 1.3); sakla(); break;
      case 'an': if (e.öf) { önemli.innerHTML = `<i></i>${t.sahne?.tip == 'pen' ? 'Penaltı' : 'Önemli an'} <small>${t.dakika()}'</small>`; önemli.hidden = false; } break;
      case 'kadro': sakla(); break; case 'sakat': sakla(); yaz(1); takımS(null, e.i); break;
      case 'pen': çakar('', 'Penaltılar', 'Beşer atış, sonra teker teker', 1.8); break;
      case 'devre': yaz(1); sakla(); setTimeout(() => !kapandı && devreS(), 700); break;
      case 'bitti': yaz(1); sakla(); setTimeout(() => !kapandı && bitişS(), 1100); break;
    }
    if (!t.sahne) önemli.hidden = true;
  }
  function kare(z) {
    if (kapandı) return; requestAnimationFrame(kare); const dt = Math.min(.1, (z - (önce || z)) / 1000); önce = z; A.arka?.kare(dt); if (çakT > 0 && (çakT -= dt) <= 0) çak.classList.remove('ac'); if (dur || sayfa) return;
    if (t.faz != 'bitti' && t.faz != 'devre') { let k = dt * hız; while (k > 1e-4) { const a = Math.min(.05, k); t.adım(a); k -= a; } olaylar(); if ((sakT += dt) > 4) sakla(); }
    çizS(); if ((yazT += dt) > .2) { yazT = 0; yaz(); }
  }

  /* ---------- alttan açılan sayfalar: açıkken maç durur ---------- */
  function aç(...ç) { sayfa?.remove(); sayfa = el('div', { c: 'örtü', onclick: e => e.target == sayfa && !sayfa.zor && kapa() }, el('section', { c: 'k' }, ç)); kök.append(sayfa); yaz(); return sayfa; }
  function kapa() { sayfa?.remove(); sayfa = null; önce = 0; yaz(); }
  const başY = (h, sağ) => el('div', { c: 'kb' }, el('h2', { style: 'font-size:20px' }, h), sağ ? el('small', {}, sağ) : null), anah = (h, y, açık, iş) => { const b = el('button', { c: 'anh', role: 'switch', 'aria-checked': String(açık), onclick: () => { açık = !açık; b.setAttribute('aria-checked', String(açık)); iş(açık); } }, el('span', {}, el('b', {}, h), el('small', {}, y)), el('i')); return b; }, otoB = () => anah('Otomatik değişiklik', 'Yorulanın yerine yedeği kendisi girer', t.oto, v => { t.oto = v; A.ayarYaz('oto', v); });
  const düğme = (c, i, y, iş, o = {}) => el('button', { c, onclick: iş, ...o, h: ik(i) + `<span>${y}</span>` });
  /* sk: sakatlanan oyuncunun yeri; o zaman ya biri girer ya da sakat hâliyle devam eder */
  function takımS(geri, sk = null) {
    let çık = null, gir = null; const bitti = geri || kapa, sol = el('div', { c: 'thD' }), sağ = el('div', { c: 'thD' }), tamam = düğme('ana', 'oyna', geri ? 'Değiştir' : 'Değiştir, devam et', () => { if (t.değiştir(çık, gir)) { olaylar(); sakla(); } bitti(); }), hak = () => (t.hak ? `${t.hak} hakkın var` : 'Hakkın bitti');
    const oy = (o, g_, seç, iş, en) => el('button', { 'aria-pressed': String(seç), disabled: !t.hak, onclick: iş }, el('span', { h: A.BF(o.no) }), el('span', {}, el('b', {}, o.kısa, el('em', {}, '' + Math.round(g_))), el('small', {}, MEVKİ[o.m]), el('span', { c: 'thE' }, el('s', {}, el('i', { c: en < 60 ? 'az' : '', style: `width:${Math.round(en)}%` })), el('small', {}, '' + Math.round(en)))));
    const çiz = () => { const S_ = t.o[0].filter(p => !p.dışarı).sort((a, b) => (b.i === sk) - (a.i === sk) || (a.b == 'K') - (b.b == 'K') || a.en - b.en), p = çık == null ? null : t.o[0][çık], Y = p ? t.uygun(p.m) : [...t.yedek].sort((a, b) => b.g - a.g); sol.replaceChildren(...S_.map(q => oy(q, q.g, q.i == çık, () => { çık = q.i; gir = t.uygun(q.m)[0]?.k ?? null; const y = sol.scrollTop; çiz(); sol.scrollTop = y; sağ.scrollTop = 0; }, q.en))); sağ.replaceChildren(...(Y.length ? Y.map(q => oy(q, q.g * (p ? uyum(q, p.m) : 1), q.k == gir, () => { gir = q.k; if (çık == null) çık = S_[0].i; const y = sağ.scrollTop; çiz(); sağ.scrollTop = y; }, q.en)) : [el('p', { c: 'not' }, 'Hazır yedeğin yok.')])); tamam.disabled = !t.hak || çık == null || gir == null; };
    çiz(); if (sk != null) { çık = sk; gir = t.uygun(t.o[0][sk].m)[0]?.k ?? null; çiz(); } else if (t.hak) sol.firstChild?.click(); aç(başY(sk != null ? `${t.o[0][sk].kısa} sakatlandı` : 'Oyuncu değiştir', hak()), el('div', { c: 'thÇ' }, el('div', {}, el('small', {}, 'Sahada, en yorgunlar'), sol), el('div', {}, el('small', {}, 'Yedekler'), sağ)), otoB(), el('div', { c: 'yy' }, el('button', { c: 'iki', onclick: () => { if (sk != null) { t.zorla(sk); olaylar(); sakla(); } bitti(); } }, sk != null ? 'Devam etsin' : geri ? 'Geri' : 'Vazgeç'), tamam)).zor = geri || sk != null;
  }
  function talimatS(geri) {
    const bitti = geri || kapa, sg = el('div', { c: 'seg', role: 'group', 'aria-label': 'Oyun anlayışı' }), li = el('div', { c: 'zorluk', role: 'radiogroup', 'aria-label': 'Talimat' }), çiz = () => { sg.replaceChildren(...ANLAYIŞ.map(([v, y]) => el('button', { 'aria-pressed': String(v == t.oyun), onclick: () => { t.oyun = v; çiz(); } }, y))); li.replaceChildren(...Object.entries(TALİMAT).map(([v, q]) => el('button', { role: 'radio', 'aria-checked': String(v == t.talimat), onclick: () => { t.talimat = v; çiz(); } }, el('i', { h: ik({ yok: 'mac', bas: 'simsek', tut: 'sakin', uzak: 'hedef' }[v]) }), el('span', {}, el('b', {}, q.ad), el('small', {}, q.söz)), el('em')))); }; const ö = [t.oyun, t.talimat];
    çiz(); aç(başY('Talimat ver'), sg, li, düğme('ana', 'tik', geri ? 'Tamam' : 'Tamam, devam et', () => { if (ö[1] != t.talimat) t.yaz('değiş', `Kenardan talimat geldi: ${TALİMAT[t.talimat].ad.toLocaleLowerCase('tr')}.`); else if (ö[0] != t.oyun) t.yaz('değiş', `Oyun anlayışı değişti: ${ANLAYIŞ.find(x => x[0] == t.oyun)[1].toLocaleLowerCase('tr')}.`); olaylar(); bitti(); })).zor = geri;
  }
  function tabloS() { const ö = ötekiSkor(); aç(başY('Canlı puan durumu', t.faz == 'bitti' ? 'Maçlar bitti' : `${Math.min(90, Math.floor(t.dk) + 1)}. dakika`), el('div', { c: 'thT' }, A.tablo(t.skor, ö), el('div', { c: 'liste' }, A.öteki.map((m, i) => el('div', {}, el('span', { c: 'ad', style: 'text-align:right' }, m.e), el('span', { c: 'sağ' }, ö[i].join(' - ')), el('span', { c: 'ad' }, m.d))))), el('button', { c: 'iki', onclick: () => (t.faz == 'devre' ? devreS() : kapa()) }, 'Maça dön')); }
  function ayarS() { const sg = el('div', { c: 'seg', role: 'group', 'aria-label': 'Hız' }), çiz = () => sg.replaceChildren(...HIZ.map(h => el('button', { 'aria-pressed': String(h == hız), onclick: () => { hız = h; A.ayarYaz('hız', h); yazHız(); çiz(); } }, { 1: 'Yavaş', 2: 'Normal', 4: 'Hızlı' }[h]))); çiz(); aç(başY('Maç ayarları'), el('small', {}, 'Oyunun hızı'), sg, otoB(), el('button', { c: 'ana', onclick: () => (t.faz == 'devre' ? devreS() : kapa()) }, 'Tamam')); }
  const özet = () => { const G = t.goller, sa = k => G.filter(x => x.t == k).map(x => `${x.kk ? 'Kendi kalesine' : k ? x.no + ' numara' : A.kur.adı(x.k)} ${x.dk}'`).join(', '); return el('div', { c: 'thÖz' }, el('div', { c: 'thS' }, takımY(A.sol), el('div', {}, el('strong', {}, skorY(t.skor)), t.penS ? el('em', {}, `Pen. ${skorY(t.penS)}`) : null), takımY(1 - A.sol)), G.length ? el('p', {}, sırala(sa(0), sa(1)).map((x, i) => el('span', {}, x || ''))) : null); };
  const istT = () => el('div', { c: 'thT2' }, [['Topla oynama', '%' + t.ist.top[0], '%' + t.ist.top[1], t.ist.top], ['Şut', ...t.ist.şut, t.ist.şut], ['İsabetli şut', ...t.ist.isabet, t.ist.isabet], ['xG', v2(t.ist.xg[0]), v2(t.ist.xg[1]), t.ist.xg], ['Korner', ...t.ist.korner, t.ist.korner], ['Faul', ...t.ist.faul, t.ist.faul]].map(([ad, a, b, s]) => { const [p, q] = sırala(a, b), [m, n] = sırala(...s), y = Math.round(100 * (m + 1e-6) / (m + n + 2e-6)); return el('div', {}, el('b', {}, '' + p), el('span', {}, ad), el('b', {}, '' + q), el('s', { c: A.sol ? 'ters' : '' }, el('i', { style: `width:${y}%` }))); }));
  function devreS() { if (t.faz != 'devre') return; const kn = t.bölüm == 1 && A.konuş && !t.konuştu, y = t.bölüm == 1 ? 'İkinci yarıya başla' : t.bölüm == 2 ? 'Uzatmaya başla' : 'Son yarıya başla'; aç(başY(t.bölüm == 2 ? 'Uzatmaya kaldı' : 'Devre arası', durumŞ() ? böyle.textContent : ''), özet(), istT(), el('div', { c: 'iki2' }, düğme('iki', 'kadro', 'Takım', () => takımS(devreS)), düğme('iki', 'megafon', 'Talimat', () => talimatS(devreS))), kn ? el('div', { c: 'yy kn' }, düğme('ana', 'megafon', 'Takımla konuş', konuş), düğme('iki', 'oyna', 'Direkt başla', sür)) : düğme('ana', 'oyna', y, sür)).zor = 1; }
  const sür = () => { t.devam(); kapa(); durdur(false); sakla(); }, konuş = () => A.konuş({ kök, fark: t.skor[0] - t.skor[1], skor: `${A.ad[A.sol]} ${skorY(t.skor)} ${A.ad[1 - A.sol]}`, L: t.o[0].filter(p => !p.dışarı).map(p => ({ k: p.k, en: p.en })), geri: () => {}, bitti: r => { t.konuş(r); sür(); } });
  function bitişS() { aç(başY('Maç bitti', böyle.textContent), özet(), istT(), düğme('ana', 'ileri', 'Devam et', () => { kapat(); A.bitti(t); })).zor = 1; }

  function kapat() { kapandı = true; A.arka?.bitir(); clearTimeout(emin); removeEventListener('pagehide', sakla); removeEventListener('resize', yenile); göz?.disconnect(); kök.remove(); }
  const yenile = () => boyutla(), göz = window.ResizeObserver ? new ResizeObserver(yenile) : null; addEventListener('pagehide', sakla); addEventListener('resize', yenile);
  A.kr.append(kök); for (const s of t.satır) satır(s); yaz(1); göz?.observe(saha); boyutla(); document.fonts?.ready.then(() => !kapandı && çizS()); if (t.faz == 'devre') devreS(); else if (son()) bitişS(); requestAnimationFrame(kare);
  return { t, kapat, durdur, get hız() { return hız; }, set hız(v) { hız = v; }, takımS, talimatS, tabloS, ayarS, devreS, bitişS, kare: n => { while (n--) { t.adım(.05); } olaylar(); çizS(); yaz(1); } };
}
