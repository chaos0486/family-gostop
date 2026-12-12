/* 판 애니메이션 · 타격감 모듈 (Web Animations API + CSS, 외부 의존성 없음) */

const REDUCED = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LOUD_META = {
  jjok: { text: '쪽!', sub: '피 1장 뺏기', bg: 'linear-gradient(135deg,#e04335,#a81c14)', color: '#fff', border: '#ffd573' },
  ddadak: { text: '따닥!', sub: '4장 싹쓸이', bg: 'linear-gradient(135deg,#f3c63f,#c9860a)', color: '#1c1404', border: '#fff6cc' },
  ppeok: { text: '뻑!', sub: '바닥에 묻힘', bg: 'linear-gradient(135deg,#2c2a26,#141311)', color: '#f3c63f', border: '#f3c63f' },
  go: { text: '고!', sub: '점수 배수 상승', bg: 'linear-gradient(135deg,#d92b24,#8c120d)', color: '#fff', border: '#ff9d94' },
  gostop: { text: '스톱!', sub: '이번 판 승리', bg: 'linear-gradient(135deg,#f5d04c,#b87d08)', color: '#1b1404', border: '#fff' },
};

const getLayer = (custom) => custom || document.getElementById('animLayer');

/* 레이어 기준 상대 좌표로 변환 */
function toLocal(rect, base) {
  if (!rect || !base) return null;
  return {
    x: rect.left - base.left,
    y: rect.top - base.top,
    w: rect.width,
    h: rect.height,
  };
}

/* 각 좌석의 먹은 패 총 장수 집계 (누가 먹었는지 판별용) */
function countPiles() {
  const counts = new Map();
  document.querySelectorAll('.pile-strip[data-seat]').forEach((el) => {
    const seat = Number(el.dataset.seat);
    counts.set(seat, el.querySelectorAll('.mini').length);
  });
  return counts;
}

/* ── 1. 렌더 직전 상태 스냅샷 ───────────────────────────── */
export function snapshot(layer) {
  const elLayer = getLayer(layer);
  const floor = new Map();
  const hand = new Map();
  const piles = new Map();

  document.querySelectorAll('#floor .floor-card').forEach((el) => {
    const id = el.dataset.id;
    if (id) floor.set(id, { rect: el.getBoundingClientRect(), html: el.innerHTML });
  });

  document.querySelectorAll('#hand .card').forEach((el) => {
    const id = el.dataset.id;
    if (id) hand.set(id, { rect: el.getBoundingClientRect(), html: el.innerHTML });
  });

  const deckEl = document.querySelector('#deckBox .red-deck') || document.getElementById('deckBox');
  const deck = deckEl ? deckEl.getBoundingClientRect() : null;

  document.querySelectorAll('.pile-strip[data-seat]').forEach((el) => {
    const seat = Number(el.dataset.seat);
    piles.set(seat, el.getBoundingClientRect());
  });

  /* 상대 좌석 출발점 보조 기록 */
  const seats = new Map();
  document.querySelectorAll('.opp[data-seat]').forEach((el) => {
    seats.set(Number(el.dataset.seat), el.getBoundingClientRect());
  });

  return {
    layer: elLayer,
    floor,
    hand,
    deck,
    piles,
    seats,
    pileCounts: countPiles(),
  };
}

/* ── 2. 해당 좌석 먹은 패 금색 반짝임 ─────────────────────── */
export function pulse(seat) {
  const strip =
    document.querySelector(`.pile-strip[data-seat="${seat}"]`) ||
    (seat === 0 ? document.querySelector('.pile-strip.mine') : null);
  if (!strip) return;

  strip.classList.remove('grew');
  void strip.offsetWidth;
  strip.classList.add('grew');
  setTimeout(() => strip.classList.remove('grew'), 900);

  if (REDUCED() || !strip.animate) return;
  strip.animate(
    [
      { boxShadow: '0 0 0 0 rgba(243,198,63,0)', transform: 'scale(1)' },
      { boxShadow: '0 0 0 4px rgba(243,198,63,.85), 0 0 18px rgba(243,198,63,.65)', transform: 'scale(1.02)' },
      { boxShadow: '0 0 0 0 rgba(243,198,63,0)', transform: 'scale(1)' },
    ],
    { duration: 420, easing: 'ease-out' }
  );
}

