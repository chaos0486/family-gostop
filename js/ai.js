/* AI 플레이어 3단계
   초급 : 눈에 보이는 짝만 따라가는 단순 매칭, 고/스톱은 안전하게 스톱 위주
   중급 : 광 > 열끗·띠 > 쌍피 > 피 순으로 가치를 따지고, 한 번은 고에 도전
   고수 : 단·고도리·광박·피박을 노리고, 상대 점수 위험을 줄이는 버리기와 역전 판단
*/
import { scorePile } from './engine.js?v=20261212AA';

const VAL = (c) => (
  c.kind === 'gwang' ? 20 : c.kind === 'yeol' ? 10 : c.kind === 'tti' ? 5
    : (c.kind === 'ssangpi' || c.kind === 'bonus') ? 4 : 1
);

const rnd = (n) => Math.floor(Math.random() * n);

function pileTotal(pile) { return scorePile(pile).total; }

function clonePile(pile) {
  return {
    gwang: pile.gwang.slice(), yeol: pile.yeol.slice(), tti: pile.tti.slice(),
    pi: pile.pi.slice(), ssangpi: pile.ssangpi.slice(),
  };
}

function addToPile(pile, card) {
  if (card.kind === 'gwang') pile.gwang.push(card);
  else if (card.kind === 'yeol') pile.yeol.push(card);
  else if (card.kind === 'tti') pile.tti.push(card);
  else if (card.kind === 'ssangpi' || card.kind === 'bonus') pile.ssangpi.push(card);
  else pile.pi.push(card);
}

function unseenOf(state, month, seat) {
  const seen = new Set();
  state.floor.forEach((c) => { if (c.month === month) seen.add(c.id); });
  state.players[seat].hand.forEach((c) => { if (c.month === month) seen.add(c.id); });
  // 이미 먹힌 패
  state.players.forEach((p) => {
    Object.values(p.pile).forEach((arr) => arr.forEach((c) => { if (c.month === month) seen.add(c.id); }));
  });
  return Math.max(0, 4 - seen.size);
}

/* 손패 후보의 즉시 점수 이득 + 위험도 */
function evaluateHand(state, seat, card, level) {
  const p = state.players[seat];
  const matches = state.floor.filter((f) => f.month === card.month);
  const before = pileTotal(p.pile);
  let gain = 0;
  let captured = [];
  let leaveValue = 0;

  if (matches.length === 0) {
    leaveValue = VAL(card) + (card.kind === 'gwang' ? 18 : 0) * (level === 'high' ? 1 : 0);
  } else if (matches.length >= 3) {
    captured = [card, ...matches];
  } else if (matches.length === 2) {
    const best = matches.slice().sort((a, b) => VAL(b) - VAL(a))[0];
    captured = [card, best];
    leaveValue = VAL(matches.find((m) => m.id !== best.id));
  } else {
    captured = [card, matches[0]];
  }

  if (captured.length) {
    const sim = clonePile(p.pile);
    captured.forEach((c) => addToPile(sim, c));
    gain = pileTotal(sim) - before;
    // 점수는 안 되지만 패를 많이 모으는 것도 가치
    gain += captured.reduce((s, c) => s + VAL(c), 0) * (level === 'low' ? 0.4 : 0.12);
  }

  let risk = 0;
  if (level !== 'low') {
    if (matches.length === 1) {
      // 뒤집은 패가 같은 달이면 뻑 — 먹은 패가 묻힌다
      const danger = Math.min(1, unseenOf(state, card.month, seat) / Math.max(1, state.deck.length));
      risk = danger * captured.reduce((s, c) => s + VAL(c), 0) * (level === 'high' ? 0.9 : 0.45);
    }
    if (leaveValue) {
      const oppHands = state.players.filter((o) => o.seat !== seat && !o.out).length;
      const danger = Math.min(0.75, (unseenOf(state, card.month, seat) * 10) / Math.max(10, state.deck.length) * oppHands * 0.35);
      risk += leaveValue * danger * (level === 'high' ? 0.8 : 0.35);
    }
  }

  let bonus = 0;
  if (level === 'high') {
    const opps = state.players.filter((o) => o.seat !== seat && !o.out);
    const oppGwang = Math.max(...opps.map((o) => o.pile.gwang.length), 0);
    const oppPi = Math.min(...opps.map((o) => o.pile.pi.length + o.pile.ssangpi.length * 2), 99);
    if (p.pile.gwang.length >= 2 && oppGwang === 0 && card.kind !== 'gwang') {
      // 광박 노림: 상대 광이 없으면 광을 지키고 광 달을 먹는다
      bonus += captured.some((c) => c.kind === 'gwang') ? 8 : 0;
    }
    if (p.pile.pi.length + p.pile.ssangpi.length * 2 >= 8 && oppPi < 5) {
      bonus += captured.filter((c) => c.kind === 'pi' || c.kind === 'ssangpi').length * 2;
    }
  }

  return { card, gain, risk, bonus, matches };
}

