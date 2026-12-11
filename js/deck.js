/* 화투 48장 — 전통 화투 그림 SVG (v5, 2026-12-12 제미나이 아트 레이어 교체)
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
   그림: Gemini(Neon)가 작성한 ART LAYER 1~6월 + 7~12월 코드. 달/종류 배지·카드 껍데기는 기존 유지.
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

/* ==== ART LAYER (1~6월) ==== */
const P = {
  ink: '#1a1512',
  red: '#c9212b',
  crimson: '#8a1220',
  yellow: '#e8b324',
  gold: '#c9962b',
  green: '#1d6b3d',
  darkGreen: '#124728',
  teal: '#2f7a6a',
  navy: '#23407a',
  purple: '#6b3f8f',
  pink: '#df6b87',
  cream: '#f7f0dd',
  white: '#fffdf5',
  bi: '#49667d',
};

const R = (n) => Math.round(n * 10) / 10;

// 광 카드용 금박 테두리
function gwangFrame() {
  return `
    <rect x="6" y="6" width="88" height="128" rx="3" fill="none" stroke="${P.gold}" stroke-width="2.4"/>
    <rect x="9.5" y="9.5" width="81" height="121" rx="2" fill="none" stroke="${P.yellow}" stroke-width="1"/>
  `;
}

// 띠(단자쿠): hong(홍단) | cheong(청단) | cho(초단) | bi(비띠)
function ttiBand(type, y = 78, rot = -8) {
  const fillMap = {
    hong: P.red,
    cheong: P.navy,
    cho: P.green,
    bi: P.bi,
  };
  const fill = fillMap[type] || P.red;
  const lineCol = type === 'hong' ? P.white : P.cream;
  return `
    <g transform="translate(50 ${y}) rotate(${rot})">
      <rect x="-47" y="-9.5" width="94" height="19" rx="2" fill="${fill}" stroke="${P.ink}" stroke-width="2.8"/>
      <line x1="-44" y1="-4.5" x2="44" y2="-4.5" stroke="${lineCol}" stroke-width="1.4"/>
      <line x1="-44" y1="4.5" x2="44" y2="4.5" stroke="${lineCol}" stroke-width="1.4"/>
      <path d="M-34 -9.5 L-28 9.5 M30 -9.5 L36 9.5" stroke="${P.ink}" stroke-width="1.8" opacity="0.65"/>
      ${type === 'hong' || type === 'cheong'
        ? `<path d="M-16 0 L-4 0 M6 0 L18 0" stroke="${lineCol}" stroke-width="2.2" stroke-linecap="round"/>`
        : ''}
    </g>
  `;
}

// 1월 공용: 소나무 솔잎 뭉치(부채꼴)
function pineFan(cx, cy, s = 1, rot = 0) {
  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
      <path d="M0 12 L-24 -6 Q-14 -20 0 -22 Q14 -20 24 -6 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M0 10 L-16 -6 M0 10 L-7 -15 M0 10 L0 -18 M0 10 L7 -15 M0 10 L16 -6" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
    </g>
  `;
}

// 2월 공용: 5잎 매화꽃
function plumFlower(cx, cy, r = 12, fill = P.red) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    const px = R(cx + Math.cos(a) * r * 0.62);
    const py = R(cy + Math.sin(a) * r * 0.62);
    petals += `<circle cx="${px}" cy="${py}" r="${R(r * 0.52)}" fill="${fill}" stroke="${P.ink}" stroke-width="2.2"/>`;
  }
  return `
    <g>
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="${R(r * 0.34)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.8"/>
    </g>
  `;
}

// 3월 공용: 5잎 벚꽃(끝이 갈라진 형태)
function cherryFlower(cx, cy, r = 13, fill = P.pink) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const deg = i * 72 - 90;
    petals += `
      <g transform="translate(${cx} ${cy}) rotate(${deg})">
        <path d="M0 0 C-6 -4 -8 -12 -3 -16 L0 -12 L3 -16 C8 -12 6 -4 0 0 Z"
          transform="scale(${R(r / 15)})"
          fill="${fill}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
    `;
  }
  return `
    <g>
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="${R(r * 0.28)}" fill="${P.crimson}" stroke="${P.ink}" stroke-width="1.5"/>
    </g>
  `;
}

// 4월 공용: 흑싸리(등나무) 늘어지는 줄기+잎
function wisteriaVine(x, y, len = 68, flip = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${flip} 1)">
      <path d="M0 0 Q6 ${R(len * 0.45)} -2 ${len}" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="-8" cy="14" rx="9" ry="5" transform="rotate(-25 -8 14)" fill="${P.ink}"/>
      <ellipse cx="9" cy="20" rx="9" ry="5" transform="rotate(22 9 20)" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      <ellipse cx="-9" cy="34" rx="9.5" ry="5.5" transform="rotate(-20 -9 34)" fill="${P.ink}"/>
      <ellipse cx="10" cy="40" rx="9.5" ry="5.5" transform="rotate(20 10 40)" fill="${P.ink}"/>
      <ellipse cx="-7" cy="54" rx="8.5" ry="5" transform="rotate(-18 -7 54)" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      <ellipse cx="7" cy="60" rx="8" ry="4.5" transform="rotate(18 7 60)" fill="${P.ink}"/>
    </g>
  `;
}

// 5월 공용: 붓꽃(난초) 꽃송이
function irisBloom(cx, cy, s = 1, main = P.purple) {
  return `
    <g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M0 4 C-14 -4 -22 -14 -12 -22 C-4 -26 0 -14 0 -6 Z" fill="${main}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M0 4 C14 -4 22 -14 12 -22 C4 -26 0 -14 0 -6 Z" fill="${main}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M0 -4 C-8 -18 -6 -30 0 -32 C6 -30 8 -18 0 -4 Z" fill="${P.navy}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M0 2 C-10 6 -16 18 -4 22 C4 24 8 14 0 2 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.2"/>
      <ellipse cx="0" cy="-2" rx="4" ry="7" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.6"/>
    </g>
  `;
}

