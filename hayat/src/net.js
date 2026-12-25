// بين التلفونين: قناة Supabase للحضور والتعارف، وإذا زبط اتصال مباشر (WebRTC) بيمشي اللعب عليه لأنه أسرع
const URL_ = 'https://uitwqjlrogdzrbtygcaa.supabase.co', KEY = 'sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu';
export class Net {
  constructor(room, me, on) {
    this.me = me; this.on = on; this.room = room; this.partner = null; this.at = Date.now(); this.cid = Math.random().toString(36).slice(2, 8); this.rtt = .2; this.last = 0; this.dc = null; this.stat = {};
    this.sb = window.supabase.createClient(URL_, KEY, { global: { headers: { 'x-room': room } }, auth: { persistSession: false }, realtime: { params: { eventsPerSecond: 60 } } });
    const ch = this.ch = this.sb.channel('hayat-' + room, { config: { broadcast: { self: false, ack: false }, presence: { key: me + '-' + this.cid } } });
    ch.on('broadcast', { event: 'm' }, ({ payload }) => { if (payload.w !== me) this.got(payload.t, payload.x); });
    ch.on('presence', { event: 'sync' }, () => { const st = ch.presenceState(); let p = null; for (const k in st) for (const m of st[k]) if (m.who && m.who !== me && (!p || m.at > p.at)) p = m; const was = this.partner; this.partner = p; if (!p || (was && was.cid !== p.cid)) this.drop(); if (p && (!was || was.cid !== p.cid) && me === 'h') setTimeout(() => this.rtc(), 600); on.online && on.online(!!p, was, p); });
    ch.subscribe(s => { this.ok = s === 'SUBSCRIBED'; if (this.ok) ch.track({ who: me, at: this.at, cid: this.cid }).catch(() => {}); on.link && on.link(this.ok); });
    setInterval(() => { if (this.partner) { this.send('ping', performance.now()); if (this.best) this.best *= 1.01; } }, 1500);
  }
  online() { return !!this.partner; }
  got(t, x) { this.last = performance.now(); if (t === 'ping') { this.send('pong', [x, Date.now()]); return; } if (t === 'pong') { const r = (performance.now() - x[0]) / 1000; this.rtt = this.rtt * .6 + r * .4; if (this.me === 'l') { const o = x[1] + r * 500 - Date.now(); if (this.best === undefined || r < this.best * 1.15) { this.best = r; this.off = this.off === undefined ? o : this.off * .5 + o * .5; } } return; } if (t === 'rtc') { this.sig(x); return; } try { this.on.msg(t, x); } catch (e) { console.error(e); } }
  // fast: اللعب نفسه (مش مشكلة لو ضاعت رسالة)، والباقي عالقناة الثابتة
  send(t, x, fast) { if ((fast || t === 'ping' || t === 'pong') && this.dc && this.dc.readyState === 'open') { try { if (this.dc.bufferedAmount < 60000) this.dc.send(JSON.stringify({ t, x })); return; } catch (e) {} } if (this.ok) this.ch.send({ type: 'broadcast', event: 'm', payload: { w: this.me, t, x } }).catch(() => {}); }
  direct() { return !!(this.dc && this.dc.readyState === 'open'); }
  peer() { this.drop(); const pc = this.pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }); this.ice = []; pc.onicecandidate = e => { if (e.candidate) this.send('rtc', { c: e.candidate.toJSON() }); }; pc.onconnectionstatechange = () => { if (['failed', 'closed', 'disconnected'].includes(pc.connectionState) && this.pc === pc) { this.dc = null; if (pc.connectionState === 'failed' && this.me === 'h' && (this.tries = (this.tries || 0) + 1) < 3) setTimeout(() => this.partner && this.rtc(), 4000); } }; pc.ondatachannel = e => this.chan(e.channel); return pc; }
  chan(c) { c.onopen = () => { this.dc = c; this.rtt = .1; }; c.onclose = () => { if (this.dc === c) this.dc = null; }; c.onmessage = e => { const m = JSON.parse(e.data); this.got(m.t, m.x); }; }
  async rtc() { if (typeof RTCPeerConnection === 'undefined') return; try { const pc = this.peer(); this.chan(pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); this.send('rtc', { s: pc.localDescription.toJSON() }); } catch (e) {} }
  async sig(x) { try { if (x.s) { if (x.s.type === 'offer') { const pc = this.peer(); await pc.setRemoteDescription(x.s); await pc.setLocalDescription(await pc.createAnswer()); this.send('rtc', { s: pc.localDescription.toJSON() }); } else await this.pc.setRemoteDescription(x.s); for (const c of this.ice.splice(0)) await this.pc.addIceCandidate(c); } else if (x.c && this.pc) { if (this.pc.remoteDescription) await this.pc.addIceCandidate(x.c); else this.ice.push(x.c); } } catch (e) {} }
  drop() { this.dc = null; if (this.pc) { try { this.pc.close(); } catch (e) {} this.pc = null; } }
  async load(path) { if (/^testroom/.test(this.room)) return null; try { const { data } = await this.sb.from('couple_kv').select('data').eq('room', this.room).eq('path', path).maybeSingle(); return data && data.data; } catch (e) { return null; } }
  async save(path, d) { if (/^testroom/.test(this.room)) return; try { await this.sb.from('couple_kv').upsert({ room: this.room, path, data: d, updated_at: new Date().toISOString() }); } catch (e) {} }
}
