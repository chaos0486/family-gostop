/* 화투 48장 — 전통 화투 그림 SVG (v4, 2026-12-12 전면 개편)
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
  1:  { name: '송학',   plant: '소나무', tint: '#e9f1e2' },
  2:  { name: '매조',   plant: '매화',   tint: '#fbe8ec' },
  3:  { name: '벚꽃',   plant: '벚나무', tint: '#fdeef0' },
  4:  { name: '흑싸리', plant: '등나무', tint: '#eee7f6' },
  5:  { name: '난초',   plant: '붓꽃',   tint: '#e7f1ee' },
  6:  { name: '모란',   plant: '모란',   tint: '#fbe7e3' },
  7:  { name: '홍싸리', plant: '싸리',   tint: '#f4e7f1' },
  8:  { name: '공산',   plant: '억새',   tint: '#e8eef7' },
  9:  { name: '국진',   plant: '국화',   tint: '#faf0d5' },
  10: { name: '단풍',   plant: '단풍',   tint: '#fbe9dc' },
  11: { name: '오동',   plant: '오동',   tint: '#f0e9f7' },
  12: { name: '비',     plant: '버들',   tint: '#e6edf3' },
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
  ink: '#1c1814',
  red: '#c31226', red2: '#e0533c', deep: '#8d1b1f',
  gold: '#e6ac2c', goldD: '#a9761a', goldL: '#f7d879',
  green: '#1f6d3f', green2: '#3f9152', greenD: '#113f24',
  blue: '#1f5fa8', blue2: '#4f8ecf',
  violet: '#6f4a9c', violet2: '#9678c4',
  pink: '#e86a86', pink2: '#f7b9c6',
  brown: '#7a4a24', brownD: '#43280f', tan: '#c99a5e',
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

/* 솔잎 다발 — 부채꼴로 뻗는 잎 */
function pineTuft(cx, cy, s = 1, col = P.green) {
  let o = '';
  for (let i = 0; i < 11; i += 1) {
    const a = ((-170 + i * 16) * Math.PI) / 180;
    o += ln(cx, cy, cx + Math.cos(a) * 10 * s, cy + Math.sin(a) * 9 * s, col, 2.4 * s);
  }
  return o + circ(cx, cy, 1.9 * s, P.greenD);
}

/* 꽃잎 여러 장 */
function bloom(cx, cy, r, petal, core, n = 5, rot = 0, stroke = P.ink) {
  let o = '';
  for (let i = 0; i < n; i += 1) {
    const a = ((360 / n) * i + rot) * (Math.PI / 180);
    o += circ(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, r * 0.55, petal, stroke, 0.8);
  }
  return o + circ(cx, cy, r * 0.28, core);
}

/* 벚꽃 */
function cherryBlossom(cx, cy, r, rot = 0) {
  let o = '';
  for (let i = 0; i < 5; i += 1) {
    const a = ((360 / 5) * i + rot) * (Math.PI / 180);
    const px = cx + Math.cos(a) * r * 0.56;
    const py = cy + Math.sin(a) * r * 0.56;
    o += ell(px, py, r * 0.5, r * 0.42, '#fbd3de', (a * 180) / Math.PI, P.ink, 0.75);
    o += circ(px + Math.cos(a) * r * 0.36, py + Math.sin(a) * r * 0.36, r * 0.15, '#f28aa4');
  }
  return o + circ(cx, cy, r * 0.18, P.red2);
}

/* 띠(리본) */
function ribbon(color, opts = {}) {
  const y = opts.y != null ? opts.y : 76;
  const h = opts.h != null ? opts.h : 19;
  const rot = opts.rot != null ? opts.rot : -12;
  const w = opts.w != null ? opts.w : 98;
  const x = opts.x != null ? opts.x : 1;
  return `<g transform="rotate(${rot} 50 ${R(y + h / 2)})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${color}" stroke="${P.ink}" stroke-width="1.6"/>
    <path d="M${x} ${R(y + h * 0.3)} H${x + w}" stroke="rgba(255,255,255,.5)" stroke-width="1.3"/>
    <path d="M${x} ${R(y + h * 0.68)} H${x + w}" stroke="rgba(0,0,0,.2)" stroke-width="1.3"/>
    <path d="M${x + 4} ${R(y + h * 0.45)} l5 5 l-5 5" stroke="rgba(255,255,255,.6)" stroke-width="1.1" fill="none"/>
    <path d="M${x + w - 9} ${R(y + h * 0.45)} l-5 5 l5 5" stroke="rgba(255,255,255,.6)" stroke-width="1.1" fill="none"/>
  </g>`;
}

