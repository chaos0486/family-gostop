/* 앱 시작·화면 전환·게임 진행 */
import {
  createGame, playHand, chooseFloor, declareGostop, playBonus, publicState, scorePile, MODES,
} from './engine.js?v=20261213X';
import { CARD_BY_ID } from './deck.js?v=20261213X';
import { Table, escapeHtml } from './ui.js?v=20261213X';
import * as sfx from './sound.js?v=20261213X';
import { aiPickCard, aiPickFloor, aiGoStop } from './ai.js?v=20261213X';
import { Room } from './room.js?v=20261213X';

const $ = (id) => document.getElementById(id);
const cfg = Object.assign(
  { level: 'mid', bonus: 0, timer: 0, sound: 'on', name: '재욱' },
  JSON.parse(localStorage.getItem('gostop.cfg') || '{}'),
);
const saveCfg = () => localStorage.setItem('gostop.cfg', JSON.stringify(cfg));
const lvl = () => cfg.level;

/* ── 화면 ─────────────────────────────────────────── */
const screens = { home: $('home'), room: $('room'), game: $('game') };
let screenNow = 'home';
function show(name) {
  Object.keys(screens).forEach((k) => screens[k].classList.toggle('hidden', k !== name));
  screenNow = name;
  if (name !== 'game') stopTimer();
}

const table = new Table();

const S = {
  kind: null, mode: null, state: null, view: null, mySeat: 0, myHandIds: [],
  room: null, isHost: false, seatOf: new Map(), resultShown: false, timerKey: null,
};
let aiTimer = null;
let timerId = null;
let clockId = null;

/* ── 설정 ─────────────────────────────────────────── */
function bindSeg(id, key) {
  const el = $(id);
  if (!el) return;
  el.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('on', String(cfg[key]) === b.dataset.v);
    b.addEventListener('click', () => {
      el.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      const raw = b.dataset.v;
      cfg[key] = /^-?\d+$/.test(raw) ? Number(raw) : raw;
      saveCfg();
      sfx.setMuted(cfg.sound === 'off');
      if (key === 'sound') {
        if (cfg.sound === 'on') sfx.unlock();
        $('btnSoundGame').textContent = cfg.sound === 'on' ? '🔊' : '🔇';
      }
    });
  });
}
bindSeg('segLevel', 'level');
bindSeg('segBonus', 'bonus');
bindSeg('segTimer', 'timer');
bindSeg('segSound', 'sound');
sfx.setMuted(cfg.sound === 'off');
$('btnSoundGame').textContent = cfg.sound === 'on' ? '🔊' : '🔇';

$('btnSoundGame').addEventListener('click', () => {
  cfg.sound = cfg.sound === 'on' ? 'off' : 'on';
  saveCfg();
  sfx.setMuted(cfg.sound === 'off');
  $('btnSoundGame').textContent = cfg.sound === 'on' ? '🔊' : '🔇';
  document.querySelectorAll('#segSound button').forEach((b) => {
    b.classList.toggle('on', b.dataset.v === cfg.sound);
  });
});

$('btnRules').addEventListener('click', () => table.rulesModal());
$('btnMenu').addEventListener('click', openMenu);
document.querySelectorAll('[data-back]').forEach((b) => {
  b.addEventListener('click', () => show(b.dataset.back));
});

/* ── 모드 선택 ────────────────────────────────────── */
document.querySelectorAll('.mode-btn').forEach((b) => {
  b.addEventListener('click', () => {
    sfx.unlock();
    const mode = b.dataset.mode;
    if (mode === 'room') { openRoomScreen(); return; }
    startAIGame(mode);
  });
});

/* ── AI 대전 ──────────────────────────────────────── */
/* 세로로 열었을 때 "가로로 돌리면 먹은 패가 잘 보여요" 안내를 잠깐 보여 준다 (9초 뒤 사라짐) */
let rotateHintTimer = null;
function showRotateHint() {
  const el = $('rotateHint');
  if (!el) return;
  el.classList.remove('gone');
  clearTimeout(rotateHintTimer);
  rotateHintTimer = setTimeout(() => el.classList.add('gone'), 9000);
}

