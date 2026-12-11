/* 화투 48장 — 전통 화투 그림 SVG (v3, 2026-12-12 전면 개편)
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
  0:  { name: '보너스', plant: '꽃',     tint: '#f8eef4' },
  1:  { name: '송학',   plant: '소나무', tint: '#eaf2e4' },
  2:  { name: '매조',   plant: '매화',   tint: '#fbe9ec' },
  3:  { name: '벚꽃',   plant: '벚나무', tint: '#fdeef1' },
  4:  { name: '흑싸리', plant: '등나무', tint: '#eee8f6' },
  5:  { name: '난초',   plant: '붓꽃',   tint: '#e8f1ef' },
  6:  { name: '모란',   plant: '모란',   tint: '#fbe8e4' },
  7:  { name: '홍싸리', plant: '싸리',   tint: '#f4e8f1' },
  8:  { name: '공산',   plant: '억새',   tint: '#e9eef7' },
  9:  { name: '국진',   plant: '국화',   tint: '#faf1d7' },
  10: { name: '단풍',   plant: '단풍',   tint: '#fbeade' },
  11: { name: '오동',   plant: '오동',   tint: '#f0eaf7' },
  12: { name: '비',     plant: '버들',   tint: '#e7eef3' },
};

const KIND_LABEL = { gwang: '광', yeol: '열끗', tti: '띠', pi: '피', ssangpi: '쌍피', bonus: '보너스피' };
const TTI_LABEL = { hong: '홍단', cheong: '청단', cho: '초단', bi: '비띠' };
const TTI_COLOR = { hong: '#c31226', cheong: '#1f5fa8', cho: '#1f6d3f', bi: '#42505c' };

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
    art: opt.art || '',
    value: opt.value != null ? opt.value : (kind === 'gwang' ? 20 : kind === 'yeol' ? 10 : kind === 'tti' ? 5 : kind === 'ssangpi' ? 4 : 1),
    name: `${m.name} ${opt.sub || KIND_LABEL[kind]}`,
  };
}

export const CARDS = [
  mk(1, 'gwang', { sub: '두루미 광', art: 'crane' }),
  mk(1, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(1, 'pi', { art: 'p0' }), mk(1, 'pi', { art: 'p1' }),

  mk(2, 'yeol', { bird: true, sub: '꾀꼬리', art: 'bird' }),
  mk(2, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(2, 'pi', { art: 'p0' }), mk(2, 'pi', { art: 'p1' }),

  mk(3, 'gwang', { sub: '장막 광', art: 'curtain' }),
  mk(3, 'tti', { tti: 'hong', sub: '홍단' }),
  mk(3, 'pi', { art: 'p0' }), mk(3, 'pi', { art: 'p1' }),

  mk(4, 'yeol', { bird: true, sub: '두견새', art: 'bird' }),
  mk(4, 'tti', { tti: 'cho', sub: '초단' }),
  mk(4, 'pi', { art: 'p0' }), mk(4, 'pi', { art: 'p1' }),

  mk(5, 'yeol', { sub: '다리', art: 'bridge' }),
  mk(5, 'tti', { tti: 'cho', sub: '초단' }),
  mk(5, 'pi', { art: 'p0' }), mk(5, 'pi', { art: 'p1' }),

  mk(6, 'yeol', { sub: '나비', art: 'butterfly' }),
  mk(6, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(6, 'pi', { art: 'p0' }), mk(6, 'pi', { art: 'p1' }),

  mk(7, 'yeol', { sub: '멧돼지', art: 'boar' }),
  mk(7, 'tti', { tti: 'cho', sub: '초단' }),
  mk(7, 'pi', { art: 'p0' }), mk(7, 'pi', { art: 'p1' }),

  mk(8, 'gwang', { sub: '보름달 광', art: 'moon' }),
  mk(8, 'yeol', { bird: true, sub: '기러기', art: 'geese' }),
  mk(8, 'pi', { art: 'p0' }), mk(8, 'pi', { art: 'p1' }),

  mk(9, 'yeol', { sub: '국진(술잔)', art: 'cup' }),
  mk(9, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(9, 'pi', { art: 'p0' }), mk(9, 'pi', { art: 'p1' }),

  mk(10, 'yeol', { sub: '사슴', art: 'deer' }),
  mk(10, 'tti', { tti: 'cheong', sub: '청단' }),
  mk(10, 'pi', { art: 'p0' }), mk(10, 'pi', { art: 'p1' }),

  mk(11, 'gwang', { sub: '봉황 광', art: 'phoenix' }),
  mk(11, 'pi', { art: 'p0' }), mk(11, 'pi', { art: 'p1' }), mk(11, 'ssangpi', { sub: '쌍피' }),

  mk(12, 'gwang', { sub: '비광', art: 'rain' }),
  mk(12, 'yeol', { sub: '제비', art: 'swallow' }),
  mk(12, 'tti', { tti: 'bi', sub: '비띠' }),
  mk(12, 'ssangpi', { sub: '쌍피' }),
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export const GODORI_MONTHS = [2, 4, 8];

/* ══ 그리기 도구 ═══════════════════════════════════════════ */
const P = {
  paper: '#fdf8ea',
  ink: '#1e1a16',
  red: '#c31226', red2: '#e0533c', deep: '#8d1b1f',
  gold: '#e6ac2c', goldD: '#a9761a', goldL: '#f7d879',
  green: '#1f6d3f', green2: '#3f9152', greenD: '#124a2b',
  blue: '#1f5fa8', blue2: '#4f8ecf',
  violet: '#6f4a9c', violet2: '#9678c4',
  pink: '#e86a86', pink2: '#f6b3c0',
  brown: '#7a4a24', brownD: '#4a2c14',
  gray: '#5c5a55', silver: '#cfd6d8',
  white: '#fffdf7',
};

const R = (n) => Math.round(n * 10) / 10;

