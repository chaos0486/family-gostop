/* 화투 48장 카드 데이터 + SVG 렌더러
   구성(표준): 광 5 / 열끗 9 / 띠 10 / 피 24(쌍피 2장은 피 2장으로 셈)
   1월 송학   : 광(두루미) · 띠(홍단) · 피 · 피
   2월 매조   : 열끗(꾀꼬리, 고도리) · 띠(홍단) · 피 · 피
   3월 벚꽃   : 광(장막) · 띠(홍단) · 피 · 피
   4월 흑싸리 : 열끗(두견, 고도리) · 띠(초단) · 피 · 피
   5월 난초   : 열끗(다리) · 띠(초단) · 피 · 피
   6월 모란   : 열끗(나비) · 띠(청단) · 피 · 피
   7월 홍싸리 : 열끗(멧돼지) · 띠(초단) · 피 · 피
   8월 공산   : 광(보름달) · 열끗(기러기, 고도리) · 피 · 피
   9월 국진   : 열끗(술잔) · 띠(청단) · 피 · 피
   10월 단풍  : 열끗(사슴) · 띠(청단) · 피 · 피
   11월 오동  : 광(봉황) · 피 · 피 · 쌍피
   12월 비    : 광(비광) · 열끗(제비) · 띠(비띠) · 쌍피
*/

export const MONTHS = {
  0:  { name: '보너스', plant: '꽃',     tint: '#fff0f5' },
  1:  { name: '송학',   plant: '소나무',   tint: '#e9f2e6' },
  2:  { name: '매조',   plant: '매화',     tint: '#fbe9ee' },
  3:  { name: '벚꽃',   plant: '벚나무',   tint: '#fceaf0' },
  4:  { name: '흑싸리', plant: '등나무',   tint: '#efe8f7' },
  5:  { name: '난초',   plant: '제비붓꽃', tint: '#e6f1f4' },
  6:  { name: '모란',   plant: '모란',     tint: '#fbe8e5' },
  7:  { name: '홍싸리', plant: '싸리',     tint: '#f2e8f6' },
  8:  { name: '공산',   plant: '억새',     tint: '#e8eef8' },
  9:  { name: '국진',   plant: '국화',     tint: '#faf2da' },
  10: { name: '단풍',   plant: '단풍',     tint: '#fbeee3' },
  11: { name: '오동',   plant: '오동나무', tint: '#efe9f8' },
  12: { name: '비',     plant: '버들',     tint: '#e7eef4' },
};

const KIND_LABEL = { gwang: '광', yeol: '열끗', tti: '띠', pi: '피', ssangpi: '쌍피', bonus: '보너스피' };
const TTI_LABEL = { hong: '홍단', cheong: '청단', cho: '초단', bi: '비띠' };
const TTI_COLOR = { hong: '#d0342c', cheong: '#2b6cb0', cho: '#2f855a', bi: '#4a5568' };

/* ── 48장 정의 ───────────────────────────────────────────── */
let seq = 0;
function mk(month, kind, opt = {}) {
  seq += 1;
  const m = MONTHS[month];
  return {
    id: `c${String(seq).padStart(2, '0')}`,
    month,
    kind,
    tti: opt.tti || null,
    bird: !!opt.bird,
    sub: opt.sub || '',
    emoji: opt.emoji || '',
    value: opt.value != null ? opt.value : (kind === 'gwang' ? 20 : kind === 'yeol' ? 10 : kind === 'tti' ? 5 : kind === 'ssangpi' ? 4 : 1),
    name: `${m.name} ${opt.sub || KIND_LABEL[kind]}`,
  };
}