// 6월 공용: 모란꽃
function peonyBloom(cx, cy, r = 20, fill = P.red) {
  const s = R(r / 20);
  return `
    <g transform="translate(${cx} ${cy}) scale(${s})">
      <circle cx="-12" cy="-6" r="12" fill="${P.crimson}" stroke="${P.ink}" stroke-width="2.6"/>
      <circle cx="12" cy="-6" r="12" fill="${P.crimson}" stroke="${P.ink}" stroke-width="2.6"/>
      <circle cx="-10" cy="10" r="12" fill="${fill}" stroke="${P.ink}" stroke-width="2.6"/>
      <circle cx="10" cy="10" r="12" fill="${fill}" stroke="${P.ink}" stroke-width="2.6"/>
      <circle cx="0" cy="-12" r="12" fill="${fill}" stroke="${P.ink}" stroke-width="2.6"/>
      <circle cx="0" cy="2" r="11" fill="${P.pink}" stroke="${P.ink}" stroke-width="2.4"/>
      <circle cx="0" cy="2" r="5.5" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.8"/>
    </g>
  `;
}

/* ==== 1월: 송학 (소나무 + 두루미) ==== */
function art1(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'gwang') {
    s += `
      <!-- 붉은 해 (좌상단 분리) -->
      <circle cx="24" cy="40" r="14" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
      <!-- 소나무 기둥 및 솔잎 다발 -->
      <path d="M-2 138 L-2 94 L26 102 L40 138 Z" fill="${P.ink}"/>
      <path d="M70 138 L82 104 L102 98 L102 138 Z" fill="${P.ink}"/>
      ${pineTuft(18, 108, 1.0, -18)}
      ${pineTuft(82, 110, 1.0, 20)}
      ${pineTuft(50, 130, 1.15, 0)}
      <!-- 두루미 (긴 목 + 작은 머리/붉은 볏 + 검은 날개깃) -->
      <g transform="translate(58 84)">
        <!-- 다리 -->
        <path d="M-4 14 L-8 34 M5 14 L10 34" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
        <!-- 흰 몸통 -->
        <path d="M-18 4 C-14 -12 6 -16 22 -6 C30 0 30 12 16 16 C2 20 -16 16 -18 4 Z"
          fill="${P.white}" stroke="${P.ink}" stroke-width="2.6"/>
        <!-- 검은 날개깃 한 덩어리 -->
        <path d="M2 0 C14 -2 24 2 28 10 C18 16 4 16 -4 10 Z" fill="${P.ink}"/>
        <!-- 가늘고 긴 목 -->
        <path d="M-11 0 C-14 -14 -12 -28 -6 -38" fill="none" stroke="${P.ink}" stroke-width="7.2" stroke-linecap="round"/>
        <path d="M-11 0 C-14 -14 -12 -28 -6 -38" fill="none" stroke="${P.white}" stroke-width="3.6" stroke-linecap="round"/>
        <!-- 작은 머리 + 지름 4 붉은 볏 + 긴 부리 -->
        <circle cx="-6" cy="-40" r="5" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>
        <circle cx="-5.5" cy="-43.5" r="2.1" fill="${P.red}"/>
        <circle cx="-7.5" cy="-40" r="1.2" fill="${P.ink}"/>
        <polygon points="-11,-41 -25,-38 -11,-36" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.6" stroke-linejoin="round"/>
      </g>
      ${gwangFrame()}
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M20 138 L34 86 L68 48 L82 138 Z" fill="${P.ink}"/>
      ${pineTuft(28, 48, 1.15, -14)}
      ${pineTuft(72, 44, 1.15, 16)}
      ${pineTuft(24, 114, 1.2, -16)}
      ${pineTuft(74, 118, 1.2, 14)}
      ${ttiBand(card.tti || 'hong', 78, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M102 138 L64 138 L44 76 L6 46 L16 34 L60 62 L102 100 Z" fill="${P.ink}"/>
      ${pineTuft(24, 44, 1.15, -24)}
      ${pineTuft(48, 54, 1.05, -8)}
      ${pineTuft(74, 68, 1.2, 18)}
      ${pineTuft(30, 108, 1.25, -12)}
      ${pineTuft(68, 118, 1.2, 14)}
    `;
  } else {
    s += `
      <path d="M-2 138 L38 138 L58 76 L96 42 L86 30 L42 62 L-2 104 Z" fill="${P.ink}"/>
      ${pineTuft(74, 44, 1.3, 20)}
      ${pineTuft(44, 58, 1.2, -12)}
      ${pineTuft(24, 72, 1.1, -26)}
      ${pineTuft(68, 108, 1.3, 12)}
      ${pineTuft(32, 122, 1.25, -14)}
    `;
  }
  return s;
}