function circ(cx, cy, r, fill, stroke, sw = 1.2) {
  return `<circle cx="${R(cx)}" cy="${R(cy)}" r="${R(r)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`;
}
function ell(cx, cy, rx, ry, fill, rot = 0, stroke, sw = 1.2) {
  return `<ellipse cx="${R(cx)}" cy="${R(cy)}" rx="${R(rx)}" ry="${R(ry)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} transform="rotate(${rot} ${R(cx)} ${R(cy)})"/>`;
}
function ln(x1, y1, x2, y2, c = P.ink, w = 1.4) {
  return `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
}
function pth(d, fill = 'none', c = P.ink, w = 1.6) {
  return `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* 솔잎 다발 */
function pineTuft(cx, cy, s = 1, col = P.green) {
  let o = '';
  for (let i = 0; i < 9; i += 1) {
    const a = ((-160 + i * 17) * Math.PI) / 180;
    o += ln(cx, cy, cx + Math.cos(a) * 9 * s, cy + Math.sin(a) * 9 * s, col, 2.2 * s);
  }
  return o + circ(cx, cy, 1.7 * s, P.greenD);
}

/* 꽃잎 여러 장 (동그란 꽃) */
function bloom(cx, cy, r, petal, core, n = 5, rot = 0, stroke = P.ink) {
  let o = '';
  for (let i = 0; i < n; i += 1) {
    const a = ((360 / n) * i + rot) * (Math.PI / 180);
    o += circ(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, r * 0.55, petal, stroke, 0.8);
  }
  return o + circ(cx, cy, r * 0.3, core);
}

/* 벚꽃(끝이 갈라진 꽃잎) */
function cherryBlossom(cx, cy, r, rot = 0) {
  let o = '';
  for (let i = 0; i < 5; i += 1) {
    const a = ((360 / 5) * i + rot) * (Math.PI / 180);
    const px = cx + Math.cos(a) * r * 0.55;
    const py = cy + Math.sin(a) * r * 0.55;
    o += ell(px, py, r * 0.5, r * 0.4, '#fbd3de', (a * 180) / Math.PI, P.ink, 0.7);
    o += circ(px + Math.cos(a) * r * 0.34, py + Math.sin(a) * r * 0.34, r * 0.16, '#f28aa4');
  }
  return o + circ(cx, cy, r * 0.17, P.red2);
}

/* 띠(리본) */
function ribbon(color, opts = {}) {
  const y = opts.y != null ? opts.y : 76;
  const h = opts.h != null ? opts.h : 19;
  const rot = opts.rot != null ? opts.rot : -12;
  const w = opts.w != null ? opts.w : 98;
  const x = opts.x != null ? opts.x : 1;
  return `<g transform="rotate(${rot} 50 ${R(y + h / 2)})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${color}" stroke="${P.ink}" stroke-width="1.5"/>
    <path d="M${x} ${R(y + h * 0.3)} H${x + w}" stroke="rgba(255,255,255,.5)" stroke-width="1.3"/>
    <path d="M${x} ${R(y + h * 0.68)} H${x + w}" stroke="rgba(0,0,0,.18)" stroke-width="1.3"/>
    <path d="M${x + 4} ${R(y + h * 0.45)} l5 5 l-5 5" stroke="rgba(255,255,255,.55)" stroke-width="1.1" fill="none"/>
    <path d="M${x + w - 9} ${R(y + h * 0.45)} l-5 5 l5 5" stroke="rgba(255,255,255,.55)" stroke-width="1.1" fill="none"/>
  </g>`;
}

/* 두루미 */
function crane(x, y, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${pth('M-26 6 C-24 -4 -12 -9 0 -7 C10 -5 15 0 14 5 C8 11 -6 12 -18 11 Z', P.white, P.ink, 1.5)}
    ${pth('M-4 -4 C-2 -14 2 -20 4 -27', 'none', P.ink, 3.4)}
    ${circ(4, -29, 3.4, P.white, P.ink, 1.2)}
    ${circ(4.5, -31.5, 1.7, P.red)}
    ${pth('M7 -29 L14 -27.5 L7 -25.5', P.red, P.ink, 0.9)}
    ${circ(5.6, -29.4, 0.8, P.ink)}
    ${pth('M-14 -4 C-9 -9 -3 -9 0 -5 C-4 0 -10 1 -14 1 Z', P.ink)}
    ${pth('M-18 11 l2 12 M-8 12 l0 12', 'none', P.ink, 1.6)}
    ${pth('M-22 23 h8 M-10 24 h8', 'none', P.ink, 1.4)}
    ${pth('M12 3 C18 2 22 5 23 9', 'none', P.ink, 1.4)}
  </g>`;
}

/* 작은 새 (휘파람새·두견·제비) */
function smallBird(x, y, s = 1, body = '#c8d94a', wing = P.brownD, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth('M-13 0 C-10 -7 2 -8 8 -3 C6 4 -2 6 -8 5 Z', body, P.ink, 1.4)}
    ${circ(7, -5, 4.3, body, P.ink, 1.2)}
    ${pth('M11 -5.5 L17 -4 L11 -2.5', P.gold, P.ink, 0.8)}
    ${circ(8, -6, 0.9, P.ink)}
    ${pth('M-6 -2 C-9 -8 -14 -9 -17 -6 C-13 -2 -9 0 -6 1 Z', wing, P.ink, 1.1)}
    ${pth('M-9 5 l-4 7 M-1 6 l1 7', 'none', P.ink, 1.2)}
    ${pth('M-15 2 l-8 4 l8 1', P.ink, P.ink, 1)}
  </g>`;
}

/* 나비 */
function butterfly(cx, cy, s = 1, col = P.gold) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${ell(-6, -5, 6.5, 5, col, -22, P.ink, 1.2)}
    ${ell(6, -5, 6.5, 5, col, 22, P.ink, 1.2)}
    ${ell(-5, 4, 4.6, 3.6, P.pink2, 16, P.ink, 1.1)}
    ${ell(5, 4, 4.6, 3.6, P.pink2, -16, P.ink, 1.1)}
    ${circ(-6, -5, 1.6, P.red)}${circ(6, -5, 1.6, P.red)}
    ${pth('M0 -10 V7', 'none', P.ink, 2)}
    ${pth('M0 -10 l-3 -5 M0 -10 l3 -5', 'none', P.ink, 1)}
  </g>`;
}

/* 멧돼지 */
function boar(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${ell(0, 0, 20, 12, '#3b3227', 0, P.ink, 1.6)}
    ${pth('M-16 -4 C-24 -9 -31 -5 -29 1 C-27 6 -20 7 -15 5 Z', '#3b3227', P.ink, 1.4)}
    ${circ(-23, 0.5, 1.2, P.white)}
    ${pth('M-29 3 l-5 -3 l4 5', 'none', P.white, 1.4)}
    ${pth('M-8 -11 l-1 -7 M0 -12 l1 -7 M8 -11 l2 -6', 'none', P.ink, 1.5)}
    ${pth('M12 11 l0 8 M-4 12 l0 8 M-14 10 l-1 8', 'none', P.ink, 2.4)}
    ${pth('M20 -2 C27 -8 30 -3 26 2', 'none', P.ink, 1.5)}
    ${pth('M-12 6 C-4 10 8 10 16 5', 'none', 'rgba(255,255,255,.28)', 2)}
    ${pth('M-6 -12 C-2 -15 4 -15 8 -12', 'none', 'rgba(255,255,255,.25)', 1.2)}
  </g>`;
}