/* ── 3. 화면 중앙 큰 이벤트 강조 ────────────────────────── */
export function loud(kind) {
  const meta = LOUD_META[kind];
  const layer = getLayer();
  if (!meta || !layer) return Promise.resolve();

  const badge = document.createElement('div');
  Object.assign(badge.style, {
    position: 'absolute',
    left: '50%',
    top: '44%',
    transform: 'translate(-50%, -50%) scale(0.7)',
    padding: '12px 26px',
    borderRadius: '18px',
    background: meta.bg,
    color: meta.color,
    border: `2.5px solid ${meta.border}`,
    boxShadow: '0 10px 28px rgba(0,0,0,.55), 0 0 24px rgba(243,198,63,.45)',
    textAlign: 'center',
    zIndex: '35',
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
  });

  badge.innerHTML = `<div style="font-size:32px;font-weight:900;line-height:1.05;letter-spacing:-0.5px">${meta.text}</div>` +
    `<div style="font-size:13px;font-weight:800;opacity:.92;margin-top:3px">${meta.sub}</div>`;

  layer.appendChild(badge);

  if (REDUCED() || !badge.animate) {
    setTimeout(() => badge.remove(), 350);
    return Promise.resolve();
  }

  const anim = badge.animate(
    [
      { opacity: 0, transform: 'translate(-50%, -50%) scale(0.55)' },
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1.12)', offset: 0.24 },
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.42 },
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.78 },
      { opacity: 0, transform: 'translate(-50%, -58%) scale(0.94)' },
    ],
    { duration: 480, easing: 'cubic-bezier(.2,.85,.3,1)', fill: 'forwards' }
  );

  return anim.finished.catch(() => {}).finally(() => badge.remove());
}

/* ── 유령 카드 생성 헬퍼 ────────────────────────────────── */
function createGhost(html, rect) {
  const el = document.createElement('div');
  el.className = 'card';
  el.innerHTML = html;
  Object.assign(el.style, {
    position: 'absolute',
    left: `${rect.x}px`,
    top: `${rect.y}px`,
    width: `${rect.w}px`,
    height: `${rect.h}px`,
    margin: '0',
    zIndex: '20',
    pointerEvents: 'none',
    willChange: 'transform, opacity',
  });
  return el;
}

/* 1) 손패/상대 → 바닥 착지 애니메이션 (0.22s ease-out + 착지 바운스) */
function animatePlayToFloor(layer, fromRect, toRect, targetEl, delay = 0) {
  const ghost = createGhost(targetEl.innerHTML, toRect);
  layer.appendChild(ghost);
  targetEl.style.opacity = '0';

  const dx = fromRect.x + fromRect.w / 2 - (toRect.x + toRect.w / 2);
  const dy = fromRect.y + fromRect.h / 2 - (toRect.y + toRect.h / 2);
  const sx = Math.max(0.45, fromRect.w / Math.max(1, toRect.w));
  const sy = Math.max(0.45, fromRect.h / Math.max(1, toRect.h));

  const anim = ghost.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0.92 },
      { transform: 'translate(0, 0) scale(1.07)', opacity: 1, offset: 0.78 },
      { transform: 'translate(0, 0) scale(0.97)', opacity: 1, offset: 0.91 },
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    ],
    { duration: 220, delay, easing: 'ease-out', fill: 'forwards' }
  );

  return anim.finished
    .catch(() => {})
    .finally(() => {
      targetEl.style.opacity = '';
      ghost.remove();
    });
}