function startAIGame(mode) {
  const names = mode === 'matgo' ? ['나', 'AI 상대'] : ['나', 'AI 1', 'AI 2'];
  const seats = names.map((n, i) => (i === 0
    ? { name: cfg.name || '나' }
    : { name: n, isAI: true, difficulty: lvl() }));
  S.kind = 'ai';
  S.mode = mode;
  S.state = createGame({ mode, seats, bonus: cfg.bonus });
  S.mySeat = 0;
  S.view = null;
  S.resultShown = false;
  S.room = null;
  table.resetEvents();
  show('game');
  showRotateHint();
  render();
  pumpAI();
}

/* ── 렌더 ─────────────────────────────────────────── */
function currentView() {
  if (S.kind === 'guest') return S.view;
  if (!S.state) return null;
  return publicState(S.state);
}

function myCards() {
  if (S.kind === 'guest') return (S.myHandIds || []).map((id) => CARD_BY_ID[id]).filter(Boolean);
  if (!S.state) return [];
  return S.state.players[S.mySeat] ? S.state.players[S.mySeat].hand : [];
}

function render() {
  const view = currentView();
  if (!view) return;
  table.render(view, S.mySeat, myCards());
  table.showEvents(view.events);
  table.setActions({
    onPlay: onPlayCard,
    onSelect: onSelectFloor,
    onGoStop: onGoStop,
    onBonus: onBonusCard,
    onMenu: openMenu,
    onPile: (seat) => table.pileModal(seat, view, S.mySeat),
  });
  if (view.over) showResult(view);
  else startMyTimer(view);
}

/* ── 내 동작 ──────────────────────────────────────── */
function onPlayCard(cardId) {
  if (S.kind === 'guest') { S.room.action({ type: 'play', cardId }); return; }
  if (!S.state || S.state.turn !== S.mySeat || S.state.phase !== 'play') return;
  sfx.unlock();
  sfx.slap();
  const r = playHand(S.state, S.mySeat, cardId);
  if (!r.ok) { table.toast(r.reason || '낼 수 없습니다'); return; }
  afterLocal();
}

function onBonusCard(cardId) {
  if (S.kind === 'guest') { S.room.action({ type: 'bonus', cardId }); return; }
  const r = playBonus(S.state, S.mySeat, cardId);
  if (r.ok) { sfx.bonus(); afterLocal(); }
}

function onSelectFloor(floorId) {
  if (S.kind === 'guest') { S.room.action({ type: 'select', floorId }); return; }
  if (!S.state || !S.state.pending) return;
  sfx.eat();
  const r = chooseFloor(S.state, S.mySeat, floorId);
  if (!r.ok) { table.toast(r.reason || '고를 수 없습니다'); return; }
  afterLocal();
}

function onGoStop(choice) {
  if (S.kind === 'guest') { S.room.action({ type: 'gostop', choice }); return; }
  if (choice === 'go') sfx.go(); else sfx.stop();
  const r = declareGostop(S.state, S.mySeat, choice);
  if (!r.ok) { table.toast(r.reason || ''); return; }
  afterLocal();
}

function afterLocal() {
  stopTimer();
  render();
  if (S.state && S.state.over) { if (S.kind === 'host') broadcastSnaps(); return; }
  pumpAI();
  if (S.kind === 'host') broadcastSnaps();
}

/* ── AI · 자동 진행 ───────────────────────────────── */
function seatIsAuto(seat) {
  if (S.kind === 'ai') return !!S.state.players[seat].isAI;
  if (S.kind === 'host') {
    if (seat === S.mySeat) return false;
    const part = S.state && [...S.seatOf.entries()].find(([, s]) => s === seat);
    if (!part) return true;
    const id = part[0];
    return !S.room.participants.some((p) => p.id === id);
  }
  return false;
}

/* ── 2026-12-13 어르신 맞춤 템포: 애니메이션이 끝난 뒤에 다음 차례 ──
   AI가 내기 전에 잠깐 뜸을 들여, 어르신이 방금 무슨 일이 있었는지 볼 시간을 준다 */
const AI_TEMPO = { play: 1200, select: 1150, gostop: 1200, bonus: 800 };
let aiGen = 0;

function later(ms, fn, gen) {
  const p = table && table.animDone ? table.animDone() : Promise.resolve();
  Promise.resolve(p).catch(() => {}).then(() => {
    if (gen !== aiGen) return;
    aiTimer = setTimeout(() => {
      if (gen !== aiGen) return;
      fn();
    }, ms);
  });
}

