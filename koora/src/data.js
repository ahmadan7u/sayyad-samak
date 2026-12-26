// الفرق والأسماء
import { POS, BENCH, CAP, abil } from './sim.js';
export const TEAMS = [
  { id: 'gaza', name: 'غزة', k: { a: '#1450c8', b: '#ffffff', p: 6, s: '#0c2f82', o: '#1450c8', n: '#ffffff' }, fan: ['#1450c8', '#f4f6ff'], say: 'موج البحر' },
  { id: 'jericho', name: 'أريحا', k: { a: '#e8357f', b: '#ffffff', p: 1, s: '#ffffff', o: '#e8357f', n: '#1b1033' }, fan: ['#e8357f', '#fff0f6'], say: 'مدينة القمر' },
  { id: 'jaffa', name: 'يافا', k: { a: '#f4700f', b: '#fff6e6', p: 7, s: '#1b1b26', o: '#f4700f', n: '#1b1b26' }, fan: ['#f4700f', '#fff3dd'], say: 'البرتقالة' },
  { id: 'quds', name: 'القدس', k: { a: '#f2b81c', b: '#15151d', p: 3, s: '#15151d', o: '#f2b81c', n: '#15151d' }, fan: ['#f2b81c', '#1a1a22'], say: 'القبة الذهبية' },
  { id: 'nablus', name: 'نابلس', k: { a: '#c4172a', b: '#ffffff', p: 2, s: '#ffffff', o: '#c4172a', n: '#10121c' }, fan: ['#c4172a', '#ffffff'], say: 'جبل النار' },
  { id: 'amman', name: 'عمّان', k: { a: '#f5f5f2', b: '#0e6b46', p: 5, s: '#0e6b46', o: '#f5f5f2', n: '#0e6b46' }, fan: ['#0e8a58', '#f5f5f2'], say: 'السبع جبال' },
  { id: 'beirut', name: 'بيروت', k: { a: '#0f8f8a', b: '#0b1f3f', p: 4, s: '#0b1f3f', o: '#0f8f8a', n: '#ffffff' }, fan: ['#12a39d', '#0b1f3f'], say: 'ست الدنيا' },
  { id: 'sham', name: 'الشام', k: { a: '#5a1836', b: '#ecd9a8', p: 6, s: '#ecd9a8', o: '#5a1836', n: '#ecd9a8' }, fan: ['#7a2048', '#ecd9a8'], say: 'الياسمين' }];