/* 2) 덱 → 3D 뒤집기(rotateY 180도, 뒷면→앞면 0.32s) + 바닥 착지 흔들림 */
function animateDeckFlip(layer, deckRect, toRect, targetEl, delay = 0) {
  const wrap = document.createElement('div');
  Object.assign(wrap.style, {
    position: 'absolute',
    left: `${toRect.x}px`,
    top: `${toRect.y}px`,
    width: `${toRect.w}px`,
    height: `${toRect.h}px`,
    perspective: '700px',
    zIndex: '22',
    pointerEvents: 'none',
    willChange: 'transform',
  });

  const inner = document.createElement('div');
  Object.assign(inner.style, {
    position: 'relative',
    width: '100%',
    height: '100%',
    transformStyle: 'preserve-3d',
  });

  /* 앞면 (초기 180도 뒤집혀 숨김) */
  const front = document.createElement('div');
  front.className = 'card';
  front.innerHTML = targetEl.innerHTML;
  Object.assign(front.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    transform: 'rotateY(180deg)',
  });

  /* 빨간 CSS 뒷면 */
  const back = document.createElement('div');
  back.className = 'red-back';
  Object.assign(back.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    borderRadius: '6px',
    backfaceVisibility: 'hidden',
  });

  inner.appendChild(back);
  inner.appendChild(front);
  wrap.appendChild(inner);
  layer.appendChild(wrap);
  targetEl.style.opacity = '0';

  const dx = deckRect.x + deckRect.w / 2 - (toRect.x + toRect.w / 2);
  const dy = deckRect.y + deckRect.h / 2 - (toRect.y + toRect.h / 2);
  const sx = Math.max(0.45, deckRect.w / Math.max(1, toRect.w));
  const sy = Math.max(0.45, deckRect.h / Math.max(1, toRect.h));

  const moveAnim = wrap.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
      { transform: 'translate(0, -4px) scale(1.08)', offset: 0.72 },
      { transform: 'translate(0, 0) scale(1) rotate(-2.5deg)', offset: 0.86 },
      { transform: 'translate(0, 0) scale(1) rotate(1.5deg)', offset: 0.94 },
      { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
    ],
    { duration: 320, delay, easing: 'cubic-bezier(.22,.85,.32,1)', fill: 'forwards' }
  );

  const flipAnim = inner.animate(
    [
      { transform: 'rotateY(0deg)' },
      { transform: 'rotateY(180deg)' },
    ],
    { duration: 260, delay, easing: 'ease-in-out', fill: 'forwards' }
  );

  return Promise.all([moveAnim.finished, flipAnim.finished])
    .catch(() => {})
    .finally(() => {
      targetEl.style.opacity = '';
      wrap.remove();
    });
}