/* ==== 2월: 매조 (매화 + 꾀꼬리) ==== */
function art2(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    // 굵은 매화 가지 + 꾀꼬리 + 매화꽃
    s += `
      <path d="M-2 126 Q34 94 64 96 T102 68" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M36 102 Q26 66 14 48" fill="none" stroke="${P.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <!-- 꾀꼬리 -->
      <g transform="translate(52 62)">
        <path d="M-18 14 C-16 -6 4 -18 22 -14 C28 -12 30 -4 20 6 C10 16 -6 22 -18 14 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8"/>
        <path d="M-14 14 C-4 6 8 6 16 10 C6 20 -8 22 -14 14 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2"/>
        <path d="M-18 12 L-34 26 L-22 28 L-10 18 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="18" cy="-8" r="9.5" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
        <circle cx="21" cy="-10" r="2.6" fill="${P.ink}"/>
        <polygon points="27,-9 39,-6 27,-3" fill="${P.red}" stroke="${P.ink}" stroke-width="1.8"/>
        <path d="M-2 18 L-6 34 M8 16 L8 34" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      ${plumFlower(22, 48, 13, P.red)}
      ${plumFlower(24, 114, 15, P.red)}
      ${plumFlower(78, 108, 14, P.pink)}
      ${plumFlower(82, 46, 12, P.red)}
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M-2 134 Q36 88 54 64 T96 34" fill="none" stroke="${P.ink}" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M44 74 Q74 96 98 118" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
      ${plumFlower(32, 44, 14, P.red)}
      ${plumFlower(74, 42, 13, P.pink)}
      ${plumFlower(26, 116, 15, P.red)}
      ${plumFlower(76, 114, 14, P.red)}
      ${ttiBand(card.tti || 'hong', 78, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M102 134 Q64 98 44 74 T8 36" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M56 84 Q24 98 4 118" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
      ${plumFlower(26, 48, 15, P.red)}
      ${plumFlower(68, 52, 14, P.pink)}
      ${plumFlower(54, 88, 16, P.red)}
      ${plumFlower(24, 114, 14, P.red)}
      ${plumFlower(78, 118, 15, P.red)}
    `;
  } else {
    s += `
      <path d="M-2 134 Q38 96 58 70 T92 34" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 82 Q76 96 96 116" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
      ${plumFlower(74, 46, 15, P.red)}
      ${plumFlower(32, 54, 14, P.pink)}
      ${plumFlower(48, 86, 16, P.red)}
      ${plumFlower(76, 114, 14, P.red)}
      ${plumFlower(24, 118, 15, P.red)}
    `;
  }
  return s;
}

/* ==== 3월: 벚꽃 (장막 + 벚꽃) ==== */
function art3(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'gwang') {
    // 벚꽃 배경 + 상단~하단 전통 장막(만막)
    s += `
      <path d="M-2 74 Q42 54 102 64" fill="none" stroke="${P.ink}" stroke-width="6.5"/>
      ${cherryFlower(22, 46, 14, P.pink)}
      ${cherryFlower(56, 40, 15, P.white)}
      ${cherryFlower(82, 52, 13, P.pink)}
      <!-- 장막(커튼) -->
      <path d="M2.5 76 L97.5 76 L97.5 137.5 L2.5 137.5 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.6"/>
      <rect x="2.5" y="76" width="95" height="14" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
      <rect x="2.5" y="90" width="95" height="12" fill="${P.ink}"/>
      <rect x="2.5" y="102" width="95" height="14" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
      <!-- 장막 묶음 끈 및 문양 -->
      <path d="M2.5 78 Q26 92 50 78 Q74 92 97.5 78" fill="none" stroke="${P.yellow}" stroke-width="3.2"/>
      <circle cx="26" cy="126" r="6" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      <circle cx="50" cy="126" r="6" fill="${P.ink}"/>
      <circle cx="74" cy="126" r="6" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      ${gwangFrame()}
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M-2 54 Q46 38 102 58" fill="none" stroke="${P.ink}" stroke-width="6.5"/>
      <path d="M-2 126 Q54 104 102 122" fill="none" stroke="${P.ink}" stroke-width="6.5"/>
      ${cherryFlower(28, 46, 15, P.pink)}
      ${cherryFlower(72, 46, 15, P.white)}
      ${cherryFlower(28, 118, 15, P.white)}
      ${cherryFlower(74, 116, 15, P.pink)}
      ${ttiBand(card.tti || 'hong', 80, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M102 42 Q58 64 12 118" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M58 64 Q82 92 94 124" fill="none" stroke="${P.ink}" stroke-width="5.5" stroke-linecap="round"/>
      ${cherryFlower(74, 46, 16, P.pink)}
      ${cherryFlower(30, 56, 14, P.white)}
      ${cherryFlower(54, 84, 16, P.pink)}
      ${cherryFlower(24, 114, 15, P.pink)}
      ${cherryFlower(78, 116, 15, P.white)}
    `;
  } else {
    s += `
      <path d="M-2 44 Q44 68 88 122" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M46 68 Q22 94 10 124" fill="none" stroke="${P.ink}" stroke-width="5.5" stroke-linecap="round"/>
      ${cherryFlower(26, 46, 16, P.pink)}
      ${cherryFlower(72, 56, 14, P.white)}
      ${cherryFlower(48, 84, 16, P.pink)}
      ${cherryFlower(76, 114, 15, P.pink)}
      ${cherryFlower(24, 116, 15, P.white)}
    `;
  }
  return s;
}

