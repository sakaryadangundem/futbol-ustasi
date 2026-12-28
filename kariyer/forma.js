/* Forma ve saha çizimleri: kariyer de efsane maçı da (mazi/macmenu.js) kullanır */
import { DİZİLİŞ } from './lig.js';

/* ---------- Formalar: logo yok, yalnız renk ve desen ---------- */
export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), uzak = (a, b) => { const A = rgb(a), B = rgb(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }, parlak = h => { const [r, g, b] = rgb(h); return .3 * r + .59 * g + .11 * b; };
let fNo = 0; const FP = 'M21 5.5C24.5 9.8 39.5 9.8 43 5.5L49.5 8C52 9 53.6 10.6 54.6 12.8L61 27 51.6 31.6 48.6 26.6V58.5C48.6 60 47.6 61 46 61H18C16.4 61 15.4 60 15.4 58.5V26.600L12.400 31.600 3 27 9.400 12.800C10.400 10.600 12 9 14.500 8Z';
/* desen: 0 düz, 1 dikey çizgili, 2 yarı yarıya, 3 yatay çizgili, 4 göğsünde kuşak, 5 çapraz kuşak */
export function forma(r1, r2, desen, no = '') {
  const i = 'f' + ++fNo, D = ['', [15.4, 28.6, 41.8].map(x => `<rect x="${x}" width="6.8" height="64"/>`).join(''), '<rect x="32" width="40" height="64"/>', [16, 30, 44].map(y => `<rect y="${y}" width="64" height="7"/>`).join(''), '<rect y="24" width="64" height="11"/>', '<path d="M8 12 18 3 58 51 48 60Z"/>'][desen];
  return `<svg class="f" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="${i}"><path d="${FP}"/></clipPath><g clip-path="url(#${i})"><rect width="64" height="64" fill="${r1}"/><g fill="${r2}">${D}</g><path d="M15.4 26.6L11 10L3 27l9.4 4.600zM48.600 26.600L53 10l8 17-9.400 4.600z" fill="#000" opacity=".16"/><path d="M15 61C24 50 22 34 17 24L15 26zM49 61C42 52 43 36 48 24z" fill="#000" opacity=".12"/><path d="M21 5.500C24.500 9.800 39.500 9.800 43 5.500" stroke="${desen ? '#000' : r2}" stroke-opacity="${desen ? .28 : .85}" stroke-width="3.400" fill="none"/></g>${no !== '' ? `<text x="32" y="41" text-anchor="middle" font-family="'Barlow Semi Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="24" fill="${parlak(r1) < 150 ? '#fff' : '#0b1f12'}" stroke="${parlak(r1) < 150 ? '#0009' : '#fff9'}" stroke-width="1.600" paint-order="stroke" stroke-linejoin="round">${no}</text>` : ''}</svg>`;
}
export const BF = no => forma('#0c9a4c', '#0c1310', 1, no);
/* yeşil siyaha benzeyen rakip deplasman formasını giyer */
export function rakipForma(t) {
  const yeşil = h => { const [r, g, b] = rgb(h); return g > r * 1.25 && g > b * 1.1; }, kötü = h => yeşil(h) || parlak(h) < 62; let { r1, r2, desen } = t;
  if (kötü(r1)) { if (!kötü(r2)) { [r1, r2] = [r2, r1]; } else { r2 = r1; r1 = '#ffffff'; } desen = 0; } else if (desen && desen != 5 && kötü(r2) && parlak(r1) < 110) { r2 = '#ffffff'; }
  const sarı = uzak(r1, '#f2d020') < 110; return { r1, r2, desen, şort: desen ? (parlak(r2) < 60 ? r2 : r1) : r2, çorap: r1, kaleci: sarı ? '#38a7e8' : '#e8d21f', sarı };
}

/* ---------- Kadro ekranındaki saha ---------- */
export const çizgiler = '<svg viewBox="0 0 358 468" preserveAspectRatio="none" aria-hidden="true"><g fill="#fff" opacity=".035">' + [0, 2, 4, 6].map(i => `<rect y="${i * 58.5}" width="358" height="58.5"/>`).join('') + '</g><g fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6"><path d="M0 234h358"/><circle cx="179" cy="234" r="50"/><path d="M89 0v64h180V0M133 0v24h92V0M89 468v-64h180v64M133 468v-24h92v24M145 64a40 40 0 0 0 68 0M145 404a40 40 0 0 1 68 0"/></g></svg>';
/* sahadaki yer, yüzde olarak: [soldan, üstten] */
export const yeri = ([, x, z]) => [50 + Math.sign(z) * Math.abs(z) ** .76 * 42, 90.5 - x * 104]; /* ortadaki ikililer adları sığsın diye biraz açılır */
export const miniSaha = (diz, on) => `<svg viewBox="0 0 72 85" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1.2"><rect x="1" y="1" width="70" height="83" rx="8"/><path d="M1 42.5h70M22 84v-11h28v11M22 1v11h28V1"/></g><g fill="${on ? '#0c9a4c' : '#8dffbd'}">${DİZİLİŞ[diz].map(([, x, z]) => `<circle cx="${(36 + z * 28).toFixed(1)}" cy="${(79 - x * 86).toFixed(1)}" r="3.5"/>`).join('')}</g></svg>`;
