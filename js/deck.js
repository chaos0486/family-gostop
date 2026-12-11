/* 화투 48장 — 실제 한국 화투 그림(SVG) 사용
   2026-12-12: 코드로 그린 도형 대신 위키미디어 공용 'Category:SVG Hwatu'의 48장 SVG로 교체.
   그림 출처: Wikimedia Commons, CC BY-SA 4.0 (저자 Spencĉjo, Marcus Richert / Louie Mantia, Jr. 원안)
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

/* ══ 실제 화투 그림 ═══════════════════════════════════════════
   assets/cards/{카드id}.svg — 위키미디어 공용 SVG Hwatu 48장.
   카드 박스는 그림과 같은 비율(103.2 : 168.2 ≈ 100 : 163)로 두고 꽉 채운다.
*/
const P = {
  ink: '#1a1512',
  red: '#ef1d1e',
  crimson: '#8a1220',
  gold: '#c9a227',
  yellow: '#e8b324',
  violet: '#6b3f8f',
  cream: '#f2ecdd',
  white: '#fffef9',
};

const R = (n) => Math.round(n * 10) / 10;

/* 그림 경로는 deck.js 위치 기준 절대 주소 — index.html에서도 test/에서도 같은 파일을 가리킨다.
   주소 뒤 ?v= 는 이 모듈이 불릴 때의 버전을 그대로 붙여, 패 그림을 바꿔도 예전 그림이 남지 않게 한다. */
const ART_SRC = new URL(import.meta.url);
const ART_BASE = new URL('../assets/cards/', ART_SRC);
const ART_VER = ART_SRC.searchParams.get('v') || '';
export function cardArtURL(card) {
  const u = new URL(`${card.id}.svg`, ART_BASE);
  if (ART_VER) u.search = `?v=${encodeURIComponent(ART_VER)}`;
  return u.href;
}

/* 보너스피(48장 외) — 실제 패의 빨간 테두리·한자 톤에 맞춘 자체 도안 */
function bonusArt() {
  const petal = (cx, cy, r) => `
    <circle cx="${cx}" cy="${cy}" r="${R(r)}" fill="#ef8fa0" stroke="${P.ink}" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${cy}" r="${R(r * 0.34)}" fill="${P.yellow}" stroke="${P.ink}" stroke-width="1"/>`;
  return `<svg class="ct" viewBox="0 0 100 163" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="0.8" y="0.8" width="98.4" height="161.4" rx="7" fill="${P.red}"/>
    <rect x="9" y="9" width="82" height="145" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="1.6"/>
    ${petal(22, 24, 7)}${petal(78, 24, 7)}${petal(22, 139, 7)}${petal(78, 139, 7)}
    <circle cx="50" cy="72" r="25" fill="none" stroke="${P.red}" stroke-width="3.4"/>
    <text x="50" y="84" font-size="30" font-weight="800" fill="${P.crimson}" text-anchor="middle"
          font-family="system-ui,-apple-system,'Noto Sans KR',sans-serif">보</text>
    <text x="50" y="112" font-size="13" font-weight="800" fill="${P.ink}" text-anchor="middle"
          font-family="system-ui,-apple-system,'Noto Sans KR',sans-serif">피 2장</text>
  </svg>`;
}

/* 그림만 (미니 패·먹은 패·확대 보기에 사용) */
export function cardArt(card) {
  if (card.kind === 'bonus') return bonusArt();
  return `<img class="ct" src="${cardArtURL(card)}" alt="" draggable="false" decoding="async">`;
}

/* 월 배지: 왼쪽 위 작은 칩 */
function monthBadge(card) {
  const isBonus = card.kind === 'bonus';
  const txt = isBonus ? '보' : String(card.month);
  const fs = txt.length > 1 ? 10.6 : 13;
  return `<g>
    <rect x="4" y="4" width="18" height="18" rx="4" fill="${isBonus ? P.violet : P.ink}" opacity=".88"/>
    <text x="13" y="${isBonus ? 16.4 : 16.8}" font-size="${isBonus ? 9.5 : fs}" font-weight="800" fill="#fff"
          text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">${txt}</text>
  </g>`;
}

/* 종류 배지: 오른쪽 위 작은 칩 (광 / 열끗 / 홍단 / 청단 / 초단 / 비띠 / 피 / 쌍피) */
const TYPE_STYLE = {
  gwang: { text: '광', bg: P.red, fg: '#fff' },
  yeol: { text: '열끗', bg: P.crimson, fg: '#fff' },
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
    <rect x="${R(x)}" y="5" width="${R(w)}" height="14.5" rx="3" fill="${st.bg}" stroke="${P.ink}" stroke-width=".7" opacity=".9"/>
    <text x="${R(x + w / 2)}" y="15.6" font-size="9.2" font-weight="800" fill="${st.fg}"
          text-anchor="middle" font-family="system-ui,-apple-system,sans-serif">${st.text}</text>
  </g>`;
}

/* 큰 카드: 실제 그림 + 월·종류 배지 겹치기
   배지 SVG는 그림과 같은 비율(100:163)의 좌표계라 확대/축소해도 모양이 유지된다. */
export function cardSVG(card) {
  return `${cardArt(card)}<svg class="bd" viewBox="0 0 100 163" preserveAspectRatio="none" aria-hidden="true">${monthBadge(card)}${typeBadge(card)}</svg>`;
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