/* 사슴 */
function deer(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${ell(2, 4, 15, 8.5, '#a9713b', 0, P.ink, 1.4)}
    ${pth('M-10 0 C-15 -8 -14 -14 -10 -15', 'none', P.ink, 1.5)}
    ${ell(-11, -17, 6.4, 4.4, '#a9713b', -14, P.ink, 1.3)}
    ${circ(-7.5, -18, 1, P.ink)}
    ${pth('M-14 -20 l-3 -7 M-16 -24 l-5 -1 M-16 -21 l4 -3 M-17 -27 l4 -2', 'none', P.ink, 1.4)}
    ${pth('M-5 12 l-1 9 M4 12 l0 9 M12 10 l2 9', 'none', P.ink, 2.3)}
    ${pth('M16 0 C21 -3 23 -7 22 -11', 'none', P.ink, 1.3)}
    ${[0, 1, 2].map((i) => circ(-2 + i * 5.5, 2, 1.7, '#f3d9b0', P.ink, 0.7)).join('')}
  </g>`;
}

/* 제비 */
function swallow(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth('M-9 0 C-5 -6 4 -6 9 -1 C4 5 -5 5 -9 1 Z', '#243447', P.ink, 1.2)}
    ${pth('M9 -1 L18 -7 L11 0 L18 6 Z', '#243447', P.ink, 1.2)}
    ${circ(-10, -1, 3.2, '#243447', P.ink, 1)}
    ${pth('M-13 -1 L-18 0 L-13 1.2', P.gold, P.ink, 0.7)}
    ${pth('M-2 -3 C2 -6 6 -5 7 -2', P.white, P.ink, 0.7)}
    ${circ(-10.5, -2.4, 0.7, P.white)}
  </g>`;
}

/* 개구리 */
function frog(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${ell(0, 0, 10, 6.5, P.green2, 0, P.ink, 1.3)}
    ${circ(-4, -5.5, 3, P.green2, P.ink, 1)}
    ${circ(4, -5.5, 3, P.green2, P.ink, 1)}
    ${circ(-4, -6, 1.1, P.ink)}${circ(4, -6, 1.1, P.ink)}
    ${pth('M-9 4 l-5 5 M9 4 l5 5 M-4 6 l-2 5 M4 6 l2 5', 'none', P.ink, 1.6)}
  </g>`;
}

/* 봉황 */
function phoenix(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M0 2 C-7 -6 -6 -16 3 -19 C12 -18 15 -8 9 1 Z', P.red, P.ink, 1.4)}
    ${circ(9, -19, 4.6, P.red, P.ink, 1.2)}
    ${pth('M13 -20 L19 -18 L13 -16 Z', P.gold, P.ink, 0.8)}
    ${circ(10.4, -20, 0.9, P.ink)}
    ${pth('M6 -23 l2 -6 M2.5 -23 l-1 -6 M9.5 -23 l3 -5', 'none', P.gold, 2)}
    ${pth('M-1 -5 C-13 -1 -18 7 -12 13 C-5 9 0 4 3 -1 Z', P.blue, P.ink, 1.2)}
    ${pth('M2 1 C-6 8 -12 16 -8 22 C0 17 4 10 4 3 Z', P.gold, P.ink, 1.2)}
    ${pth('M-8 22 C-15 24 -19 30 -17 34 C-10 32 -6 28 -4 23 Z', P.red, P.ink, 1.2)}
    ${pth('M-2 6 C2 12 0 18 -4 21', 'none', P.ink, 0.9)}
  </g>`;
}

/* 장막(3월 광) */
function curtain() {
  return `
    ${ln(10, 32, 90, 32, P.ink, 3.4)}
    ${ln(10, 30, 10, 38, P.ink, 2)}${ln(90, 30, 90, 38, P.ink, 2)}
    <rect x="18" y="34" width="20" height="58" fill="${P.red}" stroke="${P.ink}" stroke-width="1.4"/>
    <rect x="39" y="34" width="22" height="58" fill="${P.white}" stroke="${P.ink}" stroke-width="1.4"/>
    <rect x="62" y="34" width="20" height="58" fill="${P.red}" stroke="${P.ink}" stroke-width="1.4"/>
    ${[0, 1, 2].map((i) => ln(22 + i * 6, 36, 22 + i * 6, 90, P.white, 1.6)).join('')}
    ${[0, 1, 2].map((i) => ln(44 + i * 6, 36, 44 + i * 6, 90, P.red, 1.6)).join('')}
    ${[0, 1, 2].map((i) => ln(66 + i * 6, 36, 66 + i * 6, 90, P.white, 1.6)).join('')}
    ${pth('M18 92 C28 97 48 97 60 92 C70 88 80 90 82 92', 'none', P.ink, 2)}`;
}