export function aiPickCard(state, seat, level = 'mid') {
  const p = state.players[seat];
  if (!p || !p.hand.length) return null;

  const bonusCard = p.hand.find((c) => c.kind === 'bonus');
  if (bonusCard) return { cardId: bonusCard.id, bonus: true };

  const cands = p.hand.map((c) => evaluateHand(state, seat, c, level));

  if (level === 'low') {
    const taking = cands.filter((c) => c.matches.length > 0);
    if (!taking.length) return { cardId: p.hand[rnd(p.hand.length)].id };
    if (Math.random() < 0.25) return { cardId: p.hand[rnd(p.hand.length)].id };
    const best = Math.max(...taking.map((x) => (x.matches.length >= 3 ? 5 : x.matches.length)));
    const pool = taking.filter((x) => (x.matches.length >= 3 ? 5 : x.matches.length) === best);
    return { cardId: pool[rnd(pool.length)].card.id };
  }

  let best = null;
  let bestScore = -Infinity;
  cands.forEach((c) => {
    const score = c.gain + c.bonus - c.risk + Math.random() * (level === 'high' ? 0.4 : 1.2);
    if (score > bestScore) { bestScore = score; best = c; }
  });
  if (level === 'mid' && !best.matches.length && Math.random() < 0.15) {
    return { cardId: p.hand[rnd(p.hand.length)].id };
  }
  return { cardId: best.card.id };
}

export function aiPickFloor(state, seat, options, level = 'mid') {
  const cards = options.map((id) => state.floor.find((c) => c.id === id)).filter(Boolean);
  if (!cards.length) return null;
  if (level === 'low') return cards[rnd(cards.length)];
  return cards.slice().sort((a, b) => VAL(b) - VAL(a))[0];
}

export function aiGoStop(state, seat, level = 'mid') {
  const p = state.players[seat];
  const my = scorePile(p.pile).total;
  const threshold = state.threshold;
  const others = state.players.filter((o) => o.seat !== seat && !o.out);
  const oppMax = Math.max(...others.map((o) => scorePile(o.pile).total), 0);
  const deckLeft = state.deck.length;

  if (level === 'low') return 'stop';

  if (level === 'mid') {
    if (my >= threshold + 2) return 'stop';
    if (deckLeft <= 6) return 'stop';
    if (p.go === 0) return 'go';
    return 'stop';
  }

  // 고수
  if (oppMax >= threshold - 1) return 'stop';      // 상대가 기준에 닿으면 바로 스톱
  if (deckLeft <= 4) return 'stop';
  if (p.go >= 2) return 'stop';
  if (my >= threshold + 7) return 'stop';
  const lead = my - oppMax;
  const oppGwang = Math.max(...others.map((o) => o.pile.gwang.length), 0);
  const potential = p.pile.gwang.length >= 2 || p.pile.yeol.filter((c) => c.bird).length >= 2
    || p.pile.pi.length + p.pile.ssangpi.length * 2 >= 8;
  if (lead >= 2 && potential && deckLeft >= 8) return 'go';
  if (p.pile.gwang.length >= 3 && oppGwang === 0) return 'go';
  if (lead <= -2) return 'go'; // 지고 있으면 한 번 더
  return 'stop';
}
