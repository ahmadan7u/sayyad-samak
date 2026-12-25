export default async({p,T,shot})=>{await T(20);await shot('menu');await p.evaluate(()=>__k.setMode('solo'));await T(10);await shot('setup');await p.evaluate(()=>{__k.cfg.t.h=0;__k.begin(__k.plan(),true)});await T(50);await shot('intro1');await T(100);await shot('intro2');await T(80);await T(60);await shot('kick');await T(180);await shot('play');
await T(200);await shot('play2')}
