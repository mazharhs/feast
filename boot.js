/* opening */
(()=>{const s=$('#spl'),c=$('canvas',s),t1=performance.now();let done=0,t0=0;const end=()=>{if(done)return;done=1;s.classList.add('o');setTimeout(()=>s.remove(),650);};s.onclick=end;c.width=c.height=Math.min(1000,Math.round(c.clientWidth*Math.min(devicePixelRatio||1,2)))||760;
 if(still){TOSS.load.then(()=>TOSS.draw(c,3.5),()=>{});s.classList.add('n');setTimeout(end,1100);return;}
 /* the pan is flicked, the food hangs over it in slow motion, and lands as the app opens */
 const from=1.15,rate=1.3,len=3.75;(function f(n){if(!s.isConnected)return;requestAnimationFrame(f);if(!TOSS.ok){if(n-t1>500)s.classList.add('n');if(n-t1>4500)end();return;}t0=t0||n;const q=(n-t0)/1000;c.style.opacity=Math.min(1,q/.3);TOSS.draw(c,from+q*rate);if(q>.85)s.classList.add('n');if(q>len)end();})(t1);})();
open('home');tick();window.FEAST=1;