function pumpAI() {
  clearTimeout(aiTimer);
  aiTimer = null;
  const gen = ++aiGen;
  const st = S.state;
  if (!st || st.over || S.kind === 'guest') return;

  if (st.phase === 'gostop') {
    const seat = st.pending.seat;
    if (seatIsAuto(seat)) {
      later(AI_TEMPO.gostop, () => {
        const choice = aiGoStop(st, seat, lvl());
        if (choice === 'go') sfx.go(); else sfx.stop();
        declareGostop(st, seat, choice);
        render();
        pumpAI();
        if (S.kind === 'host') broadcastSnaps();
      }, gen);
    }
    return;
  }
  if (st.phase === 'select') {
    const seat = st.pending.seat;
    if (seatIsAuto(seat)) {
      later(AI_TEMPO.select, () => {
        const pick = aiPickFloor(st, seat, st.pending.options, lvl());
        if (pick) chooseFloor(st, seat, pick.id);
        render();
        pumpAI();
        if (S.kind === 'host') broadcastSnaps();
      }, gen);
    }
    return;
  }
  if (st.phase === 'play' && seatIsAuto(st.turn)) {
    later(AI_TEMPO.play, aiTurn, gen);
  }
}

function aiTurn() {
  const st = S.state;
  if (!st || st.over || st.phase !== 'play') return;
  const seat = st.turn;
  if (!seatIsAuto(seat)) return;
  const pick = aiPickCard(st, seat, lvl());
  if (!pick) return;
  if (pick.bonus) {
    playBonus(st, seat, pick.cardId);
    sfx.bonus();
    render();
    later(AI_TEMPO.bonus, aiTurn, aiGen);
    if (S.kind === 'host') broadcastSnaps();
    return;
  }
  sfx.slap();
  playHand(st, seat, pick.cardId);
  afterLocal();
}

/* ── 턴 제한 시간 ─────────────────────────────────── */
function stopTimer() {
  if (timerId) { clearTimeout(timerId); timerId = null; }
  if (clockId) { clearInterval(clockId); clockId = null; }
  S.timerKey = null;
  const t = document.querySelector('.action-bar .timer');
  if (t) t.remove();
  const bar = $('actionBar');
  /* 타이머를 지웠더니 안내 한 줄만 남으면 가로에서 다시 접는다 */
  if (bar) bar.classList.remove('bar-timer');
  if (bar && bar.children.length === 1 && bar.firstElementChild.classList.contains('hintmsg')) bar.classList.add('bar-hintonly');
}

function startMyTimer(view) {
  if (!cfg.timer) return;
  const myTurnNow = view.turn === S.mySeat && view.phase === 'play' && !view.pending;
  const key = `${view.turnNo}-${view.turn}-${view.phase}`;
  if (!myTurnNow) { stopTimer(); return; }
  if (S.timerKey === key) return;
  stopTimer();
  S.timerKey = key;
  const sec = cfg.timer;
  const span = document.createElement('span');
  span.className = 'timer';
  span.textContent = `${sec}`;
  $('actionBar').appendChild(span);
  /* 타이머가 떠 있는 동안은 가로에서도 액션 바를 펼친다(타이머는 띄우지 않고 제자리에) */
  $('actionBar').classList.remove('bar-hintonly');
  $('actionBar').classList.add('bar-timer');
  let left = sec;
  clockId = setInterval(() => {
    left -= 1;
    span.textContent = `${Math.max(0, left)}`;
    if (left <= 0) {
      clearInterval(clockId); clockId = null;
      autoPlayMine();
    }
  }, 1000);
}

function autoPlayMine() {
  if (S.kind === 'guest') { guestAutoPlay(); return; }
  const st = S.state;
  if (!st || st.over || st.phase !== 'play' || st.turn !== S.mySeat) return;
  const pick = aiPickCard(st, S.mySeat, 'mid');
  if (!pick) return;
  table.toast('시간이 되어 자동으로 냈습니다');
  if (pick.bonus) playBonus(st, S.mySeat, pick.cardId);
  else { sfx.slap(); playHand(st, S.mySeat, pick.cardId); }
  afterLocal();
}

