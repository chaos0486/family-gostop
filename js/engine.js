/* 고스톱 규칙 엔진
   - 2인 맞고: 손패 10 / 바닥 8 / 기준 7점
   - 3인 고스톱: 손패 7 / 바닥 6 / 기준 3점
   - 한 턴: ① 손패 1장 내기 → ② 더미 1장 뒤집기
   - 같은 달 1장이면 먹기, 2장이면 고르기(선택), 3장(뻑으로 싸놓은 패)이면 4장 모두 먹기
   - 쪽(낸 패를 뒤집은 패가 먹음) / 뻑(먹은 뒤 같은 달이 또 나와 3장이 묻힘) / 따닥(한 턴에 한 달 4장)
*/
import { CARDS, CARD_BY_ID, shuffle, bonusCards } from './deck.js?v=20261212AB';

export const MODES = {
  matgo: { key: 'matgo', players: 2, hand: 10, floor: 8, threshold: 7, label: '2인 맞고' },
  gostop3: { key: 'gostop3', players: 3, hand: 7, floor: 6, threshold: 3, label: '3인 고스톱' },
};

const emptyPile = () => ({ gwang: [], yeol: [], tti: [], pi: [], ssangpi: [] });

function ev(state, type, text, extra = {}) {
  state.events.push(Object.assign({ id: ++state.eventSeq, type, text, at: Date.now() }, extra));
  if (state.events.length > 60) state.events.shift();
}

/* ── 점수 ────────────────────────────────────────────────── */
export function scorePile(pile) {
  const parts = [];
  let total = 0;
  const g = pile.gwang.length;
  if (g >= 5) { total += 15; parts.push({ key: 'gwang', pts: 15, text: '5광 15점' }); }
  else if (g === 4) { total += 4; parts.push({ key: 'gwang', pts: 4, text: '4광 4점' }); }
  else if (g === 3) {
    const bi = pile.gwang.some((c) => c.month === 12);
    const pts = bi ? 2 : 3;
    total += pts;
    parts.push({ key: 'gwang', pts, text: bi ? '비3광 2점' : '3광 3점' });
  }

  const y = pile.yeol.length;
  if (y >= 5) { const pts = y - 4; total += pts; parts.push({ key: 'yeol', pts, text: `열끗 ${y}장 ${pts}점` }); }
  const birds = pile.yeol.filter((c) => c.bird).length;
  if (birds === 3) { total += 5; parts.push({ key: 'godori', pts: 5, text: '고도리 5점' }); }

  const t = pile.tti.length;
  if (t >= 5) { const pts = t - 4; total += pts; parts.push({ key: 'tti', pts, text: `띠 ${t}장 ${pts}점` }); }
  const groups = { hong: 0, cheong: 0, cho: 0 };
  pile.tti.forEach((c) => { if (groups[c.tti] != null) groups[c.tti] += 1; });
  if (groups.hong === 3) { total += 3; parts.push({ key: 'hong', pts: 3, text: '홍단 3점' }); }
  if (groups.cheong === 3) { total += 3; parts.push({ key: 'cheong', pts: 3, text: '청단 3점' }); }
  if (groups.cho === 3) { total += 3; parts.push({ key: 'cho', pts: 3, text: '초단 3점' }); }

  const piCount = pile.pi.length + pile.ssangpi.length * 2;
  if (piCount >= 10) { const pts = piCount - 9; total += pts; parts.push({ key: 'pi', pts, text: `피 ${piCount}장 ${pts}점` }); }

  return {
    total,
    parts,
    counts: {
      gwang: g, yeol: y, tti: t, piRaw: pile.pi.length, ssangpi: pile.ssangpi.length, pi: piCount,
      hong: groups.hong, cheong: groups.cheong, cho: groups.cho, birds,
    },
  };
}

