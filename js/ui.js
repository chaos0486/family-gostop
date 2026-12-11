/* 화면 그리기 */
import { cardSVG, MONTHS, CARD_BY_ID } from './deck.js?v=20261212i';

const svgCache = new Map();
function svgFor(card) {
  if (!svgCache.has(card.id)) svgCache.set(card.id, cardSVG(card));
  return svgCache.get(card.id);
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

export class Table {
  constructor() {
    this.el = {
      mode: $('gMode'), sub: $('gSub'), deck: $('gDeck'),
      opp: $('oppArea'), floor: $('floor'), me: $('meArea'),
      hand: $('hand'), bar: $('actionBar'),
    };
    this.actions = {};
    this.lastEventId = 0;
  }

  setActions(a) { this.actions = a || {}; }

  /* ── 점수 요약 태그 ── */
  static scoreTags(pile) {
    const c = {
      gwang: pile.gwang.length,
      yeol: pile.yeol.length,
      tti: pile.tti.length,
      pi: pile.pi.length + pile.ssangpi.length * 2,
    };
    return [
      ['광', c.gwang], ['열', c.yeol], ['띠', c.tti], ['피', c.pi],
    ];
  }

  render(view, mySeat, myCards) {
    if (!view) return;
    const info = view.info || {};
    this.el.mode.textContent = info.label || '';
    const bonusTxt = view.bonusCount ? `보너스피 ${view.bonusCount}장` : '보너스피 0장';
    this.el.sub.textContent = `${view.threshold}점 · ${bonusTxt}`;
    this.el.deck.textContent = view.deckCount;

    this.renderOpponents(view, mySeat);
    this.renderFloor(view, mySeat);
    this.renderMe(view, mySeat);
    this.renderHand(view, mySeat, myCards);
    this.renderBar(view, mySeat);
  }

  renderOpponents(view, mySeat) {
    const wrap = this.el.opp;
    wrap.innerHTML = '';
    view.players.forEach((p) => {
      if (p.seat === mySeat) return;
      const d = document.createElement('div');
      d.className = `opp${view.turn === p.seat && !view.over ? ' turn' : ''}`;
      const tags = Table.scoreTags(p.pile)
        .map(([k, v]) => `<span class="tag">${k} ${v}</span>`).join('');
      d.innerHTML = `
        <div class="opp-top">
          <span class="opp-name">${escapeHtml(p.name)}</span>
          <span class="opp-score">${p.score}점</span>
        </div>
        <div class="opp-meta">
          <span class="hand-dots">${'<i></i>'.repeat(p.handCount)}</span>
          <span>${p.handCount}장</span>
          ${p.go ? `<span class="tag go">${p.go}고</span>` : ''}
        </div>
        <div class="opp-meta">${tags}</div>`;
      wrap.appendChild(d);
    });
  }

  renderFloor(view, mySeat) {
    const wrap = this.el.floor;
    wrap.innerHTML = '';
    const pend = view.pending;
    const mySelect = pend && pend.type === 'select' && pend.seat === mySeat;
    const bykMonths = {};
    view.floor.forEach((c) => { bykMonths[c.month] = (bykMonths[c.month] || 0) + 1; });

    if (!view.floor.length) {
      const d = document.createElement('div');
      d.className = 'floor-empty';
      d.textContent = '바닥에 패가 없습니다';
      wrap.appendChild(d);
      return;
    }

    view.floor.forEach((card) => {
      const isOption = mySelect && pend.options.includes(card.id);
      const el = makeCard(card, {
        byk: bykMonths[card.month] >= 3,
        hl: !!isOption,
        playable: !!isOption,
        onClick: (c) => this.actions.onSelect && this.actions.onSelect(c.id),
      });
      wrap.appendChild(el);
    });
  }

  renderMe(view, mySeat) {
    const wrap = this.el.me;
    const p = view.players.find((x) => x.seat === mySeat);
    wrap.innerHTML = '';
    if (!p) return;
    const tags = Table.scoreTags(p.pile).map(([k, v]) => `<span class="tag">${k} ${v}</span>`).join('');
    wrap.innerHTML = `
      <span class="me-name">${escapeHtml(p.name)}</span>
      <span class="me-score">${p.score}점</span>
      <span class="me-tags">${tags}${p.go ? `<span class="tag go">${p.go}고</span>` : ''}</span>`;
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
      wrap.appendChild(el);
    });
    if (!(myCards || []).length) {
      const d = document.createElement('div');
      d.className = 'floor-empty';
      d.textContent = '낼 패가 없습니다';
      wrap.appendChild(d);
    }
  }

  renderBar(view, mySeat) {
    const bar = this.el.bar;
    bar.innerHTML = '';
    const myTurn = view.turn === mySeat;
    const pend = view.pending;

    if (view.over) return;

    if (pend && pend.type === 'gostop' && pend.seat === mySeat) {
      const go = document.createElement('button');
      go.className = 'btn btn-go';
      go.textContent = '고!';
      go.onclick = () => this.actions.onGoStop && this.actions.onGoStop('go');
      const stop = document.createElement('button');
      stop.className = 'btn btn-stop';
      stop.textContent = '스톱';
      stop.onclick = () => this.actions.onGoStop && this.actions.onGoStop('stop');
      bar.appendChild(go);
      bar.appendChild(stop);
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      hint.textContent = `${pend.score}점 — 더 하시겠어요?`;
      bar.appendChild(hint);
      return;
    }

    if (pend && pend.type === 'select' && pend.seat === mySeat) {
      const card = pend.cardId ? CARD_BY_ID[pend.cardId] : null;
      if (card) {
        const mini = document.createElement('span');
        mini.className = 'mini-card';
        mini.innerHTML = svgFor(card);
        bar.appendChild(mini);
      }
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      hint.textContent = '이 패로 먹습니다 — 바닥에서 하나 골라 주세요';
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
      const hint = document.createElement('span');
      hint.className = 'hintmsg';
      const p = view.players.find((x) => x.seat === pend.seat);
      hint.textContent = `${p ? p.name : '상대'}님이 고/스톱을 고르는 중…`;
      bar.appendChild(hint);
      return;
    }

    const hint = document.createElement('span');
    hint.className = 'hintmsg';
    if (myTurn) hint.textContent = '내 차례 — 낼 패를 눌러 주세요';
    else {
      const p = view.players.find((x) => x.seat === view.turn);
      hint.textContent = `${p ? p.name : ''} 차례입니다`;
    }
    bar.appendChild(hint);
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
    });
  }

  resetEvents() { this.lastEventId = 0; }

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

export function pileMiniHTML(pile, limit = 20) {
  const all = [...pile.gwang, ...pile.yeol, ...pile.tti, ...pile.pi, ...pile.ssangpi].slice(0, limit);
  return `<div class="pile-view">${all.map((c) => `<span class="mini">${svgFor(c)}</span>`).join('')}</div>`;
}

export { MONTHS };