/* 다리(5월 열끗) */
function bridgeDeck() {
  return `
    ${pth('M4 70 H96', 'none', P.ink, 3.4)}
    ${[10, 26, 42, 58, 74, 90].map((x) => ln(x, 62, x, 96, P.ink, 3)).join('')}
    ${ln(4, 62, 96, 62, P.ink, 2.6)}
    ${pth('M4 96 C20 90 34 100 50 95 C66 90 80 99 96 94', 'none', P.blue2, 2.6)}
    ${pth('M4 104 C20 99 34 108 50 103 C66 98 80 106 96 101', 'none', P.blue2, 1.8)}`;
}

/* 술잔(9월 열끗) */
function sakeCup(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${pth('M-16 -6 H16 L11 10 H-11 Z', P.gold, P.ink, 1.5)}
    ${pth('M-16 -6 H16', 'none', P.red, 3)}
    ${pth('M-11 1 H11', 'none', P.goldD, 1.2)}
    ${pth('M-6 10 H6', 'none', P.ink, 2.4)}
    ${circ(-4, -1, 2, P.white, P.goldD, 0.8)}${circ(4, -1, 2, P.white, P.goldD, 0.8)}
    ${pth('M-2 24 C-8 18 -4 12 0 10 C4 12 8 18 2 24 Z', 'none', P.silver, 1.2)}
  </g>`;
}

/* 국화 */
function chrysanth(cx, cy, r, petal = P.goldL, core = P.gold) {
  let o = '';
  for (let i = 0; i < 12; i += 1) {
    const a = (i * 30) * (Math.PI / 180);
    o += ell(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.34, r * 0.5, petal, i * 30, P.goldD, 0.6);
  }
  return o + circ(cx, cy, r * 0.34, core, P.goldD, 0.7);
}

/* 매화 */
function plumBranch() {
  return pth('M-4 108 C16 96 26 84 40 74 C52 66 62 58 76 54', 'none', P.brownD, 3.6)
    + pth('M34 78 C42 72 46 64 48 54', 'none', P.brownD, 2.2)
    + pth('M56 62 C62 58 66 52 68 44', 'none', P.brownD, 2);
}

/* 등나무(4월) */
function wisteria(x, y, s = 1, n = 4) {
  let o = pth(`M${x} ${y} C${x + 3} ${y + 12} ${x - 2} ${y + 20} ${x + 1} ${y + 30}`, 'none', P.brownD, 2.2 * s);
  for (let i = 0; i < n; i += 1) {
    const yy = y + 8 + i * 5.6;
    o += ell(x - 3.4, yy, 3.4, 2.6, P.violet2, -12, P.ink, 0.6);
    o += ell(x + 3.4, yy + 1.6, 3.4, 2.6, P.violet, 12, P.ink, 0.6);
  }
  return o;
}

/* 억새(8월) */
function pampas(x, y, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${pth('M0 30 C2 16 0 6 -2 -4', 'none', P.greenD, 2)}
    ${pth('M-2 -4 C-9 -10 -8 -20 0 -26 C8 -20 9 -10 2 -4 Z', P.silver, P.ink, 1)}
    ${[-4, 0, 4].map((dx) => ln(-2 + dx * 0.4, -8, -2 + dx, -24, 'rgba(90,95,100,.55)', 0.9)).join('')}
    ${pth('M0 30 C-4 20 -10 16 -14 10', 'none', P.green2, 1.4)}
    ${pth('M0 30 C4 20 10 16 14 12', 'none', P.green2, 1.4)}
  </g>`;
}

/* 단풍잎 */
function maple(cx, cy, s = 1, rot = 0, fill = P.red) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    ${pth('M0 -14 L5 -5 L13 -8 L10 1 L17 4 L8 8 L10 16 L2 12 L0 20 L-2 12 L-10 16 L-8 8 L-17 4 L-10 1 L-13 -8 L-5 -5 Z', fill, P.ink, 1.2)}
    ${pth('M0 -12 V18', 'none', P.brownD, 1.2)}
    ${pth('M0 2 l7 -5 M0 6 l-7 -5', 'none', P.brownD, 0.9)}
  </g>`;
}

/* 오동잎 */
function paulownia(cx, cy, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    ${pth('M0 18 C-6 12 -16 8 -17 -2 C-16 -10 -6 -14 0 -12 C6 -14 16 -10 17 -2 C16 8 6 12 0 18 Z', P.violet2, P.ink, 1.4)}
    ${pth('M0 16 V-11', 'none', P.ink, 1.1)}
    ${pth('M0 6 l-9 -6 M0 6 l9 -6 M0 -1 l-7 -7 M0 -1 l7 -7', 'none', P.ink, 0.9)}
  </g>`;
}