/* ── 게임 생성 ───────────────────────────────────────────── */
export function createGame({ mode = 'matgo', seats = [], bonus = 0 } = {}) {
  const info = MODES[mode];
  const deck = shuffle(CARDS.concat(bonusCards(bonus)));
  const players = seats.slice(0, info.players).map((s, i) => ({
    seat: i,
    name: s.name || `플레이어${i + 1}`,
    isAI: !!s.isAI,
    difficulty: s.difficulty || 'mid',
    hand: [],
    pile: emptyPile(),
    go: 0,
    askedScore: 0,
    out: false,
  }));

  const state = {
    mode,
    info,
    bonusCount: bonus,
    threshold: info.threshold,
    players,
    deck,
    floor: [],
    turn: 0,
    phase: 'play', // play | select | gostop | over
    pending: null,
    events: [],
    eventSeq: 0,
    turnNo: 0,
    turnCtx: null,
    winner: null,
    settleRows: null,
    over: false,
    lastAction: null,
  };

  // 바닥 절반 → 손패 절반 → 바닥 나머지 → 손패 나머지
  // (맞고 4·5 / 4·5, 3인 3·4 / 3·3)
  const floorFirst = Math.ceil(info.floor / 2);
  const floorSecond = info.floor - floorFirst;
  const handFirst = Math.ceil(info.hand / 2);
  const handSecond = info.hand - handFirst;
  const rounds = [
    { floor: floorFirst, hand: handFirst },
    { floor: floorSecond, hand: handSecond },
  ];
  rounds.forEach((r) => {
    for (let i = 0; i < r.floor; i += 1) state.floor.push(state.deck.pop());
    for (const p of players) for (let i = 0; i < r.hand; i += 1) p.hand.push(state.deck.pop());
  });

  // 보너스피: 바닥에 깔리거나 손에 들어오면 바로 제 피로 먹고 더미에서 1장 보넁
  collectInitialBonus(state);

  // 처음부터 같은 달 3장이 바닥에 깔려 있으면 '자연뻑' — 그대로 둔다(3장 먹기 대상)
  state.floor.sort((a, b) => a.month - b.month || a.id.localeCompare(b.id));
  ev(state, 'start', `${info.label} 시작! ${players.map((p) => p.name).join(' · ')}`);
  ev(state, 'turn', `${players[0].name} 차례`);
  return state;
}

export function currentPlayer(state) { return state.players[state.turn]; }
export function isMyTurn(state, seat) { return !state.over && state.turn === seat && (state.phase === 'play'); }

function pileOf(state, seat) { return state.players[seat].pile; }

export function capture(state, seat, cards, month) {
  const pile = pileOf(state, seat);
  cards.forEach((c) => {
    if (c.kind === 'gwang') pile.gwang.push(c);
    else if (c.kind === 'yeol') pile.yeol.push(c);
    else if (c.kind === 'tti') pile.tti.push(c);
    else if (c.kind === 'ssangpi' || c.kind === 'bonus') pile.ssangpi.push(c);
    else pile.pi.push(c);
  });
  if (month != null) {
    const ctx = state.turnCtx;
    if (ctx) {
      ctx.capturedByMonth[month] = (ctx.capturedByMonth[month] || 0) + cards.length;
      ctx.cardsCaptured += cards.length;
    }
  }
}

function removeFromFloor(state, ids) {
  const set = new Set(ids);
  state.floor = state.floor.filter((c) => !set.has(c.id));
}

function stealPi(state, seat, n = 1) {
  const winner = state.players[seat];
  state.players.forEach((o) => {
    if (o.seat === seat || o.out) return;
    for (let i = 0; i < n; i += 1) {
      if (o.pile.pi.length) {
        winner.pile.pi.push(o.pile.pi.pop());
      } else if (o.pile.ssangpi.length) {
        winner.pile.ssangpi.push(o.pile.ssangpi.pop());
      }
    }
  });
}

function emptyFloorLabel(state) {
  return state.floor.length === 0;
}