/* ==== 4월: 흑싸리 (등나무 + 두견새) ==== */
function art4(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    s += `
      <path d="M-2 30 L102 30" stroke="${P.ink}" stroke-width="4.5"/>
      ${wisteriaVine(20, 30, 52, 1)}
      ${wisteriaVine(80, 30, 50, -1)}
      <!-- 나뭇가지 -->
      <path d="M-2 114 Q46 98 102 88" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
      <!-- 나뭇가지에 앉은 두견새 -->
      <g transform="translate(48 86)">
        <!-- 위로 올라간 긴 꼬리 -->
        <polygon points="10,-2 38,-22 42,-14 14,6" fill="${P.ink}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
        <!-- 둥근 몸통 -->
        <ellipse cx="-2" cy="2" rx="16" ry="12" fill="${P.ink}"/>
        <path d="M-12 4 C-4 12 8 12 12 4 C4 8 -6 8 -12 4 Z" fill="${P.red}"/>
        <!-- 작은 머리 + 뾰족 부리 + 눈 -->
        <circle cx="-16" cy="-8" r="8" fill="${P.ink}"/>
        <polygon points="-23,-10 -35,-7 -23,-4" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="-18" cy="-9" r="2.8" fill="${P.white}"/>
        <circle cx="-18.5" cy="-9" r="1.3" fill="${P.ink}"/>
        <!-- 가지 잡은 발 -->
        <path d="M-5 12 L-7 20 M3 12 L3 19" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M-2 30 L102 30" stroke="${P.ink}" stroke-width="4.5"/>
      ${wisteriaVine(24, 30, 96, 1)}
      ${wisteriaVine(54, 30, 92, -1)}
      ${wisteriaVine(80, 30, 96, 1)}
      ${ttiBand(card.tti || 'cho', 82, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M-2 30 Q50 42 102 28" fill="none" stroke="${P.ink}" stroke-width="5"/>
      ${wisteriaVine(22, 34, 96, -1)}
      ${wisteriaVine(52, 36, 98, 1)}
      ${wisteriaVine(80, 32, 92, -1)}
    `;
  } else {
    s += `
      <path d="M-2 28 Q50 38 102 30" fill="none" stroke="${P.ink}" stroke-width="5"/>
      ${wisteriaVine(26, 30, 96, 1)}
      ${wisteriaVine(68, 32, 98, -1)}
    `;
  }
  return s;
}

/* ==== 5월: 난초 (붓꽃 + 팔교 다리) ==== */
function art5(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    s += `
      <!-- 물 바탕 & 물결선 -->
      <rect x="2.5" y="76" width="95" height="61.5" rx="2" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.2"/>
      <path d="M8 124 Q20 118 32 124 T56 124 T80 124 T94 124" fill="none" stroke="${P.cream}" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 132 Q26 127 40 132 T68 132 T92 132" fill="none" stroke="${P.cream}" stroke-width="1.8" stroke-linecap="round"/>
      <!-- 지그재그 팔교(4구간) -->
      <polygon points="2.5,112 28,96 34,106 2.5,124" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="24,96 54,108 50,119 20,107" fill="${P.red}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="48,107 76,90 82,100 54,117" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="72,91 97.5,102 97.5,114 68,101" fill="${P.red}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- 다리 기둥 -->
      <line x1="27" y1="108" x2="27" y2="122" stroke="${P.ink}" stroke-width="3"/>
      <line x1="52" y1="118" x2="52" y2="132" stroke="${P.ink}" stroke-width="3"/>
      <line x1="76" y1="102" x2="76" y2="118" stroke="${P.ink}" stroke-width="3"/>
      <!-- 좌우 붓꽃 -->
      <path d="M14 96 Q18 68 12 40 Q24 64 24 94 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.2"/>
      <path d="M78 90 Q78 64 88 40 Q88 68 86 92 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.2"/>
      ${irisBloom(24, 52, 0.85, P.purple)}
      ${irisBloom(76, 50, 0.85, P.navy)}
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M18 138 Q24 86 16 40 Q32 76 36 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M46 138 Q50 82 54 36 Q62 80 62 138 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M74 138 Q78 88 86 44 Q90 86 88 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      ${irisBloom(32, 52, 0.95, P.purple)}
      ${irisBloom(72, 56, 0.9, P.navy)}
      ${ttiBand(card.tti || 'cho', 86, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M16 138 Q30 88 14 42 Q38 78 40 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M48 138 Q58 84 78 36 Q78 88 68 138 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M74 138 Q86 96 92 62 Q94 102 90 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      ${irisBloom(28, 56, 1.05, P.purple)}
      ${irisBloom(72, 62, 1.0, P.navy)}
    `;
  } else {
    s += `
      <path d="M84 138 Q70 88 86 42 Q62 78 60 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M52 138 Q42 84 22 36 Q22 88 32 138 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.4"/>
      <path d="M26 138 Q14 96 8 62 Q6 102 10 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      ${irisBloom(70, 56, 1.05, P.purple)}
      ${irisBloom(30, 66, 1.0, P.navy)}
    `;
  }
  return s;
}

/* ==== 6월: 모란 (모란 + 나비) ==== */
function art6(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    // 모란 잎 + 큰 모란 2송이 + 호랑나비
    s += `
      <path d="M8 138 Q22 96 48 106 Q78 96 92 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      ${peonyBloom(32, 108, 21, P.red)}
      ${peonyBloom(70, 104, 19, P.crimson)}
      <!-- 나비 -->
      <g transform="translate(52 54) rotate(-12)">
        <path d="M-2 0 C-18 -20 -34 -12 -28 4 C-24 14 -10 10 -2 4 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.6"/>
        <path d="M2 0 C18 -20 34 -12 28 4 C24 14 10 10 2 4 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.6"/>
        <path d="M-2 4 C-16 8 -24 22 -12 24 C-4 24 -2 14 -2 6 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
        <path d="M2 4 C16 8 24 22 12 24 C4 24 2 14 2 6 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
        <ellipse cx="0" cy="6" rx="3.2" ry="12" fill="${P.ink}"/>
        <path d="M-2 -6 L-8 -16 M2 -6 L8 -16" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M10 138 Q28 96 50 108 Q76 96 90 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      <path d="M16 58 Q50 38 84 58 L70 80 L30 80 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.4"/>
      ${peonyBloom(36, 52, 18, P.red)}
      ${peonyBloom(68, 114, 19, P.crimson)}
      ${ttiBand(card.tti || 'cheong', 80, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M6 138 Q26 84 52 94 Q80 84 94 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      <path d="M14 68 Q50 34 86 68 L68 92 L32 92 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.6"/>
      ${peonyBloom(64, 60, 21, P.red)}
      ${peonyBloom(34, 108, 22, P.crimson)}
    `;
  } else {
    s += `
      <path d="M6 138 Q26 86 52 98 Q80 86 94 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      <path d="M14 66 Q50 34 86 66 L68 90 L32 90 Z" fill="${P.darkGreen}" stroke="${P.ink}" stroke-width="2.6"/>
      ${peonyBloom(36, 58, 21, P.red)}
      ${peonyBloom(66, 108, 22, P.crimson)}
    `;
  }
  return s;
}