function guestAutoPlay() {
  const v = S.view;
  if (!v || !S.room) return;
  const hand = (S.myHandIds || []).map((id) => CARD_BY_ID[id]).filter(Boolean);
  if (!hand.length) return;
  table.toast('시간이 되어 자동으로 냈습니다');
  const bonus = hand.find((c) => c.kind === 'bonus');
  if (bonus) { S.room.action({ type: 'bonus', cardId: bonus.id }); return; }
  const pick = hand.find((c) => v.floor.some((f) => f.month === c.month)) || hand[0];
  S.room.action({ type: 'play', cardId: pick.id });
}

/* ── 정산 ─────────────────────────────────────────── */
function showResult(view) {
  if (S.resultShown) return;
  S.resultShown = true;
  const res = view.result;
  const meIsWinner = res && res.winnerSeat === S.mySeat;

  if (res) {
    const parts = (res.parts || []).map((p) => `<span class="miss">${escapeHtml(p.text)}</span>`).join('');
    const rows = res.rows.map((r) => `
      <li><span>${escapeHtml(r.name)} <small style="color:#8b7f6a">${r.score}점${r.notes.length ? ` · ${r.notes.join(' ')}` : ''}</small></span>
      <b style="color:#b23a2e">${meIsWinner ? '+' : '−'}${r.points}</b></li>`).join('');
    table.modal(`
      <div class="result-hero">
        <div class="who">${res.reason === 'deck' ? '패가 다 떨어져' : '스톱'} 정산</div>
        <div class="big">${escapeHtml(res.winnerName)} 승리</div>
        <div class="pts">${res.score}점${res.go ? ` · ${res.go}고 ×${res.goMult}` : ''}</div>
      </div>
      <div class="miss-list">${parts}</div>
      <ul class="list" style="margin-top:12px">${rows}</ul>
      <div class="mbtns">
        <button class="btn" id="mHome">홈으로</button>
        ${S.kind !== 'guest' ? '<button class="btn primary" id="mAgain">한 판 더</button>' : ''}
      </div>`, {
      onMount: (box) => {
        box.querySelector('#mHome').addEventListener('click', () => { table.closeModal(); goHome(); });
        const again = box.querySelector('#mAgain');
        if (again) again.addEventListener('click', () => { table.closeModal(); restart(); });
      },
    });
    if (meIsWinner) sfx.win(); else sfx.lose();
  } else {
    table.modal(`
      <div class="result-hero"><div class="big">나가리</div><div class="pts">점수 없이 끝났습니다</div></div>
      <div class="mbtns">
        <button class="btn" id="mHome">홈으로</button>
        ${S.kind !== 'guest' ? '<button class="btn primary" id="mAgain">한 판 더</button>' : ''}
      </div>`, {
      onMount: (box) => {
        box.querySelector('#mHome').addEventListener('click', () => { table.closeModal(); goHome(); });
        const again = box.querySelector('#mAgain');
        if (again) again.addEventListener('click', () => { table.closeModal(); restart(); });
      },
    });
  }
}

function restart() {
  if (S.kind === 'ai') { startAIGame(S.mode); return; }
  if (S.kind === 'host') { hostStartGame(); return; }
}

/* ── 메뉴 ─────────────────────────────────────────── */
function openMenu() {
  table.modal(`
    <h3>잠시 쉬어갈까요?</h3>
    <p>${S.kind === 'guest' ? '방장이 새 판을 시작하면 다시 이어집니다.' : '급하지 않게, 천천히 두세요.'}</p>
    <div class="mbtns">
      <button class="btn" id="mExit">나가기</button>
      <button class="btn" id="mRules">규칙 보기</button>
      <button class="btn primary" id="mClose">계속하기</button>
    </div>`, {
    onMount: (box) => {
      box.querySelector('#mClose').addEventListener('click', () => table.closeModal());
      box.querySelector('#mRules').addEventListener('click', () => table.rulesModal());
      box.querySelector('#mExit').addEventListener('click', () => { table.closeModal(); goHome(); });
    },
  });
}

