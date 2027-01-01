/* what the player sets for himself. every item stands alone, and stays on the phone */
const KEY='harbor-set-1',Q=new URLSearchParams(location.search),MEM=+(Q.get('mem')||navigator.deviceMemory||4);
export const BASE={auto:1,res:60,fps:30,shadow:2,mirror:1,relief:1,ao:1,people:24,view:100,tex:MEM>=6?2:1,aa:1,fx:1,shake:100,bright:100,contrast:100,fov:60,meter:0,
  sx:100,sy:100,inv:0,follow:1,stick:0,size:100,op:100,vib:1,pos:{},vol:100,vfx:100,vamb:80,vdrum:80};
export const O={...BASE};
try{const k=JSON.parse(localStorage.getItem(KEY)||'null');if(k)for(const a in BASE)if(typeof k[a]===typeof BASE[a])O[a]=k[a];O.fresh=!k}catch(e){O.fresh=true}
for(const k in BASE)if(Q.has('o.'+k))O[k]=+Q.get('o.'+k);
export const save=()=>{const k={};for(const a in BASE)k[a]=O[a];try{localStorage.setItem(KEY,JSON.stringify(k))}catch(e){}};
/** pages of the settings. r: slider, c: choice, t: on and off, b: button. re: takes hold when the game opens again */
export const PAGES=[
 ['الرسم',[
  ['b','tune','اضبطها لجوالي','تفحص جوالك وتختار الأنسب له'],
  ['r','res','الدقة',30,100,5,'%'],
  ['c','fps','سرعة الصورة',[[30,'30'],[60,'60']]],
  ['r','view','مدى التفاصيل',40,140,10,'%'],
  ['r','people','عدد الناس',0,28,2,''],
  ['c','shadow','الظلال',[[0,'بدون'],[1,'عادية'],[2,'ناعمة']]],
  ['t','mirror','الانعكاسات على الأرض'],
  ['t','relief','بروز الحجر والخشب'],
  ['t','ao','ظل تحت الأقدام'],
  ['t','fx','الغبار والشرر'],
  ['c','tex','دقة الخامات',[[0,'خفيفة'],[1,'وسط'],[2,'عالية']],1],
  ['t','aa','نعومة الحواف',1],
  ['r','bright','السطوع',60,150,5,'%'],
  ['r','contrast','التباين',80,130,5,'%'],
  ['r','fov','اتساع الرؤية',48,80,2,'°'],
  ['r','shake','هزة الكاميرا',0,100,10,'%'],
  ['t','meter','عدّاد السرعة'],
 ]],
 ['التحكم',[
  ['r','sx','حساسية يمين ويسار',20,250,5,'%'],
  ['r','sy','حساسية فوق وتحت',20,250,5,'%'],
  ['t','inv','عكس فوق وتحت'],
  ['t','follow','الكاميرا تلحق البطل وحدها'],
  ['c','stick','عصا الحركة',[[0,'تتبع إصبعك'],[1,'ثابتة']]],
  ['r','size','حجم الأزرار',70,150,5,'%'],
  ['r','op','وضوح الأزرار',25,100,5,'%'],
  ['b','move','غيّر مكان الأزرار','اسحب كل زر إلى المكان المريح لك'],
  ['t','vib','هزة الجوال'],
 ]],
 ['الصوت',[
  ['r','vol','الصوت كله',0,100,5,'%'],
  ['r','vfx','الحركة والضرب',0,100,5,'%'],
  ['r','vamb','البحر والسوق',0,100,5,'%'],
  ['r','vdrum','دف القتال',0,100,5,'%'],
 ]]];