/* 두루미 */
function crane(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-8 10 L-11 28 M5 10 L8 28', 'none', P.ink, 2.2)}
    ${pth('M-18 28 H-6 M2 28 H13', 'none', P.ink, 1.8)}
    ${pth('M-15 2 C-25 -4 -33 1 -31 7 C-26 10 -18 8 -14 5', P.white, P.ink, 1.5)}
    ${ell(0, 4, 18, 11, P.white, -5, P.ink, 1.7)}
    ${pth('M-11 -2 C-2 -8 9 -7 14 -1 C9 5 -3 6 -11 3 Z', '#efe4cd', P.ink, 1.3)}
    ${pth('M-5 1 L5 5 M-4 3 L4 6', 'none', P.ink, 0.7)}
    ${pth('M12 0 C18 -9 16 -19 10 -26', 'none', P.ink, 4.6)}
    ${circ(9, -28, 4.3, P.white, P.ink, 1.3)}
    ${circ(9.6, -31.6, 2.1, P.red)}
    ${pth('M13 -28 L22 -26.5 L13 -24.5', P.red, P.ink, 0.9)}
    ${circ(11, -29, 0.9, P.ink)}
  </g>`;
}

/* 작은 새 (휘파람새·두견) — 나뭇가지에 앉은 모습 */
function smallBird(x, y, s = 1, body = '#c8d94a', wing = P.brownD, rot = 0, longTail = false) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth(longTail
    ? 'M-10 2 C-20 6 -30 12 -34 18 C-26 16 -18 12 -12 7 Z'
    : 'M-10 2 C-18 4 -24 8 -26 12 C-20 12 -14 9 -10 6 Z', wing, P.ink, 1.2)}
    ${pth('M-12 -1 C-10 -9 2 -11 9 -5 C8 3 0 7 -7 6 C-11 5 -13 2 -12 -1 Z', body, P.ink, 1.5)}
    ${circ(9, -7, 4.6, body, P.ink, 1.4)}
    ${pth('M13 -8 L19 -6 L13 -4 Z', P.gold, P.ink, 0.9)}
    ${circ(10.5, -8, 0.9, P.ink)}
    ${pth('M-11 2 C-16 4 -20 8 -20 12 C-14 10 -10 7 -8 4 Z', '#e8e2d0', P.ink, 1.1)}
    ${pth('M-6 -4 C-2 -9 4 -9 7 -5 C3 -1 -2 0 -6 -1 Z', '#f2ecd8', P.ink, 0.9)}
    ${pth('M-7 6 l-1 7 M2 6 l1 7', 'none', P.ink, 1.4)}
    ${pth('M-9 13 h5 M1 13 h5', 'none', P.ink, 1.2)}
  </g>`;
}

/* 나비 */
function butterfly(cx, cy, s = 1, col = P.gold) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${ell(-7, -6, 7.5, 5.6, col, -24, P.ink, 1.3)}
    ${ell(7, -6, 7.5, 5.6, col, 24, P.ink, 1.3)}
    ${ell(-6, 5, 5.4, 4.2, P.pink2, 18, P.ink, 1.1)}
    ${ell(6, 5, 5.4, 4.2, P.pink2, -18, P.ink, 1.1)}
    ${circ(-7, -6, 1.9, P.red)}${circ(7, -6, 1.9, P.red)}
    ${circ(-6, 5, 1.2, P.deep)}${circ(6, 5, 1.2, P.deep)}
    ${pth('M0 -11 V8', 'none', P.ink, 2.2)}
    ${pth('M0 -11 l-4 -6 M0 -11 l4 -6', 'none', P.ink, 1.1)}
  </g>`;
}

/* 멧돼지 */
function boar(x, y, s = 1) {
  const body = '#4a3a28';
  const dark = '#2f2418';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-20 8 L-18 22 M-6 9 L-5 22 M8 8 L10 21 M16 6 L19 20', 'none', P.ink, 2.8)}
    ${pth('M-18 -2 C-20 -12 -10 -18 2 -17 C14 -16 21 -9 20 1 C18 10 4 13 -7 12 C-16 11 -21 6 -18 -2 Z', body, P.ink, 1.9)}
    ${pth('M-17 -12 C-14 -18 -8 -19 -5 -16 C-8 -13 -12 -11 -15 -10 Z', body, P.ink, 1.6)}
    ${pth('M-16 2 C-25 1 -34 5 -33 12 C-31 18 -21 19 -13 13 Z', dark, P.ink, 1.7)}
    ${pth('M-33 12 C-38 12 -41 15 -38 18 C-34 21 -30 18 -29 15', 'none', P.ink, 1.5)}
    ${pth('M-29 16 C-25 15 -22 17 -21 20 C-25 22 -28 21 -29 18 Z', P.white, P.ink, 1)}
    ${circ(-25, 7, 2.2, P.white)}${circ(-25, 7, 1, P.ink)}
    ${pth('M-4 -18 l-1 -8 M5 -18 l1 -8 M13 -15 l2 -7', 'none', P.ink, 1.7)}
    ${pth('M19 0 C28 -6 32 1 26 6 C24 4 22 3 20 3', 'none', P.ink, 1.7)}
    ${pth('M-13 3 C-5 8 8 8 16 2', 'none', 'rgba(255,255,255,.2)', 2.4)}
    ${pth('M-2 -8 C4 -11 10 -10 13 -7', 'none', 'rgba(255,255,255,.16)', 1.8)}
  </g>`;
}

/* 사슴 */
function deer(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-6 14 l-2 18 M6 15 l0 17 M16 11 l4 21', 'none', '#6b4419', 3.2)}
    ${pth('M-6 32 h6 M6 32 h6 M20 32 h6', 'none', P.ink, 1.6)}
    ${ell(6, 8, 20, 10, '#b8763a', -5, P.ink, 1.8)}
    ${pth('M-8 4 C-15 -5 -16 -13 -10 -17', 'none', '#a4692f', 6.4)}
    ${ell(-13, -20, 8, 5, '#b8763a', -18, P.ink, 1.5)}
    ${pth('M-18 -18 l-5 -4 l6 -2 Z', '#b8763a', P.ink, 1.1)}
    ${circ(-8.5, -21, 1.2, P.ink)}
    ${circ(-8.5, -21, 0.5, P.white)}
    ${pth('M-17 -24 l-2 -9 M-19 -29 l-7 -2 M-19 -27 l3 -6 M-16 -33 l4 -5 M-15 -30 l6 -3', 'none', '#5a3a14', 1.8)}
    ${pth('M19 2 C25 -2 27 -8 24 -13', 'none', P.ink, 1.5)}
    ${[[-2, 5], [3, 10], [-9, 11], [9, 4], [13, 10]].map(([x1, y1]) => circ(x1, y1, 1.7, '#f1d5a8')).join('')}
  </g>`;
}

/* 제비 — 날개 편 모습 */
function swallow(x, y, s = 1, rot = 0) {
  const body = '#2b4568';
  const wing = '#1b3350';
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth('M-3 0 C-11 -3 -17 -9 -18 -17 C-10 -16 -3 -10 1 -3 Z', wing, P.ink, 1.4)}
    ${pth('M1 -1 C3 -9 9 -16 17 -18 C17 -10 12 -3 5 0 Z', wing, P.ink, 1.4)}
    ${ell(1, 3, 13, 5, body, -6, P.ink, 1.5)}
    ${circ(12, 0, 3.8, body, P.ink, 1.3)}
    ${pth('M15 -1 L21 1 L15 3 Z', P.gold, P.ink, 0.9)}
    ${circ(13, -1, 1, P.white)}
    ${pth('M-9 5 L-23 -2 L-13 6 L-23 11 Z', body, P.ink, 1.4)}
    ${pth('M-3 2 C3 1 8 1 10 2', 'none', '#e8e4d4', 1.2)}
    ${pth('M-7 6 C-7 10 -6 13 -4 15 M0 6 C0 10 1 13 2 15', 'none', P.ink, 1.4)}
  </g>`;
}

