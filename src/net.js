// قناة حيّة بين التلفونين عبر Supabase Realtime
const SUPA_URL = 'https://uitwqjlrogdzrbtygcaa.supabase.co';
const SUPA_KEY = 'sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu';

export class Net {
  constructor(room, me, sess, on) {
    this.sess = sess; this.at = Date.now();
    this.me = me; this.on = on; this.room = room;
    this.partner = null; this.ready = 0; this.rtt = 0.12;
    const sb = this.sb = window.supabase.createClient(SUPA_URL, SUPA_KEY, { global: { headers: { 'x-room': room } }, auth: { persistSession: false }, realtime: { params: { eventsPerSecond: 40 } } });
    const ch = this.ch = sb.channel('dodge-' + room, { config: { broadcast: { self: false, ack: false }, presence: { key: me + '-' + Math.random().toString(36).slice(2, 7) } } });
    for (const t of ['st', 'ev']) ch.on('broadcast', { event: t }, ({ payload }) => { try { on[t] && on[t](payload); } catch (e) { console.error(e); } });
    ch.on('broadcast', { event: 'ping' }, ({ payload }) => { if (payload.to === me) this.send('pong', { t: payload.t, to: payload.from }); });
    ch.on('broadcast', { event: 'pong' }, ({ payload }) => { if (payload.to === me) { const r = (performance.now() - payload.t) / 1000; this.rtt = this.rtt * 0.7 + r * 0.3; } });
    ch.on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState(); let p = null;
      for (const k in st) { const m = st[k][st[k].length - 1] || {}; if (m.who && m.who !== me && (!p || (m.at || 0) > (p.at || 0))) p = m; }
      this.partner = p;
      on.online && on.online(!!p);
      on.ready && on.ready();
    });
    ch.subscribe(s => { if (s === 'SUBSCRIBED') this.track(); });
    setInterval(() => { if (this.partner) this.send('ping', { t: performance.now(), from: me, to: me === 'h' ? 'l' : 'h' }); }, 2000);
  }
  track() { this.ch.track({ who: this.me, ready: this.ready, sess: this.sess, at: this.at }).catch(() => {}); }
  setReady(v) { if (this.ready === v) return; this.ready = v; this.track(); }
  async getStats() { try { const { data } = await this.sb.from('couple_kv').select('data').eq('room', this.room).eq('path', 'dodge/stats').maybeSingle(); return data && data.data; } catch (e) { return null; } }
  isOnline() { return !!this.partner; }
  partnerReady() { return (this.partner && this.partner.ready) || 0; }
  lat() { return Math.min(0.25, this.rtt / 2); }
  send(t, d) { this.ch.send({ type: 'broadcast', event: t, payload: d }).catch(() => {}); }
  async saveResult(winner) {
    try {
      const path = 'dodge/stats';
      const { data } = await this.sb.from('couple_kv').select('data').eq('room', this.room).eq('path', path).maybeSingle();
      const s = (data && data.data) || { h: 0, l: 0, games: 0 };
      s[winner] = (s[winner] || 0) + 1; s.games = (s.games || 0) + 1; s.last = { winner, at: Date.now() };
      await this.sb.from('couple_kv').upsert({ room: this.room, path, data: s, updated_at: new Date().toISOString() });
    } catch (e) {}
  }
}