function pineTuft(cx, cy, s = 1, rot = 0) {
  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
      <path d="M0 10 L-24 -2 L-16 -4 L-22 -14 L-12 -10 L-13 -22 L-5 -14 L0 -26 L5 -14 L13 -22 L12 -10 L22 -14 L16 -4 L24 -2 Z"
        fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M0 8 L-16 -3 M0 8 L-12 -12 M0 8 L-6 -16 M0 8 L0 -19 M0 8 L6 -16 M0 8 L12 -12 M0 8 L16 -3"
        stroke="${P.ink}" stroke-width="1.3" stroke-linecap="round"/>
    </g>
  `;
}

function maplePalm(cx, cy, s = 1, rot = 0, fill = P.red) {
  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
      <path d="M0 14 L-6 8 L-18 12 L-12 2 L-24 -2 L-13 -8 L-18 -18 L-7 -13 L0 -26 L7 -13 L18 -18 L13 -8 L24 -2 L12 2 L18 12 L6 8 Z"
        fill="${fill}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="0" y1="8" x2="0" y2="22" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  `;
}

const ART = {
  1: art1,
  2: art2,
  3: art3,
  4: art4,
  5: art5,
  6: art6,
};
/* ==== END ==== */

/* 껍데기(배지·테두리)가 쓰는 기존 팔레트 이름 호환 */
Object.assign(P, { paper: P.cream, deep: P.crimson, violet: P.purple, goldD: P.gold, goldL: P.yellow });


/* ==== ART LAYER (7~12월) ==== */

// 쌍피(×2) 하단 라벨
function ssangpiBadge() {
  return `
    <g transform="translate(50 123)">
      <rect x="-18" y="-9.5" width="36" height="19" rx="4" fill="${P.red}" stroke="${P.ink}" stroke-width="2.4"/>
      <text x="0" y="4.5" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui,sans-serif" fill="${P.white}">×2</text>
    </g>
  `;
}

// 7월 공용: 홍싸리 줄기 + 잎/꽃 덩어리
function cloverSprig(x, y, s = 1, rot = 0) {
  return `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M0 36 Q-4 14 2 -18" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="-11" cy="18" rx="9" ry="5.5" transform="rotate(-28 -11 18)" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
      <ellipse cx="11" cy="14" rx="9" ry="5.5" transform="rotate(26 11 14)" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      <ellipse cx="-10" cy="-2" rx="9.5" ry="5.5" transform="rotate(-22 -10 -2)" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
      <ellipse cx="10" cy="-6" rx="9" ry="5.5" transform="rotate(24 10 -6)" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
      <circle cx="2" cy="-20" r="6.5" fill="${P.crimson}" stroke="${P.ink}" stroke-width="2.2"/>
    </g>
  `;
}

// 8월 공용: 공산(억새 검은 언덕)
function pampasHill(topY = 82) {
  return `
    <path d="M2.5 ${topY + 26} Q26 ${topY - 6} 52 ${topY} Q78 ${topY + 6} 97.5 ${topY + 24} L97.5 137.5 L2.5 137.5 Z"
      fill="${P.ink}" stroke="${P.ink}" stroke-width="2"/>
  `;
}

// 9월 공용: 국화꽃(큰 방사형 꽃잎)
function mumFlower(cx, cy, r = 18, fill = P.yellow) {
  let petals = '';
  for (let i = 0; i < 8; i++) {
    const deg = i * 45;
    petals += `
      <ellipse cx="0" cy="${R(-r * 0.56)}" rx="${R(r * 0.28)}" ry="${R(r * 0.52)}"
        transform="translate(${cx} ${cy}) rotate(${deg})"
        fill="${fill}" stroke="${P.ink}" stroke-width="2.2"/>
    `;
  }
  return `
    <g>
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="${R(r * 0.34)}" fill="${P.red}" stroke="${P.ink}" stroke-width="2"/>
    </g>
  `;
}

// 10월 공용: 단풍잎(5갈래 굵은 실루엣)
function mapleLeaf(cx, cy, s = 1, rot = 0, fill = P.red) {
  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
      <path d="M0 16 L-5 6 L-18 10 L-12 -2 L-22 -10 L-8 -10 L0 -24 L8 -10 L22 -10 L12 -2 L18 10 L5 6 Z"
        fill="${fill}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="0" y1="6" x2="0" y2="22" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  `;
}

// 11월 공용: 오동나무 큰 잎
function paulowniaLeaf(cx, cy, s = 1, rot = 0, fill = P.ink) {
  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
      <path d="M0 24 C-16 24 -26 10 -22 -4 C-18 -14 -8 -14 -4 -22 C0 -28 0 -28 4 -22 C8 -14 18 -14 22 -4 C26 10 16 24 0 24 Z"
        fill="${fill}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M0 22 L0 -12 M0 8 L-12 -2 M0 8 L12 -2" stroke="${P.yellow}" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  `;
}

// 12월 공용: 버들가지
function willowBranch(x, y, len = 84, flip = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${flip} 1)">
      <path d="M0 0 Q10 ${R(len * 0.45)} 2 ${len}" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-6" cy="18" rx="4" ry="10" transform="rotate(20 -6 18)" fill="${P.green}" stroke="${P.ink}" stroke-width="1.8"/>
      <ellipse cx="9" cy="34" rx="4" ry="10" transform="rotate(-18 9 34)" fill="${P.green}" stroke="${P.ink}" stroke-width="1.8"/>
      <ellipse cx="-5" cy="52" rx="4" ry="10" transform="rotate(18 -5 52)" fill="${P.green}" stroke="${P.ink}" stroke-width="1.8"/>
      <ellipse cx="8" cy="68" rx="4" ry="10" transform="rotate(-16 8 68)" fill="${P.green}" stroke="${P.ink}" stroke-width="1.8"/>
    </g>
  `;
}