/* 개구리 */
function frog(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-10 2 l-6 6 M10 2 l6 6 M-4 8 l-2 6 M4 8 l2 6', 'none', P.ink, 1.8)}
    ${ell(0, 0, 11, 7, P.green2, 0, P.ink, 1.4)}
    ${circ(-4.2, -6, 3.4, P.green2, P.ink, 1.1)}
    ${circ(4.2, -6, 3.4, P.green2, P.ink, 1.1)}
    ${circ(-4.2, -6.2, 1.3, P.ink)}${circ(4.2, -6.2, 1.3, P.ink)}
    ${circ(-4.2, -6.2, 0.5, P.white)}${circ(4.2, -6.2, 0.5, P.white)}
    ${pth('M-3 4 C-1 6 1 6 3 4', 'none', P.ink, 1)}
    ${ell(-7, -1, 3, 1.6, 'rgba(255,255,255,.3)')}
  </g>`;
}

/* 봉황 */
function phoenix(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-2 4 C-10 -4 -9 -16 1 -20 C11 -19 15 -8 8 2 Z', P.red, P.ink, 1.5)}
    ${circ(8, -21, 5, P.red, P.ink, 1.3)}
    ${pth('M12 -22 L19 -20 L12 -18 Z', P.gold, P.ink, 0.9)}
    ${circ(9.5, -22, 0.9, P.ink)}
    ${pth('M5 -25 l2 -6 M1.5 -25 l-1 -6 M8.5 -25 l3 -5', 'none', P.gold, 2)}
    ${pth('M-2 -4 C-14 0 -20 9 -14 15 C-6 11 0 5 4 -1 Z', P.blue, P.ink, 1.3)}
    ${pth('M3 3 C-5 11 -11 20 -7 26 C2 21 6 13 6 5 Z', P.gold, P.ink, 1.3)}
    ${pth('M-7 26 C-15 28 -20 35 -17 39 C-9 37 -5 32 -3 27 Z', P.red, P.ink, 1.3)}
    ${pth('M-4 8 C1 15 0 22 -3 26', 'none', P.ink, 1)}
    ${pth('M-10 6 C-6 12 -4 18 -5 22', 'none', P.ink, 0.9)}
  </g>`;
}

/* 장막(3월 광) */
function curtain() {
  return `
    ${ln(8, 30, 92, 30, P.ink, 3.6)}
    ${ln(8, 27, 8, 37, P.ink, 2.2)}${ln(92, 27, 92, 37, P.ink, 2.2)}
    <rect x="16" y="32" width="21" height="62" fill="${P.red}" stroke="${P.ink}" stroke-width="1.5"/>
    <rect x="38" y="32" width="24" height="62" fill="${P.white}" stroke="${P.ink}" stroke-width="1.5"/>
    <rect x="63" y="32" width="21" height="62" fill="${P.red}" stroke="${P.ink}" stroke-width="1.5"/>
    ${[0, 1, 2].map((i) => ln(20 + i * 6.5, 34, 20 + i * 6.5, 92, P.white, 1.7)).join('')}
    ${[0, 1, 2, 3].map((i) => ln(43 + i * 6, 34, 43 + i * 6, 92, P.red, 1.7)).join('')}
    ${[0, 1, 2].map((i) => ln(67 + i * 6.5, 34, 67 + i * 6.5, 92, P.white, 1.7)).join('')}
    ${pth('M16 96 C26 102 48 102 62 96 C72 91 82 93 85 96', 'none', P.ink, 2)}`;
}

/* 다리(5월 열끗) */
function bridgeDeck() {
  return `
    ${pth('M2 66 H98', 'none', P.ink, 3.6)}
    ${[8, 24, 40, 56, 72, 88].map((x) => ln(x, 58, x, 92, P.ink, 3.2)).join('')}
    ${ln(2, 58, 98, 58, P.ink, 2.8)}
    ${pth('M2 92 C18 86 32 96 48 91 C64 86 78 95 98 90', 'none', P.blue2, 2.8)}
    ${pth('M2 100 C18 95 32 104 48 99 C64 94 78 102 98 97', 'none', P.blue2, 2)}`;
}

