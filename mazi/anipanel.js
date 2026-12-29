/* Anı onay ekranı. Yönetim paneli (../yonetim) ve taslaktaki deneme aynı parçayı kullanır; veriyi K verir: {oku, kabul, sil, kaldır}.
   Biçim index.html ile yonetim/panel.css'in ortak değişkenlerinden gelir (anipanel.css) */
const el = (e, a, ...c) => { const x = Object.assign(document.createElement(e), a); x.append(...c.filter(c => c != null)); return x; };
const zaman = t => t ? new Date(t).toLocaleString('tr', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '';
/* kap: içine çizilecek kutu. iş(f): düğme işini sarar (hata bildirimi). şüpheli(m): yazıyı işaretler. sor(a): silmeden önce sorar, yoksa doğrudan siler */
export function aniPaneli(kap, K, { iş = f => f(), şüpheli = () => false, sor = null, değişti = () => {}, bildir = () => {} } = {}) {
  kap.classList.add('anp'); let V = { bekleyen: [], duvar: [] }, açık = 20, süz = 'bek';
  const kart = (a, ...d) => el('li', { className: 'anK' + (şüpheli(a.m + ' ' + a.ad) ? ' kötü' : '') }, el('p', { textContent: a.m }), el('small', { textContent: [a.ad || 'İsimsiz', zaman(a.t)].filter(Boolean).join(', ') }), şüpheli(a.m + ' ' + a.ad) ? el('em', { textContent: 'Şüpheli söz var, dikkatli oku' }) : null, el('div', {}, ...d));
  const düğ = (s, c, f) => { const b = el('button', { type: 'button', className: c, textContent: s }); b.onclick = () => { for (const x of kap.querySelectorAll('button')) x.disabled = true; Promise.resolve(iş(f)).finally(() => { for (const x of kap.querySelectorAll('button')) x.disabled = false; }); }; return b; };
  const yap = (f, a, s, geri) => async () => { await f(a); await oku(); değişti(); bildir(s, geri && (async () => { await geri(); await oku(); değişti(); })); };
  function çiz() {
    const B = V.bekleyen, W = V.duvar, sek = (v, s, n) => { const b = el('button', { type: 'button', onclick() { süz = v; açık = 20; çiz(); } }, s, el('small', { textContent: ' ' + n.toLocaleString('tr') })); b.setAttribute('aria-pressed', süz == v); return b; };
    const L = süz == 'bek' ? B.map(a => kart(a, düğ('Kabul et', 'anE', yap(K.kabul, a, 'Anı duvara eklendi')), düğ('Sil', 'anH', async () => { const r = sor ? await sor(a) : {}; if (r) await yap(b => K.sil(b, r.engel), a, r.engel ? 'Anı silindi, yazanı bir daha yazamaz' : 'Anı silindi')(); })))
      : W.map(a => kart(a, düğ('Duvardan kaldır', 'anH', yap(K.kaldır, a, 'Anı duvardan kaldırıldı', K.geriKoy && (() => K.geriKoy(a))))));
    kap.replaceChildren(el('div', { className: 'anS' }, sek('bek', 'Onay bekleyen', B.length), sek('duv', 'Duvarda', W.length)), L.length ? el('ul', {}, ...L.slice(0, açık)) : el('p', { className: 'anB', textContent: süz == 'bek' ? 'Onay bekleyen anı yok.' : 'Duvarda anı yok.' }), L.length > açık ? el('button', { type: 'button', className: 'anD', textContent: `${L.length - açık} anı daha göster`, onclick() { açık += 40; çiz(); } }) : '');
  }
  async function oku() { V = await K.oku(); çiz(); return V; }
  çiz(); return { oku, çiz, get V() { return V; } };
}
