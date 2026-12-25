// حالة مشتركة: كل مفتاح إله رقم نسخة، والأحدث بيغلب عند التنين. ما في "سيرفر"، فالانقطاع ما بيخرب شي
const URL_ = 'https://uitwqjlrogdzrbtygcaa.supabase.co', KEY = 'sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu';
export class Store {
  constructor(me) { this.d = {}; this.gen = 1; this.me = me; this.on = null; this.out = null; this.dirty = false; }
  get(k, def = null) { const e = this.d[k]; return e ? e[0] : def; }
  has(k) { return !!this.get(k); }
  set(k, v) { const o = this.d[k], old = o ? o[0] : null; if (JSON.stringify(old) === JSON.stringify(v)) return false; this.d[k] = [v, (o ? o[1] : 0) + 1, this.me]; if (k[0] !== '_') this.dirty = true; this.on && this.on(k, v, old, false); this.out && this.out({ g: this.gen, d: { [k]: this.d[k] } }); return true; }
  merge(m, quiet) {
    if (!m || !m.d) return; if ((m.g || 1) < this.gen) return; if ((m.g || 1) > this.gen) { this.gen = m.g; this.d = {}; this.dirty = true; this.onreset && this.onreset(); }
    for (const k in m.d) { const a = m.d[k], b = this.d[k]; if (!b || a[1] > b[1] || (a[1] === b[1] && a[2] > b[2])) { const old = b ? b[0] : null; this.d[k] = a; if (k[0] !== '_') this.dirty = true; if (JSON.stringify(old) !== JSON.stringify(a[0])) this.on && this.on(k, a[0], old, true, quiet); } }
  }
  full() { return { g: this.gen, d: this.d }; }
  save() { const d = {}; for (const k in this.d) if (k[0] !== '_') d[k] = this.d[k]; return { g: this.gen, d }; }
  reset() { this.gen++; this.d = {}; this.dirty = true; this.onreset && this.onreset(); this.out && this.out(this.full()); }
}
export class Net {
  constructor(room, me, on) {
    this.me = me; this.on = on; this.room = room; this.partner = null; this.at = Date.now(); this.last = 0; this.cid = Math.random().toString(36).slice(2, 8);
    this.sb = window.supabase.createClient(URL_, KEY, { global: { headers: { 'x-room': room } }, auth: { persistSession: false }, realtime: { params: { eventsPerSecond: 40 } } });
    const ch = this.ch = this.sb.channel('hon-' + room, { config: { broadcast: { self: false, ack: false }, presence: { key: me + '-' + this.cid } } });
    for (const t of ['p', 'kv', 'ev']) ch.on('broadcast', { event: t }, ({ payload }) => { if (payload.w === me) return; this.last = performance.now(); try { on[t](payload.x); } catch (e) { console.error(e); } });
    ch.on('presence', { event: 'sync' }, () => { const st = ch.presenceState(); let p = null; for (const k in st) for (const m of st[k]) if (m.who && m.who !== me) p = m; const was = !!this.partner; this.partner = p; on.online && on.online(!!p, was); });
    ch.subscribe(s => { this.ok = s === 'SUBSCRIBED'; if (this.ok) ch.track({ who: me, at: this.at }).catch(() => {}); });
  }
  online() { return !!this.partner; }
  send(t, x) { if (this.ok) this.ch.send({ type: 'broadcast', event: t, payload: { w: this.me, x } }).catch(() => {}); }
  async load() { try { const { data } = await this.sb.from('couple_kv').select('data').eq('room', this.room).eq('path', 'hon/save').maybeSingle(); return data && data.data; } catch (e) { return null; } }
  async save(get) { try { const S = get(), r = await this.load(); if (r) S.merge(r); const d = S.save(); await this.sb.from('couple_kv').upsert({ room: this.room, path: 'hon/save', data: d, updated_at: new Date().toISOString() }); } catch (e) {} }
}