/* 술잔(9월 열끗) */
function sakeCup(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${pth('M-13 12 H13 L9 15 H-9 Z', P.goldD, P.ink, 1.3)}
    ${pth('M-20 -6 C-20 4 -12 13 0 13 C12 13 20 4 20 -6 Z', P.gold, P.ink, 1.7)}
    <ellipse cx="0" cy="-6" rx="20" ry="6.5" fill="#f7dc9b" stroke="${P.ink}" stroke-width="1.7"/>
    <ellipse cx="0" cy="-5.4" rx="15" ry="4.2" fill="${P.red}" opacity=".92"/>
    <ellipse cx="0" cy="-5.4" rx="15" ry="4.2" fill="none" stroke="${P.deep}" stroke-width="1"/>
    <ellipse cx="-4" cy="-6" rx="4" ry="1.6" fill="rgba(255,255,255,.6)"/>
    ${pth('M-2 27 C-10 20 -6 13 0 11 C6 13 10 20 2 27 Z', 'none', P.silver, 1.5)}
    ${pth('M-14 2 C-8 8 -4 10 0 11', 'none', P.goldD, 0.9)}
  </g>`;
}

/* 국화 */
function chrysanth(cx, cy, r, petal = P.goldL, core = P.gold) {
  let o = '';
  for (let i = 0; i < 14; i += 1) {
    const a = (i * (360 / 14)) * (Math.PI / 180);
    o += ell(cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, r * 0.3, r * 0.52, petal, i * (360 / 14), P.goldD, 0.55);
  }
  for (let i = 0; i < 8; i += 1) {
    const a = (i * 45 + 20) * (Math.PI / 180);
    o += ell(cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32, r * 0.2, r * 0.3, '#f9e7a8', P.goldD, 0.45);
  }
  return o + circ(cx, cy, r * 0.24, core, P.goldD, 0.7);
}

/* 매화 가지 */
function plumBranch() {
  return pth('M-4 116 C14 102 24 88 36 76 C46 66 58 58 74 52', 'none', P.brownD, 3.8)
    + pth('M32 78 C40 70 44 60 46 50', 'none', P.brownD, 2.4)
    + pth('M54 64 C60 58 64 50 65 42', 'none', P.brownD, 2.2)
    + pth('M18 100 C22 92 22 84 20 76', 'none', P.brownD, 2);
}

/* 등나무(4월) */
function wisteria(x, y, s = 1, n = 5) {
  let o = pth(`M${x} ${y} C${x + 4} ${y + 12} ${x - 3} ${y + 22} ${x + 1} ${y + 34}`, 'none', P.greenD, 2.4 * s);
  for (let i = 0; i < n; i += 1) {
    const yy = y + 6 + i * 5.8;
    o += ell(x - 3.8, yy, 3.8, 2.8, P.violet2, -12, P.ink, 0.65);
    o += ell(x + 3.8, yy + 1.8, 3.8, 2.8, P.violet, 12, P.ink, 0.65);
  }
  return o;
}

/* 억새(8월) */
function pampas(x, y, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${pth('M0 32 C3 18 0 6 -3 -4', 'none', P.greenD, 2.2)}
    ${[-5, -2, 1, 4].map((dx) => pth(`M-3 -4 C${-10 + dx} -12 ${-8 + dx} -22 ${dx - 3} -30 C${dx + 4} -22 ${dx + 5} -12 ${-3 + dx} -4 Z`, P.silver, P.ink, 0.9)).join('')}
    ${[-6, -2, 2, 6].map((dx) => ln(-3 + dx, -8, -3 + dx * 1.6, -27, 'rgba(95,100,105,.5)', 0.9)).join('')}
    ${pth('M0 32 C-6 22 -13 18 -18 12', 'none', P.green2, 1.6)}
    ${pth('M0 32 C6 22 13 18 18 14', 'none', P.green2, 1.6)}
  </g>`;
}

/* 단풍잎 */
function maple(cx, cy, s = 1, rot = 0, fill = P.red) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    ${pth('M0 -15 L4 -6 L11 -10 L9 -1 L17 3 L9 7 L11 15 L3 12 L0 21 L-3 12 L-11 15 L-9 7 L-17 3 L-9 -1 L-11 -10 L-4 -6 Z', fill, P.ink, 1.3)}
    ${pth('M0 -13 V19', 'none', P.brownD, 1.3)}
    ${pth('M0 2 l7 -5 M0 7 l-7 -5 M0 -4 l5 -5 M0 -4 l-5 -5', 'none', P.brownD, 0.9)}
  </g>`;
}

/* 오동잎 */
function paulownia(cx, cy, s = 1, rot = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    ${pth('M0 19 C-7 13 -18 8 -19 -3 C-18 -12 -7 -16 0 -13 C7 -16 18 -12 19 -3 C18 8 7 13 0 19 Z', P.violet2, P.ink, 1.5)}
    ${pth('M0 17 V-12', 'none', P.ink, 1.2)}
    ${pth('M0 6 l-10 -7 M0 6 l10 -7 M0 -1 l-8 -8 M0 -1 l8 -8 M0 12 l-6 -5 M0 12 l6 -5', 'none', P.ink, 0.95)}
  </g>`;
}

/* 비(12월) */
function rainStreaks(x1 = 6, y1 = 26, x2 = 94, y2 = 30, n = 8, col = P.blue2) {
  let o = '';
  for (let i = 0; i < n; i += 1) {
    const x = x1 + ((x2 - x1) / (n - 1)) * i;
    o += ln(x, y1 + (i % 3) * 7, x - 5, y1 + 17 + (i % 3) * 7, col, 1.7);
  }
  return o;
}
function umbrellaMan(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pth('M-24 -4 C-24 -22 0 -31 17 -20 L17 -4 Z', P.red, P.ink, 1.6)}
    ${ln(-24, -4, 17, -4, P.ink, 1.7)}
    ${[0, 1, 2].map((i) => pth(`M${-18 + i * 13} -6 C${-20 + i * 13} -18 ${-11 + i * 13} -23 ${-9 + i * 13} -10`, 'none', P.ink, 0.85)).join('')}
    ${ln(0, -25, 0, -3, P.ink, 2)}
    ${pth('M-7 2 C-10 11 -8 19 0 21 L10 19 C11 11 8 6 4 2 Z', P.gold, P.ink, 1.4)}
    ${circ(1, -1, 3.6, '#f2d3a8', P.ink, 1.2)}
    ${pth('M-4 -4 C-1 -9 6 -9 9 -6', P.silver, P.ink, 1.1)}
    ${pth('M-7 21 l-4 9 M4 21 l2 9', 'none', P.ink, 1.7)}
  </g>`;
}
function willow(x, y, s = 1) {
  return pth(`M${x} ${y} C${x - 7} ${y + 12} ${x + 7} ${y + 22} ${x} ${y + 34}`, 'none', P.green, 1.9 * s)
    + pth(`M${x + 8} ${y + 2} C${x + 15} ${y + 14} ${x + 6} ${y + 24} ${x + 11} ${y + 34}`, 'none', P.green2, 1.7 * s)
    + pth(`M${x - 7} ${y + 4} C${x - 13} ${y + 16} ${x - 5} ${y + 24} ${x - 9} ${y + 34}`, 'none', P.green2, 1.5 * s);
}

/* 배경 원 (인쇄 느낌) */
function wash(cx, cy, r, col = '#ffffff', op = 0.55) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity="${op}"/>`;
}

