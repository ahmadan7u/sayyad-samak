// كل قالب: إله صناديق تصادم بدون رسم؟ أو رسم بدون تصادم؟
import { World, parse } from '../src/world.js'; import { faces } from '../src/block.js'; import zlib from 'zlib'; import fs from 'fs';
const zb = zlib.gunzipSync(fs.readFileSync(new URL('../assets/world.bin', import.meta.url))), W = new World(parse(zb.buffer.slice(zb.byteOffset, zb.byteOffset + zb.byteLength)));
const R = {}; for (const [id, v] of W.vars) { const k = v.T.k || id; const q = R[k] ||= { n: 0, boxes: 0, faces: 0, far: 0, cnt: 0 }; q.n++; q.boxes += (v.B || []).length; q.faces += (v.f || []).length; q.far += (v.lo || []).length; }
const c = {}; for (const b of W.blocks) { const k = b.k; c[k] = (c[k] || 0) + 1; } for (const k in R) { const q = R[k], odd = !q.faces || (!q.boxes) || !q.far; if (odd) console.log(k, JSON.stringify(q)); } console.log('vars', W.vars.size, 'blocks', W.blocks.length, Object.keys(R).length);