/* ==== 7월: 홍싸리 (싸리 + 멧돼지) ==== */
function art7(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    s += `
      ${cloverSprig(24, 48, 0.95, -14)}
      ${cloverSprig(76, 46, 0.95, 16)}
      <!-- 옆모습 멧돼지 -->
      <g transform="translate(48 100)">
        <!-- 등 위 뻣뻣한 털 -->
        <path d="M-24 -12 L-20 -22 L-13 -15 L-7 -24 L0 -16 L7 -23 L13 -14 L18 -18 L20 -10 Z"
          fill="${P.ink}"/>
        <!-- 몸통 + 뾰족한 주둥이 -->
        <path d="M-30 6 C-32 -8 -18 -16 6 -15 C18 -14 26 -8 38 -2 L38 6 L24 10 C18 16 -16 18 -26 14 C-30 12 -30 9 -30 6 Z"
          fill="#4a2e1f" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 귀 -->
        <polygon points="8,-14 14,-24 18,-12" fill="${P.ink}"/>
        <!-- 주둥이 끝 흰 엄니 -->
        <path d="M28 5 Q34 10 38 1" fill="none" stroke="${P.white}" stroke-width="3" stroke-linecap="round"/>
        <!-- 눈 -->
        <circle cx="20" cy="-4" r="2.6" fill="${P.white}"/>
        <circle cx="20.8" cy="-4" r="1.2" fill="${P.ink}"/>
        <!-- 짧은 다리 4개 & 꼬리 -->
        <path d="M-30 4 Q-36 0 -34 -6" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-22 14 L-24 28 M-11 16 L-12 28 M8 15 L8 28 M18 12 L22 28"
          stroke="${P.ink}" stroke-width="4.2" stroke-linecap="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      ${cloverSprig(26, 56, 1.15, -14)}
      ${cloverSprig(74, 54, 1.15, 14)}
      ${cloverSprig(28, 108, 1.1, 10)}
      ${cloverSprig(74, 108, 1.1, -12)}
      ${ttiBand(card.tti || 'cho', 80, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      ${cloverSprig(72, 54, 1.25, 18)}
      ${cloverSprig(30, 74, 1.2, -16)}
      ${cloverSprig(68, 108, 1.25, -12)}
    `;
  } else {
    s += `
      ${cloverSprig(28, 54, 1.25, -18)}
      ${cloverSprig(70, 74, 1.2, 16)}
      ${cloverSprig(34, 108, 1.25, 12)}
    `;
  }
  return s;
}

