/* 화면 그리기 — 2026-12-13 한게임 3단 구도 개편
   상대(위) / 바닥·덱(가운데) / 나(아래: 먹은 패 + 손패) 구조로 다시 그린다.
   먹은 패는 광/열/띠/피 4칸에 실제 화투 그림을 겹쳐 보여 준다. */
import { cardSVG, cardArt, MONTHS, CARD_BY_ID, TTI_LABEL } from './deck.js?v=20261213Q';
import * as anim from './anim.js?v=20261213Q';

const svgCache = new Map();
function svgFor(card) {
  if (!svgCache.has(card.id)) svgCache.set(card.id, cardSVG(card));
  return svgCache.get(card.id);
}

/* 그림만 (배지 없이) — 작은 패에 쓴다 */
const artCache = new Map();
function artFor(card) {
  if (!artCache.has(card.id)) artCache.set(card.id, cardArt(card));
  return artCache.get(card.id);
}

export function makeCard(card, opts = {}) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `card${card.kind === 'bonus' ? ' bonus' : ''}`;
  el.dataset.id = card.id;
  el.setAttribute('aria-label', card.name);
  el.innerHTML = svgFor(card);
  if (opts.byk) {
    const b = document.createElement('span');
    b.className = 'byk';
    b.textContent = '뻑';
    el.appendChild(b);
  }
  if (opts.dim) el.classList.add('dim');
  if (opts.hl) el.classList.add('hl');
  if (opts.playable) {
    el.classList.add('playable');
    el.addEventListener('click', () => opts.onClick && opts.onClick(card));
  } else {
    el.disabled = !opts.hl;
  }
  return el;
}

const $ = (id) => document.getElementById(id);

/* ── 먹은 패 그룹 ────────────────────────────────────────── */
const GROUPS = [
  { key: 'gwang', label: '光', cls: 'g', name: '광' },
  { key: 'yeol', label: '열', cls: 'y', name: '열끗' },
  { key: 'tti', label: '띠', cls: 't', name: '띠' },
  { key: 'pi', label: '피', cls: 'p', name: '피' },
];

function groupList(pile) {
  return {
    gwang: pile.gwang.slice(),
    yeol: pile.yeol.slice(),
    tti: pile.tti.slice(),
    pi: [...pile.pi, ...pile.ssangpi],
  };
}

/* 점수 계산에 쓰이는 장수(쌍피=2) */
function groupCount(key, pile) {
  if (key === 'pi') return pile.pi.length + pile.ssangpi.length * 2;
  if (key === 'yeol') return pile.yeol.length;
  if (key === 'tti') return pile.tti.length;
  return pile.gwang.length;
}

function miniHTML(card) {
  return `<span class="mini" data-id="${card.id}"><span class="mini-art">${artFor(card)}</span></span>`;
}

/* 먹은 패 4칸 — 글자 막대 없이 그림만, 칸 모서리에 장수 뱃지만 (2026-12-13) */
function stripHTML(pile) {
  const gl = groupList(pile);
  return GROUPS.map((g) => {
    const cards = gl[g.key];
    const n = groupCount(g.key, pile);
    if (!cards.length) return `<span class="pg pg-${g.cls} empty" aria-hidden="true"></span>`;
    return `<div class="pg pg-${g.cls}" role="group" aria-label="${g.name} ${n}장">
      <span class="pg-cards">${cards.map(miniHTML).join('')}</span>
      <b class="pg-badge" aria-hidden="true">${g.key === 'pi' ? `${n}/10` : n}</b>
    </div>`;
  }).join('');
}

/* 먹은 패에서 지금 점수가 나오는 조합 (모달용) */
function pileSets(pile) {
  const gl = groupList(pile);
  const sets = [];
  const g = pile.gwang.length;
  if (g >= 3) {
    const bi = pile.gwang.some((c) => c.month === 12);
    sets.push(g >= 5 ? '5광 15점' : g === 4 ? '4광 4점' : (bi ? '비3광 2점' : '3광 3점'));
  }
  const y = pile.yeol.length;
  if (y >= 5) sets.push(`열끗 ${y}장 ${y - 4}점`);
  const birds = pile.yeol.filter((c) => c.bird).length;
  if (birds === 3) sets.push('고도리 5점');
  const t = pile.tti.length;
  if (t >= 5) sets.push(`띠 ${t}장 ${t - 4}점`);
  const cnt = (k) => pile.tti.filter((c) => c.tti === k).length;
  if (cnt('hong') === 3) sets.push('홍단 3점');
  if (cnt('cheong') === 3) sets.push('청단 3점');
  if (cnt('cho') === 3) sets.push('초단 3점');
  const pi = groupCount('pi', pile);
  if (pi >= 10) sets.push(`피 ${pi}장 ${pi - 9}점`);
  return sets;
}