export const CARDS = [
  mk(1, 'gwang', { sub: '두루미 광', emoji: '🕊', value: 20 }),
  mk(1, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(1, 'pi'), mk(1, 'pi'),

  mk(2, 'yeol', { bird: true, sub: '꾀꼬리', emoji: '🐤' }),
  mk(2, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(2, 'pi'), mk(2, 'pi'),

  mk(3, 'gwang', { sub: '장막 광', emoji: '🌸' }),
  mk(3, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(3, 'pi'), mk(3, 'pi'),

  mk(4, 'yeol', { bird: true, sub: '두견새', emoji: '🐦' }),
  mk(4, 'tti', { tti: 'cho', sub: '초단' }),
  mk(4, 'pi'), mk(4, 'pi'),

  mk(5, 'yeol', { sub: '다리', emoji: '🌉' }),
  mk(5, 'tti', { tti: 'cho', sub: '초단' }),
  mk(5, 'pi'), mk(5, 'pi'),

  mk(6, 'yeol', { sub: '나비', emoji: '🦋' }),
  mk(6, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(6, 'pi'), mk(6, 'pi'),

  mk(7, 'yeol', { sub: '멧돼지', emoji: '🐗' }),
  mk(7, 'tti', { tti: 'cho', sub: '초단' }),
  mk(7, 'pi'), mk(7, 'pi'),

  mk(8, 'gwang', { sub: '보름달 광', emoji: '🌕' }),
  mk(8, 'yeol', { bird: true, sub: '기러기', emoji: '🦆' }),
  mk(8, 'pi'), mk(8, 'pi'),

  mk(9, 'yeol', { sub: '국진(술잔)', emoji: '🍶' }),
  mk(9, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(9, 'pi'), mk(9, 'pi'),

  mk(10, 'yeol', { sub: '사슴', emoji: '🦌' }),
  mk(10, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(10, 'pi'), mk(10, 'pi'),

  mk(11, 'gwang', { sub: '봉황 광', emoji: '🦚' }),
  mk(11, 'pi'), mk(11, 'pi'), mk(11, 'ssangpi', { sub: '쌍피' }),

  mk(12, 'gwang', { sub: '비광', emoji: '🌧' }),
  mk(12, 'yeol', { sub: '제비', emoji: '🐦' }),
  mk(12, 'tti', { tti: 'bi', sub: '비띠' }),
  mk(12, 'ssangpi', { sub: '쌍피' }),
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

export const GODORI_MONTHS = [2, 4, 8];

/* ── 월별 그림(모티프) ───────────────────────────────────── */
const MOTIF = {
  0: `
    ${[[36, 62], [62, 58], [48, 84], [64, 86]].map(([x, y], i) => `
      <circle cx="${x}" cy="${y}" r="8" fill="#f7c6d6"/>
      <circle cx="${x}" cy="${y}" r="3" fill="#c2185b"/>`).join('')}
    <path d="M20 96 C34 90 44 78 46 64" stroke="#4a7c3f" stroke-width="2.6" fill="none"/>
    <path d="M80 96 C66 88 58 76 60 62" stroke="#4a7c3f" stroke-width="2.6" fill="none"/>`,
  1: `
    <path d="M50 104 C47 88 52 70 49 50" stroke="#7a5230" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M49 50 L33 38 M49 50 L65 38 M49 58 L30 48 M49 58 L68 48 M49 66 L36 57 M49 66 L62 57"
          stroke="#2f6b3a" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="33" cy="37" r="3.4" fill="#3f8b4c"/><circle cx="65" cy="37" r="3.4" fill="#3f8b4c"/>
    <circle cx="30" cy="47" r="3.2" fill="#3f8b4c"/><circle cx="68" cy="47" r="3.2" fill="#3f8b4c"/>
    <circle cx="36" cy="56" r="3" fill="#3f8b4c"/><circle cx="62" cy="56" r="3" fill="#3f8b4c"/>`,
  2: `
    <path d="M22 96 C36 84 44 76 62 70 C72 66 78 58 80 48" stroke="#5c4433" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[30, 74], [46, 68], [62, 62], [74, 52]].map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="6.4" fill="#f7c6d6"/>
      <circle cx="${x}" cy="${y}" r="2.2" fill="#c2185b"/>`).join('')}`,
  3: `
    <path d="M24 98 C34 80 40 62 44 46" stroke="#6b4b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[[40, 44], [32, 58], [50, 60], [38, 72], [56, 76], [30, 86]].map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="6" fill="#f8c9d8"/>
      <circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="#f48fb1"/>
      <circle cx="${x + 3}" cy="${y - 3}" r="2.6" fill="#f48fb1"/>`).join('')}`,
  4: `
    <path d="M26 40 C42 44 58 44 74 40" stroke="#5a7a3d" stroke-width="2.6" fill="none"/>
    ${[[34, 46], [44, 50], [54, 48], [64, 46]].map(([x, y]) => `
      <ellipse cx="${x}" cy="${y + 14}" rx="7" ry="15" fill="#8e7cc3" opacity=".85"/>
      <ellipse cx="${x}" cy="${y + 8}" rx="5.6" ry="11" fill="#a58fd8" opacity=".9"/>`).join('')}`,
  5: `
    <path d="M50 104 C46 84 52 62 48 42" stroke="#2f7d5a" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M48 92 C34 84 30 70 34 58 M48 86 C62 80 68 66 64 54" stroke="#48a06f" stroke-width="2.8" fill="none"/>
    <circle cx="48" cy="42" r="6" fill="#7e57c2"/>
    <ellipse cx="44" cy="38" rx="4" ry="7" fill="#9575cd" transform="rotate(-25 44 38)"/>
    <ellipse cx="52" cy="38" rx="4" ry="7" fill="#9575cd" transform="rotate(25 52 38)"/>`,
  6: `
    <circle cx="50" cy="66" r="18" fill="#e8788a"/>
    <circle cx="50" cy="66" r="12" fill="#f39bab"/>
    <circle cx="50" cy="66" r="6" fill="#fbd0d6"/>
    <path d="M32 88 C42 82 58 82 68 88" stroke="#4a7c3f" stroke-width="2.6" fill="none"/>
    <path d="M28 92 C40 86 60 86 72 92" stroke="#4a7c3f" stroke-width="2.2" fill="none"/>`,
  7: `
    <path d="M26 100 C34 78 42 62 52 46 C58 36 64 32 72 30" stroke="#6b5b3e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${[[34, 84], [42, 72], [48, 60], [54, 50], [62, 42], [70, 34]].map(([x, y], i) => `
      <ellipse cx="${x - 7}" cy="${y}" rx="5" ry="2.6" fill="#4a7c3f" transform="rotate(-20 ${x - 7} ${y})"/>
      <circle cx="${x + 4}" cy="${y - 2}" r="2.6" fill="#c2185b"/>
      <circle cx="${x + 7}" cy="${y - 5}" r="1.8" fill="#e05a7a"/>`).join('')}`,
  8: `
    <circle cx="64" cy="52" r="21" fill="#fff5cc" stroke="#e6d27a" stroke-width="1.6"/>
    <path d="M14 96 C26 88 34 96 46 88" stroke="#7f8c8d" stroke-width="2.2" fill="none"/>
    <path d="M18 88 C30 80 38 88 50 80" stroke="#95a5a6" stroke-width="2" fill="none"/>
    <path d="M30 74 C38 70 44 74 52 70" stroke="#bdc3c7" stroke-width="1.8" fill="none"/>`,
  9: `
    ${Array.from({ length: 12 }).map((_, i) => {
      const a = (i * 30) * Math.PI / 180;
      return `<ellipse cx="${50 + Math.cos(a) * 13}" cy="${66 + Math.sin(a) * 13}" rx="6.5" ry="9"
        fill="${i % 2 ? '#f2c94c' : '#f7dc6f'}" transform="rotate(${i * 30} 50 66)"/>`;
    }).join('')}
    <circle cx="50" cy="66" r="7" fill="#e6a817"/>`,
  10: `
    <path d="M50 44 L57 60 L74 58 L62 70 L70 86 L54 80 L50 98 L46 80 L30 86 L38 70 L26 58 L43 60 Z"
          fill="#d35400" stroke="#a04000" stroke-width="1.4"/>
    <path d="M50 62 L50 92" stroke="#a04000" stroke-width="1.6"/>`,
  11: `
    <path d="M50 98 C50 76 50 60 50 46" stroke="#5d4037" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M50 58 C34 50 26 40 30 30 C42 32 50 42 50 58" fill="#7e57c2" opacity=".9"/>
    <path d="M50 58 C66 50 74 40 70 30 C58 32 50 42 50 58" fill="#9575cd" opacity=".9"/>
    <ellipse cx="34" cy="34" rx="5" ry="7" fill="#b39ddb"/>
    <ellipse cx="66" cy="34" rx="5" ry="7" fill="#b39ddb"/>`,
  12: `
    <path d="M22 34 L36 22 M34 40 L48 28 M46 46 L60 34 M58 52 L72 40" stroke="#7fb3d5" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M26 72 C32 60 34 48 32 36" stroke="#6d8b3a" stroke-width="2.4" fill="none"/>
    <path d="M40 76 C46 64 48 52 46 40" stroke="#6d8b3a" stroke-width="2.2" fill="none"/>
    <path d="M56 80 C62 68 64 56 62 44" stroke="#6d8b3a" stroke-width="2.2" fill="none"/>
    <path d="M70 84 C76 72 78 60 76 48" stroke="#6d8b3a" stroke-width="2" fill="none"/>`,
};

/* ── 카드 SVG ────────────────────────────────────────────── */
function seal(x, y, txt, fill) {
  return `<circle cx="${x}" cy="${y}" r="9.5" fill="${fill}"/>
    <text x="${x}" y="${y + 4.2}" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">${txt}</text>`;
}

function typeMark(card) {
  if (card.kind === 'gwang') return seal(85, 17, '光', '#c0392b');
  if (card.kind === 'yeol') return seal(85, 17, '열', '#c0392b');
  if (card.kind === 'tti') return seal(85, 17, '단', TTI_COLOR[card.tti] || '#4a5568');
  if (card.kind === 'ssangpi') return seal(85, 17, '2', '#7d3c98');
  return '';
}

function piMark(card) {
  if (card.kind === 'pi') {
    return `<g opacity=".9">
      <circle cx="50" cy="88" r="7" fill="#e8d7b0" stroke="#c9b48a"/>
      <circle cx="50" cy="88" r="2.6" fill="#c9a227"/></g>`;
  }
  if (card.kind === 'ssangpi') {
    return `<g>
      <circle cx="42" cy="86" r="7" fill="#f5c6c6" stroke="#d98c8c"/>
      <circle cx="58" cy="92" r="7" fill="#f5c6c6" stroke="#d98c8c"/>
      <circle cx="42" cy="86" r="2.4" fill="#c0392b"/><circle cx="58" cy="92" r="2.4" fill="#c0392b"/></g>`;
  }
  return '';
}

function ribbon(card) {
  if (card.kind !== 'tti') return '';
  const col = TTI_COLOR[card.tti] || '#4a5568';
  return `<g>
    <polygon points="8,74 92,52 92,64 8,86" fill="${col}" opacity=".92"/>
    <text x="50" y="72" font-size="9.5" font-weight="700" fill="#fff" text-anchor="middle"
          transform="rotate(-10 50 72)">${TTI_LABEL[card.tti] || '띠'}</text></g>`;
}

export function cardSVG(card) {
  const m = MONTHS[card.month] || MONTHS[0];
  const isBonus = card.kind === 'bonus';
  const isG = card.kind === 'gwang';
  const border = isG ? '#c9a227' : '#e2d8c3';
  const borderW = isG ? 2.6 : 1.2;
  return `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="0" y="0" width="100" height="140" rx="7" fill="#fffdf6"/>
    <rect x="3" y="3" width="94" height="134" rx="5" fill="${m.tint}"/>
    <rect x="3" y="3" width="94" height="134" rx="5" fill="none" stroke="${border}" stroke-width="${borderW}"/>
    <g>${MOTIF[card.month] || ''}</g>
    ${card.emoji ? `<text x="76" y="112" font-size="17" text-anchor="middle">${card.emoji}</text>` : ''}
    ${ribbon(card)}
    ${piMark(card)}
    <circle cx="17" cy="17" r="11" fill="${isBonus ? '#7d3c98' : '#2c2a26'}"/>
    <text x="17" y="21.5" font-size="${isBonus ? 10 : 12.5}" font-weight="800" fill="#fff" text-anchor="middle">${isBonus ? '보' : card.month}</text>
    ${isBonus ? '<text x="85" y="22" font-size="14" text-anchor="middle">🌺</text>' : typeMark(card)}
    <rect x="3" y="116" width="94" height="21" rx="4" fill="${isBonus ? '#7d3c98' : '#2c2a26'}" opacity=".88"/>
    <text x="50" y="131" font-size="${isBonus ? 9.5 : 10.5}" font-weight="700" fill="#fff5e0" text-anchor="middle">${isBonus ? '보너스피' : m.name}</text>
  </svg>`;
}

export { KIND_LABEL, TTI_LABEL, TTI_COLOR };

export function kindText(card) {
  if (card.kind === 'tti') return TTI_LABEL[card.tti] || '띠';
  return KIND_LABEL[card.kind];
}

export function bonusCards(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: `b${i + 1}`,
    month: 0,
    kind: 'bonus',
    tti: null,
    bird: false,
    sub: '보너스피',
    emoji: '',
    value: 4,
    name: '보너스피',
  }));
}

export function shuffle(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
