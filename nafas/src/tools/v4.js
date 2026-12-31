let X=-60,Z=-60;const y0=W.ground(X,Z,99); const g=(v,h,p)=>({v,h,p,vc:[.13,.125,.085],hc:[.09,.10,.065],pc:[.16,.13,.08]});
return [['r1',{fov:30,p:[X,y0+1.3,Z+3.2],l:[X,y0+1.15,Z],f:[X,y0,Z],ch:[0,1,2].map(i=>({tag:['b1','l','h'][i],x:X+(i-1)*.9,z:Z,y:W.ground(X+(i-1)*.9,Z,y0+1),st:{yaw:[-1.3,1.5,3][i],gun:'ar',aim:i==0?1:0},g:g(1,1,i%2)}))}]];