export const GKK = [{ a: '#c8f02c', b: '#12240a', p: 0, s: '#12240a', o: '#c8f02c', n: '#12240a' }, { a: '#22d3ee', b: '#06222b', p: 0, s: '#06222b', o: '#22d3ee', n: '#06222b' }];
const MN = ['سامي', 'خالد', 'عمر', 'يزن', 'كرم', 'آدم', 'رامي', 'زيد', 'مجد', 'وسيم', 'فارس', 'نور', 'إياد', 'تامر', 'باسل', 'ليث', 'هادي', 'طارق', 'مالك', 'جاد', 'أنس', 'براء'], FN = ['سلمى', 'ريم', 'دانا', 'يارا', 'هلا', 'جنى', 'ميار', 'تالا', 'رنا', 'لين', 'مايا', 'سما', 'نادين', 'جود', 'شهد', 'رغد', 'سارة', 'ليان', 'بيسان', 'حلا', 'فرح', 'نغم'];
export const NUMS = [1, 2, 4, 5, 3, 6, 8, 14, 11, 9, 17, 12, 15, 13, 16, 18, 19, 20];
export const PS = { G: 'حارس', FB: 'ظهير', CB: 'دفاع', DM: 'ارتكاز', CM: 'وسط', W: 'جناح', ST: 'مهاجم' };
export const PN = { G: 'حارس', FB: 'ظهير', CB: 'قلب دفاع', DM: 'ارتكاز', CM: 'وسط', W: 'جناح', ST: 'مهاجم' }, AN = ['سرعة', 'تسديد', 'تمرير', 'مراوغة', 'دفاع', 'بدن', 'ردة فعل'];
const SK = ['#fff4ea', '#f2cfae', '#dcb08a', '#c08d66', '#8f5f40', '#6b4329'], HC = ['#120b08', '#1d120c', '#2c1a10', '#3d2616', '#0c0908', '#5a3a20'];
// كاراكترات فريق: gender 'm','f','x' (مختلط) والنجوم بمكانهم
export function roster(t, team, gender, caps, seed) {
  let s = seed * 7919 + 13; for (let i = 0; i < 3; i++) s = (s * 48271) % 2147483647; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; const out = [], mu = [...MN].sort(() => r() - .5), fu = [...FN].sort(() => r() - .5);
  for (let k = 0; k < 18; k++) {
    const cap = caps[k], g = cap ? (cap === 'h' ? 'm' : 'f') : gender === 'x' ? (k % 2 ? 'f' : 'm') : gender; const p = { k: g, num: NUMS[k], name: g === 'm' ? mu.pop() : fu.pop(), skin: SK[Math.floor(r() * SK.length)], hc: HC[Math.floor(r() * HC.length)], hair: g === 'm' ? ['short02', 'short01', 'short03'][Math.floor(r() * 3)] : ['ponytail01', 'braid01', 'ponytail01', 'afro01'][Math.floor(r() * 4)], beard: g === 'm' && r() < .45 ? .35 + r() * .5 : 0, scale: (g === 'm' ? .97 : .985) + r() * .05, kit: k && k !== 11 ? team.k : GKK[t], gk: k === 0 || k === 11, pos: k < 11 ? POS[k] : BENCH[k - 11] }; p.a = cap ? CAP[cap] : abil(p.pos, r, k > 10 ? -4 : 0);
    p.shoe = ['#ffffff', '#ffe14a', '#ff5a7a', '#8affd0', '#1b1b22'][Math.floor(r() * 5)]; if (cap === 'h') Object.assign(p, { name: 'حمود', num: 7, skin: '#f0cdb0', hc: '#1c110b', hair: 'short02', beard: .5, scale: 1.0, shoe: '#ffd23e' }); if (cap === 'l') Object.assign(p, { name: 'لولو', num: 10, skin: '#ffeee2', hc: '#4a2a18', hair: 'ponytail01', beard: 0, scale: 1.0, shoe: '#ff7ab0' }); out.push(p);
  } return out;
}
// لاعب حر للسوق
export function freeAgent(pos, seed, plus) {
  let s = (seed * 48271 + 11) % 2147483647; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) r(); const k = r() < .5 ? 'm' : 'f', N = k === 'm' ? MN2 : FN2;
  return { k, name: N[Math.floor(r() * N.length)], pos, skin: SK[Math.floor(r() * SK.length)], hc: HC[Math.floor(r() * HC.length)], hair: k === 'm' ? ['short02', 'short01', 'short03'][Math.floor(r() * 3)] : ['ponytail01', 'braid01', 'afro01'][Math.floor(r() * 3)], beard: k === 'm' && r() < .5 ? .35 + r() * .5 : 0, scale: (k === 'm' ? .98 : .985) + r() * .05, a: abil(pos, r, plus) };
}
const MN2 = ['صقر', 'نمر', 'غيث', 'سيف', 'بدر', 'عاصم', 'رعد', 'شادي', 'منير', 'يونس', 'حازم', 'لؤي', 'قصي', 'عدي', 'مهند', 'أيهم'], FN2 = ['نجمة', 'لمار', 'جمان', 'ورد', 'شمس', 'تولين', 'ميس', 'ندى', 'غزل', 'رهف', 'أسيل', 'وتين', 'زينة', 'هيا', 'لانا', 'ديما'];
export const ADS = [['حمود ❤ لولو', '#f4f5f2', '#16213a'], ['قهوة الدار', '#1d1613', '#e9d3b0'], ['كلاسيكو', '#12214a', '#ffffff'], ['شاي بالنعنع', '#0d3d2b', '#eef4e6'], ['سوا للنهاية', '#f4f5f2', '#b3224f'], ['كنافة نابلسية', '#a3410f', '#fff1da']];
export const DIFFN = ['سهل', 'وسط', 'صعب', 'أسطوري'], ROUNDS = ['ربع النهائي', 'نصف النهائي', 'النهائي'];
