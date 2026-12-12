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

/* ── 2026-12-13 9차 어르신 맞춤 템포 ──────────────────────────────
   “누가 어디서 무슨 패를 내는지”가 눈에 남도록 단계마다 "보이는 시간"을 크게 늘렸다(약 1.8배).
   ① 낸 패: 제 자리에서 살짝 떠서 0.45초 보임 → 0.6초에 걸쳐 바닥으로 → 착지 후 0.5초 정지
   ② 덱 패: 덱 자리에서 1.8배로 커지며 천천히 뒤집힘 → 0.75초 정지 → 제 칸으로 내려앉기
   ③ 먹은 패: 0.6초에 걸쳐 천천히 제 칸으로 */
const T = {
  play: 620,        // 바닥으로 이동
  playLift: 430,    // 제 자리에서 보이는 시간
  playStagger: 120,
  playHold: 520,    // 착지 후 정지
  flipGrow: 300,    // 덱에서 크게 떠오르기
  flipTurn: 600,    // 뒤집히는 시간
  flipHold: 760,    // 뒤집힌 그림을 또렷이 보는 시간
  flipSettle: 340,  // 제 칸으로 내려앉기
  flipStagger: 140,
  cap: 620,         // 먹은 패가 제 칸으로 날아가는 시간
  capStagger: 110,
  capHold: 240,     // 다 먹은 뒤 다음 차례로 넘어가기 전 여운
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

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
  const oppHands = new Map();
  document.querySelectorAll('.opp[data-seat]').forEach((el) => {
    const seat = Number(el.dataset.seat);
    seats.set(seat, el.getBoundingClientRect());
    const b = el.querySelector('.opp-hand b');
    oppHands.set(seat, Number(b && b.textContent) || 0);
  });

  return {
    layer: elLayer,
    floor,
    hand,
    deck,
    piles,
    seats,
    oppHands,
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
    { duration: 700, easing: 'ease-out' }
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
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.86 },
      { opacity: 0, transform: 'translate(-50%, -58%) scale(0.94)' },
    ],
    { duration: 900, easing: 'cubic-bezier(.2,.85,.3,1)', fill: 'forwards' }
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

/* 1) 손패/상대 → 바닥: 제 자리에서 살짝 떠서(0.45초) 또렷이 보인 뒤 바닥으로 */
function animatePlayToFloor(layer, fromRect, toRect, targetEl, delay = 0, htmlOverride = null) {
  const ghost = createGhost(htmlOverride || targetEl.innerHTML, toRect);
  layer.appendChild(ghost);
  if (targetEl) targetEl.style.opacity = '0';

  const dx = fromRect.x + fromRect.w / 2 - (toRect.x + toRect.w / 2);
  const dy = fromRect.y + fromRect.h / 2 - (toRect.y + toRect.h / 2);
  const sx = Math.max(0.45, fromRect.w / Math.max(1, toRect.w));
  const sy = Math.max(0.45, fromRect.h / Math.max(1, toRect.h));
  /* 제 자리에서 조금 커져(1.12배) 금색 빛을 두르고 잠깐 멈춰 있다가 날아간다 */
  const at = `translate(${dx}px, ${dy}px) scale(${(sx * 1.12).toFixed(3)}, ${(sy * 1.12).toFixed(3)})`;

  const anim = ghost.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0, boxShadow: '0 0 0 0 rgba(243,198,63,0)' },
      { transform: at, opacity: 1, boxShadow: '0 0 0 3px rgba(243,198,63,.9), 0 0 18px rgba(243,198,63,.6)', offset: 0.08 },
      { transform: at, opacity: 1, boxShadow: '0 0 0 3px rgba(243,198,63,.9), 0 0 18px rgba(243,198,63,.6)', offset: 0.45 },
      { transform: 'translate(0, -8px) scale(1.1)', opacity: 1, boxShadow: '0 0 0 2px rgba(243,198,63,.7)', offset: 0.72 },
      { transform: 'translate(0, 0) scale(1.05)', opacity: 1, offset: 0.94 },
      { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 1 },
    ],
    { duration: T.playLift + T.play, delay, easing: 'ease-in-out', fill: 'forwards' }
  );

  return anim.finished
    .catch(() => {})
    .finally(() => {
      if (targetEl) {
        targetEl.style.opacity = '';
        targetEl.classList.add('just-landed');
        setTimeout(() => targetEl.classList.remove('just-landed'), 700);
      }
      ghost.remove();
    });
}