/* 보너스피 처리: 손/바닥에 있으면 바로 먹고 더미에서 1장 보넁 */
export function collectInitialBonus(state) {
  let guard = 0;
  for (let i = 0; i < state.floor.length; i += 1) {
    if (state.floor[i].kind !== 'bonus') continue;
    const b = state.floor.splice(i, 1)[0];
    state.players[0].pile.ssangpi.push(b);
    ev(state, 'bonus', `보너스피 · 바닥에서 나와 ${state.players[0].name} 피로`, { seat: 0 });
    if (state.deck.length && guard < 60) { state.floor.splice(i, 0, state.deck.pop()); i -= 1; guard += 1; }
  }
  state.players.forEach((p) => {
    for (let i = 0; i < p.hand.length; i += 1) {
      if (p.hand[i].kind !== 'bonus') continue;
      const b = p.hand.splice(i, 1)[0];
      p.pile.ssangpi.push(b);
      ev(state, 'bonus', `보너스피 · ${p.name} 손에 들어와 바로 피로`, { seat: p.seat });
      if (state.deck.length && guard < 60) { p.hand.splice(i, 0, state.deck.pop()); i -= 1; guard += 1; }
    }
  });
}

/* 턴 중 손패의 보너스피를 바로 먹기 (턴 소모 없음) */
export function playBonus(state, seat, cardId) {
  if (state.over || state.phase !== 'play') return { ok: false, reason: '지금은 없을 수 없습니다' };
  const p = state.players[seat];
  const card = p.hand.find((c) => c.id === cardId);
  if (!card || card.kind !== 'bonus') return { ok: false, reason: '보너스피가 아닙니다' };
  p.hand = p.hand.filter((c) => c.id !== cardId);
  p.pile.ssangpi.push(card);
  ev(state, 'bonus', `보너스피! ${p.name} 피로 먹고 1장 보충`, { seat });
  if (state.deck.length) p.hand.push(state.deck.pop());
  let guard = 0;
  while (state.deck.length && p.hand.some((c) => c.kind === 'bonus') && guard < 20) {
    const b = p.hand.find((c) => c.kind === 'bonus');
    p.hand = p.hand.filter((c) => c.id !== b.id);
    p.pile.ssangpi.push(b);
    p.hand.push(state.deck.pop());
    guard += 1;
  }
  return { ok: true };
}

/* ── 턴 진행 ─────────────────────────────────────────────── */
export function beginTurn(state) {
  state.turnCtx = {
    seat: state.turn,
    cardId: null,
    handMonth: null,
    handPlayedNoMatch: false,
    handCapturedMonth: null,
    capturedByMonth: {},
    cardsCaptured: 0,
    ddadak: false,
  };
  state.phase = 'play';
  state.pending = null;
}

export function playHand(state, seat, cardId) {
  if (state.over) return { ok: false, reason: '게임이 끝났습니다' };
  if (state.phase !== 'play' || state.turn !== seat) return { ok: false, reason: '내 차례가 아닙니다' };
  const p = state.players[seat];
  const card = p.hand.find((c) => c.id === cardId);
  if (!card) return { ok: false, reason: '손에 없는 패입니다' };
  if (!state.turnCtx) beginTurn(state);

  p.hand = p.hand.filter((c) => c.id !== cardId);
  state.turnCtx.cardId = card.id;
  state.turnCtx.handMonth = card.month;

  const matches = state.floor.filter((f) => f.month === card.month);
  state.lastActionCheck = null;

  if (matches.length === 0) {
    state.floor.push(card);
    state.turnCtx.handPlayedNoMatch = true;
    ev(state, 'play', `${p.name} · ${card.name} — 짝이 없어 바닥에`, { seat, cardId: card.id, month: card.month });
    return flipDeck(state, seat);
  }

  if (matches.length >= 3) {
    // 뻑으로 싸놓은 패(3장)를 먹는다 → 4장 모두
    const group = [card, ...matches];
    removeFromFloor(state, matches.map((m) => m.id));
    capture(state, seat, group, card.month);
    state.turnCtx.buriedTaken = true;
    ev(state, 'eat', `${p.name} · 싸놓은 ${card.month}월 4장 먹기!`, { seat, month: card.month, cards: group.map((c) => c.id) });
    stealPi(state, seat, 1);
    return flipDeck(state, seat);
  }

  if (matches.length === 2) {
    state.pending = {
      type: 'select', step: 'hand', seat, cardId: card.id,
      options: matches.map((m) => m.id), month: card.month,
    };
    state.phase = 'select';
    ev(state, 'select', `${p.name} · ${card.month}월 패 두 장 중 고르세요`, { seat, month: card.month });
    return { ok: true, pending: true };
  }

  // 1장 매칭
  const target = matches[0];
  removeFromFloor(state, [target.id]);
  capture(state, seat, [card, target], card.month);
  state.turnCtx.handCapturedMonth = card.month;
  state.turnCtx.capturedCards = [card, target];
  ev(state, 'eat', `${p.name} · ${card.month}월 ${card.name} 먹음`, { seat, month: card.month, cards: [card.id, target.id] });
  return flipDeck(state, seat);
}