/* 3) 먹기: 바닥 카드가 먹은 사람의 먹은 패 영역으로 날아가 사라짐 */
function animateCapture(layer, cardData, pileRect, delay = 0) {
  const ghost = createGhost(cardData.html, cardData.from);
  layer.appendChild(ghost);

  const dx = pileRect.x + pileRect.w * 0.5 - (cardData.from.x + cardData.from.w * 0.5);
  const dy = pileRect.y + pileRect.h * 0.5 - (cardData.from.y + cardData.from.h * 0.5);

  const anim = ghost.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 10}px) scale(0.82)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.32)`, opacity: 0 },
    ],
    { duration: 240, delay, easing: 'cubic-bezier(.35,.05,.75,.4)', fill: 'forwards' }
  );

  return anim.finished.catch(() => {}).finally(() => ghost.remove());
}

/* ── 4. 렌더 직후 차이 계산 및 전체 애니메이션 실행 ────────── */
export function play({ before, mySeat } = {}) {
  if (!before || REDUCED()) return Promise.resolve();

  const layer = getLayer(before.layer);
  if (!layer) return Promise.resolve();

  const base = layer.getBoundingClientRect();
  if (!base.width || !base.height) return Promise.resolve();

  /* 현재 DOM 수집 */
  const afterFloor = new Map();
  document.querySelectorAll('#floor .floor-card').forEach((el) => {
    const id = el.dataset.id;
    if (id) afterFloor.set(id, { el, rect: toLocal(el.getBoundingClientRect(), base) });
  });

  const deckLocal = toLocal(before.deck, base);

  /* ① 바닥에 새로 생긴 카드 분류 (손패에서 온 패 vs 덱에서 뒤집힌 패) */
  const fromHand = [];
  const fromDeck = [];

  afterFloor.forEach((info, id) => {
    if (before.floor.has(id) || !info.rect) return;
    if (before.hand.has(id)) {
      const h = before.hand.get(id);
      fromHand.push({ id, from: toLocal(h.rect, base), to: info.rect, el: info.el });
    } else {
      fromDeck.push({ id, to: info.rect, el: info.el });
    }
  });

  /* ② 바닥에서 사라진 카드 수집 */
  const vanished = [];
  before.floor.forEach((info, id) => {
    if (!afterFloor.has(id)) {
      const localFrom = toLocal(info.rect, base);
      if (localFrom) vanished.push({ id, from: localFrom, html: info.html });
    }
  });

  /* 먹은 사람 좌석 판별: 먹은 패 장수가 늘어난 좌석 우선, 없으면 내 좌석 */
  let winnerSeat = null;
  let maxGain = 0;
  const afterCounts = countPiles();
  afterCounts.forEach((cnt, seat) => {
    const prev = before.pileCounts.get(seat) || 0;
    const gain = cnt - prev;
    if (gain > maxGain) {
      maxGain = gain;
      winnerSeat = seat;
    }
  });
  if (winnerSeat === null && vanished.length) {
    winnerSeat = typeof mySeat === 'number' ? mySeat : 0;
  }

  /* 상대가 낸 패인데 바닥에 새로 깔린 경우(fromHand가 비었고 fromDeck이 2장 이상이면 첫 장을 상대 좌석에서 출발) */
  if (!fromHand.length && fromDeck.length >= 2 && before.seats.size) {
    const firstOppSeat = [...before.seats.keys()][0];
    const oppRect = toLocal(before.seats.get(firstOppSeat), base);
    if (oppRect) {
      const first = fromDeck.shift();
      fromHand.push({ id: first.id, from: oppRect, to: first.to, el: first.el });
    }
  }

  const tasks = [];

  /* 패 내기 실행 (0 ~ 220ms) */
  fromHand.forEach((item, idx) => {
    if (!item.from) return;
    tasks.push(animatePlayToFloor(layer, item.from, item.to, item.el, idx * 25));
  });

  /* 덱 뒤집기 실행 (패 내기 직후 살짝 겹쳐 80ms ~ 400ms) */
  const deckDelay = fromHand.length ? 90 : 0;
  fromDeck.forEach((item, idx) => {
    if (!deckLocal) return;
    tasks.push(animateDeckFlip(layer, deckLocal, item.to, item.el, deckDelay + idx * 35));
  });

  /* 먹기 실행 (바닥 착지 직후 160ms ~ 440ms 내 완료) */
  if (vanished.length && winnerSeat !== null) {
    const targetStrip =
      document.querySelector(`.pile-strip[data-seat="${winnerSeat}"]`) ||
      (winnerSeat === mySeat ? document.querySelector('.pile-strip.mine') : null);
    const livePileRect = targetStrip
      ? toLocal(targetStrip.getBoundingClientRect(), base)
      : toLocal(before.piles.get(winnerSeat), base);

    if (livePileRect) {
      const capDelay = fromHand.length || fromDeck.length ? 160 : 20;
      const capTasks = vanished.map((v, idx) =>
        animateCapture(layer, v, livePileRect, capDelay + Math.min(idx * 22, 66))
      );
      tasks.push(
        Promise.all(capTasks).then(() => {
          pulse(winnerSeat);
        })
      );
    }
  }

  if (!tasks.length) return Promise.resolve();
  return Promise.all(tasks).then(() => {});
}