/* 비(12월) */
function rainStreaks(x1 = 6, y1 = 26, x2 = 94, y2 = 30, n = 8, col = P.blue2) {
  let o = '';
  for (let i = 0; i < n; i += 1) {
    const x = x1 + ((x2 - x1) / (n - 1)) * i;
    o += ln(x, y1 + (i % 3) * 6, x - 5, y1 + 16 + (i % 3) * 6, col, 1.6);
  }
  return o;
}
function umbrellaMan(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-22 -6 C-22 -22 0 -30 16 -20 L16 -6 Z', P.red, P.ink, 1.5)}
    ${ln(-22, -6, 16, -6, P.ink, 1.6)}
    ${[0, 1, 2].map((i) => pth(`M${-16 + i * 12} -8 C${-18 + i * 12} -18 ${-10 + i * 12} -22 ${-8 + i * 12} -12`, 'none', P.ink, 0.8)).join('')}
    ${ln(0, -24, 0, -5, P.ink, 1.8)}
    ${pth('M-6 0 C-9 8 -7 16 0 18 L9 16 C10 8 7 3 4 0 Z', P.gold, P.ink, 1.3)}
    ${circ(1, -2.5, 3.4, '#f2d3a8', P.ink, 1.1)}
    ${pth('M-3 -5 C0 -9 6 -9 8 -6', P.silver, P.ink, 1)}
    ${pth('M-6 18 l-4 8 M4 18 l2 8', 'none', P.ink, 1.6)}
  </g>`;
}
function willow(x, y, s = 1) {
  return pth(`M${x} ${y} C${x - 6} ${y + 12} ${x + 6} ${y + 22} ${x} ${y + 34}`, 'none', P.green, 1.8 * s)
    + pth(`M${x + 8} ${y + 2} C${x + 14} ${y + 14} ${x + 6} ${y + 24} ${x + 10} ${y + 34}`, 'none', P.green2, 1.6 * s);
}

/* ══ 월별 그림 ═════════════════════════════════════════════ */
/* 각 함수는 카드 종류에 맞춰 장면을 고른다. */

function m1(c) {
  const bough = `
    ${pth('M-4 70 C16 66 34 60 54 58 C74 56 88 60 104 56', 'none', P.brown, 5.4)}
    ${pth('M-2 60 C18 56 32 50 50 48', 'none', P.brown, 2.4)}
    ${pineTuft(12, 58, 1.05)} ${pineTuft(34, 52, 1.15)} ${pineTuft(60, 53, 1.1)} ${pineTuft(86, 52, 1.0)}
    ${pineTuft(24, 42, 0.85)} ${pineTuft(74, 40, 0.8)}`;
  if (c.kind === 'gwang') {
    return `${circ(76, 40, 16, P.red)}${circ(76, 40, 16, 'none', P.deep, 1.4)}
      ${bough}
      ${crane(44, 54, 0.95)}
      ${circ(26, 34, 2.2, P.goldL)} ${circ(88, 26, 1.6, P.goldL)}`;
  }
  if (c.kind === 'tti') {
    return `${bough}${pineTuft(20, 108, 0.8)}${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M-2 118 C20 104 32 88 44 74 C52 64 60 56 70 50', 'none', P.brown, 4.2)}
      ${pineTuft(18, 100, 0.95)} ${pineTuft(36, 82, 0.9)} ${pineTuft(56, 62, 0.85)}
      ${circ(28, 92, 3.4, P.red)} ${circ(46, 74, 3, P.red)} ${circ(66, 54, 2.6, P.red)}`;
  }
  return `${pth('M104 30 C84 44 70 58 56 76 C46 88 30 100 4 116', 'none', P.brown, 4)}
    ${pineTuft(84, 44, 0.95)} ${pineTuft(62, 66, 0.9)} ${pineTuft(34, 92, 1)}
    ${circ(74, 54, 3.2, P.red)} ${circ(48, 80, 3, P.red)} ${circ(20, 104, 2.8, P.red)}`;
}

function m2(c) {
  const br = `${plumBranch()}
    ${bloom(44, 72, 11, P.pink2, P.red, 5, 12)}
    ${bloom(70, 50, 9, P.pink2, P.red, 5, 0)}
    ${bloom(56, 60, 7.5, P.white, P.red, 5, 24)}
    ${circ(30, 86, 2.6, P.red)}${circ(62, 42, 2.2, P.red)}`;
  if (c.kind === 'yeol') {
    return `${br}${smallBird(52, 44, 1.05, '#c8d94a', P.brownD, -8)}`;
  }
  if (c.kind === 'tti') {
    return `${plumBranch()}${bloom(20, 96, 8, P.pink2, P.red, 5, 10)}${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M96 26 C78 40 68 52 58 68 C50 80 38 92 22 102', 'none', P.brownD, 3.4)}
      ${bloom(70, 40, 10, P.pink2, P.red, 5, 8)}
      ${bloom(52, 62, 9, P.white, P.red, 5, 20)}
      ${bloom(30, 88, 8.5, P.pink2, P.red, 5, 0)}
      ${circ(60, 52, 2.4, P.red)}${circ(40, 76, 2.2, P.red)}`;
  }
  return `${pth('M4 112 C24 100 34 86 46 70 C54 58 64 46 78 38', 'none', P.brownD, 3.2)}
    ${bloom(22, 98, 9, P.pink2, P.red, 5, 14)}
    ${bloom(44, 74, 10, P.white, P.red, 5, 0)}
    ${bloom(66, 46, 8, P.pink2, P.red, 5, 20)}
    ${circ(34, 86, 2.2, P.red)}${circ(56, 58, 2.6, P.red)}`;
}

function m3(c) {
  if (c.kind === 'gwang') {
    return `${curtain()}
      ${cherryBlossom(16, 62, 10, 0)}${cherryBlossom(84, 68, 9, 20)}${cherryBlossom(28, 100, 8, 10)}
      ${pth('M10 56 C18 52 24 54 26 58', 'none', P.brown, 2.2)}`;
  }
  if (c.kind === 'tti') {
    return `${pth('M96 30 C78 44 66 56 56 70 C46 84 32 96 12 106', 'none', P.brown, 3)}
      ${cherryBlossom(78, 44, 9, 12)}${cherryBlossom(52, 74, 8.5, 0)}
      ${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M-2 110 C20 96 32 82 46 68 C56 58 66 48 80 42', 'none', P.brown, 2.8)}
      ${cherryBlossom(18, 96, 9, 0)}${cherryBlossom(46, 72, 10, 18)}${cherryBlossom(74, 46, 8, 6)}
      ${circ(34, 84, 1.8, P.pink)}${circ(60, 58, 1.8, P.pink)}`;
  }
  return `${pth('M100 34 C84 48 72 60 60 74 C48 88 32 98 14 108', 'none', P.brown, 2.8)}
    ${cherryBlossom(84, 48, 8.5, 0)}${cherryBlossom(58, 76, 10, 20)}${cherryBlossom(24, 98, 9, 8)}
    ${circ(70, 62, 1.8, P.pink)}${circ(40, 88, 1.8, P.pink)}`;
}

function m4(c) {
  if (c.kind === 'yeol') {
    return `${pth('M100 24 C82 38 70 50 58 62', 'none', P.brownD, 3.6)}
      ${wisteria(74, 34, 1.1, 5)}${wisteria(56, 46, 1, 4)}
      ${pth('M-2 26 C14 34 22 44 30 56', 'none', P.green, 2)}
      ${smallBird(58, 88, 1.15, '#8d7f6a', P.brownD, 10)}`;
  }
  if (c.kind === 'tti') {
    return `${pth('M100 26 C84 40 72 50 62 62', 'none', P.brownD, 3)}
      ${wisteria(76, 36, 1, 4)}${wisteria(58, 48, 0.9, 3)}
      ${ell(24, 100, 12, 6, P.green2, -26, P.ink, 1)}${ell(38, 108, 12, 6, P.green, -10, P.ink, 1)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M98 28 C84 42 74 54 66 68', 'none', P.brownD, 3)}
      ${wisteria(82, 38, 1, 4)}
      ${ell(30, 86, 13, 6, P.green2, -30, P.ink, 1)}${ell(46, 100, 13, 6, P.green, -12, P.ink, 1)}
      ${ell(24, 108, 11, 5, P.green, -40, P.ink, 1)}`;
  }
  return `${pth('M4 30 C20 44 28 58 34 74', 'none', P.brownD, 3)}
    ${wisteria(18, 40, 1, 4)}
    ${ell(60, 96, 13, 6, P.green2, -24, P.ink, 1)}${ell(76, 108, 12, 6, P.green, -8, P.ink, 1)}
    ${ell(46, 110, 11, 5, P.green, -34, P.ink, 1)}`;
}

function m5(c) {
  if (c.kind === 'yeol') {
    return `${bridgeDeck()}
      ${pth('M4 112 C6 96 10 84 16 72', 'none', P.green, 2)}
      ${ell(8, 108, 12, 4, P.green, -14, P.ink, 1)}
      ${bloom(22, 60, 10, P.violet2, P.goldL, 5, 10)}
      ${pth('M18 74 C20 82 20 90 18 98', 'none', P.greenD, 1.6)}
      ${[0, 1, 2].map((i) => ell(16 + i * 5, 84 + i * 10, 3, 9, P.green, -12 + i * 12, P.ink, 0.7)).join('')}`;
  }
  if (c.kind === 'tti') {
    return `${[0, 1, 2].map((i) => ell(18 + i * 6, 96 + i * 10, 3.4, 11, P.green, -14 + i * 14, P.ink, 0.8)).join('')}
      ${bloom(84, 44, 10, P.violet2, P.goldL, 5, 0)}
      ${pth('M84 54 C82 64 80 72 78 82', 'none', P.greenD, 1.6)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${[0, 1, 2, 3].map((i) => ell(30 + i * 12, 100 - i * 6, 3.6, 13, P.green, -20 + i * 16, P.ink, 0.8)).join('')}
      ${pth('M24 118 C40 104 54 92 70 84', 'none', P.greenD, 1.6)}
      ${bloom(26, 84, 8, P.violet2, P.goldL, 5, 10)}`;
  }
  return `${[0, 1, 2, 3].map((i) => ell(60 + i * 10, 96 - i * 8, 3.4, 12, P.green, 16 - i * 14, P.ink, 0.8)).join('')}
    ${pth('M96 116 C82 104 70 94 56 86', 'none', P.greenD, 1.6)}
    ${bloom(84, 78, 8, P.violet2, P.goldL, 5, 0)}`;
}

function m6(c) {
  const peony = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${bloom(0, 0, 15, P.pink, P.deep, 7, 0)}
    ${bloom(0, 0, 9.5, '#f48fa4', P.red, 6, 20)}
    ${circ(0, 0, 3.4, P.goldL, P.goldD, 0.7)}
    ${ell(-13, 13, 9, 4.5, P.green, 28, P.ink, 1)}
    ${ell(9, 15, 9, 4.5, P.green2, -20, P.ink, 1)}
  </g>`;
  if (c.kind === 'yeol') {
    return `${peony(42, 78, 1.25, -6)}${butterfly(76, 40, 1.15, P.gold)}
      ${pth('M76 52 C70 60 62 66 54 70', 'none', P.ink, 1)}`;
  }
  if (c.kind === 'tti') {
    return `${ell(22, 100, 12, 6, P.green, -24, P.ink, 1)}${ell(38, 108, 12, 6, P.green2, -8, P.ink, 1)}
      ${peony(78, 44, 0.8, 10)}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${ell(30, 96, 13, 6.5, P.green, -28, P.ink, 1)}${ell(48, 108, 13, 6.5, P.green2, -6, P.ink, 1)}
      ${ell(24, 112, 11, 5.5, P.green, -38, P.ink, 1)}
      ${pth('M28 92 C34 84 40 80 48 78', 'none', P.greenD, 1.6)}
      ${circ(50, 76, 4, P.pink, P.ink, 0.8)}`;
  }
  return `${ell(64, 94, 13, 6.5, P.green2, 24, P.ink, 1)}${ell(46, 108, 12, 6, P.green, 6, P.ink, 1)}
    ${ell(70, 112, 11, 5.5, P.green, 36, P.ink, 1)}
    ${pth('M64 90 C58 84 52 82 44 80', 'none', P.greenD, 1.6)}
    ${circ(42, 78, 4, P.pink, P.ink, 0.8)}`;
}

function m7(c) {
  const clover = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth('M0 20 C-2 8 -2 0 0 -8', 'none', P.greenD, 1.8)}
    ${[0, 1, 2, 3, 4].map((i) => circ(-7 + (i % 3) * 7, 14 - i * 5, 2.6, i % 2 ? P.pink : P.pink2)).join('')}
    ${[0, 1, 2].map((i) => ell(7 - i * 6, 6 + i * 6, 5, 2.4, P.green2, 24 - i * 20, P.ink, 0.7)).join('')}
  </g>`;
  if (c.kind === 'yeol') {
    return `${clover(20, 56, 1.2, -14)}${clover(80, 100, 1.1, 12)}
      ${boar(52, 84, 1.0)}`;
  }
  if (c.kind === 'tti') {
    return `${clover(20, 50, 1.1, -14)}${clover(84, 46, 1, 14)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${clover(28, 76, 1.3, -10)}${clover(72, 108, 1.1, 10)}
      ${pth('M26 108 C44 100 58 88 70 76', 'none', P.greenD, 1.4)}`;
  }
  return `${clover(74, 68, 1.3, 12)}${clover(28, 108, 1.1, -8)}
    ${pth('M74 106 C60 98 48 88 36 78', 'none', P.greenD, 1.4)}`;
}

function m8(c) {
  if (c.kind === 'gwang') {
    return `${circ(64, 52, 23, '#f7ecc0')}${circ(64, 52, 23, 'none', '#d8bd6a', 1.6)}
      ${pth('M64 29 A23 23 0 0 1 64 75', 'none', 'rgba(255,255,255,.55)', 1.2)}
      ${pth('M-4 106 C18 94 34 100 52 108 C70 116 88 106 104 100', 'none', '#2b3a30', 5)}
      ${pampas(16, 92, 1.15)}${pampas(36, 100, 1, true)}${pampas(84, 96, 1.05)}`;
  }
  if (c.kind === 'yeol') {
    const goose = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      ${pth('M-9 0 C-5 -5 4 -5 8 0 C4 4 -5 4 -9 0 Z', P.gray, P.ink, 1.1)}
      ${pth('M8 0 L15 -5 L10 0 L15 4 Z', P.gray, P.ink, 1)}
      ${circ(-9, -1, 2, P.gray, P.ink, 0.8)}
      ${pth('M-11 -1 L-14 -0.5', 'none', P.gold, 1.4)}
      ${pth('M-3 -2 C1 -6 5 -5 6 -2', P.white, P.ink, 0.6)}
    </g>`;
    return `${pampas(14, 104, 1.1)}${pampas(88, 108, 1, true)}
      ${goose(46, 40, 1.3, -10)}${goose(72, 54, 1.15, -10)}${goose(26, 56, 1.1, -10)}
      ${goose(58, 68, 1, -10)}`;
  }
  if (c.art === 'p0') {
    return `${pampas(30, 100, 1.35)}${pampas(62, 108, 1.2, true)}
      ${pth('M30 126 C40 116 52 110 64 106', 'none', P.greenD, 1.4)}`;
  }
  return `${pampas(74, 96, 1.35, true)}${pampas(34, 108, 1.15)}
    ${pth('M74 122 C64 112 50 106 36 102', 'none', P.greenD, 1.4)}`;
}

function m9(c) {
  if (c.kind === 'yeol') {
    return `${chrysanth(26, 58, 13)}${chrysanth(74, 100, 11, P.goldL, P.gold)}
      ${sakeCup(48, 80, 1.15)}`;
  }
  if (c.kind === 'tti') {
    return `${chrysanth(20, 54, 11)}${chrysanth(84, 104, 10)}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M30 118 C34 104 36 92 34 80', 'none', P.greenD, 2)}
      ${chrysanth(34, 70, 13)}
      ${ell(22, 104, 8, 3.6, P.green, -30, P.ink, 0.8)}${ell(46, 106, 8, 3.6, P.green2, 26, P.ink, 0.8)}`;
  }
  return `${pth('M68 118 C64 104 62 92 64 80', 'none', P.greenD, 2)}
    ${chrysanth(64, 68, 12.5)}
    ${ell(78, 104, 8, 3.6, P.green, 30, P.ink, 0.8)}${ell(52, 106, 8, 3.6, P.green2, -26, P.ink, 0.8)}`;
}

function m10(c) {
  if (c.kind === 'yeol') {
    return `${maple(24, 50, 0.95, -12)}${maple(82, 44, 0.85, 22, '#e0533c')}${maple(88, 108, 0.8, 8)}
      ${deer(50, 92, 1.05)}`;
  }
  if (c.kind === 'tti') {
    return `${maple(20, 46, 0.9, -16)}${maple(84, 44, 0.85, 18, '#e0533c')}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M22 116 C28 100 36 90 48 82', 'none', P.brownD, 2)}
      ${maple(50, 74, 1.05, -8)}${maple(26, 104, 0.85, 14, '#e0533c')}`;
  }
  return `${pth('M80 116 C74 100 66 90 54 82', 'none', P.brownD, 2)}
    ${maple(52, 72, 1.05, 10)}${maple(78, 104, 0.85, -14, '#e0533c')}`;
}

function m11(c) {
  if (c.kind === 'gwang') {
    return `${pth('M-4 114 C18 100 34 92 52 88 C70 84 88 88 104 84', 'none', P.brown, 4.4)}
      ${paulownia(24, 92, 1.05, -18)}${paulownia(84, 96, 0.95, 22)}
      ${phoenix(52, 52, 1.15)}`;
  }
  if (c.kind === 'ssangpi') {
    return `${paulownia(36, 84, 1.15, -14)}${paulownia(66, 92, 1.15, 16)}
      <g transform="rotate(-10 50 118)">
        <rect x="26" y="110" width="48" height="16" rx="3" fill="${P.violet}" stroke="${P.ink}" stroke-width="1.4"/>
        <text x="50" y="122" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">×2</text>
      </g>`;
  }
  if (c.art === 'p0') {
    return `${pth('M-2 120 C20 106 36 96 54 90', 'none', P.brown, 3)}
      ${paulownia(42, 94, 1.2, -10)}${paulownia(74, 78, 0.95, 18)}`;
  }
  return `${pth('M102 118 C82 106 66 98 50 92', 'none', P.brown, 3)}
    ${paulownia(60, 96, 1.2, 12)}${paulownia(28, 80, 0.95, -16)}`;
}

function m12(c) {
  if (c.kind === 'gwang') {
    return `${rainStreaks(8, 26, 96, 22, 9)}
      ${willow(10, 96, 1.1)}${willow(90, 92, 1)}
      ${umbrellaMan(52, 82, 1.05)}
      ${swallow(78, 116, 0.75, -10)}`;
  }
  if (c.kind === 'yeol') {
    return `${rainStreaks(10, 30, 92, 26, 7)}
      ${pth('M-2 112 C18 104 34 96 52 92 C70 88 88 92 104 88', 'none', P.greenD, 3)}
      ${swallow(48, 70, 1.5, -12)}
      ${willow(16, 96, 1)}`;
  }
  if (c.kind === 'tti') {
    return `${rainStreaks(10, 30, 92, 26, 7)}
      ${willow(18, 44, 0.9)}${willow(84, 46, 0.9)}
      ${ribbon(TTI_COLOR.bi, { y: 84, rot: -8, h: 18 })}`;
  }
  return `${rainStreaks(10, 28, 92, 24, 7)}
    ${willow(22, 92, 1)}${willow(78, 96, 1)}
    ${frog(50, 96, 1.1)}
    <g transform="rotate(8 50 118)">
      <rect x="28" y="110" width="44" height="16" rx="3" fill="${P.violet}" stroke="${P.ink}" stroke-width="1.4"/>
      <text x="50" y="122" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">×2</text>
    </g>`;
}

const ART = { 1: m1, 2: m2, 3: m3, 4: m4, 5: m5, 6: m6, 7: m7, 8: m8, 9: m9, 10: m10, 11: m11, 12: m12 };

function bonusArt() {
  return `<g transform="translate(50 80)">
    ${[[0, -16], [14, -6], [12, 12], [-12, 12], [-14, -6]].map(([x, y], i) => bloom(x, y, 9, i % 2 ? P.pink : P.pink2, P.red, 5, 0)).join('')}
    ${circ(0, 0, 8, P.goldL, P.goldD, 1)}
    <text x="0" y="4" font-size="10" font-weight="800" fill="${P.deep}" text-anchor="middle" font-family="system-ui,sans-serif">2</text>
  </g>`;
}

/* ══ 카드 SVG 조립 ═════════════════════════════════════════ */
const TYPE_STYLE = {
  gwang: { text: '광', bg: P.red, fg: '#fff' },
  yeol: { text: '열끗', bg: P.deep, fg: '#fff' },
  pi: { text: '피', bg: '#6b5a3e', fg: '#fff' },
  ssangpi: { text: '쌍피', bg: P.violet, fg: '#fff' },
  bonus: { text: '보너스', bg: P.violet, fg: '#fff' },
};

function typeBadge(card) {
  let st = TYPE_STYLE[card.kind];
  if (card.kind === 'tti') {
    st = { text: TTI_LABEL[card.tti] || '띠', bg: TTI_COLOR[card.tti] || '#42505c', fg: '#fff' };
  }
  if (!st) return '';
  const w = st.text.length * 8.6 + 7;
  const x = 95 - w;
  return `<g>
    <rect x="${R(x)}" y="5" width="${R(w)}" height="14.5" rx="3" fill="${st.bg}" stroke="${P.ink}" stroke-width="0.9"/>
    <text x="${R(x + w / 2)}" y="15.6" font-size="9.2" font-weight="800" fill="${st.fg}"
          text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">${st.text}</text>
  </g>`;
}

function monthBadge(card) {
  const m = MONTHS[card.month] || MONTHS[0];
  const isBonus = card.kind === 'bonus';
  const txt = isBonus ? '보' : String(card.month);
  const fs = txt.length > 1 ? 10.6 : 13;
  return `<g>
    <rect x="4" y="4" width="18" height="18" rx="4" fill="${isBonus ? P.violet : P.ink}"/>
    <text x="13" y="${isBonus ? 16.4 : 16.8}" font-size="${isBonus ? 9.5 : fs}" font-weight="800" fill="#fff"
          text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">${txt}</text>
    <text x="13" y="30.4" font-size="6.6" font-weight="700" fill="${P.ink}" opacity=".72"
          text-anchor="middle" font-family="system-ui,sans-serif">${isBonus ? '보너스' : m.name}</text>
  </g>`;
}

export function cardSVG(card) {
  const m = MONTHS[card.month] || MONTHS[0];
  const isBonus = card.kind === 'bonus';
  const isG = card.kind === 'gwang';
  const art = isBonus ? bonusArt() : (ART[card.month] ? ART[card.month](card) : '');
  const gid = `pg${card.id}`;
  return `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f4ecd8"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="100" height="140" rx="6" fill="${P.paper}"/>
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${m.tint}"/>
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="url(#${gid})" opacity=".55"/>
    <g>${art}</g>
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="none"
          stroke="${isG ? P.goldD : 'rgba(70,50,25,.45)'}" stroke-width="${isG ? 2.2 : 1}"/>
    ${isG ? `<rect x="5" y="5" width="90" height="130" rx="3" fill="none" stroke="${P.goldL}" stroke-width="1" opacity=".8"/>` : ''}
    ${monthBadge(card)}
    ${typeBadge(card)}
    ${card.kind === 'bonus' ? '' : ''}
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
    art: '',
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