export function chooseFloor(state, seat, floorCardId) {
  if (!state.pending || state.pending.type !== 'select' || state.pending.seat !== seat) {
    return { ok: false, reason: '고를 차례가 아닙니다' };
  }
  const pend = state.pending;
  const chosen = state.floor.find((c) => c.id === floorCardId);
  if (!chosen || !pend.options.includes(chosen.id)) return { ok: false, reason: '고를 수 없는 패입니다' };
  const p = state.players[seat];
  const card = pend.step === 'hand' ? CARD_BY_ID[pend.cardId] : CARD_BY_ID[pend.cardId];

  removeFromFloor(state, [chosen.id]);
  capture(state, seat, [card, chosen], pend.month);
  if (pend.step === 'hand') {
    state.turnCtx.handCapturedMonth = pend.month;
    state.turnCtx.capturedCards = [card, chosen];
  }
  ev(state, 'eat', `${p.name} · ${pend.month}월 ${chosen.name} 먹음`, { seat, month: pend.month, cards: [card.id, chosen.id] });

  state.pending = null;
  state.phase = 'play';
  if (pend.step === 'hand') return flipDeck(state, seat);
  return endTurn(state);
}

export function flipDeck(state, seat) {
  if (!state.deck.length) return endTurn(state);
  const p = state.players[seat];
  let f = state.deck.pop();
  // 뒤집은 패가 보너스피면 바로 먹고 1장 더 뒤집는다
  let guard = 0;
  while (f && f.kind === 'bonus' && guard < 20) {
    capture(state, seat, [f], null);
    ev(state, 'bonus', `보너스피! ${p.name} 뒤집어 피로 먹고 1장 더`, { seat });
    f = state.deck.length ? state.deck.pop() : null;
    guard += 1;
  }
  if (!f) return endTurn(state);
  const ctx = state.turnCtx || {};
  const matches = state.floor.filter((c) => c.month === f.month);

  state.stateSeen = (state.stateSeen || 0) + 1;

  if (matches.length === 0) {
    // 쪽: 짝 없이 낸 내 패를 뒤집은 패가 그대로 먹는 경우
    const onFloor = ctx.handPlayedNoMatch ? state.floor.find((c) => c.id === ctx.cardId) : null;
    if (onFloor && f.month === ctx.handMonth) {
      removeFromFloor(state, [onFloor.id]);
      capture(state, seat, [onFloor, f], f.month);
      ev(state, 'jjok', `쪽! ${p.name} · ${f.name} 먹음`, { seat, month: f.month });
      stealPi(state, seat, 1);
      return endTurn(state);
    }
    // 뻑: 손패로 먹은 뒤 뒤집은 패도 같은 달 → 3장이 바닥에 묻힌다
    if (ctx.handCapturedMonth === f.month) {
      const pile = p.pile;
      const ids = new Set((ctx.capturedCards || []).map((c) => c.id));
      const taken = [];
      const pull = (arr) => {
        for (let i = arr.length - 1; i >= 0; i -= 1) {
          if (ids.has(arr[i].id)) { taken.push(arr.splice(i, 1)[0]); }
        }
      };
      pull(pile.gwang); pull(pile.yeol); pull(pile.tti); pull(pile.pi); pull(pile.ssangpi);
      if (!taken.length) {
        // 예상 밖: 이번 턴에 먹은 패를 못 찾으면 해당 달 패로 대신 묻는다
        const pullMonth = (arr) => {
          for (let i = arr.length - 1; i >= 0; i -= 1) {
            if (arr[i].month === f.month && taken.length < 2) taken.push(arr.splice(i, 1)[0]);
          }
        };
        pullMonth(pile.gwang); pullMonth(pile.yeol); pullMonth(pile.tti); pullMonth(pile.pi); pullMonth(pile.ssangpi);
      }
      state.floor.push(...taken, f);
      state.turnCtx.capturedByMonth[f.month] = 0;
      ev(state, 'ppeok', `뻑! ${p.name} · ${f.month}월 3장이 바닥에 묻혔습니다`, { seat, month: f.month });
      return endTurn(state);
    }
    state.floor.push(f);
    ev(state, 'flip', `${p.name} · ${f.name} — 바닥에`, { seat, cardId: f.id, month: f.month });
    return endTurn(state);
  }

  if (matches.length >= 3) {
    const group = [f, ...matches];
    removeFromFloor(state, matches.map((m) => m.id));
    capture(state, seat, group, f.month);
    state.turnCtx.buriedTaken = true;
    ev(state, 'eat', `${p.name} · 싸놓은 ${f.month}월 4장 먹기!`, { seat, month: f.month });
    stealPi(state, seat, 1);
    return endTurn(state);
  }

  if (matches.length === 2) {
    state.pending = { type: 'select', step: 'flip', seat, cardId: f.id, options: matches.map((m) => m.id), month: f.month };
    state.phase = 'select';
    ev(state, 'select', `${p.name} · 뒤집은 ${f.month}월 패, 둘 중 고르세요`, { seat, month: f.month });
    return { ok: true, pending: true };
  }

  const target = matches[0];
  removeFromFloor(state, [target.id]);
  capture(state, seat, [f, target], f.month);
  if (ctx.handPlayedNoMatch && target.id === ctx.cardId) {
    // 바닥에 짝 없이 내려놓은 내 패를 뒤집은 패가 그대로 먹는 경우 = 쪽
    ev(state, 'jjok', `쪽! ${p.name} · ${f.name} 먹음`, { seat, month: f.month });
    stealPi(state, seat, 1);
  } else {
    ev(state, 'eat', `${p.name} · ${f.month}월 ${f.name} 먹음`, { seat, month: f.month });
  }
  return endTurn(state);
}

