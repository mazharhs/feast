/* The Feast logo: one flick of a flaming pan. 3D food and pan, with fire, oil, sparks and steam drawn live. Everything is a function of time, so it never jumps. */
const TOSS=(()=>{
const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ez=q=>(q=cl(q),q*q*(3-2*q)),out=q=>1-Math.pow(1-cl(q),3),mix=(a,b,k)=>a+(b-a)*k,seg=(v,a,b)=>cl((v-a)/(b-a)),mod=(a,b)=>((a%b)+b)%b;
const H=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7+7.3)*43758.5453;return s-Math.floor(s)};
const G={};/* pictures */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const tint=(img,cols)=>{const[c,x]=mk(1024,128*cols.length);cols.forEach((k,i)=>{const[a,b]=mk(1024,128);b.drawImage(img,0,0);b.globalCompositeOperation='source-in';b.fillStyle=k;b.fillRect(0,0,1024,128);x.drawImage(a,0,i*128)});return c};
const FC=['#ffe596','#ffd257','#ff9a1f','#ff5a0c','#c81e06'],SC=['#ffcfa4','#8d7a70','#4a3a34','#ff8a4a'];
function prep(){G.F=tint(G.fire,FC);G.S=tint(G.smoke,SC);G.gl={};for(const[k,c]of Object.entries({o:'255,120,30',y:'255,205,110',r:'255,50,15',w:'255,240,215'})){const[a,x]=mk(128,128),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${c},1)`);g.addColorStop(.25,`rgba(${c},.45)`);g.addColorStop(.6,`rgba(${c},.1)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);G.gl[k]=a}}
/* camera: x right, y up, z towards you. The same lens as the 3D renders */
const cam=(e,ty,w=4.6)=>{const c=Math.cos(e),s=Math.sin(e),F=1600/w;return(x,y,z)=>{const v=y-ty,d=8-(z*c+v*s),k=F/d;return[100+x*k,100-(v*c-z*s)*k,k,d]}};
const glow=(x,c,X,Y,r,a)=>{if(a<=.004)return;x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,a);x.drawImage(G.gl[c],X-r,Y-r,r*2,r*2);x.globalAlpha=1;x.globalCompositeOperation='source-over'};
const puff=(x,sh,row,v,X,Y,r,rot,a,add)=>{if(a<=.006||r<=0)return;x.save();x.globalCompositeOperation=add?'lighter':'source-over';x.globalAlpha=Math.min(1,a);x.translate(X,Y);x.rotate(rot);x.drawImage(sh,(v&7)*128,row*128,128,128,-r,-r,r*2,r*2);x.restore()};
/* one tongue of fire at life u */
const flame=(x,i,u,X,Y,r,a=1)=>{if(u<=0||u>=1)return;const c=Math.min(4,u*5|0);puff(x,G.F,c,i,X,Y,r*(.45+u*.9),H(i,3)*6+u*(H(i,4)-.5)*3,a*Math.sin(Math.min(1,u*2.6)*Math.PI/2)*(1-u)*1.25,1)};
const steam=(x,i,u,X,Y,r,a=.2,row=0)=>{if(u<=0||u>=1)return;puff(x,G.S,row,i,X,Y,r*(.5+u*1.3),H(i,5)*6+u*(H(i,6)-.5)*2,a*Math.sin(u*Math.PI))};
/* a streak of light behind anything that moves: P(time) gives a screen point */
const trail=(x,P,t,len,n,w,c1,c2,a=1)=>{x.save();x.globalCompositeOperation='lighter';x.lineCap='butt';let A=P(t);for(let i=0;i<n;i++){const B=P(t-(i+1)/n*len);if(!A||!B)break;const k=1-i/n,z=w*k*(A[2]||40)/43;x.strokeStyle=k>.72?c1:c2;x.globalAlpha=a*k*k*.2;x.lineWidth=z*2.6;x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke();x.globalAlpha=a*k*.85;x.lineWidth=z;x.stroke();A=B}x.restore()};
const spark=(x,A,B,w,c,a)=>{x.globalCompositeOperation='lighter';x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke();x.globalAlpha=1;x.globalCompositeOperation='source-over'};
/* the vessel, and its near wall again on top so food really comes out of it */
const bowl=(x,im,V,o={})=>{x.save();if(o.m)o.m(x);if(o.front){x.beginPath();for(let i=0;i<=24;i++){const a=Math.PI-i/24*Math.PI,q=V((o.r||1.05)*Math.cos(a),o.y||.85,(o.r||1.05)*Math.sin(a));i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.lineTo(230,260);x.lineTo(-30,260);x.closePath();x.clip()}x.drawImage(im,0,0,200,200);x.restore()};
const paint=L=>L.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
const vap=(x,V,t,y,n,a,w=.6,r=15,row=0)=>{for(let i=0;i<n;i++){const u=mod(t*.28+i/n,1),q=V((H(i)-.5)*2*w+.18*Math.sin(t*.9+i*2+u*4),y+u*1.7,(H(i,1)-.5)*w);steam(x,i,u,q[0],q[1],r,a,row)}};
const embers=(x,V,t,n,y,h,w,a=1)=>{for(let i=0;i<n;i++){const T=1.6+H(i)*1.8,u=mod(t/T+H(i,1),1),f=k=>V((H(i,2)-.5)*2*w*(1+k*.5)+.14*Math.sin(k*7+i),y+k*h,(H(i,3)-.5)*w);spark(x,f(u),f(u-.018),.5+H(i,4)*.9,i%3?'#ffb04a':'#fff0c0',a*Math.sin(u*Math.PI)*(.6+.4*Math.sin(t*9+i)))}};
const A={ok:0,
k(t){const T=7.4,n=Math.floor(t/T),u=t-n*T,a=2.25,b=2.7,c=4.7,d=5.1,r=.17,f=v=>v<a?v:v<b?a+(v-a)-(1-r)*(v-a)**2/(2*(b-a)):v<c?a+(b-a)*(1+r)/2+(v-b)*r:v<d?a+(b-a)*(1+r)/2+(c-b)*r+(v-c)*r+(1-r)*(v-c)**2/(2*(d-c)):a+(b-a)*(1+r)/2+(c-b)*r+(d-c)*(1+r)/2+v-d;return{T,n,u,w:f(u),W:n*f(T)+f(u),slow:ez((u-a)/(b-a))*(1-ez((u-c)/(d-c)))}},
d(x,t,M=1){const{n,w,W,slow}=this.k(t),V=cam(.34,1.15),N=28,KD=['prawn','pepper','broc','tomato','steak','chilli','mush','pepr','carrot','lemon','basil'],a=1.72,z=3.85,DS=.7;
  /* the pan: pull back, scoop up, catch. A small hop first */
  const bump=(v,s,l)=>{const q=(v-s)/l;return q>0&&q<1?Math.sin(q*Math.PI):0},px=9*bump(w,1.3,.42)-13*bump(w,1.68,.5)+4*bump(w,.45,.2)-5*bump(w,.6,.25),ct=w>z-.25?Math.exp(-(w-z+.25)*4.5)*Math.sin((w-z+.25)*15):0,py=5*bump(w,1.35,.4)-13*bump(w,1.7,.45)-5*bump(w,.6,.25)+6*ct,ro=-.07*bump(w,1.3,.42)+.34*bump(w,1.68,.5)+.1*bump(w,.58,.25)+.03*ct+(1-slow)*.006*Math.sin(W*31);
  const cx=118,cy=136,TR=(X,Y)=>{const c=Math.cos(ro),s=Math.sin(ro),p=X-cx,q=Y-cy;return[cx+px+p*c-q*s,cy+py+p*s+q*c]},m=x=>{x.translate(cx+px,cy+py);x.rotate(ro);x.translate(-cx,-cy)};
  /* the camera leans in while time is slow */
  const zo=1+.1*slow;x.translate(92,96);x.scale(zo,zo);x.translate(-92,-96+4*slow);
  const slot=j=>{const an=j*2.4,r=.7*Math.sqrt((j+.5)/N);return[r*Math.sin(an),.27+.14*H(j,8),r*Math.cos(an)*.95]};
  /* the path: up the far lip, over the top, curl back in */
  const arc=(k,A,B,s1,s2,s3)=>{const P1=[-2.75+.4*s1,2.15+.45*s2,A[2]*.6],P2=[-.15+.6*s1,4.35+.5*s2,(s3-.5)*1.2],i=1-k;return A.map((v,j)=>i*i*i*v+3*i*i*k*P1[j]+3*i*k*k*P2[j]+k*k*k*B[j])};
  const kk=(o,ww=w)=>cl(((ww-a)/(z-a))*(1+DS)-o*DS);
  /* light */
  const fb=cl((w-a)/.25)*(1-ez((w-a-1.3)/.6));glow(x,'r',100,118,80,.42+.25*fb);glow(x,'o',84,78,76,.5*fb);
  /* flames under the pan */
  for(let i=0;i<52*M;i++){const b=mod(W/(.5+H(i)*.35)+H(i,1),1),an=H(i,2)*TAU,p=V(1.0*Math.sin(an),-.16+b*.44,.98*Math.cos(an));flame(x,i,b,p[0]+px*.35,p[1]+Math.max(0,py)*.4,13,.85)}
  bowl(x,G.pan,V,{m});
  /* fire that chases the food along its arc */
  const O=[-.1,.25,0],E=[.25,.3,0];for(let i=0;i<150*M;i++){const q=(w-a-H(i)*.75)/(.8+H(i,1)*.55);if(q<=0||q>=1)continue;const lead=.12+q*(.5+.38*H(i,2)),s=[H(i,3),H(i,4),H(i,5)],p=arc(lead,[O[0]+(s[0]-.5)*.9,.2,(s[2]-.5)*.8],E,s[0],s[1]*.8-.35,s[2]),Q=V(p[0]+(H(i,6)-.5)*.3,p[1]-.12,p[2]);flame(x,i,q,Q[0],Q[1],15+9*H(i,7),.5)}
  /* low flambe in the pan */
  for(let i=0;i<20*M;i++){const b=mod(W*1.5+H(i),1),p=V((H(i,1)-.5)*1.35,.2+b*.5,(H(i,2)-.6)*.8),q=TR(p[0],p[1]);flame(x,i+9,b,q[0],q[1],11,.6)}
  const L=[];
  /* hot oil: threads and beads of it on the same arc */
  for(let i=0;i<90*M;i++){const o=H(i,3)*1.1-.05,q=kk(o,w-.04),s=[H(i,4)*1.3-.15,H(i,5)*1.25-.1,H(i,6)];if(q<=0||q>=1)continue;const A=slot(i%N),B=slot((i*5)%N),f=k=>{const p=arc(k,A,B,...s);return V(...p)},Q=f(q),q2=f(Math.max(0,q-(i%6?.004:.014))),r=(.3+1.0*H(i,8)**3)*Q[2]/45;L.push([Q[3]-.02,()=>{x.lineCap='round';x.strokeStyle='#c4560a';x.lineWidth=r*1.7;x.globalAlpha=.95;x.beginPath();x.moveTo(q2[0],q2[1]);x.lineTo(Q[0],Q[1]);x.stroke();x.fillStyle='#ffd98a';x.beginPath();x.arc(Q[0]-r*.25,Q[1]-r*.3,r*.42,0,TAU);x.fill();x.globalAlpha=1}])}
  /* the food. Each toss sends every piece to the next place in the pan, so the loop never jumps */
  for(let i=0;i<N;i++){const j0=(i+n*7)%N,A=slot(j0),B=slot((j0+7)%N),o=cl((A[0]+.7)/1.4)*.88+H(i,9)*.12,k=kk(o),s=[H(i,11),H(i,12),H(i,13)],hop=Math.max(0,bump(w,.62+.12*o,.5)),P=k>=1?B:arc(k,A,B,...s);let Q=V(P[0],P[1]+hop*(.35+.3*H(i,14)),P[2]);const inn=k<=0||k>=1?1:1-ez(k*7)*(1-ez((k-.9)/.1));const R=TR(Q[0],Q[1]);let X=mix(Q[0],R[0],inn),Y=mix(Q[1],R[1],inn);if(k<=0||k>=1)Y-=Math.abs(Math.sin(W*17+i*2))*.7*(1-slow);
   const spin=i*7+(n+ez(k)*.35+k*.65)*40*(1+i%2)+hop*0+cl((w-.62-.12*o)/.5)*40,im=G[KD[i%11]],S=(KD[i%11]==='basil'?.25:KD[i%11]==='tomato'||KD[i%11]==='broc'?.3:.265)*Q[2]*2.55;
   L.push([k>0&&k<1?Q[3]-.05:Q[3]+.02,()=>{const v=Math.abs(k-.5)*2,fast=k>0&&k<1?(1-slow)*cl(v*1.6):0;if(fast>.05)trail(x,tt=>{const kq=cl(k-(t-tt)*.9);if(kq<=0)return null;const p=V(...arc(kq,A,B,...s));return p},t,.16,7,2.4,'#ffe9a8','#ff6a14',.55*fast);const f=mod(Math.floor(spin),40);x.drawImage(im,f%8*168,(f>>3)*168,168,168,X-S/2,Y-S/2,S,S);if(k>0&&k<1)glow(x,'o',X-S*.08,Y+S*.12,S*.42,.16*fb)}])}
  paint(L);bowl(x,G.pan,V,{m,front:1,r:1.08,y:.29});
  /* sparks as it leaves and as it lands */
  for(const[st,sx]of[[a,-.9],[z-.12,.1]])for(let i=0;i<46*M;i++){const l=.4+H(i,7)*.6,b=(w-st-H(i,9)*.12)/l;if(b<=0||b>=1)continue;const an=H(i,1)*TAU,v=.5+H(i,2)*1.7,f=k=>V(sx+Math.sin(an)*(.35+v*k*.8),.3+(1.5+H(i,3)*2)*k*l*1.4-1.9*(k*l)**2,Math.cos(an)*(.5+v*k*.6));spark(x,f(b),f(Math.max(0,b-.045)),.4+H(i,4)*.6,'#ffdf9a',(1-b)*cl(b*5))}
  embers(x,V,W*1.2,30*M|0,.4,2.9,1.2);vap(x,V,W,.5,8,.16*(1-.5*slow))}};
const N=['pan','fire','smoke','prawn','pepper','broc','tomato','steak','chilli','mush','pepr','carrot','lemon','basil'];
A.load=Promise.all(N.map(n=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{G[n]=m;(m.decode?m.decode():Promise.resolve()).then(ok,ok)};m.onerror=no;m.src='l/'+n+'.webp'}))).then(()=>{prep();A.ok=1});A.load.catch(()=>{});
/* z: how much of the scene to show. Small marks sit closer */
A.draw=(c,t,M=1,z=1)=>{if(!A.ok)return;const x=c.getContext('2d'),k=c.width/200*z;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.save();x.setTransform(k,0,0,k,z===1?0:-c.width*.03,0);A.d(x,t,M);x.restore()};
const [sm]=mk(228,228);A.small=(L,t)=>{if(!A.ok)return;A.draw(sm,t,.42,1.03);for(const c of L){const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(sm,0,0,c.width,c.height)}};
return A})();
