/* 가족 실시간 방 — Supabase Realtime Broadcast
   방장(host)이 규칙 엔진을 돌리고, 각자에게 자기 패만 담은 화면(snap)을 보낸다.
   - 공용 채널  : gostop-{방번호}          (접속자 presence, 손님의 action 전달)
   - 개인 채널  : gostop-{방번호}-{토큰}   (방장 → 그 사람 화면 snap)
*/
const SUPABASE_URL = 'https://wiexzzvfevhjfhdlzdpu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_a-ogQ450E5hwXlzJ1Jd21A_f4nTDwNn';

function rid(n = 8) {
  let s = '';
  const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
  for (let i = 0; i < n; i += 1) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export class Room {
  constructor({ code, name, isHost, onPresence, onAction, onSnap, onNotice, onStatus }) {
    this.code = code;
    this.name = name;
    this.isHost = !!isHost;
    this.id = rid(6);
    this.token = rid(10);
    this.joined = Date.now();
    this.onPresence = onPresence || (() => {});
    this.onAction = onAction || (() => {});
    this.onSnap = onSnap || (() => {});
    this.onNotice = onNotice || (() => {});
    this.onStatus = onStatus || (() => {});
    this.privateChannels = new Map(); // token -> channel (host가 보내는 용)
    this.participants = [];
    this.closed = false;
  }

  static available() {
    return typeof window !== 'undefined' && window.supabase && window.supabase.createClient;
  }

  get topic() { return `gostop-${this.code}`; }
  privateTopic(token) { return `gostop-${this.code}-${token}`; }

  async connect() {
    if (!Room.available()) throw new Error('실시간 모듈을 불러오지 못했습니다');
    this.closed = false;
    this.sb = this.sb || window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      realtime: { params: { eventsPerSecond: 20 } },
      auth: { persistSession: false },
    });

    this.ch = this.sb.channel(this.topic, {
      config: { presence: { key: this.id }, broadcast: { self: false } },
    });

    this.ch.on('presence', { event: 'sync' }, () => this.refreshPresence());
    this.ch.on('broadcast', { event: 'action' }, (msg) => {
      if (this.closed) return;
      this.onAction(msg.payload || {});
    });
    this.ch.on('broadcast', { event: 'notice' }, (msg) => {
      if (this.closed) return;
      this.onNotice(msg.payload || {});
    });

    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('연결 시간이 초과되었습니다')), 12000);
      this.ch.subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          clearTimeout(timer);
          this.onStatus('ok');
          try {
            await this.ch.track({
              id: this.id, name: this.name, token: this.token, host: this.isHost, joined: this.joined,
            });
          } catch (e) { /* presence 실패는 치명적이지 않음 */ }
          resolve();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          this.onStatus('lost');
        } else if (status === 'CLOSED') {
          this.onStatus('lost');
        }
      });
    });

    // 개인 채널(내 화면 수신용)
    this.priv = this.sb.channel(this.privateTopic(this.token), { config: { broadcast: { self: false } } });
    this.priv.on('broadcast', { event: 'snap' }, (msg) => {
      if (this.closed) return;
      this.onSnap(msg.payload || {});
    });
    await new Promise((resolve) => {
      let done = false;
      const fin = () => { if (!done) { done = true; resolve(); } };
      this.priv.subscribe((s) => { if (s === 'SUBSCRIBED' || s === 'CHANNEL_ERROR') fin(); });
      setTimeout(fin, 4000);
    });
  }

  refreshPresence() {
    const raw = this.ch.presenceState ? this.ch.presenceState() : {};
    const list = [];
    Object.keys(raw).forEach((key) => {
      (raw[key] || []).forEach((meta) => {
        if (meta && meta.id) list.push(meta);
      });
    });
    list.sort((a, b) => (a.joined || 0) - (b.joined || 0));
    this.participants = list;
    this.onPresence(list);
  }

  broadcast(event, payload) {
    if (!this.ch) return;
    this.ch.send({ type: 'broadcast', event, payload });
  }

  action(payload) {
    this.broadcast('action', Object.assign({ from: this.id, token: this.token }, payload));
  }

  notice(payload) {
    this.broadcast('notice', Object.assign({ from: this.id }, payload));
  }

  /* 방장: 특정 참가자에게 그 사람 화면 보내기 */
  async sendSnap(participant, payload) {
    if (!participant || !participant.token) return;
    let ch = this.privateChannels.get(participant.token);
    if (!ch) {
      ch = this.sb.channel(this.privateTopic(participant.token), { config: { broadcast: { self: false } } });
      await new Promise((resolve) => {
        let done = false;
        const fin = () => { if (!done) { done = true; resolve(); } };
        ch.subscribe((s) => { if (s === 'SUBSCRIBED' || s === 'CHANNEL_ERROR') fin(); });
        setTimeout(fin, 4000);
      });
      this.privateChannels.set(participant.token, ch);
    }
    ch.send({ type: 'broadcast', event: 'snap', payload });
  }

  async reconnect() {
    try { if (this.ch) this.sb.removeChannel(this.ch); } catch (e) { /* noop */ }
    try { if (this.priv) this.sb.removeChannel(this.priv); } catch (e) { /* noop */ }
    this.privateChannels.forEach((c) => { try { this.sb.removeChannel(c); } catch (e) { /* noop */ } });
    this.privateChannels.clear();
    this.ch = null; this.priv = null;
    await this.connect();
  }

  async leave() {
    this.closed = true;
    try { if (this.ch) await this.ch.untrack(); } catch (e) { /* noop */ }
    try { if (this.ch) this.sb.removeChannel(this.ch); } catch (e) { /* noop */ }
    try { if (this.priv) this.sb.removeChannel(this.priv); } catch (e) { /* noop */ }
    this.privateChannels.forEach((c) => { try { this.sb.removeChannel(c); } catch (e) { /* noop */ } });
    this.privateChannels.clear();
  }
}

export { SUPABASE_URL, SUPABASE_KEY, rid };