/* ==== 8월: 공산 (보름달 + 억새 + 기러기) ==== */
function art8(card) {
  if (card.kind === 'gwang') {
    // 붉은 하늘 + 크고 선명한 보름달 + 검은 공산 언덕
    return `
      <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.red}"/>
      <circle cx="46" cy="54" r="25" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
      <circle cx="46" cy="54" r="21" fill="none" stroke="${P.cream}" stroke-width="2"/>
      ${pampasHill(86)}
      ${gwangFrame()}
    `;
  }

  if (card.kind === 'yeol') {
    // 붉은 노을 하늘 + 기러기 3마리 + 검은 공산 언덕
    return `
      <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.red}"/>
      ${pampasHill(94)}
      <!-- 기러기 떼 -->
      <g transform="translate(30 48) scale(0.9)">
        <path d="M-20 4 Q-8 -12 0 0 Q10 -12 22 2 Q10 -2 0 8 Q-10 -2 -20 4 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
      <g transform="translate(68 42) scale(0.85)">
        <path d="M-20 4 Q-8 -12 0 0 Q10 -12 22 2 Q10 -2 0 8 Q-10 -2 -20 4 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
      <g transform="translate(50 72) scale(1.0)">
        <path d="M-20 4 Q-8 -12 0 0 Q10 -12 22 2 Q10 -2 0 8 Q-10 -2 -20 4 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      </g>
    `;
  }

  // 피 (p0 / p1)
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;
  if (card.art === 'p1') {
    s += `
      <rect x="2.5" y="2.5" width="95" height="72" rx="4.5" fill="${P.red}"/>
      ${pampasHill(64)}
      <path d="M24 88 Q36 50 50 38 M52 84 Q66 52 80 42" fill="none" stroke="${P.gold}" stroke-width="3.2" stroke-linecap="round"/>
    `;
  } else {
    s += `
      <rect x="2.5" y="2.5" width="95" height="84" rx="4.5" fill="${P.red}"/>
      ${pampasHill(74)}
      <path d="M74 92 Q62 56 48 42 M44 88 Q32 58 20 48" fill="none" stroke="${P.yellow}" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }
  return s;
}

/* ==== 9월: 국진 (국화 + 술잔) ==== */
function art9(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    // 붉은 국화술잔(수/壽 문양 느낌) + 국화
    s += `
      <path d="M12 138 Q30 96 50 106 Q72 96 88 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      ${mumFlower(28, 108, 17, P.yellow)}
      ${mumFlower(72, 108, 17, P.red)}
      <!-- 술잔 -->
      <g transform="translate(50 56)">
        <ellipse cx="0" cy="0" rx="28" ry="18" fill="${P.red}" stroke="${P.ink}" stroke-width="3"/>
        <ellipse cx="0" cy="-2" rx="21" ry="12" fill="${P.crimson}" stroke="${P.ink}" stroke-width="2"/>
        <path d="M-12 14 L-8 24 L8 24 L12 14 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- 잔 안쪽 금색 문양 -->
        <path d="M-8 -4 L8 -4 M0 -8 L0 4 M-6 2 L6 2" stroke="${P.yellow}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      <path d="M10 138 Q30 98 50 110 Q74 98 90 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      ${mumFlower(30, 50, 18, P.yellow)}
      ${mumFlower(72, 48, 16, P.red)}
      ${mumFlower(68, 114, 18, P.yellow)}
      ${ttiBand(card.tti || 'cheong', 80, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M8 138 Q28 92 54 102 Q78 92 92 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      ${mumFlower(68, 56, 20, P.red)}
      ${mumFlower(32, 86, 19, P.yellow)}
      ${mumFlower(66, 114, 18, P.yellow)}
    `;
  } else {
    s += `
      <path d="M8 138 Q28 92 54 102 Q78 92 92 138 Z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
      ${mumFlower(32, 54, 20, P.yellow)}
      ${mumFlower(70, 84, 19, P.red)}
      ${mumFlower(34, 114, 18, P.red)}
    `;
  }
  return s;
}

/* ==== 10월: 단풍 (단풍잎 + 사슴) ==== */
function art10(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'yeol') {
    s += `
      ${maplePalm(26, 46, 0.95, -16, P.red)}
      ${maplePalm(78, 44, 0.85, 18, P.crimson)}
      <!-- 사슴 -->
      <g transform="translate(50 98)">
        <!-- 가는 다리 4개 -->
        <path d="M-16 10 L-19 34 M-7 12 L-8 34 M10 12 L10 34 M18 10 L21 34"
          stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
        <!-- 몸통 -->
        <path d="M-24 2 C-24 -10 -8 -14 14 -12 C24 -10 26 0 22 10 C18 16 -16 16 -24 2 Z"
          fill="${P.gold}" stroke="${P.ink}" stroke-width="2.6"/>
        <!-- 밝은 점 무늬 -->
        <circle cx="-12" cy="-2" r="2.8" fill="${P.cream}"/>
        <circle cx="-2" cy="-4" r="2.8" fill="${P.cream}"/>
        <circle cx="6" cy="2" r="2.6" fill="${P.cream}"/>
        <!-- 가는 목 + 옆얼굴 머리 -->
        <path d="M12 -10 L14 -32 L20 -32 L20 -8 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M14 -34 L2 -30 L4 -24 L20 -26 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="11" cy="-29" r="1.8" fill="${P.ink}"/>
        <!-- 갈라진 뿔 -->
        <path d="M15 -34 L12 -48 M13 -42 L6 -44 M19 -34 L26 -47 M23 -41 L29 -40"
          stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      ${maplePalm(28, 48, 1.0, -14, P.red)}
      ${maplePalm(74, 50, 0.95, 16, P.crimson)}
      ${maplePalm(28, 114, 0.95, 12, P.crimson)}
      ${maplePalm(74, 114, 1.0, -12, P.red)}
      ${ttiBand(card.tti || 'cheong', 80, -8)}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      <path d="M96 34 Q56 68 12 128" fill="none" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/>
      ${maplePalm(72, 48, 1.1, 20, P.red)}
      ${maplePalm(34, 78, 1.1, -18, P.crimson)}
      ${maplePalm(66, 112, 1.05, 12, P.red)}
    `;
  } else {
    s += `
      <path d="M4 34 Q44 68 88 128" fill="none" stroke="${P.ink}" stroke-width="4.5" stroke-linecap="round"/>
      ${maplePalm(28, 48, 1.1, -20, P.red)}
      ${maplePalm(66, 78, 1.1, 18, P.crimson)}
      ${maplePalm(34, 112, 1.05, -12, P.red)}
    `;
  }
  return s;
}

/* ==== 11월: 오동 (봉황 + 오동잎 + 쌍피) ==== */
function art11(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'gwang') {
    // 봉황 + 하단 오동잎
    s += `
      ${paulowniaLeaf(26, 116, 1.05, -18, P.ink)}
      ${paulowniaLeaf(74, 116, 1.05, 18, P.ink)}
      <!-- 봉황 -->
      <g transform="translate(50 62)">
        <!-- 양 날개 -->
        <path d="M-4 -4 C-24 -26 -42 -16 -38 4 C-34 18 -16 16 -4 8 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.8"/>
        <path d="M4 -4 C24 -26 42 -16 38 4 C34 18 16 16 4 8 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.8"/>
        <!-- 꼬리 깃털 -->
        <path d="M-8 12 L-18 40 L-4 28 L0 44 L4 28 L18 40 L8 12 Z" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- 몸통 & 머리 -->
        <ellipse cx="0" cy="4" rx="11" ry="15" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.8"/>
        <circle cx="0" cy="-16" r="9" fill="${P.yellow}" stroke="${P.ink}" stroke-width="2.6"/>
        <polygon points="-4,-18 -14,-15 -4,-12" fill="${P.red}" stroke="${P.ink}" stroke-width="1.8"/>
        <circle cx="-2" cy="-17" r="2.2" fill="${P.ink}"/>
        <path d="M2 -24 L10 -32 M-2 -24 L-8 -32" stroke="${P.red}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      ${gwangFrame()}
    `;
    return s;
  }

  if (card.kind === 'ssangpi') {
    // 오동잎(붉은 꽃대/잎 강조) + 쌍피 ×2
    s += `
      <path d="M50 34 L50 104" stroke="${P.ink}" stroke-width="4"/>
      <circle cx="50" cy="38" r="8" fill="${P.red}" stroke="${P.ink}" stroke-width="2.2"/>
      <circle cx="38" cy="48" r="7" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
      <circle cx="62" cy="48" r="7" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
      ${paulowniaLeaf(30, 86, 1.05, -20, P.ink)}
      ${paulowniaLeaf(70, 86, 1.05, 20, P.ink)}
      ${ssangpiBadge()}
    `;
    return s;
  }

  if (card.art === 'p1') {
    s += `
      ${paulowniaLeaf(68, 56, 1.15, 16, P.ink)}
      ${paulowniaLeaf(34, 104, 1.25, -16, P.ink)}
      <circle cx="28" cy="46" r="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
      <circle cx="42" cy="40" r="7" fill="${P.red}" stroke="${P.ink}" stroke-width="2.2"/>
    `;
  } else {
    s += `
      ${paulowniaLeaf(32, 56, 1.15, -16, P.ink)}
      ${paulowniaLeaf(66, 104, 1.25, 16, P.ink)}
      <circle cx="72" cy="46" r="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
      <circle cx="58" cy="40" r="7" fill="${P.red}" stroke="${P.ink}" stroke-width="2.2"/>
    `;
  }
  return s;
}

/* ==== 12월: 비 (비광 우산 쓴 사람 + 제비 + 비띠 + 개구리 쌍피) ==== */
function art12(card) {
  let s = `<rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="${P.cream}"/>`;

  if (card.kind === 'gwang') {
    s += `
      <path d="M18 32 L12 64 M34 28 L28 56 M76 30 L70 62 M88 46 L82 78"
        stroke="${P.bi}" stroke-width="2.2" stroke-linecap="round"/>
      ${willowBranch(82, 26, 86, -1)}
      <g transform="translate(44 82)">
        <path d="M-28 -14 Q0 -38 28 -14 Z" fill="${P.red}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M-14 -14 Q0 -32 14 -14" fill="none" stroke="${P.white}" stroke-width="2.2"/>
        <line x1="0" y1="-14" x2="0" y2="12" stroke="${P.ink}" stroke-width="2.8"/>
        <circle cx="0" cy="-4" r="6.5" fill="${P.white}" stroke="${P.ink}" stroke-width="2.4"/>
        <path d="M-16 42 L-10 4 L10 4 L16 42 Z" fill="${P.navy}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M-10 14 L10 14" stroke="${P.yellow}" stroke-width="3"/>
        <rect x="-12" y="42" width="9" height="6" fill="${P.ink}"/>
        <rect x="3" y="42" width="9" height="6" fill="${P.ink}"/>
      </g>
      ${gwangFrame()}
    `;
    return s;
  }

  if (card.kind === 'yeol') {
    s += `
      ${willowBranch(20, 26, 92, 1)}
      ${willowBranch(82, 26, 88, -1)}
      <!-- 제비 (삼각 날개 + 깊게 갈라진 V 제비꼬리) -->
      <g transform="translate(50 78) rotate(-14)">
        <!-- 위/아래 삼각 날개 -->
        <polygon points="-4,-2 8,-34 16,-4" fill="${P.ink}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="-2,4 16,28 18,2" fill="${P.ink}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
        <!-- 몸통 & 흰 배 -->
        <ellipse cx="-6" cy="0" rx="16" ry="7" fill="${P.ink}"/>
        <path d="M-14 2 Q-4 7 6 2 Q-4 4 -14 2 Z" fill="${P.white}"/>
        <!-- 붉은 턱 & 부리 -->
        <circle cx="-18" cy="-1" r="3" fill="${P.red}"/>
        <polygon points="-21,-2 -32,-1 -21,2" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.4"/>
        <!-- 깊게 갈라진 V 제비꼬리 -->
        <polygon points="8,-2 34,-12 18,2 32,14 8,4" fill="${P.ink}" stroke="${P.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
    `;
    return s;
  }

  if (card.kind === 'tti') {
    s += `
      ${willowBranch(24, 26, 98, 1)}
      ${willowBranch(54, 26, 94, -1)}
      ${willowBranch(80, 26, 98, -1)}
      ${ttiBand(card.tti || 'bi', 82, -8)}
    `;
    return s;
  }

  s += `
    <path d="M20 30 L14 62 M40 28 L34 60 M64 28 L58 60 M82 32 L76 64"
      stroke="${P.bi}" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(50 82)">
      <ellipse cx="0" cy="4" rx="22" ry="15" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8"/>
      <ellipse cx="0" cy="8" rx="13" ry="8" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1.8"/>
      <circle cx="-10" cy="-10" r="6" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      <circle cx="10" cy="-10" r="6" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
      <circle cx="-10" cy="-10" r="2.4" fill="${P.ink}"/>
      <circle cx="10" cy="-10" r="2.4" fill="${P.ink}"/>
      <path d="M-20 12 L-28 20 M20 12 L28 20" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    ${ssangpiBadge()}
  `;
  return s;
}

Object.assign(ART, {
  7: art7,
  8: art8,
  9: art9,
  10: art10,
  11: art11,
  12: art12,
});
/* ==== END ==== */


/* 보너스피(48장 외) — 껍데기용 자체 도안 */
function bonusArt() {
  return `<g>
    <rect x="2.5" y="2.5" width="95" height="135" rx="4.5" fill="#f1ebf7"/>
    ${[[-15, -14], [15, -14], [-15, 14], [15, 14]].map(([dx, dy]) => `<circle cx="${50 + dx}" cy="${70 + dy}" r="13" fill="#df6b87" stroke="#1a1512" stroke-width="2.4"/>`).join('')}
    <circle cx="50" cy="70" r="17" fill="#e8b324" stroke="#1a1512" stroke-width="2.8"/>
    <text x="50" y="77" font-size="19" font-weight="800" fill="#8a1220" text-anchor="middle" font-family="system-ui,sans-serif">2</text>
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