/* 상대 손패 뒷면 (빨간 뒷면 겹침) — 최대 8장까지만 그린다 */
function backHTML(n) {
  const k = Math.max(0, Math.min(8, n));
  return '<i class="red-back"></i>'.repeat(k);
}

export class Table {
  constructor() {
    this.el = {
      mode: $('gMode'), sub: $('gSub'),
      opp: $('oppArea'), floor: $('floor'), me: $('meArea'), meStage: $('meStage'),
      hand: $('hand'), bar: $('actionBar'),
      footGwang: $('footGwang'), footNow: $('footNow'),
    };
    this.actions = {};
    this.lastEventId = 0;
    this.lastPiles = new Map();
    this.animPromise = Promise.resolve();
    /* 화면을 돌리거나 창 크기가 바뀌면 바닥·먹은 패·손패 크기를 다시 맞춘다 */
    this._onResize = () => {
      if (this._rz) cancelAnimationFrame(this._rz);
      this._rz = requestAnimationFrame(() => {
        this.layoutFloor();
        this.layoutStrips();
        this.layoutHand();
      });
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', () => setTimeout(this._onResize, 250));
  }

  setActions(a) { this.actions = a || {}; }

  render(view, mySeat, myCards) {
    if (!view) return;
    /* 애니메이션을 위해 그리기 전 위치를 잡아 둔다 */
    let before = null;
    try { before = anim.snapshot(); } catch (e) { before = null; }

    const info = view.info || {};
    this.el.mode.textContent = info.label || '';
    const bonusTxt = view.bonusCount ? `보너스피 ${view.bonusCount}장` : '';
    this.el.sub.textContent = `${view.threshold}점 기준${bonusTxt ? ` · ${bonusTxt}` : ''}`;

    this.renderOpponents(view, mySeat);
    this.renderFloor(view, mySeat);
    this.renderMe(view, mySeat);
    this.renderHand(view, mySeat, myCards);
    this.renderBar(view, mySeat);
    this.renderFoot(view, mySeat);

    /* 이번 그림의 애니메이션이 끝났는지 알려 주는 약속 — 다음 차례는 이게 끝난 뒤에 움직인다.
       앞선 애니메이션이 아직 돌고 있으면 그것까지 끝난 뒤에 풀린다 */
    let finish;
    const self = new Promise((res) => { finish = res; });
    this.animPromise = Promise.resolve(this.animPromise).then(() => self);
    const safety = setTimeout(() => finish && finish(), 9000);

    requestAnimationFrame(() => {
      this.layoutFloor();
      this.layoutStrips();
      this.layoutHand();
      requestAnimationFrame(() => {
        this.layoutFloor();
        this.layoutStrips();
        this.layoutHand();
        let p = Promise.resolve();
        if (before) { try { p = anim.play({ before, mySeat }) || Promise.resolve(); } catch (e) { /* 무시 */ } }
        Promise.resolve(p).catch(() => {}).then(() => { clearTimeout(safety); finish(); });
      });
    });
  }

  /* 지금 그리기의 애니메이션이 끝나면 풀리는 약속 */
  animDone() {
    return this.animPromise || Promise.resolve();
  }

  /* ── 상대 영역: 이름·점수·고 + 손패 뒷면 + 먹은 패 ── */
  renderOpponents(view, mySeat) {
    const wrap = this.el.opp;
    const opps = view.players.filter((p) => p.seat !== mySeat);
    wrap.classList.toggle('many', opps.length > 1);
    wrap.innerHTML = '';
    opps.forEach((p) => {
      const d = document.createElement('div');
      d.className = `opp${view.turn === p.seat && !view.over ? ' turn' : ''}${view.pending && view.pending.seat === p.seat ? ' thinking' : ''}`;
      d.dataset.seat = String(p.seat);
      d.id = `seat${p.seat}Box`;
      d.innerHTML = `
        <div class="opp-head">
          <span class="opp-name">${escapeHtml(p.name)}</span>
          ${p.go ? `<span class="tag go">${p.go}고</span>` : ''}
          <span class="opp-hand" title="손에 든 패"><b>${p.handCount}</b>장</span>
          <span class="opp-score">${p.score}<small>점</small></span>
        </div>
        <div class="pile-strip" data-seat="${p.seat}" role="button" tabindex="0"
             aria-label="${escapeHtml(p.name)} 먹은 패 보기">${stripHTML(p.pile)}</div>`;
      const strip = d.querySelector('.pile-strip');
      strip.addEventListener('click', () => this.actions.onPile && this.actions.onPile(p.seat));
      wrap.appendChild(d);
    });
    this.pulseStrips(view);
  }

  /* 빨간 덱 더미 (바닥 한가운데) */
  deckElement(view) {
    const d = document.createElement('div');
    d.className = 'deck-center';
    d.id = 'deckBox';
    d.innerHTML = `<span class="red-deck" aria-hidden="true">
        <i class="red-back"></i><i class="red-back"></i><i class="red-back"></i>
      </span>
      <b class="deck-count" id="deckMini">${view.deckCount}</b>`;
    return d;
  }

  /* ── 바닥 ── */
  renderFloor(view, mySeat) {
    const wrap = this.el.floor;
    wrap.innerHTML = '';
    const cards = view.floor || [];
    const n = cards.length + 1; /* 덱 자리 포함 */
    /* 덱이 그리드 가운데 열에 오도록 5열(가운데 칸)을 기본으로 쓴다.
       가로모드처럼 바닥이 넓고 낮으면 열을 늘려 한 줄에 담고 카드를 크게 키운다 */
    const wide = window.innerWidth > window.innerHeight * 1.2; /* 가로로 눕힌 화면 */
    let cols = n <= 4 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : 6;
    if (wide) cols = Math.max(cols, Math.min(9, n)); /* 가로: 바닥 패를 한 줄에 담아 크게 */
    wrap.dataset.cols = String(cols);

    const pend = view.pending;
    const mySelect = pend && pend.type === 'select' && pend.seat === mySeat;
    const bykMonths = {};
    cards.forEach((c) => { bykMonths[c.month] = (bykMonths[c.month] || 0) + 1; });

    /* 덱은 바닥 패들 사이 가운데 칸에 놓는다 */
    const deckAt = Math.min(cards.length, Math.floor(cols / 2));
    const deck = this.deckElement(view);

    if (!cards.length) {
      wrap.appendChild(deck);
      return;
    }

    cards.forEach((card, i) => {
      if (i === deckAt) wrap.appendChild(deck);
      const isOption = mySelect && pend.options.includes(card.id);
      const el = makeCard(card, {
        byk: bykMonths[card.month] >= 3,
        hl: !!isOption,
        playable: !!isOption,
        onClick: (c) => this.actions.onSelect && this.actions.onSelect(c.id),
      });
      el.classList.add('floor-card');
      wrap.appendChild(el);
    });
    if (deckAt >= cards.length) wrap.appendChild(deck);
  }

  /* ── 내 영역: 점수·고·옵션 + 먹은 패 ── */
  renderMe(view, mySeat) {
    const wrap = this.el.me;
    const p = view.players.find((x) => x.seat === mySeat);
    wrap.innerHTML = '';
    if (!p) return;
    const need = Math.max(0, view.threshold - p.score);
    const myTurn = view.turn === mySeat && !view.over;
    if (this.el.meStage) this.el.meStage.classList.toggle('my-turn', myTurn && view.phase === 'play');
    wrap.innerHTML = `
      <div class="me-head">
        <span class="me-name">${escapeHtml(p.name)}</span>
        <span class="me-score">${p.score}<small>점</small></span>
        ${p.go ? `<span class="tag go">${p.go}고</span>` : ''}
        <span class="me-need">${need > 0 ? `${view.threshold}점까지 ${need}점` : '고/스톱 가능'}</span>
        <button type="button" class="me-opt-btn" id="btnMeOpt" aria-label="게임 옵션">옵션</button>
      </div>
      <div class="pile-strip mine" data-seat="${mySeat}" role="button" tabindex="0" aria-label="내가 먹은 패 보기">${stripHTML(p.pile)}</div>`;
    wrap.querySelector('.pile-strip').addEventListener('click', () => this.actions.onPile && this.actions.onPile(mySeat));
    const opt = wrap.querySelector('#btnMeOpt');
    if (opt) opt.addEventListener('click', () => this.actions.onMenu && this.actions.onMenu());
    this.pulseStrips(view);
  }

  /* 먹은 패가 늘면 살짝 반짝 */
  pulseStrips(view) {
    document.querySelectorAll('.pile-strip').forEach((s) => {
      const seat = Number(s.dataset.seat);
      const p = view.players.find((x) => x.seat === seat);
      if (!p) return;
      const key = `${p.pile.gwang.length}-${p.pile.yeol.length}-${p.pile.tti.length}-${p.pile.pi.length}-${p.pile.ssangpi.length}`;
      const prev = this.lastPiles.get(seat);
      if (prev && prev !== key) {
        s.classList.remove('grew');
        void s.offsetWidth;
        s.classList.add('grew');
        setTimeout(() => s.classList.remove('grew'), 900);
      }
      this.lastPiles.set(seat, key);
    });
  }

  /* 바닥 카드 크기를 남는 공간에 맞춰 키운다 */
  layoutFloor() {
    const wrap = this.el.floor;
    const items = wrap.querySelectorAll('.floor-card, #deckBox').length;
    if (!items) return;
    const cols = Number(wrap.dataset.cols) || 4;
    const rows = Math.ceil(items / cols);
    const gap = 6;
    const byW = (wrap.clientWidth - (cols - 1) * gap) / cols;
    const byH = ((wrap.clientHeight - (rows - 1) * gap) / rows) / 1.63;
    const w = Math.max(34, Math.min(104, Math.min(byW, byH)));
    wrap.style.setProperty('--fw', `${w.toFixed(1)}px`);
    wrap.style.setProperty('--dw', `${Math.max(34, Math.min(56, w * 0.62)).toFixed(1)}px`);
  }

  /* 겹침 간격을 칸 폭에 맞춰 계산 — 12장이 넘어도 한 줄 안에 들어가게 (2026-12-13 7차) */
  layoutStrips() {
    document.querySelectorAll('.pile-strip').forEach((el) => {
      const cs = getComputedStyle(el);
      const cw = parseFloat(cs.getPropertyValue('--cw')) || 30;
      const groups = [...el.querySelectorAll('.pg')];
      const filled = groups.filter((g) => g.querySelector('.mini'));
      if (!filled.length) {
        el.style.setProperty('--ov', '0px');
        return;
      }
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      const gap = parseFloat(cs.columnGap) || 0;
      const stripW = el.clientWidth - padL - padR - 1; /* 1px 여유: 딱 맞을 때 생기는 미세 넘침 방지 */
      const nCards = filled.reduce((s, g) => s + g.querySelectorAll('.mini').length, 0);

      /* 빈 칸 표시(점)를 넣을지 먼저 정한다. 자리가 빠듯하면 빈 칸을 접는다 */
      const fitStep = (withStubs) => {
        const slots = withStubs ? groups.length : filled.length;
        const stubs = withStubs ? groups.length - filled.length : 0;
        const fixed = filled.length * cw + stubs * 6 + Math.max(0, slots - 1) * gap;
        const overlaps = nCards - filled.length;
        if (!overlaps) return cw * 0.62;
        return (stripW - fixed) / overlaps;
      };
      let withStubs = true;
      if (groups.length > filled.length && fitStep(true) < 5) withStubs = false;
      const step = Math.max(1.2, Math.min(cw * 0.62, fitStep(withStubs))); /* 아주 많아도 절대 넘치지 않게 */
      el.classList.toggle('tight', !withStubs);
      el.style.setProperty('--ov', `${Math.max(0, cw - step).toFixed(1)}px`);
    });
  }

  /* 내 손패: 한 줄에 다 넣되, 장수가 많으면 조금씩 겹쳐서 카드를 크게 유지한다 */
  layoutHand() {
    const wrap = this.el.hand;
    if (!wrap) return;
    const n = wrap.querySelectorAll('.card').length;
    if (!n) { wrap.style.removeProperty('--hcw'); wrap.style.removeProperty('--hov'); return; }
    const cs = getComputedStyle(wrap);
    const gap = parseFloat(cs.columnGap) || 2;
    const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const maxW = parseFloat(cs.getPropertyValue('--hmax')) || 62;
    const avail = wrap.clientWidth - pad - (n - 1) * gap;
    let cw = Math.min(maxW, avail / n);
    let ov = 0;
    if (cw < maxW) {
      /* 조금 겹치면 그만큼 카드를 키울 수 있다 (최대 9px) */
      cw = Math.min(maxW, (avail + (n - 1) * 9) / n);
      ov = n > 1 ? Math.max(0, Math.min(9, (n * cw - avail) / (n - 1))) : 0;
    }
    wrap.style.setProperty('--hcw', `${cw.toFixed(1)}px`);
    wrap.style.setProperty('--hov', `${ov.toFixed(1)}px`);
  }

  renderHand(view, mySeat, myCards) {
    const wrap = this.el.hand;
    const cols = view.players.length > 2 ? 4 : 5;
    wrap.style.setProperty('--hand-cols', String(cols));
    wrap.innerHTML = '';
    const myTurn = view.turn === mySeat && view.phase === 'play' && !view.over;
    (myCards || []).forEach((card) => {
      const isBonus = card.kind === 'bonus';
      const el = makeCard(card, {
        playable: myTurn,
        dim: !myTurn,
        onClick: (c) => {
          if (isBonus) this.actions.onBonus && this.actions.onBonus(c.id);
          else this.actions.onPlay && this.actions.onPlay(c.id);
        },
      });
      el.classList.add('hand-card');
      wrap.appendChild(el);
    });
    if (!(myCards || []).length) {
      const d = document.createElement('div');
      d.className = 'floor-empty';
      d.textContent = '낼 패가 없습니다';
      wrap.appendChild(d);
    }
  }

  /* ── 바닥 아래 힌트 ── */
  renderFoot(view, mySeat) {
    const me = view.players.find((p) => p.seat === mySeat);
    const gwangOnTable = view.floor.filter((c) => c.kind === 'gwang').length;
    const gwangTaken = view.players.reduce((s, p) => s + p.pile.gwang.length, 0);
    if (this.el.footGwang) this.el.footGwang.textContent = `남은 광 ${Math.max(0, 5 - gwangOnTable - gwangTaken)}`;
    if (this.el.footNow) this.el.footNow.textContent = `지금 나면 ${me ? me.score : 0}점`;
  }

  renderBar(view, mySeat) {
    const bar = this.el.bar;
    bar.innerHTML = '';
    const myTurn = view.turn === mySeat;
    const pend = view.pending;

    if (view.over) return;

    if (pend && pend.type === 'gostop' && pend.seat === mySeat) {
      const wrap = document.createElement('div');
      wrap.className = 'gostop-ask';
      wrap.innerHTML = `<span class="ga-score">${pend.score}점</span>
        <span class="ga-q">고? 스톱?</span>`;
      const go = document.createElement('button');
      go.className = 'btn btn-go';
      go.innerHTML = '고<small>계속</small>';
      go.onclick = () => this.actions.onGoStop && this.actions.onGoStop('go');
      const stop = document.createElement('button');
      stop.className = 'btn btn-stop';
      stop.innerHTML = '스톱<small>이번 판 이김</small>';
      stop.onclick = () => this.actions.onGoStop && this.actions.onGoStop('stop');
      bar.appendChild(wrap);
      bar.appendChild(stop);
      bar.appendChild(go);
      return;
    }

    if (pend && pend.type === 'select' && pend.seat === mySeat) {
      const card = pend.cardId ? CARD_BY_ID[pend.cardId] : null;
      if (card) {
        const mini = document.createElement('span');
        mini.className = 'mini-card';
        mini.innerHTML = artFor(card);
        bar.appendChild(mini);
      }
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      hint.innerHTML = `이 패로 먹습니다<br><b>바닥에서 골라 주세요</b>`;
      bar.appendChild(hint);
      return;
    }

    if (pend && pend.type === 'select' && pend.seat !== mySeat) {
      const p = view.players.find((x) => x.seat === pend.seat);
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      hint.textContent = `${p ? p.name : '상대'}님이 먹을 패를 고르는 중…`;
      bar.appendChild(hint);
      return;
    }

    if (pend && pend.type === 'gostop' && pend.seat !== mySeat) {
      const p = view.players.find((x) => x.seat === pend.seat);
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      hint.textContent = `${p ? p.name : '상대'}님이 고/스톱을 고르는 중…`;
      bar.appendChild(hint);
      return;
    }

    const hint = document.createElement('span');
    hint.className = 'hintmsg';
    if (myTurn) hint.innerHTML = '<b>내 차례</b> — 낼 패를 눌러 주세요';
    else {
      const p = view.players.find((x) => x.seat === view.turn);
      hint.textContent = `${p ? p.name : ''} 차례입니다`;
    }
    bar.appendChild(hint);
  }

  /* ── 먹은 패 크게 보기 ── */
  pileModal(seat, view, mySeat) {
    const p = view.players.find((x) => x.seat === seat);
    if (!p) return;
    const gl = groupList(p.pile);
    const sets = pileSets(p.pile);
    const isMe = seat === mySeat;
    const groups = GROUPS.map((g) => {
      const cards = gl[g.key];
      const n = groupCount(g.key, p.pile);
      const body = cards.length
        ? `<div class="pm-cards">${cards.map((c) => `<span class="pm-card" title="${escapeHtml(c.name)}">
             <span class="pm-art">${artFor(c)}</span>${c.bird ? '<b class="pm-tag godori">고도리</b>' : ''}
           </span>`).join('')}</div>`
        : '<div class="pm-none">없음</div>';
      return `<section class="pm-group">
        <h5>${g.name} <b>${n}</b>장</h5>${body}
      </section>`;
    }).join('');
    const near = [];
    const birds = p.pile.yeol.filter((c) => c.bird).length;
    if (birds) near.push(`고도리 ${birds}/3`);
    ['hong', 'cheong', 'cho'].forEach((k) => {
      const c = p.pile.tti.filter((x) => x.tti === k).length;
      if (c) near.push(`${TTI_LABEL[k]} ${c}/3`);
    });
    if (p.pile.gwang.length) near.push(`광 ${p.pile.gwang.length}/3`);
    if (groupCount('pi', p.pile)) near.push(`피 ${groupCount('pi', p.pile)}/10`);
    this.modal(`
      <div class="pm-head">
        <div>
          <div class="pm-who">${escapeHtml(p.name)}${isMe ? ' (나)' : ''} 먹은 패</div>
          <div class="pm-score">${p.score}점${p.go ? ` · ${p.go}고` : ''}</div>
        </div>
        <button class="btn ghost pm-close" id="pmClose">닫기</button>
      </div>
      ${sets.length ? `<div class="pm-sets">${sets.map((s) => `<span>${s}</span>`).join('')}</div>` : '<p class="pm-hint">아직 점수가 되는 조합은 없습니다.</p>'}
      ${near.length ? `<div class="pm-near">${near.map((s) => `<span>${s}</span>`).join('')}</div>` : ''}
      ${groups}
    `, {
      onMount: (box) => box.querySelector('#pmClose').addEventListener('click', () => this.closeModal()),
    });
  }

  /* ── 토스트 ── */
  toast(text, big = false) {
    if (!text) return;
    const wrap = $('toasts');
    const d = document.createElement('div');
    d.className = `toast${big ? ' big' : ''}`;
    d.textContent = text;
    wrap.appendChild(d);
    setTimeout(() => d.remove(), 2300);
    while (wrap.children.length > 3) wrap.firstChild.remove();
  }

  showEvents(events) {
    (events || []).forEach((e) => {
      if (e.id <= this.lastEventId) return;
      this.lastEventId = e.id;
      if (e.type === 'turn' || e.type === 'flip' || e.type === 'start' || e.type === 'select') return;
      const big = ['ppeok', 'ddadak', 'jjok', 'go', 'end'].includes(e.type);
      this.toast(e.text, big);
      if (big && ['ppeok', 'ddadak', 'jjok', 'go'].includes(e.type)) {
        try { anim.loud(e.type); } catch (err2) { /* 무시 */ }
      }
    });
  }

  resetEvents() { this.lastEventId = 0; this.lastPiles.clear(); }

  /* ── 모달 ── */
  modal(html, opts = {}) {
    const wrap = $('modalWrap');
    const box = $('modal');
    box.innerHTML = html;
    wrap.classList.remove('hidden');
    if (opts.onMount) opts.onMount(box);
    return box;
  }

  closeModal() {
    $('modalWrap').classList.add('hidden');
    $('modal').innerHTML = '';
  }

  rulesModal() {
    const html = `
      <div class="rules">
        <h3>고스톱 규칙 (이 앱 기준)</h3>
        <h4>기본 진행</h4>
        <p>내 차례에 <b>손패 1장</b>을 내고, 바로 <b>더미에서 1장</b>을 뒤집습니다.
        바닥에 같은 달 패가 있으면 가져옵니다. 같은 달 2장이 바닥에 있으면 <b>고르는 창</b>이 뜹니다.</p>
        <p>2인 맞고는 <b>10장씩, 바닥 8장, 7점</b>이 기준이고, 3인 고스톱은 <b>7장씩, 바닥 6장, 3점</b>이 기준입니다.</p>
        <p>내가 먹은 패는 <b>아래 왼쪽</b>, 상대가 먹은 패는 <b>위쪽</b>에 광·열·띠·피로 나뉘어 보입니다.
        겹친 패를 <b>누르면 크게</b> 펼쳐 볼 수 있습니다.</p>
        <h4>쪽 · 따닥 · 뻑</h4>
        <p><b>쪽</b> — 짝이 없어 바닥에 놓은 패를, 뒤집은 패가 그대로 먹는 것.</p>
        <p><b>따닥</b> — 한 턴에 같은 달 4장을 모두 가져오는 것.</p>
        <p><b>뻑</b> — 손패로 먹은 뒤 뒤집은 패까지 같은 달이면, 그 3장은 바닥에 묻힙니다.
        나중에 그 달 마지막 1장을 내는 사람이 <b>4장을 모두</b> 가져갑니다.</p>
        <p>쪽·따닥·뻑 먹기에서는 상대의 피를 1장씩 가져옵니다.</p>
        <h4>점수</h4>
        <p><b>광</b> 3광 3점(비광이 섞이면 2점), 4광 4점, 5광 15점</p>
        <p><b>열끗</b> 5장부터 1점, 1장마다 +1 / <b>고도리</b>(2·4·8월 새) 3장 5점</p>
        <p><b>띠</b> 5장부터 1점, 1장마다 +1 / <b>홍단</b>(1·2·3월)·<b>청단</b>(6·9·10월)·<b>초단</b>(4·5·7월) 각 3점</p>
        <p><b>피</b> 10장부터 1점, 1장마다 +1 (쌍피·보너스피는 2장으로 셈)</p>
        <p>9월 국진(술잔)은 이 앱에서 <b>열끗</b>으로 셉니다.</p>
        <h4>고 · 스톱 · 박</h4>
        <p>기준 점수에 닿으면 <b>고</b>를 부르거나 <b>스톱</b>합니다. 고는 1회에 2배(2고 4배, 3고 8배).</p>
        <p><b>광박</b> 이긴 사람이 광으로 점수를 냈고 진 사람의 광이 없으면 2배,
        <b>피박</b> 이긴 사람이 피로 점수를 냈고 진 사람의 피가 5장 미만이면 2배,
        <b>고박</b> 고를 부른 사람이 지면 2배.</p>
        <h4>보너스피 · 턴 제한</h4>
        <p>보너스피는 바닥에 깔리면 <b>선</b>(먼저 시작한 사람)이, 손에 들어오면 그 사람이 바로 자기 피(2장)로 먹고 더미에서 1장을 보충합니다.
        뒤집다 나와도 먹고 1장 더 뒤집습니다. 손에 있는 동안 눌러서 먹을 수도 있습니다.</p>
        <p>턴 제한은 기본 <b>제한 없음</b>입니다. 30초·15초를 고르면 그 시간이 지나 자동으로 패를 냅니다.</p>
        <div class="mbtns"><button class="btn primary" id="mClose">알겠습니다</button></div>
      </div>`;
    this.modal(html, {
      onMount: (box) => box.querySelector('#mClose').addEventListener('click', () => this.closeModal()),
    });
  }
}

export function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

export { MONTHS };