/* ══ 월별 그림 ═════════════════════════════════════════════ */
function m1(c) {
  const bough = `
    ${pth('M-6 74 C16 68 34 62 54 60 C76 58 90 62 106 58', 'none', P.brown, 5.8)}
    ${pth('M-4 62 C16 57 30 51 48 49', 'none', P.brown, 2.6)}
    ${pineTuft(10, 60, 1.05)} ${pineTuft(32, 54, 1.2)} ${pineTuft(58, 54, 1.15)} ${pineTuft(88, 54, 1.05)}
    ${pineTuft(22, 42, 0.9)} ${pineTuft(72, 40, 0.85)}`;
  if (c.kind === 'gwang') {
    return `${wash(50, 74, 46, '#fff8e2', 0.7)}
      ${circ(78, 44, 17, P.red)}${circ(78, 44, 17, 'none', P.deep, 1.5)}
      ${pth('M78 27 A17 17 0 0 1 78 61', 'none', 'rgba(255,255,255,.35)', 1.2)}
      ${bough}
      ${crane(40, 50, 1.0)}
      ${circ(20, 32, 2.4, P.goldL)} ${circ(92, 30, 1.8, P.goldL)} ${circ(30, 96, 2, P.goldL)}`;
  }
  if (c.kind === 'tti') {
    return `${bough}${pineTuft(18, 110, 0.85)}${circ(30, 108, 3.4, P.red)}${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M-4 122 C18 106 30 90 42 76 C50 66 58 58 68 52', 'none', P.brown, 4.6)}
      ${pineTuft(14, 104, 1)} ${pineTuft(34, 84, 0.95)} ${pineTuft(56, 64, 0.9)}
      ${circ(26, 94, 3.6, P.red)} ${circ(44, 76, 3.2, P.red)} ${circ(64, 56, 2.8, P.red)}
      ${circ(88, 100, 2.6, P.goldL)}`;
  }
  return `${pth('M104 28 C84 44 70 58 56 76 C46 88 28 102 2 118', 'none', P.brown, 4.4)}
    ${pineTuft(84, 42, 1)} ${pineTuft(62, 66, 0.95)} ${pineTuft(32, 94, 1.05)}
    ${circ(74, 52, 3.4, P.red)} ${circ(46, 82, 3.2, P.red)} ${circ(18, 106, 3, P.red)}
    ${circ(18, 60, 2.4, P.goldL)}`;
}

