/* küçük HTML yardımcısı: c sınıf, h iç HTML, on... olay */
export const el = (e, o = {}, ...ç) => { const n = document.createElement(e); for (const k in o) { if (k == 'c') n.className = o[k]; else if (k == 'h') n.innerHTML = o[k]; else if (k.startsWith('on')) n.addEventListener(k.slice(2), o[k]); else if (k in n && typeof o[k] != 'string') n[k] = o[k]; else n.setAttribute(k, o[k]); } n.append(...ç.flat(9).filter(x => x != null && x !== false)); return n; };
/* oyunun adı: yükleme ekranlarında ve Ayarlar'ın altında */
export const OYUN = ['Futbol Ustası', 'Tribünden Sahaya'], oyunAdı = () => el('div', { c: 'oad' }, el('strong', {}, OYUN[0]), el('em', {}, OYUN[1]));