export function endTurn(state) {
  const seat = state.turn;
  const p = state.players[seat];
  const ctx = state.turnCtx || {};

  // 따닥: 한 턴에 같은 달 4장을 모두 먹은 경우
  const ddadakMonth = ctx.buriedTaken ? null
    : Object.keys(ctx.capturedByMonth || {}).find((m) => ctx.capturedByMonth[m] >= 4);
  if (ddadakMonth) {
    ev(state, 'ddadak', `따닥! ${p.name} · ${ddadakMonth}월 4장`, { seat, month: Number(ddadakMonth) });
    stealPi(state, seat, 1);
  }

  state.pending = null;
  state.phase = 'play';

  const sc = scorePile(p.pile);
  if (!state.over && sc.total >= state.threshold && sc.total > (p.askedScore || 0)) {
    p.askedScore = sc.total;
    state.phase = 'gostop';
    state.pending = { type: 'gostop', seat, score: sc.total };
    ev(state, 'gostopAsk', `${p.name} · ${sc.total}점! 고 또는 스톱`, { seat, score: sc.total });
    return { ok: true, askGostop: true };
  }

  return nextTurn(state);
}

export function nextTurn(state) {
  if (state.over) return { ok: true };
  const alive = state.players.filter((p) => !p.out);
  const noCards = state.deck.length === 0 && alive.every((p) => p.hand.length === 0);
  if (noCards) return finishByScore(state);

  let next = state.turn;
  for (let i = 1; i <= state.players.length; i += 1) {
    const cand = (state.turn + i) % state.players.length;
    if (!state.players[cand].out) { next = cand; break; }
  }
  state.turn = next;
  state.turnNo += 1;
  beginTurn(state);
  ev(state, 'turn', `${state.players[next].name} 차례`, { seat: next });
  return { ok: true, next };
}