function goHome() {
  clearTimeout(aiTimer);
  stopTimer();
  table.closeModal();
  if (S.room) {
    if (S.kind === 'host' || S.kind === 'guest') S.room.notice({ type: 'bye', name: cfg.name, host: S.kind === 'host' });
    S.room.leave();
    S.room = null;
  }
  S.kind = null; S.state = null; S.view = null;
  S.resultShown = false;
  $('lobbyPanel').hidden = true;
  $('connBar').classList.add('hidden');
  show('home');
}

window.addEventListener('pagehide', () => { if (S.room) S.room.leave(); });

/* ══ 가족 실시간 방 ══════════════════════════════════ */
function openRoomScreen() {
  $('nameInput').value = cfg.name || '재욱';
  document.querySelectorAll('#nameChips button').forEach((b) => {
    b.classList.toggle('on', b.dataset.name === cfg.name);
  });
  $('codeInput').value = '';
  $('roomStatus').textContent = '';
  $('lobbyPanel').hidden = true;
  show('room');
}

document.querySelectorAll('#nameChips button').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('#nameChips button').forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    $('nameInput').value = b.dataset.name;
    cfg.name = b.dataset.name; saveCfg();
  });
});
$('nameInput').addEventListener('input', (e) => {
  cfg.name = e.target.value.trim() || '나';
  saveCfg();
});

let pendingHost = false;

async function retryConnect() {
  if (!S.room) return;
  const bar = $('connBar');
  bar.textContent = '다시 연결하는 중…';
  try {
    await S.room.reconnect();
    bar.classList.add('hidden');
    if (S.kind === 'guest') S.room.action({ type: 'resync' });
    else if (S.kind === 'host') broadcastSnaps();
    table.toast('다시 연결되었습니다');
  } catch (e) {
    bar.innerHTML = `연결 실패: ${escapeHtml(e.message || '')}`;
  }
}
async function connectRoom(code, isHost) {
  const name = ($('nameInput').value || cfg.name || '나').trim().slice(0, 8);
  $('roomStatus').textContent = '연결하는 중…';
  if (S.room) { try { await S.room.leave(); } catch (e) { /* noop */ } S.room = null; }
  const room = new Room({
    code, name, isHost,
    onPresence: renderLobby,
    onAction: handleRemoteAction,
    onSnap: handleSnap,
    onNotice: (msg) => {
      if (msg.type === 'bye') {
        table.toast(`${msg.name || '한 사람'}님이 나갔습니다`);
        if (msg.host) {
          table.modal(`
            <h3>방장이 나갔습니다</h3>
            <p>새로 방을 만들거나 다른 방 번호로 다시 들어가 주세요.</p>
            <div class="mbtns"><button class="btn primary" id="mOut">홈으로</button></div>`, {
            onMount: (box) => box.querySelector('#mOut').addEventListener('click', () => { table.closeModal(); goHome(); }),
          });
        }
      }
    },
    onStatus: (s) => {
      const bar = $('connBar');
      if (s === 'lost') {
        bar.innerHTML = '연결이 끊겼습니다 &nbsp;<button class="btn" style="flex:0 0 auto;padding:6px 12px;font-size:13px" id="btnReconnect">다시 연결</button>';
        bar.classList.remove('hidden');
        const b = $('btnReconnect');
        if (b) b.addEventListener('click', () => retryConnect());
        if (!S.autoRetried) {
          S.autoRetried = true;
          setTimeout(() => { S.autoRetried = false; retryConnect(); }, 3000);
        }
      }
      if (s === 'ok') bar.classList.add('hidden');
    },
  });
  try {
    await room.connect();
  } catch (e) {
    $('roomStatus').textContent = `연결 실패: ${e.message}`;
    return;
  }
  S.room = room;
  S.isHost = isHost;
  $('roomStatus').textContent = '';
  $('lobbyPanel').hidden = false;
  $('lobbyCode').textContent = code;
  $('lobbyHint').textContent = isHost ? '이 번호를 가족에게 알려주세요' : '방장이 시작하기를 기다리는 중';
  $('btnRoomStart').hidden = !isHost;
  $('lobbyMsg').textContent = '';
  renderLobby(room.participants);
}

$('btnCreateRoom').addEventListener('click', () => {
  sfx.unlock();
  const code = String(Math.floor(1000 + Math.random() * 9000));
  connectRoom(code, true);
});