/* 2) 덱 → 판 가운데에서 크게 떠올라(1.8배) 천천히 뒤집히고, 0.75초 보여 준 뒤 제 칸으로 내려앉기 */
async function animateDeckFlip(layer, deckRect, toRect, targetEl, delay = 0) {
  if (delay) await wait(delay);

  /* 크기: 바닥 패보다 1.8배 크게 — 판 밖으로 넘치지 않을 만큼만 */
  const layerRect = layer.getBoundingClientRect();
  const kMax = Math.min(1.85, (layerRect.height * 0.94) / Math.max(1, toRect.h));
  const k = Math.max(1.15, kMax);
  const bigW = toRect.w * k;
  const bigH = toRect.h * k;
  const cx = deckRect.x + deckRect.w / 2; /* 덱 한가운데 = 판 정중앙 */
  const cy = deckRect.y + deckRect.h / 2;

  const wrap = document.createElement('div');
  Object.assign(wrap.style, {
    position: 'absolute',
    left: `${cx - bigW / 2}px`,
    top: `${cy - bigH / 2}px`,
    width: `${bigW}px`,
    height: `${bigH}px`,
    perspective: '900px',
    zIndex: '23',
    pointerEvents: 'none',
    willChange: 'transform',
    filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.55))',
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

  const s0 = Math.max(0.2, deckRect.w / Math.max(1, bigW));

  /* ① 덱 자리에서 크게 떠오르기 */
  const grow = wrap.animate(
    [
      { transform: `scale(${s0.toFixed(3)})`, opacity: 0.9 },
      { transform: 'scale(1.05)', opacity: 1, offset: 0.8 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    { duration: T.flipGrow, easing: 'cubic-bezier(.2,.85,.3,1)', fill: 'forwards' }
  );
  await grow.finished.catch(() => {});

  /* ② 천천히 뒤집기 */
  const flip = inner.animate(
    [
      { transform: 'rotateY(0deg)' },
      { transform: 'rotateY(180deg)' },
    ],
    { duration: T.flipTurn, easing: 'cubic-bezier(.42,0,.35,1)', fill: 'forwards' }
  );
  await flip.finished.catch(() => {});

  /* ③ 뒤집힌 그림을 또렷이 보는 시간 */
  await wait(T.flipHold);

  /* ④ 제 바닥 칸으로 내려앉기 */
  const tx = toRect.x + toRect.w / 2 - cx;
  const ty = toRect.y + toRect.h / 2 - cy;
  const settle = wrap.animate(
    [
      { transform: 'translate(0, 0) scale(1)' },
      { transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${(1 / k).toFixed(3)})` },
    ],
    { duration: T.flipSettle, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' }
  );
  await settle.finished.catch(() => {});

  targetEl.style.opacity = '';
  targetEl.classList.add('just-landed');
  setTimeout(() => targetEl.classList.remove('just-landed'), 700);
  wrap.remove();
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
    { duration: T.cap, delay, easing: 'cubic-bezier(.35,.05,.75,.4)', fill: 'forwards' }
  );

  return anim.finished.catch(() => {}).finally(() => ghost.remove());
}

/* ── 4. 렌더 직후 차이 계산 및 전체 애니메이션 실행 ──────────
   2026-12-13: 단계마다 끝날 때까지 기다린다 (어르신이 흐름을 놓치지 않게)
   ① 손패·상대 → 바닥 (착지 후 멈춤) → ② 덱 뒤집기 (그림 확인) → ③ 먹은 패가 제 칸으로 */
export async function play({ before, mySeat } = {}) {
  if (!before || REDUCED()) return;

  const layer = getLayer(before.layer);
  if (!layer) return;

  const base = layer.getBoundingClientRect();
  if (!base.width || !base.height) return;

  /* 현재 DOM 수집 */
  const afterFloor = new Map();
  document.querySelectorAll('#floor .floor-card').forEach((el) => {
    const id = el.dataset.id;
    if (id) afterFloor.set(id, { el, rect: toLocal(el.getBoundingClientRect(), base) });
  });
  const afterHandIds = new Set(
    [...document.querySelectorAll('#hand .card')].map((el) => el.dataset.id)
  );

  const deckLocal = toLocal(before.deck, base);

  /* ① 바닥에 새로 생긴 카드 분류 (손패에서 온 패 vs 덱에서 뒤집힌 패) */
  const fromHand = [];
  const fromDeck = [];
  afterFloor.forEach((info, id) => {
    if (before.floor.has(id) || !info.rect) return;
    if (before.hand.has(id)) {
      fromHand.push({ id, from: toLocal(before.hand.get(id).rect, base), to: info.rect, el: info.el });
    } else {
      fromDeck.push({ id, to: info.rect, el: info.el });
    }
  });

  /* ② 바닥에서 사라진 카드 (먹힌 패) */
  const vanished = [];
  before.floor.forEach((info, id) => {
    if (!afterFloor.has(id)) {
      const localFrom = toLocal(info.rect, base);
      if (localFrom) vanished.push({ id, from: localFrom, html: info.html });
    }
  });

  /* ③ 손에서 사라졌는데 바닥에도 없는 패 = 짝을 만나 바로 먹힌 패 */
  const handGone = [];
  before.hand.forEach((info, id) => {
    if (afterHandIds.has(id)) return;
    handGone.push({ id, html: info.html, from: toLocal(info.rect, base) });
  });
  const capturedFromHand = handGone.filter((h) => !afterFloor.has(h.id) && h.from);

  /* ④ 상대가 낸 패: 상대 손패 수가 줄었으면 그 자리에서 출발시킨다 */
  let oppPlayFrom = null;
  if (before.oppHands && before.oppHands.size) {
    document.querySelectorAll('.opp[data-seat]').forEach((el) => {
      if (oppPlayFrom) return;
      const seat = Number(el.dataset.seat);
      const b = el.querySelector('.opp-hand b');
      const now = Number(b && b.textContent) || 0;
      const prev = before.oppHands.get(seat);
      if (typeof prev === 'number' && now < prev) {
        oppPlayFrom = toLocal(before.seats.get(seat), base);
      }
    });
  }

  /* ⑤ 먹은 사람 좌석 판별: 먹은 패 장수가 늘어난 좌석 우선, 없으면 내 좌석 */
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

  /* ── ① 낸 패가 바닥으로 ── */
  const handFly = fromHand.filter((h) => h.from);

  /* 상대가 낸 패가 바닥에 깔렸을 때: 새로 생긴 두 장 중 한 장을 상대 자리에서 출발시킨다
     (한 장만 새로 생겼다면 덱 패가 짝을 만나 바로 먹힌 경우라 건드리지 않는다) */
  if (!handFly.length && oppPlayFrom && fromDeck.length >= 2) {
    const first = fromDeck.shift();
    handFly.push({ id: first.id, from: oppPlayFrom, to: first.to, el: first.el });
  }
  /* 내 패가 짝을 만나 바로 먹혔을 때: 그 바닥 패 자리까지 날려 준다 */
  if (capturedFromHand.length && vanished.length && vanished[0].from) {
    const h = capturedFromHand[0];
    handFly.push({ id: h.id, from: h.from, to: vanished[0].from, html: h.html });
  }

  if (handFly.length) {
    await Promise.all(handFly.map((item, idx) =>
      animatePlayToFloor(layer, item.from, item.to, item.el || null, idx * T.playStagger, item.html || null)
    ));
    await wait(T.playHold);
  }

  /* ── ② 덱 패 뒤집기 (판 가운데에서 크게 떠올라 천천히 뒤집고 잠깐 멈춤) ── */
  if (fromDeck.length && deckLocal) {
    await Promise.all(fromDeck.map((item, idx) =>
      animateDeckFlip(layer, deckLocal, item.to, item.el, idx * T.flipStagger)
    ));
  } else if (handFly.length) {
    await wait(Math.round(T.playHold * 0.7));
  }

  /* ── ③ 먹은 패가 먹은 사람 칸으로 천천히 날아간다 ── */
  if (vanished.length && winnerSeat !== null) {
    const targetStrip =
      document.querySelector(`.pile-strip[data-seat="${winnerSeat}"]`) ||
      (winnerSeat === mySeat ? document.querySelector('.pile-strip.mine') : null);
    const livePileRect = targetStrip
      ? toLocal(targetStrip.getBoundingClientRect(), base)
      : toLocal(before.piles.get(winnerSeat), base);

    if (livePileRect) {
      await Promise.all(vanished.map((v, idx) =>
        animateCapture(layer, v, livePileRect, idx * T.capStagger)
      ));
      pulse(winnerSeat);
      await wait(T.capHold);
    }
  }
}