export function declareGostop(state, seat, choice) {
  if (state.phase !== 'gostop' || !state.pending || state.pending.seat !== seat) {
    return { ok: false, reason: '고/스톱을 고를 때가 아닙니다' };
  }
  const p = state.players[seat];
  state.pending = null;
  state.phase = 'play';
  if (choice === 'go') {
    p.go += 1;
    ev(state, 'go', `고! ${p.name} (${p.go}고)`, { seat, go: p.go });
    return nextTurn(state);
  }
  return finishGame(state, seat, 'stop');
}

function finishByScore(state) {
  const rank = state.players
    .map((p) => ({ seat: p.seat, name: p.name, score: scorePile(p.pile).total }))
    .sort((a, b) => b.score - a.score);
  if (!rank.length || rank[0].score === 0) {
    state.over = true;
    state.phase = 'over';
    state.winner = null;
    state.settleRows = [];
    ev(state, 'end', '나가리 — 점수 없이 끝났습니다');
    return { ok: true, over: true };
  }
  return finishGame(state, rank[0].seat, 'deck');
}

export function finishGame(state, winnerSeat, reason) {
  const winner = state.players[winnerSeat];
  const wscore = scorePile(winner.pile);
  const goMult = Math.pow(2, winner.go); // 고 1회 = 2배
  const rows = [];
  state.players.forEach((o) => {
    if (o.seat === winnerSeat) return;
    const osc = scorePile(o.pile);
    let mult = goMult;
    const notes = [];
    if (wscore.parts.some((x) => x.key === 'gwang') && osc.counts.gwang === 0) { mult *= 2; notes.push('광박'); }
    if (wscore.parts.some((x) => x.key === 'pi') && osc.counts.pi < 5) { mult *= 2; notes.push('피박'); }
    if (o.go > 0) { mult *= 2; notes.push('고박'); }
    rows.push({
      seat: o.seat, name: o.name, score: osc.total, parts: osc.parts,
      mult, points: wscore.total * mult, notes,
    });
  });
  state.over = true;
  state.phase = 'over';
  state.pending = null;
  state.winner = winnerSeat;
  state.settleRows = rows;
  state.result = {
    reason,
    winnerSeat,
    winnerName: winner.name,
    score: wscore.total,
    parts: wscore.parts,
    go: winner.go,
    goMult,
    rows,
    counts: wscore.counts,
  };
  ev(state, 'end', `${winner.name} 승리! ${wscore.total}점${winner.go ? ` (${winner.go}고 ×${goMult})` : ''}`, { seat: winnerSeat });
  return { ok: true, over: true };
}

/* ── 방(실시간) 직렬화 ───────────────────────────────────── */
export function publicState(state) {
  return {
    mode: state.mode,
    info: state.info,
    bonusCount: state.bonusCount || 0,
    threshold: state.threshold,
    turn: state.turn,
    phase: state.phase,
    pending: state.pending ? { type: state.pending.type, step: state.pending.step, seat: state.pending.seat, options: state.pending.options, month: state.pending.month, score: state.pending.score, cardId: state.pending.cardId } : null,
    floor: state.floor,
    deckCount: state.deck.length,
    players: state.players.map((p) => ({
      seat: p.seat, name: p.name, isAI: p.isAI, handCount: p.hand.length,
      pile: p.pile, go: p.go, out: p.out, score: scorePile(p.pile).total,
    })),
    turnNo: state.turnNo,
    winner: state.winner,
    result: state.result,
    over: state.over,
    events: state.events.slice(-12),
    eventSeq: state.eventSeq,
    lastAction: state.lastAction,
  };
}

export function handIds(state, seat) {
  return state.players[seat] ? state.players[seat].hand.map((c) => c.id) : [];
}

export { emptyPile, CARD_BY_ID };