function m2(c) {
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#fff9ec', 0.6)}
      ${plumBranch()}
      ${bloom(40, 78, 12, P.pink2, P.red, 5, 12)}
      ${bloom(68, 50, 10, P.pink2, P.red, 5, 0)}
      ${bloom(22, 102, 9, P.white, P.red, 5, 24)}
      ${bloom(58, 64, 7, P.white, P.red, 5, 8)}
      ${circ(30, 88, 2.6, P.red)}${circ(64, 42, 2.2, P.red)}
      ${smallBird(52, 34, 1.0, '#cbd94a', P.brownD, -6)}`;
  }
  if (c.kind === 'tti') {
    return `${plumBranch()}${bloom(18, 98, 9, P.pink2, P.red, 5, 10)}${bloom(86, 44, 8, P.white, P.red, 5, 0)}
      ${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M98 24 C80 40 70 52 60 68 C52 80 40 92 22 102', 'none', P.brownD, 3.6)}
      ${bloom(76, 40, 11, P.pink2, P.red, 5, 8)}
      ${bloom(54, 66, 10, P.white, P.red, 5, 20)}
      ${bloom(30, 90, 9.5, P.pink2, P.red, 5, 0)}
      ${circ(64, 54, 2.6, P.red)}${circ(42, 78, 2.4, P.red)}`;
  }
  return `${pth('M2 114 C24 102 34 88 46 72 C54 60 64 48 78 40', 'none', P.brownD, 3.4)}
    ${bloom(20, 100, 10, P.pink2, P.red, 5, 14)}
    ${bloom(44, 76, 11, P.white, P.red, 5, 0)}
    ${bloom(68, 46, 9, P.pink2, P.red, 5, 20)}
    ${circ(34, 88, 2.4, P.red)}${circ(58, 60, 2.6, P.red)}`;
}

function m3(c) {
  if (c.kind === 'gwang') {
    return `${wash(50, 70, 46, '#fff6f8', 0.55)}
      ${curtain()}
      ${cherryBlossom(14, 64, 11, 0)}${cherryBlossom(86, 70, 10, 20)}${cherryBlossom(24, 104, 9, 10)}
      ${pth('M4 52 C14 46 22 48 26 54', 'none', P.brown, 2.4)}
      ${pth('M96 58 C86 52 78 54 74 60', 'none', P.brown, 2.4)}`;
  }
  if (c.kind === 'tti') {
    return `${pth('M96 30 C78 44 66 56 56 70 C46 84 30 98 10 108', 'none', P.brown, 3.2)}
      ${cherryBlossom(78, 44, 10, 12)}${cherryBlossom(50, 76, 9.5, 0)}
      ${ribbon(TTI_COLOR.hong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M-4 112 C20 98 32 82 46 68 C56 58 66 48 80 42', 'none', P.brown, 3)}
      ${cherryBlossom(16, 98, 10, 0)}${cherryBlossom(46, 72, 11, 18)}${cherryBlossom(74, 46, 9, 6)}
      ${circ(32, 86, 2, P.pink)}${circ(60, 58, 2, P.pink)}`;
  }
  return `${pth('M100 34 C84 48 72 60 60 74 C48 88 30 100 12 110', 'none', P.brown, 3)}
    ${cherryBlossom(84, 48, 9.5, 0)}${cherryBlossom(58, 78, 11, 20)}${cherryBlossom(22, 100, 10, 8)}
    ${circ(70, 62, 2, P.pink)}${circ(40, 90, 2, P.pink)}`;
}

function m4(c) {
  if (c.kind === 'yeol') {
    return `${wash(50, 70, 44, '#fbf7ff', 0.5)}
      ${pth('M100 22 C84 36 74 44 62 58', 'none', P.brownD, 3.8)}
      ${pth('M-4 24 C12 32 20 42 28 54', 'none', P.green, 2.2)}
      ${wisteria(76, 32, 1.15, 6)}${wisteria(58, 44, 1.05, 5)}
      ${ell(20, 60, 12, 5, P.green2, -30, P.ink, 1)}
      ${smallBird(46, 88, 1.1, '#9c8d76', P.brownD, 12, true)}`;
  }
  if (c.kind === 'tti') {
    return `${pth('M100 26 C84 40 72 50 62 62', 'none', P.brownD, 3.2)}
      ${wisteria(76, 36, 1.05, 5)}${wisteria(58, 48, 0.95, 4)}
      ${ell(22, 100, 13, 6, P.green2, -26, P.ink, 1)}${ell(38, 108, 13, 6, P.green, -10, P.ink, 1)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M98 26 C84 40 74 52 66 66', 'none', P.brownD, 3.2)}
      ${wisteria(82, 36, 1.05, 5)}${wisteria(64, 50, 0.95, 4)}
      ${ell(28, 84, 14, 6.5, P.green2, -30, P.ink, 1)}${ell(46, 100, 14, 6.5, P.green, -12, P.ink, 1)}
      ${ell(22, 108, 12, 5.5, P.green, -40, P.ink, 1)}`;
  }
  return `${pth('M4 28 C20 42 28 56 34 72', 'none', P.brownD, 3.2)}
    ${wisteria(18, 38, 1.05, 5)}${wisteria(34, 54, 0.95, 4)}
    ${ell(62, 94, 14, 6.5, P.green2, -24, P.ink, 1)}${ell(78, 108, 13, 6, P.green, -8, P.ink, 1)}
    ${ell(46, 110, 12, 5.5, P.green, -34, P.ink, 1)}`;
}

function m5(c) {
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#f7fbfa', 0.5)}
      ${bridgeDeck()}
      ${pth('M-4 118 C2 100 6 84 10 70', 'none', P.green, 2.2)}
      ${ell(6, 112, 13, 4.4, P.green, -14, P.ink, 1)}
      ${bloom(24, 58, 11, P.violet2, P.goldL, 5, 10)}
      ${pth('M22 70 C24 80 24 90 22 100', 'none', P.greenD, 1.8)}
      ${[0, 1, 2].map((i) => ell(18 + i * 6, 84 + i * 10, 3.2, 10, P.green, -12 + i * 14, P.ink, 0.8)).join('')}`;
  }
  if (c.kind === 'tti') {
    return `${[0, 1, 2].map((i) => ell(16 + i * 7, 96 + i * 10, 3.6, 12, P.green, -14 + i * 14, P.ink, 0.9)).join('')}
      ${bloom(84, 42, 11, P.violet2, P.goldL, 5, 0)}
      ${pth('M84 54 C82 64 80 72 78 82', 'none', P.greenD, 1.8)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${[0, 1, 2, 3].map((i) => ell(28 + i * 13, 102 - i * 7, 3.8, 14, P.green, -20 + i * 16, P.ink, 0.9)).join('')}
      ${pth('M22 120 C40 106 54 92 70 84', 'none', P.greenD, 1.8)}
      ${bloom(24, 82, 9, P.violet2, P.goldL, 5, 10)}`;
  }
  return `${[0, 1, 2, 3].map((i) => ell(58 + i * 11, 98 - i * 8, 3.6, 13, P.green, 16 - i * 14, P.ink, 0.9)).join('')}
    ${pth('M96 118 C82 106 70 96 54 88', 'none', P.greenD, 1.8)}
    ${bloom(86, 76, 9, P.violet2, P.goldL, 5, 0)}`;
}

function m6(c) {
  const peony = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${bloom(0, 0, 16, P.pink, P.deep, 8, 0)}
    ${bloom(0, 0, 10.5, '#f48fa4', P.red, 7, 22)}
    ${bloom(0, 0, 5.5, '#fbd0d8', P.red, 5, 10)}
    ${ell(-14, 14, 10, 5, P.green, 28, P.ink, 1)}
    ${ell(10, 16, 10, 5, P.green2, -20, P.ink, 1)}
  </g>`;
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#fff8f7', 0.5)}
      ${peony(40, 82, 1.3, -6)}${butterfly(76, 40, 1.2, P.gold)}
      ${pth('M76 54 C70 62 62 68 54 72', 'none', P.ink, 1)}`;
  }
  if (c.kind === 'tti') {
    return `${ell(20, 102, 13, 6.5, P.green, -24, P.ink, 1)}${ell(38, 110, 13, 6.5, P.green2, -8, P.ink, 1)}
      ${peony(80, 44, 0.85, 10)}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${ell(28, 94, 14, 7, P.green, -28, P.ink, 1)}${ell(48, 108, 14, 7, P.green2, -6, P.ink, 1)}
      ${ell(22, 114, 12, 6, P.green, -38, P.ink, 1)}
      ${pth('M28 90 C34 82 40 78 48 76', 'none', P.greenD, 1.8)}
      ${circ(50, 74, 5, P.pink, P.ink, 0.9)}${circ(50, 74, 2, P.deep)}`;
  }
  return `${ell(66, 92, 14, 7, P.green2, 24, P.ink, 1)}${ell(46, 108, 13, 6.5, P.green, 6, P.ink, 1)}
    ${ell(72, 114, 12, 6, P.green, 36, P.ink, 1)}
    ${pth('M66 88 C60 82 54 80 46 78', 'none', P.greenD, 1.8)}
    ${circ(42, 76, 5, P.pink, P.ink, 0.9)}${circ(42, 76, 2, P.deep)}`;
}

function m7(c) {
  const clover = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${pth('M0 22 C-3 10 -2 2 0 -8', 'none', P.greenD, 2)}
    ${[0, 1, 2, 3, 4, 5].map((i) => {
    const yy = 16 - i * 4.4;
    const xx = (i % 2 ? 4 : -4) * (1 - i * 0.06);
    return circ(xx, yy, 2.7, i % 2 ? P.pink : P.pink2, P.ink, 0.6);
  }).join('')}
    ${[0, 1, 2, 3].map((i) => ell(7 - i * 5, 4 + i * 5, 5.5, 2.6, i % 2 ? P.green : P.green2, 26 - i * 22, P.ink, 0.7)).join('')}
  </g>`;
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#fdf8fc', 0.5)}
      ${clover(18, 56, 1.3, -14)}${clover(84, 100, 1.2, 12)}
      ${boar(52, 86, 1.05)}`;
  }
  if (c.kind === 'tti') {
    return `${clover(18, 48, 1.2, -14)}${clover(86, 44, 1.1, 14)}
      ${ribbon(TTI_COLOR.cho, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${clover(30, 72, 1.4, -10)}${clover(74, 104, 1.2, 10)}
      ${pth('M26 112 C46 104 60 92 72 78', 'none', P.greenD, 1.6)}`;
  }
  return `${clover(72, 66, 1.4, 12)}${clover(26, 106, 1.2, -8)}
    ${pth('M72 108 C58 100 46 90 34 80', 'none', P.greenD, 1.6)}`;
}

function m8(c) {
  if (c.kind === 'gwang') {
    return `${wash(66, 52, 30, '#fffdf0', 0.85)}
      ${circ(66, 52, 24, '#f8eec4')}${circ(66, 52, 24, 'none', '#d9bd68', 1.6)}
      ${pth('M66 28 A24 24 0 0 1 66 76', 'none', 'rgba(255,255,255,.6)', 1.4)}
      ${pth('M-6 104 C16 92 32 98 50 106 C68 114 86 104 106 98', 'none', '#2b3a30', 5.4)}
      ${pampas(14, 90, 1.25)}${pampas(34, 100, 1.1, true)}${pampas(86, 94, 1.15)}`;
  }
  if (c.kind === 'yeol') {
    const goose = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      ${pth('M0 1 C-6 -4 -12 -6 -17 -4 C-12 3 -6 5 0 3 Z', P.gray, P.ink, 1.1)}
      ${pth('M0 1 C6 -4 12 -6 17 -4 C12 3 6 5 0 3 Z', P.gray, P.ink, 1.1)}
      ${ell(0, 2.6, 5.2, 2.3, '#7c7a72', 0, P.ink, 0.9)}
      ${circ(6, 0.4, 1.9, P.gray, P.ink, 0.85)}
      ${pth('M7.6 -0.2 L11.2 1', 'none', P.gold, 1.5)}
      ${pth('M-4 3 l-4 2', 'none', P.ink, 1.1)}
    </g>`;
    return `${wash(50, 60, 44, '#fbfcff', 0.55)}
      ${pampas(12, 106, 1.15)}${pampas(88, 110, 1.05, true)}
      ${goose(44, 38, 1.25, -12)}${goose(70, 52, 1.1, -12)}${goose(24, 54, 1.05, -12)}
      ${goose(56, 68, 0.95, -12)}${goose(78, 80, 0.85, -12)}`;
  }
  if (c.art === 'p0') {
    return `${pampas(28, 98, 1.45)}${pampas(64, 108, 1.3, true)}
      ${pth('M28 126 C40 116 52 110 64 106', 'none', P.greenD, 1.5)}`;
  }
  return `${pampas(72, 94, 1.45, true)}${pampas(32, 108, 1.25)}
    ${pth('M72 122 C62 112 48 106 34 102', 'none', P.greenD, 1.5)}`;
}

function m9(c) {
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#fffcf0', 0.5)}
      ${chrysanth(22, 56, 14)}${chrysanth(80, 104, 12)}
      ${sakeCup(50, 82, 1.25)}`;
  }
  if (c.kind === 'tti') {
    return `${chrysanth(18, 52, 12)}${chrysanth(86, 106, 11)}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M30 120 C34 106 36 94 34 82', 'none', P.greenD, 2.2)}
      ${chrysanth(34, 66, 17)}
      ${ell(16, 108, 11, 4.6, P.green, -34, P.ink, 0.9)}${ell(52, 110, 11, 4.6, P.green2, 28, P.ink, 0.9)}
      ${circ(64, 92, 3.4, P.pink, P.ink, 0.7)}`;
  }
  return `${pth('M68 120 C64 106 62 94 64 82', 'none', P.greenD, 2.2)}
    ${chrysanth(64, 64, 16)}
    ${ell(84, 108, 11, 4.6, P.green, 34, P.ink, 0.9)}${ell(48, 110, 11, 4.6, P.green2, -28, P.ink, 0.9)}
    ${circ(34, 90, 3.4, P.pink, P.ink, 0.7)}`;
}

function m10(c) {
  if (c.kind === 'yeol') {
    return `${wash(50, 76, 44, '#fff9f4', 0.5)}
      ${maple(22, 50, 1.05, -12)}${maple(84, 44, 0.95, 22, '#e0533c')}${maple(88, 108, 0.9, 8)}
      ${deer(50, 92, 1.1)}`;
  }
  if (c.kind === 'tti') {
    return `${maple(18, 46, 1, -16)}${maple(86, 44, 0.95, 18, '#e0533c')}
      ${ribbon(TTI_COLOR.cheong, { y: 84, rot: -8, h: 18 })}`;
  }
  if (c.art === 'p0') {
    return `${pth('M22 118 C28 102 36 92 48 84', 'none', P.brownD, 2.2)}
      ${maple(50, 72, 1.3, -8)}${maple(24, 104, 1, 14, '#e0533c')}${maple(76, 106, 0.8, -10, '#d9441f')}`;
  }
  return `${pth('M80 118 C74 102 66 92 54 84', 'none', P.brownD, 2.2)}
    ${maple(52, 70, 1.3, 10)}${maple(78, 104, 1, -14, '#e0533c')}${maple(26, 106, 0.8, 12, '#d9441f')}`;
}

function m11(c) {
  if (c.kind === 'gwang') {
    return `${wash(50, 66, 46, '#fdf9ff', 0.5)}
      ${pth('M-6 118 C16 104 32 96 50 92 C70 88 88 92 106 88', 'none', P.brown, 4.8)}
      ${paulownia(20, 96, 1.1, -18)}${paulownia(88, 98, 1, 22)}
      ${phoenix(50, 48, 1.15)}`;
  }
  if (c.kind === 'ssangpi') {
    return `${paulownia(34, 82, 1.2, -14)}${paulownia(68, 92, 1.2, 16)}
      <g transform="rotate(-10 50 118)">
        <rect x="26" y="110" width="48" height="16" rx="3" fill="${P.violet}" stroke="${P.ink}" stroke-width="1.4"/>
        <text x="50" y="122" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">×2</text>
      </g>`;
  }
  if (c.art === 'p0') {
    return `${pth('M-4 122 C20 108 36 98 54 92', 'none', P.brown, 3.2)}
      ${paulownia(40, 94, 1.3, -10)}${paulownia(78, 74, 1, 18)}`;
  }
  return `${pth('M104 120 C82 108 66 100 50 94', 'none', P.brown, 3.2)}
    ${paulownia(62, 96, 1.3, 12)}${paulownia(24, 78, 1, -16)}`;
}

function m12(c) {
  if (c.kind === 'gwang') {
    return `${rainStreaks(8, 26, 96, 22, 9)}
      ${willow(10, 94, 1.15)}${willow(90, 90, 1.05)}
      ${umbrellaMan(52, 84, 1.1)}
      ${swallow(80, 118, 0.8, -10)}`;
  }
  if (c.kind === 'yeol') {
    return `${rainStreaks(10, 30, 92, 26, 7)}
      ${pth('M-2 114 C18 106 34 98 52 94 C70 90 88 94 104 90', 'none', P.greenD, 3.4)}
      ${swallow(50, 70, 1.35, -14)}
      ${willow(14, 96, 1)}`;
  }
  if (c.kind === 'tti') {
    return `${rainStreaks(10, 30, 92, 26, 7)}
      ${willow(16, 42, 0.95)}${willow(86, 44, 0.95)}
      ${ribbon(TTI_COLOR.bi, { y: 84, rot: -8, h: 18 })}`;
  }
  return `${rainStreaks(10, 28, 92, 24, 7)}
    ${willow(20, 90, 1.05)}${willow(80, 94, 1.05)}
    ${frog(50, 92, 1.2)}
    <g transform="rotate(8 50 118)">
      <rect x="28" y="110" width="44" height="16" rx="3" fill="${P.violet}" stroke="${P.ink}" stroke-width="1.4"/>
      <text x="50" y="122" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">×2</text>
    </g>`;
}

const ART = { 1: m1, 2: m2, 3: m3, 4: m4, 5: m5, 6: m6, 7: m7, 8: m8, 9: m9, 10: m10, 11: m11, 12: m12 };

function bonusArt() {
  return `<g transform="translate(50 80)">
    ${[[0, -18], [16, -6], [13, 13], [-13, 13], [-16, -6]].map(([x, y], i) => bloom(x, y, 10, i % 2 ? P.pink : P.pink2, P.red, 5, 0)).join('')}
    ${circ(0, 0, 9, P.goldL, P.goldD, 1.2)}
    <text x="0" y="4.5" font-size="11" font-weight="800" fill="${P.deep}" text-anchor="middle" font-family="system-ui,sans-serif">2</text>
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
  const isBonus = card.kind === 'bonus';
  const txt = isBonus ? '보' : String(card.month);
  const fs = txt.length > 1 ? 10.6 : 13;
  return `<g>
    <rect x="4" y="4" width="18" height="18" rx="4" fill="${isBonus ? P.violet : P.ink}"/>
    <text x="13" y="${isBonus ? 16.4 : 16.8}" font-size="${isBonus ? 9.5 : fs}" font-weight="800" fill="#fff"
          text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">${txt}</text>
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
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="url(#${gid})" opacity=".5"/>
    <g>${art}</g>
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="none"
          stroke="${isG ? P.goldD : 'rgba(70,50,25,.42)'}" stroke-width="${isG ? 2.2 : 1}"/>
    ${isG ? `<rect x="5" y="5" width="90" height="130" rx="3" fill="none" stroke="${P.goldL}" stroke-width="1" opacity=".8"/>` : ''}
    ${monthBadge(card)}
    ${typeBadge(card)}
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