$('btnJoinRoom').addEventListener('click', () => {
  sfx.unlock();
  const code = ($('codeInput').value || '').trim();
  if (!/^\d{4}$/.test(code)) { $('roomStatus').textContent = '방 번호 4자리를 넣어 주세요'; return; }
  connectRoom(code, false);
});

$('btnRoomLeave').addEventListener('click', () => {
  if (S.room) { S.room.notice({ type: 'bye', name: cfg.name }); S.room.leave(); S.room = null; }
  $('lobbyPanel').hidden = true;
  show('home');
});

function renderLobby(list) {
  if (!$('lobbyList')) return;
  const parts = list || [];
  $('lobbyCount').textContent = `${parts.length}명`;
  $('lobbyList').innerHTML = parts.map((p) => `
    <li><span>${escapeHtml(p.name || '이름없음')}</span>
      ${p.host ? '<small>방장</small>' : ''}
      ${p.id === (S.room && S.room.id) ? '<small>(나)</small>' : ''}</li>`).join('');
  const canStart = S.isHost && parts.length >= 2 && parts.length <= 3;
  $('btnRoomStart').disabled = !canStart;
  $('btnRoomStart').textContent = parts.length > 3
    ? '3명까지만 들어갈 수 있습니다'
    : `게임 시작 (${parts.length}명)`;
  if (!S.isHost) $('lobbyMsg').textContent = parts.length >= 2 ? '방장이 시작하면 바로 시작됩니다' : '한 명 더 기다리는 중…';
}

$('btnRoomStart').addEventListener('click', () => {
  if (hostStartGame()) {
    S.room.notice({ type: 'start' });
  }
});

function hostStartGame() {
  const room = S.room;
  if (!room) return false;
  const parts = [...room.participants];
  if (parts.length < 2) { table.toast('두 명부터 시작할 수 있습니다'); return false; }
  const ordered = parts
    .sort((a, b) => (b.host ? 1 : 0) - (a.host ? 1 : 0) || (a.joined || 0) - (b.joined || 0))
    .slice(0, 3);
  const mode = ordered.length >= 3 ? 'gostop3' : 'matgo';
  const seats = ordered.map((p) => ({ name: p.name || '손님' }));
  S.kind = 'host';
  S.mode = mode;
  S.mySeat = Math.max(0, ordered.findIndex((p) => p.id === room.id));
  S.seatOf = new Map(ordered.map((p, i) => [p.id, i]));
  S.state = createGame({ mode, seats, bonus: cfg.bonus });
  S.resultShown = false;
  table.resetEvents();
  show('game');
  showRotateHint();
  render();
  broadcastSnaps();
  pumpAI();
  return true;
}

function broadcastSnaps() {
  if (S.kind !== 'host' || !S.room || !S.state) return;
  const view = publicState(S.state);
  S.room.participants.forEach((p) => {
    const seat = S.seatOf.get(p.id);
    if (seat == null || seat === S.mySeat) return;
    S.room.sendSnap(p, {
      view, seat, hand: S.state.players[seat].hand.map((c) => c.id),
    });
  });
}

function handleRemoteAction(msg) {
  if (S.kind !== 'host' || !S.state) return;
  const seat = S.seatOf.get(msg.from);
  if (seat == null) return;
  if (msg.type === 'resync') { broadcastSnaps(); return; }
  if (S.state.over) return;
  if (msg.type === 'play') playHand(S.state, seat, msg.cardId);
  else if (msg.type === 'select') chooseFloor(S.state, seat, msg.floorId);
  else if (msg.type === 'gostop') declareGostop(S.state, seat, msg.choice);
  else if (msg.type === 'bonus') playBonus(S.state, seat, msg.cardId);
  afterLocal();
}

function handleSnap(payload) {
  if (!payload || !payload.view) return;
  S.kind = 'guest';
  S.view = payload.view;
  S.mySeat = payload.seat != null ? payload.seat : 0;
  S.myHandIds = payload.hand || [];
  S.mode = payload.view.mode;
  if (!S.state && !payload.view.over && payload.view.turnNo === 0) S.resultShown = false;
  if (screenNow !== 'game') {
    S.resultShown = false;
    table.resetEvents();
    show('game');
  }
  render();
}

/* ── 시작 ─────────────────────────────────────────── */
show('home');
window.__ready = true;
window.GOSTOP = { S, cfg, table };
