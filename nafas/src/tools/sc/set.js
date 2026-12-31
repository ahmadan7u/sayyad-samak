// شاشات الإعدادات كلها، من القائمة وجوا المباراة، وتطبيق كل درجة رسم مباشرة
const T=window.TAGX||''; for(let i=0;i<3;i++)__t.tick(.03); await snap('s_menu'+T); __t.settings(); await wait(60); await snap('s_0'+T); const sc=document.querySelector('.sc'); sc.scrollTop=430; await wait(60); await snap('s_0b'+T); const nav=()=>[...document.querySelectorAll('.sb nav button')];
for(let k=1;k<5;k++){ nav()[k].click(); await wait(60); await snap('s_'+k+T); } nav()[1].click(); document.querySelector('.sc').scrollTop=400; await wait(50); await snap('s_1b'+T); __t.shut(); log('fits', nav().length);
