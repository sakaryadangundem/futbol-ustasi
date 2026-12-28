/* Sakaryaspor Kariyer: insan ağı ve futbolcu hareketleri. Ağ ve duruş çözücü stat gezisindeki 045_insan.js dosyasından alındı. */
import * as T from 'three';
import {İNV,İNB} from './insan-veri.js';
const TAU=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const İA=(()=>{const s=atob(İNB),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);const al=(C,k)=>new C(b.buffer,İNV.t[k][0],İNV.t[k][1]),A=(a,n,z)=>new T.BufferAttribute(a,n,z),P=al(Int16Array,'p'),U=al(Uint16Array,'u'),p=new Float32Array(P.length),u=new Float32Array(U.length);P.forEach((v,i)=>p[i]=v/16000);U.forEach((v,i)=>u[i]=v/65535);
 return{a:{position:A(p,3),normal:A(al(Int8Array,'n'),4,true),uv:A(u,2),aB:A(al(Uint8Array,'b'),4),aW:A(al(Uint8Array,'w'),4,true),aK:A(al(Uint8Array,'k'),4)},i:[2,1,0,3,4,5].map(k=>A(al(Uint16Array,'i'+k),1))}})();
/* 0 uzak, 1 orta, 2 yakın, 3 yakın sporcu, 4 orta sporcu, 5 çok uzak */
export const bodyG=k=>{const g=new T.InstancedBufferGeometry;for(const n in İA.a)g.setAttribute(n,İA.a[n]);g.setIndex(İA.i[k]);return g};

/* DUR[ad] = {s: ilk satır, n: kare sayısı, u: 1 ise döngü değil}. PZ: her satırda 27 kemiğin 3x4 dizeyi (324 sayı).
   Pozlar işlemcide karıştırılır (sahne.js), ekran kartına yalnız o anki 23 poz gider: geçişler kesintisiz, köşe başına iş az */
/* KIT: duruş çözücü ve hazır parçalar (sevincpoz.js kullanır) */
export const KEM=27,SAT=KEM*12,DUR={},KIT={},JN=İNV.j.map(q=>V(...q));export const PZ=(()=>{
 const D2=Math.PI/180,sin=x=>Math.sin(x*TAU),cos=x=>Math.cos(x*TAU),v=(a)=>V(a[0],a[1],a[2]),PA=[-1,0,1,2,3,2,5,6,7,8,9,8,2,12,13,14,15,16,15,0,19,20,21,0,23,24,25],
  eu=(a=[0,0,0])=>new T.Matrix4().makeRotationFromEuler(new T.Euler(a[0]*D2,a[1]*D2,a[2]*D2,'YXZ')),cer=(u,n)=>new T.Matrix4().makeBasis(u,n,u.clone().cross(n)),
  sub=(a,b)=>a.clone().sub(b),dik=(p,u)=>p.clone().addScaledVector(u,-p.dot(u)).normalize(),yon=(M,p)=>p.clone().transformDirection(M);
 /* dinlenme çerçeveleri */
 const kol0=o=>{const S=JN[o],E=JN[o+1],W=JN[o+2],u=sub(E,S).normalize(),f=sub(W,E).normalize(),n=u.clone().cross(f).normalize();return[cer(u,n).invert(),cer(f,n).invert(),E.distanceTo(S),W.distanceTo(E)]},
  bac0=o=>{const S=JN[o],E=JN[o+1],W=JN[o+2],u=sub(E,S).normalize(),f=sub(W,E).normalize(),n=dik(V(1,0,0),u),m=dik(V(1,0,0),f);return[cer(u,n).invert(),cer(f,m).invert(),E.distanceTo(S),W.distanceTo(E)]},
  el0=(o,s)=>{const d=sub(JN[o+1],JN[o]).normalize(),b=sub(JN[o+3],JN[o]),a=d.clone().cross(dik(b,d)).multiplyScalar(s).normalize();return{d,a,m:cer(d,a).invert(),x:d.clone().cross(a).normalize()}},
  KL=[kol0(6),kol0(13)],BC=[bac0(19),bac0(23)],EL=[el0(8,1),el0(15,-1)],Dön=(x,a)=>new T.Matrix4().makeRotationAxis(x,a*D2);
 /* p: duruş tarifi -> 27 matris */
 const çöz=p=>{const G=[],X=[],kur=(i,R)=>{const q=PA[i],g=q<0?R:G[q].clone().multiply(R),x=q<0?JN[0].clone().add(v(p.kök||[0,0,0])):X[q].clone().add(sub(JN[i],JN[q]).applyMatrix4(G[q]));G[i]=g;X[i]=x};
  kur(0,eu(p.kökR));kur(1,eu(p.bel));kur(2,eu(p.gög));kur(3,eu(p.boy));kur(4,eu(p.baş));
  const gx=a=>v(a).sub(JN[2]).applyMatrix4(G[2]).add(X[2]);
  for(const s of[0,1]){const o=s?12:5,sg=s?-1:1,e=p.el[s],H=gx(e.h),hh=e.h[1]-1.44,kal=e.o??clamp(hh/.55,-.1,1)*26+clamp(e.h[2]/.6,0,1)*4;kur(o,eu([0,-sg*(clamp(e.h[2]-.1,-.1,.45)*24),sg*kal]));
   const S=X[o].clone().add(sub(JN[o+1],JN[o]).applyMatrix4(G[o])),[Mu,Mf,L1,L2]=KL[s],d=sub(H,S);let l=d.length();const lm=(L1+L2)*.998;if(l>lm){H.copy(S).addScaledVector(d,lm/l);l=lm}if(l<.12)l=.12;const u=d.normalize(),pv=dik(yon(G[2],v(e.d||[sg*.35,-.5,-.8])),u),a=(L1*L1-L2*L2+l*l)/(2*l),h=Math.sqrt(Math.max(0,L1*L1-a*a)),E=S.clone().addScaledVector(u,a).addScaledVector(pv,h),ua=sub(E,S).normalize(),fa=sub(H,E).normalize(),n=pv.clone().cross(u).normalize();
   G[o+1]=cer(ua,n).multiply(Mu);X[o+1]=S;G[o+2]=cer(fa,n).multiply(Mf);X[o+2]=E;X[o+3]=H;
   if(e.y){const y=yon(G[2],v(e.y)).normalize(),av=dik(yon(G[2],v(e.a)),y);G[o+3]=cer(y,av).multiply(EL[s].m)}else G[o+3]=G[o+2].clone();
   const c=e.k??18,c2=e.k2??c*1.15;for(const[i,q]of[[o+4,c],[o+5,c2]]){X[i]=X[i-1].clone().add(sub(JN[i],JN[i-1]).applyMatrix4(G[i-1]));G[i]=G[i-1].clone().multiply(Dön(EL[s].x,q))}
   X[o+6]=X[o+3].clone().add(sub(JN[o+6],JN[o+3]).applyMatrix4(G[o+3]));G[o+6]=G[o+3].clone().multiply(Dön(EL[s].x,(e.b??c*.35)))}
  for(const s of[0,1]){const o=s?23:19,sg=s?-1:1,b=p.ay[s],H=v(b.h),S=X[0].clone().add(sub(JN[o],JN[0]).applyMatrix4(G[0])),[Mu,Mf,L1,L2]=BC[s],d=sub(H,S);let l=d.length();const lm=(L1+L2)*.9995;if(l>lm){H.copy(S).addScaledVector(d,lm/l);l=lm}
   const u=d.normalize(),yw=(b.y??sg*9)*D2,pv=dik(v(b.d||[Math.sin(yw)*1.1,0,Math.cos(yw)]),u),a=(L1*L1-L2*L2+l*l)/(2*l),h=Math.sqrt(Math.max(0,L1*L1-a*a)),E=S.clone().addScaledVector(u,a).addScaledVector(pv,h),ua=sub(E,S).normalize(),fa=sub(H,E).normalize(),n=pv.clone().cross(ua).normalize(),nx=V(0,0,1).cross(u).x>0?1:1;
   const N=ua.clone().cross(pv);if(N.x<0)N.negate();const n1=dik(N,ua),n2=dik(N,fa);G[o]=cer(ua,n1).multiply(Mu);X[o]=S;G[o+1]=cer(fa,n2).multiply(Mf);X[o+1]=E;
   G[o+2]=eu([b.p||0,(b.y??sg*9)-sg*11,0]);X[o+2]=H;X[o+3]=H.clone().add(sub(JN[o+3],JN[o+2]).applyMatrix4(G[o+2]));G[o+3]=G[o+2].clone().multiply(eu([b.t||0,0,0]))}
  return G.map((g,i)=>{const m=g.clone(),t=X[i].clone().sub(JN[i].clone().applyMatrix4(g));m.setPosition(t);return m})};
 /* --- parçalar --- */
 const AY=(o=0)=>[{h:[.115,.09,.0],y:14},{h:[-.115,.09,.0+o],y:-13}],SAR=[{h:[.262,.955,.07],d:[.25,-.2,-1],y:[-.05,-1,.14],a:[-1,0,-.15],k:22},{h:[-.262,.955,.07],d:[-.25,-.2,-1],y:[.05,-1,.14],a:[1,0,-.15],k:22}],
  ay=a=>[{...a,h:[-a.h[0],a.h[1],a.h[2]],...(a.d?{d:[-a.d[0],a.d[1],a.d[2]]}:{}),...(a.y&&a.y.length?{y:[-a.y[0],a.y[1],a.y[2]]}:{}),...(a.a?{a:[-a.a[0],a.a[1],a.a[2]]}:{})}][0],cift=a=>[a,ay(a)],
  nef=(t,k=1)=>({kök:[.012*k*sin(t),-.012+.002*sin(2*t),0],kökR:[0,2*k*sin(t),-1.2*k*sin(t)],bel:[1.5,0,.9*k*sin(t)],gög:[2+1.1*sin(2*t),-1.5*k*sin(t),.6*k*sin(t)],boy:[4,3*sin(t+.2),0],baş:[-3+1.5*sin(2*t+.3),6*k*sin(t+.1),0],ay:AY()}),
  /* tek ayağa yüklenmiş rahat duruş */rahat=(t,k=1)=>({...nef(t,.5),kök:[.045*k+.006*sin(t),-.022,0],kökR:[0,5*k,-3.4*k],bel:[2,-2*k,2.4*k],gög:[3+sin(2*t),-2*k,2*k],ay:k>0?[{h:[.1,.09,-.01],y:12},{h:[-.17,.09,.09],y:-24}]:[{h:[.17,.09,.09],y:24},{h:[-.1,.09,-.01],y:-12}]});
 const CEP=cift({h:[.235,.965,.055],d:[1,-.1,-.75],y:[-.25,-1,.18],a:[-.8,0,-.4],k:16}),BAĞ=t=>[{h:[-.085,1.155,.235+.004*sin(t)],d:[.75,-.65,.1],y:[-1,.12,.02],a:[.1,.3,-1],k:22},{h:[.075,1.205,.22+.004*sin(t)],d:[-.75,-.65,.1],y:[1,.05,-.05],a:[0,-.2,-1],k:26}],
  ALK=c=>{const g=lerp(.115,.03,c);return[{h:[g+.028,1.235,.31],d:[.8,-.75,-.2],y:[-.32*c-.05,.75,.6],a:[-1,.1,-.15],k:10},{h:[-g-.028,1.215,.31],d:[-.8,-.75,-.2],y:[.32*c+.05,.62,.72],a:[1,.25,-.15],k:10}]},
  ÜST=c=>{const g=lerp(.21,.038,c);return[{h:[g+.02,1.83-.01*c,.17+.03*c],d:[.9,.1,-.35],y:[-.35*c+.1,1,.12],a:[-1,.02,.12],k:8},{h:[-g-.02,1.83-.01*c,.17+.03*c],d:[-.9,.1,-.35],y:[.35*c-.1,1,.12],a:[1,.02,.12],k:8}]},
  ATK=(t,k=1)=>[{h:[.41,1.8+.012*sin(t),.15],d:[.8,-.4,-.4],y:[-.15,.95,.2],a:[-.25,-.1,1],k:66,k2:80},{h:[-.41,1.8+.012*sin(t+.2),.15],d:[-.8,-.4,-.4],y:[.15,.95,.2],a:[.25,-.1,1],k:66,k2:80}],
  BAY=t=>({h:[.262+.01*sin(t),1.69+.012*sin(t),.315],d:[.8,-.6,-.1],y:[-.3,.62,.7],a:[-.95,0,-.3],k:62,k2:84,b:40}),YUM=t=>({h:[.27,1.86+.03*t,.1+.06*t],d:[.8,.1,-.4],y:[0,1,.1],a:[-.3,0,1],k:74,k2:92,b:52});
 /* yürüyüş: ayak izi anahtarları (0 = topuk basışı), arası yumuşak */
 const ZN=[0,.07,.3,.46,.6,.7,.84,.94,1],kes=(A,t)=>{t=((t%1)+1)%1;let i=0;while(ZN[i+1]<t)i++;const f=(t-ZN[i])/(ZN[i+1]-ZN[i]),g=(j)=>{const a=j<=0?A[A.length-2]:A[j-1],b=j>=A.length-1?A[1]:A[j+1],ta=j<=0?ZN[ZN.length-2]-1:ZN[j-1],tb=j>=A.length-1?1+ZN[1]:ZN[j+1];return(b-a)/(tb-ta)},h=ZN[i+1]-ZN[i],m0=g(i)*h,m1=g(i+1)*h,f2=f*f,f3=f2*f;return(2*f3-3*f2+1)*A[i]+(f3-2*f2+f)*m0+(-2*f3+3*f2)*A[i+1]+(f3-f2)*m1};
 const adım=(t,s,b=1,x=.085)=>({h:[s*x,kes([.118,.09,.09,.128,.225,.262,.17,.125,.118],t),kes([.36,.27,-.07,-.29,-.40,-.27,.13,.345,.36],t)*b],p:kes([-20,-1,0,17,52,48,4,-19,-20],t),t:kes([0,0,0,-15,-32,-14,0,0,0],t),y:s*7}),
  yür=(t,o={})=>{const{g=1,k=0,b=1,e=null}=o,sl=(q,s)=>{const z=.03-.215*g*cos(q);return{h:[s*(.262-.02*Math.max(0,z)),.96+.5*z*z+(z>0?.06*z:0),z+.05],d:[s*.2,-.25,-1],y:[-s*.06,-1,.22+.35*Math.max(0,z)*3],a:[-s,0,-.12],k:26}};
   return{kök:[.022*sin(t-.05),-.026-.0165*cos(2*(t-.05)),0],kökR:[2+k,-6.5*cos(t),-2.6*sin(t-.05)],bel:[2+k,3*cos(t),1.4*sin(t-.05)],gög:[2+k,8*cos(t),1.1*sin(t-.05)],boy:[3,-3*cos(t),0],baş:[-5-k*1.5,-2.4*cos(t),0],ay:[adım(t,1,b),adım(t+.5,-1,b)],el:e||[sl(t,1),sl(t+.5,-1)]}};
 /* koşu: g=0 hafif, g=1 depar */
 const koş=(t,g=1)=>{const A=lerp(.36,.54,g),f=(q,s)=>{const a=q*TAU;const z=lerp(.05,.1,g)+A*Math.cos(a),hv=Math.max(0,-Math.sin(a));return{h:[s*lerp(.09,.07,g),.115+lerp(.24,.47,g)*hv**1.25+.045*(1+Math.cos(a))*.5+.1*g*Math.max(0,-Math.cos(a)),z-.12],p:lerp(-9,lerp(48,66,g),.5-.5*Math.cos(a+.7)),t:-10,y:s*4}},k=(q,s)=>{const z=-lerp(.16,.27,g)*cos(q);return{h:[s*(.225-.12*Math.max(0,z*3)),1.12+.42*Math.max(0,z)+.1*Math.max(0,-z),z+.14],d:[s*.35,-.3,-1],y:[-s*.2,.5+z,.7],a:[-s,0,0],k:58}};
  return{kök:[.012*sin(t),lerp(-.045,-.055,g)+lerp(.026,.038,g)*cos(2*t+.1),0],kökR:[lerp(5,11,g),-lerp(6,10,g)*cos(t),-1.5*sin(t)],bel:[lerp(3,6,g),lerp(4,6,g)*cos(t),0],gög:[4,lerp(9,14,g)*cos(t),0],boy:[-3-g,-5*cos(t),0],baş:[lerp(-5,-11,g),-4*cos(t),0],ay:[f(t,1),f(t+.5,-1)],el:[k(t,1),k(t+.5,-1)]}};
 const OTB=(o=0)=>[{h:[.13+o*.02,.1,.42],d:[.25,.6,1],y:10},{h:[-.13-o*.02,.1,.42-o*.03],d:[-.25,.6,1],y:-12}],otur=(t,e,l=0,x=0)=>({kök:[0,-.475,-.02],kökR:[-7+l*.55,x*3,0],bel:[4+l*.5,0,0],gög:[4+l*.4+sin(t),x*5,0],boy:[4-l*.25,0,0],baş:[-3-l*.6,7*sin(t*.5+x)+x*6,0],ay:OTB(x),el:e}),DİZ=cift({h:[.175,.99,.40],d:[1,-.4,-.3],y:[-.2,-.55,.95],a:[-.1,-1,-.25],k:14});
 const zıp=(t,e,x=0)=>{const h=4*t*(1-t),y=.5+.5*h;return{kök:[0,-.075*(1-h),0],kökR:[4*(1-h)+x,0,0],bel:[4*(1-h),0,0],gög:[-2-3*h,0,0],boy:[-2,0,0],baş:[-7+4*h,0,0],ay:[{h:[.115,.09+.015*h,-.03*h],p:26*h,t:-10*h,y:12},{h:[-.115,.09+.015*h,-.05*h],p:30*h,t:-10*h,y:-12}],el:e}};
 const konuş=t=>{const a=sin(t),b=sin(2*t+.2);return[{h:[.2+.05*a,1.14+.055*b,.33+.03*a],d:[.6,-.8,-.4],y:[.02+.3*a,.35+.25*b,1],a:[-.55,.75,.2],k:20},{h:[-.24,1.06+.03*b,.25],d:[-.5,-.6,-.7],y:[.25,.05,1],a:[.75,.6,0],k:28}]},tele=[{h:[.105,1.225,.315],d:[.7,-.8,-.2],y:[-.42,.72,.42],a:[-.3,.45,-.9],k:44,k2:46},{h:[-.045,1.17,.285],d:[-.8,-.7,-.2],y:[.8,.4,.35],a:[.2,.6,-.7],k:34}],
  arka=[{h:[.1,1.0,-.2],d:[1,-.2,-.6],y:[-.9,-.35,-.1],a:[0,.1,-1],k:30},{h:[-.06,1.035,-.225],d:[-1,-.2,-.6],y:[.9,-.3,-.1],a:[0,.1,-1],k:36}],bel_=[SAR[0],{h:[-.21,1.06,.045],d:[-1,.1,-.35],y:[.75,-.55,.35],a:[.55,0,-.8],k:34}];
 /* --- futbolcu hareketleri: ad, kare sayısı, tarif(t 0-1), 1: döngü değil --- */
 const yum=(x,a,b)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},kar=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),HAZ=cift({h:[.33,1.06,.2],d:[.9,-.3,-.7],y:[-.1,-.55,.8],a:[-.9,-.2,.1],k:26}),
  /* poz tariflerini karıştır, sola göre yazılanı aynala, ana karelerden hareket üret */
  PAD=['kök','kökR','bel','gög','boy','baş'],dizi=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),ayD=(b,s)=>{const w=(b.y??s*9)*D2;return b.d||[Math.sin(w)*1.1,0,Math.cos(w)]},
  karış=(P,Q,k)=>{const o={};for(const n of PAD)o[n]=dizi(P[n]||[0,0,0],Q[n]||[0,0,0],k);o.ay=[0,1].map(i=>{const a=P.ay[i],b=Q.ay[i],s=i?-1:1;return{h:dizi(a.h,b.h,k),d:dizi(ayD(a,s),ayD(b,s),k),y:lerp(a.y??s*9,b.y??s*9,k),p:lerp(a.p||0,b.p||0,k),t:lerp(a.t||0,b.t||0,k)}});
   o.el=[0,1].map(i=>{const a=P.el[i],b=Q.el[i],s=i?-1:1,c=(n,v)=>dizi(a[n]||v,b[n]||v,k);return{h:dizi(a.h,b.h,k),d:c('d',[s*.35,-.5,-.8]),y:c('y',[0,-.3,.9]),a:c('a',[-s,0,0]),k:lerp(a.k??18,b.k??18,k)}});return o},
  ters=v=>v&&[-v[0],v[1],v[2]],ayna=P=>{const o={kök:ters(P.kök||[0,0,0])};for(const n of PAD.slice(1)){const v=P[n]||[0,0,0];o[n]=[v[0],-v[1],-v[2]]}o.ay=[1,0].map(i=>{const a=P.ay[i];return{...a,h:ters(a.h),d:ters(ayD(a,i?-1:1)),y:-(a.y??(i?-9:9))}});o.el=[1,0].map(i=>{const a=P.el[i];return{...a,h:ters(a.h),d:ters(a.d||[(i?-1:1)*.35,-.5,-.8]),...(a.y?{y:ters(a.y)}:{}),...(a.a?{a:ters(a.a)}:{})}});return o},
  anah=K=>t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;return karış(K[i][1],K[i+1][1],yum(t,K[i][0],K[i+1][0]))},
  /* kaleci: hazır duruş, elde top */
  KH_=cift({h:[.37,1.14,.40],d:[.8,-.4,-.7],y:[-.05,.35,1],a:[-.35,.3,.9],k:14}),TE=cift({h:[.105,1.15,.30],d:[.9,-.6,-.4],y:[-.45,.25,.85],a:[-.85,0,-.4],k:24}),
  KAL={kök:[0,-.13,0],kökR:[16,0,0],bel:[8,0,0],gög:[6,0,0],boy:[-8,0,0],baş:[-20,0,0],ay:[{h:[.23,.09,.02],y:20},{h:[-.23,.09,.02],y:-20}],el:KH_},
  TUT={kök:[0,-.02,0],kökR:[3,0,0],bel:[3,0,0],gög:[4,0,0],boy:[2,0,0],baş:[-4,0,0],ay:[{h:[.13,.09,.03],y:14},{h:[-.13,.09,-.03],y:-14}],el:TE},
  /* yerden toplama: diz çök, topu al, göğsüne çek, kalk */
  BA=anah([[0,KAL],[.3,{kök:[0,-.47,-.08],kökR:[40,0,0],bel:[14,0,0],gög:[10,0,0],boy:[-6,0,0],baş:[-10,0,0],ay:[{h:[.2,.09,.16],y:16},{h:[-.2,.12,-.34],p:52,t:-30,y:-14}],el:cift({h:[.085,1.1,.62],d:[.9,-.2,-.3],y:[-.1,-.35,1],a:[-.2,.9,.4],k:12})}],[.52,{kök:[0,-.45,-.02],kökR:[20,0,0],bel:[12,0,0],gög:[18,0,0],boy:[4,0,0],baş:[-6,0,0],ay:[{h:[.2,.09,.18],y:16},{h:[-.2,.12,-.32],p:52,t:-30,y:-14}],el:TE}],[1,TUT]]),
  /* göğüs ve bel hizası */
  BO=anah([[0,KAL],[.3,{kök:[0,-.10,.03],kökR:[8,0,0],bel:[4,0,0],gög:[4,0,0],boy:[-2,0,0],baş:[-10,0,0],ay:[{h:[.2,.09,.06],y:18},{h:[-.2,.09,-.02],y:-18}],el:cift({h:[.1,1.24,.50],d:[.9,-.6,-.2],y:[-.12,.75,.6],a:[-.1,-.4,1],k:16})}],[.55,{kök:[0,-.15,-.03],kökR:[0,0,0],bel:[6,0,0],gög:[14,0,0],boy:[6,0,0],baş:[2,0,0],ay:[{h:[.2,.09,.06],y:18},{h:[-.2,.09,-.02],y:-18}],el:TE}],[1,TUT]]),
  /* havadan yakalama: çök, sıçra, topu indir */
  BY=anah([[0,KAL],[.12,{...KAL,kök:[0,-.27,0],kökR:[20,0,0]}],[.3,{kök:[0,.01,0],kökR:[-3,0,0],bel:[-4,0,0],gög:[-6,0,0],boy:[-10,0,0],baş:[-16,0,0],ay:[{h:[.12,.11,-.06],p:34,y:8},{h:[-.13,.36,.12],p:26,y:-8}],el:cift({h:[.09,1.94,.2],d:[.9,.1,-.3],y:[-.1,1,.2],a:[-.1,-.1,1],k:14})}],[.56,{kök:[0,-.17,0],kökR:[8,0,0],bel:[6,0,0],gög:[12,0,0],boy:[4,0,0],baş:[-4,0,0],ay:[{h:[.17,.09,.06],y:14},{h:[-.17,.09,-.04],y:-14}],el:TE}],[1,TUT]]),
  /* yana uçuş, oyuncunun soluna. y: 0 yerden 1 yüksek; tu: topu tuttu mu. Eller t=.3 anında topa varır, sonra yere iner */
  UZAN=cift({h:[.095,1.95,.2],d:[.9,0,-.3],y:[-.1,1,.18],a:[-.12,-.1,1],k:12}),
  YTE=[{h:[.07,1.17,.31],d:[.25,-.6,.7],y:[-.45,.25,.85],a:[-.85,0,-.4],k:24},{h:[-.13,1.15,.30],d:[-.9,-.6,-.4],y:[.45,.25,.85],a:[.85,0,-.4],k:24}],
  YAT=tu=>({kök:[.12,-.755,0],kökR:[0,0,-86],bel:[4,0,-3],gög:[tu?12:2,0,-2],boy:[tu?8:-4,0,0],baş:[tu?6:-8,10,0],ay:[{h:[-.62,.13,.02],p:46,y:8,d:[.1,.3,1]},{h:[-.44,.30,.24],p:30,y:-6,d:[.2,.5,1]}],el:tu?YTE:[{h:[.03,1.74,.3],d:[.3,-.2,.6],y:[-.1,.9,.3],a:[-.3,0,1],k:20},{h:[-.13,1.72,.3],d:[-.8,-.2,-.4],y:[.1,.9,.3],a:[.3,0,1],k:20}]}),
  uç=(y,tu)=>anah([[0,KAL],[.09,{kök:[.07,-.27-.06*(1-y),.02],kökR:[14,0,-16],bel:[8,0,-4],gög:[6,0,-4],boy:[-6,0,0],baş:[-14,8,0],ay:[{h:[.27,.09,0],y:28},{h:[-.27,.11,-.04],p:26,y:-14}],el:[{h:[.42,1.3,.36],d:[.8,-.3,-.6],y:[.1,.7,.7],a:[-.4,-.1,.9],k:12},{h:[-.18,1.32,.42],d:[-.7,-.4,-.6],y:[.2,.7,.7],a:[.4,-.1,.9],k:12}]}],
   [.3,{kök:[.12,lerp(-.56,.02,y),0],kökR:[2,0,lerp(-80,-60,y)],bel:[0,0,-5],gög:[-4,0,-5],boy:[-6,0,0],baş:[-10,14,0],ay:[{h:[lerp(-.66,-.52,y),lerp(.26,.42,y),-.1],p:52,y:8,d:[.1,.2,1]},{h:[lerp(-.52,-.62,y),lerp(.46,.78,y),.0],p:46,y:-8,d:[.1,.6,1]}],el:UZAN}],
   [.47,{...YAT(0),el:tu?[{h:[.06,1.6,.3],d:[.5,-.2,.3],y:[-.2,.8,.5],a:[-.6,0,.6],k:20},{h:[-.1,1.6,.3],d:[-.9,-.2,-.3],y:[.2,.8,.5],a:[.6,0,.6],k:20}]:UZAN}],[.7,YAT(tu)],[1,YAT(tu)]]),
  /* uçuştan sonra kalkış: dizine gel, doğrul */
  KALK=tu=>anah([[0,YAT(tu)],[.32,{kök:[.02,-.60,-.02],kökR:[26,0,-26],bel:[10,0,4],gög:[12,0,4],boy:[-6,0,0],baş:[-12,0,0],ay:[{h:[.05,.12,-.42],p:60,t:-34,y:12,d:[.4,-.5,1]},{h:[-.24,.09,.14],y:-16}],el:tu?TE:[{h:[.34,.92,.44],d:[.8,.2,-.6],y:[.1,-.7,.6],a:[-.3,.7,.5],k:10},{h:[-.3,1.02,.34],d:[-.8,-.2,-.6],y:[.1,-.3,.9],a:[.6,.4,0],k:16}]}],[.62,{kök:[0,-.32,0],kökR:[24,0,-6],bel:[10,0,0],gög:[8,0,0],boy:[-8,0,0],baş:[-16,0,0],ay:[{h:[.17,.10,-.22],p:30,t:-14,y:14},{h:[-.2,.09,.12],y:-16}],el:tu?TE:KH_}],[1,tu?TUT:KAL]]),
  /* kalecinin ve savunanın yana adımı, sola doğru; e: kollar */
  yana=(t,e,c=.13)=>{const f=(q,m)=>{const a=q*TAU;return{h:[m+.13*Math.cos(a),.09+.075*Math.max(0,-Math.sin(a)),.02],p:10*Math.max(0,-Math.sin(a)),y:m>0?18:-18}};return{kök:[.02*cos(t),-c-.018*cos(2*t),0],kökR:[13,0,-3],bel:[6,0,0],gög:[5,0,0],boy:[-6,0,0],baş:[-14,0,0],ay:[f(t,.25),f(t+.5,-.25)],el:e}},
  /* vuruşlar sağ ayakla yazılır; ayak topa t=.46 anında değer */
  VR=(t,A,kü)=>{const a=t<.24?lerp(A[0]*.35,A[0],yum(t,0,.24)):t<.46?lerp(A[0],0,((t-.24)/.22)**1.35):A[1]*Math.sin(Math.min(1,(t-.46)/.36)*Math.PI/2)*(1-.55*yum(t,.78,1)),b=clamp(-a,0,1.3);return{h:[-.09+.05*yum(t,.4,.8)*kü,.93-.80*Math.cos(a)+.30*b*kü,.80*Math.sin(a)-.10*b],b}},
  şutP=t=>{const v=VR(t,[-1.2,1.35],1),k=yum(t,.2,.7);return{kök:[.03,-.05+.03*k,.02],kökR:[lerp(10,-8,k),lerp(-26,18,k),4],bel:[3,lerp(10,-7,k),0],gög:[lerp(2,10,k),lerp(16,-12,k),0],boy:[6,0,0],baş:[8,0,0],ay:[{h:[.07,.09,-.03],y:8},{h:v.h,p:lerp(58,30,k),y:-4}],el:[{h:[.52,1.32-.12*k,lerp(.3,-.08,k)],d:[.3,-.5,-1],k:14},{h:[-.42,1.13,lerp(-.3,.3,k)],d:[-.4,-.4,-1],k:18}]}},
  pasP=t=>{const v=VR(t,[-.62,.72],.7),k=yum(t,.2,.7);return{kök:[.03,-.05,.01],kökR:[lerp(8,3,k),lerp(-10,14,k),3],bel:[4,lerp(4,-5,k),0],gög:[6,lerp(8,-8,k),0],boy:[5,0,0],baş:[6,0,0],ay:[{h:[.08,.09,-.02],y:10},{h:v.h,p:lerp(24,-4,k),y:lerp(-30,-62,yum(t,.1,.44)),d:[-.55,0,1]}],el:[{h:[.40,1.10,lerp(.22,-.02,k)],d:[.4,-.4,-1],k:18},{h:[-.36,1.05,lerp(-.12,.2,k)],d:[-.4,-.4,-1],k:20}]}},
  /* topu yumuşat: ayak içi, göğüs */
  konP=t=>{const k=yum(t,0,.5),z=yum(t,.45,1);return{kök:[.03,-.07,-.02],kökR:[7,lerp(4,0,k),3],bel:[5,0,0],gög:[6,0,0],boy:[4,0,0],baş:[8,0,0],ay:[{h:[.09,.09,-.04],y:10},{h:[-.1,lerp(.2,.12,k)-.03*z,lerp(.36,.1,k)],p:lerp(-6,4,k),y:lerp(-58,-20,z),d:[-.45,0,1]}],el:cift({h:[.38,1.09,.12],d:[.5,-.4,-1],k:20})}},
  göğP=t=>{const k=Math.sin(Math.PI*Math.min(1,t*1.15));return{kök:[0,-.06-.05*k,.05*k],kökR:[lerp(2,-13,k),0,0],bel:[-7*k,0,0],gög:[-8*k,0,0],boy:[10*k,0,0],baş:[16*k,0,0],ay:[{h:[.15,.09,.16],y:12},{h:[-.15,.09,-.14],p:14,y:-12}],el:cift({h:[lerp(.32,.5,k),1.22,-.04],d:[.6,-.4,-.9],k:18})}},
  /* ayakta top kapma: uzanan ayak */
  çalP=t=>{const k=Math.sin(Math.PI*Math.min(1,t*1.05));return{kök:[0,-.05-.13*k,.06*k],kökR:[8+4*k,-10*k,0],bel:[5,0,0],gög:[6,0,0],boy:[-4,0,0],baş:[0,0,0],ay:[{h:[.13,.09,-.10-.1*k],p:18*k,y:16},{h:[-.06,.09+.06*k,.1+.6*k],p:-14*k,y:-26}],el:cift({h:[.40+.06*k,1.12,.1],d:[.5,-.4,-1],k:18})}},
  /* kalecinin elle yuvarlaması */
  atP=t=>{const k=yum(t,0,.45),z=yum(t,.55,1);return karış({kök:[0,-.24,.05],kökR:[24,lerp(-14,16,k),0],bel:[10,0,0],gög:[8,lerp(-10,12,k),0],boy:[-8,0,0],baş:[-16,0,0],ay:[{h:[.13,.09,.36],y:8},{h:[-.13,.11,-.34],p:36,t:-14,y:-12}],el:[{h:[.38,1.12,.05],d:[.5,-.3,-1],k:16},{h:[-.2,lerp(.86,1.42,k),lerp(.12,.62,k)],d:[-.5,-.6,-.6],y:[0,lerp(-.8,.6,k),.8],a:[0,.6,.5],k:12}]},TUT,z*.8)};
 const L=[['dur',16,t=>({...nef(t),kök:[.01*sin(t),-.035+.004*sin(2*t),0],kökR:[4,0,0],bel:[4,0,0],gög:[4+sin(2*t),0,0],baş:[-7,3*sin(t),0],ay:[{h:[.17,.09,.03],y:14},{h:[-.17,.09,-.03],y:-14}],el:cift({h:[.29,.98,.09],d:[.6,-.3,-1],y:[-.1,-1,.3],a:[-1,0,-.1],k:26})})],
  ['yür',32,t=>yür(t)],['hafif',32,t=>koş(t,0)],['koş',32,t=>koş(t,1)],['yanS',24,t=>yana(t,HAZ,.08)],['yanD',24,t=>ayna(yana(t,HAZ,.08))],
  ['şutD',32,şutP,1],['şutS',32,t=>ayna(şutP(t)),1],['pasD',32,pasP,1],['pasS',32,t=>ayna(pasP(t)),1],['konD',16,konP,1],['konS',16,t=>ayna(konP(t)),1],['göğ',16,göğP,1],['çalD',18,çalP,1],['çalS',18,t=>ayna(çalP(t)),1],
  ['kay',30,t=>{const e=yum(t,0,.22),k=1-yum(t,.74,1),g=e*k;return{kök:[0,lerp(-.03,-.8,g),0],kökR:[lerp(8,-50,g),0,lerp(0,-8,g)],bel:[6*g,0,0],gög:[10*g,0,0],boy:[6*g,0,0],baş:[14*g,0,0],ay:[{h:[lerp(.1,.17,g),lerp(.09,.13,g),lerp(-.1,.36,g)],d:[.35,1,.2],p:-10*g,y:14},{h:[lerp(-.1,-.1,g),lerp(.09,.15,g),lerp(.2,.93,g)],d:[-.1,1,.2],p:-42*g,y:-4}],el:[{h:[.46,lerp(1.1,.98,g),lerp(0,-.32,g)],d:[.4,-.2,-1],k:20},{h:[-.42,lerp(1.1,1.2,g),lerp(.1,.18,g)],d:[-.4,-.3,-1],k:20}]}},1],
  ['düş',32,t=>{const e=yum(t,0,.24),k=1-yum(t,.72,1),g=e*k;return{kök:[0,lerp(-.03,-.86,g),.1*g],kökR:[lerp(10,80,g),0,8*g],bel:[-4*g,0,0],gög:[-8*g,0,0],boy:[-10*g,0,0],baş:[-16*g,20*g,0],ay:[{h:[.13,lerp(.09,.12,g),lerp(0,-.74,g)],p:62*g,y:12,d:[.3,-.6*g,1]},{h:[-.15,lerp(.09,.3,g),lerp(0,-.5,g)],p:70*g,y:-14,d:[-.4,-.8*g,1]}],el:cift({h:[lerp(.3,.34,g),lerp(1.1,1.62,g),lerp(.1,.2,g)],d:[1,-.3,-.4],k:20})}},1],
  ...[0,1].flatMap(y=>[0,1].flatMap(tu=>{const u=uç(y,tu),n='uç'+'AY'[y]+(tu?'T':'');return[[n+'S',40,u,1],[n+'D',40,t=>ayna(u(t)),1]]})),...[0,1].flatMap(tu=>{const u=KALK(tu),n='kalk'+(tu?'T':'');return[[n+'S',28,u,1],[n+'D',28,t=>ayna(u(t)),1]]}),
  ['blokA',36,BA,1],['blokO',32,BO,1],['blokY',36,BY,1],['kyS',24,t=>yana(t,KH_)],['kyD',24,t=>ayna(yana(t,KH_))],['atış',20,atP,1],
  ['kal',16,t=>({kök:[.03*sin(t),-.13+.012*sin(2*t),0],kökR:[16,0,0],bel:[8,0,0],gög:[6,0,0],boy:[-8,0,0],baş:[-20,0,0],ay:[{h:[.23,.09,.02],y:20},{h:[-.23,.09,.02],y:-20}],el:cift({h:[.37,1.16+.012*sin(2*t),.42],d:[.8,-.4,-.7],y:[-.05,.35,1],a:[-.35,.3,.9],k:14})})],
  ['tut',16,t=>({...nef(t),kök:[.01*sin(t),-.02+.003*sin(2*t),0],ay:TUT.ay,gög:[4+sin(2*t),0,0],el:TE})],['tutY',32,t=>({...yür(t),el:TE})],
  ['kafa',20,t=>{const h=4*t*(1-t),v=yum(t,.35,.6);return{kök:[0,-.07*(1-h),0],kökR:[lerp(-14,16,v),0,0],bel:[lerp(-8,10,v),0,0],gög:[lerp(-8,8,v),0,0],boy:[0,0,0],baş:[lerp(-14,12,v),0,0],ay:[{h:[.13,.09+.05*h,-.16*h],p:36*h,y:10},{h:[-.13,.09+.12*h,-.3*h],p:48*h,y:-10}],el:cift({h:[.5,1.32+.1*h,.1-.25*v],d:[.6,-.3,-.9],k:24})}},1],
  ['taç',24,t=>{const e=yum(t,.1,.75);return{kök:[0,-.03,0],kökR:[lerp(-6,12,e),0,0],bel:[lerp(-8,8,e),0,0],gög:[lerp(-8,8,e),0,0],boy:[0,0,0],baş:[-4,0,0],ay:[{h:[.1,.09,.12],y:8},{h:[-.1,.09,-.16],p:14,y:-8}],el:cift({h:[.12,lerp(1.9,1.72,e),lerp(-.1,.42,e)],d:[.9,.1,-.2],y:[-.1,1,.2],a:[-.9,.1,.1],k:14})}},1],
  ['sevK',32,t=>({...koş(t),baş:[-4,0,0],gög:[-2,8*cos(t),0],el:cift({h:[.68,1.58+.03*sin(2*t),.02],d:[.3,-.9,-.3],y:[.8,.5,.1],a:[0,-.4,1],k:10})})],
  ['sevZ',24,t=>{const z=zıp(t,ÜST(0));return{...z,el:[{h:[.24,1.88,.12],d:[.8,.1,-.4],y:[0,1,.1],a:[-.3,0,1],k:74,k2:92,b:52},{h:[-.24,1.84,.12],d:[-.8,.1,-.4],y:[0,1,.1],a:[.3,0,1],k:74,k2:92,b:52}]}}],
  ['üz',16,t=>({...nef(t),bel:[8,0,0],gög:[12,0,0],boy:[14,0,0],baş:[16+2*sin(t),3*sin(t),0],el:cift({h:[.235,1.03,.03],d:[1,.1,-.5],y:[-.7,-.5,.3],a:[-.4,0,-.9],k:24})})]];
 /* hakem: kart gösterir, ekrana bakar, elleriyle ekran çizer. Saha ekibi kürek iter */
 L.push(['kartG',16,t=>({...rahat(t),el:[SAR[0],{h:[-.26,2.02+.008*sin(t),.2],d:[-.8,.1,-.4],y:[0,1,.1],a:[.3,0,1],k:62,k2:78,b:44}]})],
  ['izle',16,t=>({...nef(t,.6),kök:[0,-.05,0],kökR:[9,0,0],bel:[7,0,0],gög:[8,0,0],boy:[4,0,0],baş:[2,2*sin(t),0],ay:AY(.05),el:[{h:[.235,1.0,.03],d:[1,.1,-.5],y:[-.7,-.5,.3],a:[-.4,0,-.9],k:24},{h:[-.1,1.5,.2],d:[-.5,-.8,.1],y:[.25,.9,.2],a:[.2,-.1,-1],k:40}]})],
  ['ekran',24,t=>{const u=t<.5?t*2:2-t*2,x=.12+.3*yum(u,0,.5),y=1.86-.42*yum(u,.5,1);return{...rahat(t),el:cift({h:[x,y,.34],d:[.7,-.6,-.3],y:[0,.95,.3],a:[0,0,1],k:16})}}],
  ['kürek',32,t=>({...yür(t),bel:[12,0,0],gög:[10,0,0],el:[{h:[.1,1.04,.42],d:[.8,-.4,-.6],y:[-.4,-.1,.9],a:[-.3,.8,-.4],k:60,k2:70},{h:[-.12,.9,.5],d:[-.8,-.4,-.6],y:[.4,-.2,.9],a:[.3,-.8,-.4],k:60,k2:70}]})]);
 /* --- özel vuruşlar (mac.js FİN): sağ ayakla yazılır, topa değme anları FİN'deki vur/sn oranındadır --- */
 const kola=(x,y,z,d=[.4,-.3,-.9],k=14)=>cift({h:[x,y,z],d,k}),
  /* röveşata: arkası kaleye dönük sıçrar, sırtüstü havada makas yapıp başının üstünden vurur, sırtına düşer, doğrulur */
  RÖV=anah([[0,{kök:[0,-.1,0],kökR:[8,0,0],bel:[4,0,0],gög:[4,0,0],boy:[-6,0,0],baş:[-14,0,0],ay:[{h:[.12,.09,.16],y:8},{h:[-.12,.13,-.2],p:34,y:-8}],el:kola(.36,1.02,-.18)}],
   [.08,{kök:[0,-.24,-.04],kökR:[2,0,0],bel:[2,0,0],gög:[0,0,0],boy:[-10,0,0],baş:[-20,0,0],ay:[{h:[.14,.1,.2],p:0,y:10},{h:[-.13,.09,.02],p:10,y:-8}],el:kola(.4,1.0,-.3)}],
   [.165,{kök:[0,.08,-.08],kökR:[-46,0,0],bel:[2,0,0],gög:[2,0,0],boy:[4,0,0],baş:[6,0,0],ay:[{h:[.13,1.28,.62],p:-20,y:8,d:[.1,.8,.6]},{h:[-.12,.42,.1],p:44,y:-8,d:[-.1,.4,1]}],el:kola(.56,1.5,.05,[.4,-.8,-.4])}],
   [.242,{kök:[0,.22,-.12],kökR:[-88,0,0],bel:[8,0,0],gög:[12,0,0],boy:[12,0,0],baş:[14,0,0],ay:[{h:[.15,1.18,.6],p:-46,y:10,d:[.1,1,.4]},{h:[-.09,2.02,.16],p:-96,y:-4,d:[-.1,.35,1]}],el:kola(.66,1.36,-.06,[.2,-.9,-.5])}],
   [.33,{kök:[0,-.16,-.18],kökR:[-104,0,0],bel:[10,0,0],gög:[14,0,0],boy:[16,0,0],baş:[18,0,0],ay:[{h:[.15,.95,.58],p:-40,y:10,d:[.1,1,.4]},{h:[-.08,1.6,-.28],p:-120,y:-4,d:[-.1,.5,.9]}],el:kola(.56,1.3,-.34,[.4,-.6,-.7])}],
   [.42,{kök:[0,-.74,-.2],kökR:[-94,0,0],bel:[8,0,0],gög:[10,0,0],boy:[18,0,0],baş:[16,0,0],ay:[{h:[.16,.5,.52],p:-24,y:12,d:[.2,1,.3]},{h:[-.12,.98,.22],p:-70,y:-8,d:[-.1,.6,.8]}],el:kola(.56,1.2,-.16,[.6,-.2,-.8])}],
   [.55,{kök:[0,-.84,-.2],kökR:[-84,0,0],bel:[4,0,0],gög:[6,0,0],boy:[14,0,0],baş:[12,0,0],ay:[{h:[.16,.1,.3],p:-6,y:12,d:[.2,1,.2]},{h:[-.13,.13,.62],p:-52,y:-10,d:[-.1,1,.2]}],el:kola(.5,1.14,-.08,[.7,-.2,-.6])}],
   [.72,{kök:[0,-.82,-.06],kökR:[-26,0,0],bel:[14,0,0],gög:[14,0,0],boy:[4,0,0],baş:[2,0,0],ay:[{h:[.17,.09,.36],y:12,d:[.2,1,.4]},{h:[-.15,.09,.3],p:4,y:-12,d:[-.2,1,.4]}],el:kola(.36,.98,-.3,[.5,.1,-1])}],
   [.86,{kök:[0,-.42,.12],kökR:[34,0,0],bel:[12,0,0],gög:[10,0,0],boy:[-8,0,0],baş:[-20,0,0],ay:[{h:[.17,.09,.24],y:14},{h:[-.17,.1,.0],p:20,y:-14}],el:kola(.36,1.02,.3,[.7,-.2,-.7])}],
   [1,{kök:[0,-.04,.04],kökR:[8,0,0],bel:[4,0,0],gög:[4,0,0],boy:[-2,0,0],baş:[-8,0,0],ay:[{h:[.14,.09,.12],y:12},{h:[-.14,.09,-.06],p:6,y:-12}],el:kola(.32,1.0,.08)}]]),
  /* vole: gövde yana yatar, ayak bel hizasındaki topa yandan savrulur */
  VOL=anah([[0,{kök:[.02,-.06,0],kökR:[4,-16,-4],bel:[3,-6,0],gög:[4,-10,0],boy:[4,0,0],baş:[4,10,0],ay:[{h:[.1,.09,.04],y:12},{h:[-.2,.24,-.34],p:44,y:-16}],el:[{h:[.44,1.2,.24],d:[.3,-.5,-1],k:14},{h:[-.42,1.16,-.18],d:[-.4,-.4,-1],k:16}]}],
   [.2,{kök:[.08,-.05,-.02],kökR:[-2,-44,-20],bel:[2,-8,-6],gög:[4,-14,-4],boy:[4,14,0],baş:[4,30,6],ay:[{h:[.12,.09,.02],y:26},{h:[-.62,.74,-.3],p:40,y:-50,d:[-.7,.3,.8]}],el:[{h:[.58,1.36,.2],d:[.3,-.6,-.8],k:12},{h:[-.5,1.3,-.2],d:[-.5,-.3,-1],k:14}]}],
   [.375,{kök:[.12,-.03,-.04],kökR:[-12,-4,-28],bel:[2,4,-6],gög:[6,2,-4],boy:[8,2,4],baş:[8,2,10],ay:[{h:[.13,.09,-.02],y:22},{h:[-.2,.93,.62],p:-30,y:-14,d:[-.6,.8,.3]}],el:[{h:[.62,1.38,-.08],d:[.3,-.6,-.8],k:12},{h:[-.52,1.36,.08],d:[-.5,-.5,-.8],k:14}]}],
   [.56,{kök:[.12,-.03,-.03],kökR:[-10,30,-20],bel:[4,8,-4],gög:[8,14,-2],boy:[6,-8,0],baş:[6,-16,6],ay:[{h:[.13,.09,-.02],y:30},{h:[.24,.8,.6],p:-16,y:20,d:[-.3,.8,.6]}],el:[{h:[.52,1.3,-.26],d:[.3,-.5,-1],k:14},{h:[-.44,1.34,.3],d:[-.6,-.5,-.6],k:14}]}],
   [.8,{kök:[.05,-.08,.02],kökR:[6,16,-6],bel:[4,4,0],gög:[4,6,0],boy:[2,0,0],baş:[-2,-8,0],ay:[{h:[.13,.09,-.1],p:10,y:18},{h:[.02,.2,.42],p:-14,y:6}],el:kola(.44,1.14,.02,[.4,-.4,-1])}],
   [1,{kök:[0,-.05,0],kökR:[6,0,0],bel:[4,0,0],gög:[4,0,0],boy:[0,0,0],baş:[-4,0,0],ay:[{h:[.13,.09,-.1],p:12,y:12},{h:[-.1,.09,.2],y:-10}],el:kola(.33,1.05,.06)}]]),
  /* topuk: arkası kaleye dönük, ayağını topun üstünden geçirip topukla geriye yollar */
  TOP=anah([[0,{kök:[.03,-.05,0],kökR:[8,0,0],bel:[4,0,0],gög:[4,0,0],boy:[2,0,0],baş:[4,0,0],ay:[{h:[.1,.09,.06],y:10},{h:[-.1,.18,-.12],p:30,y:-8}],el:kola(.36,1.06,.02)}],
   [.18,{kök:[.05,-.06,.02],kökR:[4,8,2],bel:[4,0,0],gög:[6,4,0],boy:[8,0,0],baş:[12,0,0],ay:[{h:[.1,.09,.1],y:10},{h:[-.1,.34,.66],p:-14,y:-8}],el:kola(.44,1.16,.06)}],
   [.355,{kök:[.05,-.09,.05],kökR:[14,-4,2],bel:[6,-2,0],gög:[8,-4,0],boy:[6,14,0],baş:[8,34,0],ay:[{h:[.1,.09,.12],y:12},{h:[-.1,.13,.6],p:-8,y:-8}],el:[{h:[.52,1.2,.12],d:[.4,-.5,-.9],k:14},{h:[-.46,1.18,.12],d:[-.4,-.5,-.9],k:14}]}],
   [.56,{kök:[.05,-.08,.08],kökR:[24,-10,2],bel:[6,-4,0],gög:[8,-8,0],boy:[0,22,0],baş:[-4,46,0],ay:[{h:[.1,.09,.1],y:14},{h:[-.12,.44,-.5],p:58,y:-10}],el:[{h:[.54,1.26,.2],d:[.4,-.5,-.9],k:14},{h:[-.48,1.2,-.02],d:[-.4,-.5,-.9],k:14}]}],
   [1,{kök:[.01,-.05,.02],kökR:[7,0,0],bel:[4,0,0],gög:[4,0,0],boy:[0,8,0],baş:[-4,14,0],ay:[{h:[.13,.09,.06],y:12},{h:[-.14,.1,-.16],p:16,y:-12}],el:kola(.32,1.02,.06)}]]),
  /* uçan kafa: öne balıklama atlar, alnıyla vurur, göğsünün üstüne düşüp kalkar */
  UÇK=anah([[0,{kök:[0,-.1,0],kökR:[16,0,0],bel:[6,0,0],gög:[4,0,0],boy:[-8,0,0],baş:[-16,0,0],ay:[{h:[.1,.09,.18],y:6},{h:[-.1,.24,-.36],p:58,y:-6}],el:kola(.32,1.1,-.24)}],
   [.09,{kök:[0,-.2,.12],kökR:[40,0,0],bel:[6,0,0],gög:[2,0,0],boy:[-14,0,0],baş:[-22,0,0],ay:[{h:[.1,.1,.06],p:24,y:6},{h:[-.11,.4,-.42],p:70,y:-6}],el:kola(.38,1.2,.06,[.6,-.2,-.9])}],
   [.2,{kök:[0,-.02,.2],kökR:[74,0,0],bel:[-4,0,0],gög:[-6,0,0],boy:[-10,0,0],baş:[-16,0,0],ay:[{h:[.12,.74,-.68],p:78,y:8,d:[.2,-.8,.6]},{h:[-.13,.98,-.62],p:92,y:-8,d:[-.2,-.8,.6]}],el:kola(.58,1.34,-.02,[.5,-.2,-.9])}],
   [.33,{kök:[0,-.52,.3],kökR:[86,0,0],bel:[-6,0,0],gög:[-8,0,0],boy:[-14,0,0],baş:[-22,0,0],ay:[{h:[.13,.62,-.5],p:86,y:8,d:[.2,-.9,.4]},{h:[-.14,.8,-.42],p:100,y:-8,d:[-.2,-.9,.4]}],el:kola(.36,1.56,.34,[.9,-.2,-.3])}],
   [.44,{kök:[0,-.74,.34],kökR:[84,0,0],bel:[-6,0,0],gög:[-10,0,0],boy:[-14,0,0],baş:[-24,0,0],ay:[{h:[.13,.3,-.4],p:72,y:8,d:[.2,-.8,.6]},{h:[-.14,.42,-.36],p:80,y:-8,d:[-.2,-.8,.6]}],el:kola(.34,1.6,.24,[1,-.2,-.3])}],
   [.58,{kök:[0,-.72,.34],kökR:[82,0,0],bel:[-6,0,0],gög:[-10,0,0],boy:[-14,0,0],baş:[-24,0,0],ay:[{h:[.13,.14,-.44],p:62,y:8,d:[.2,-.6,1]},{h:[-.14,.16,-.42],p:62,y:-8,d:[-.2,-.6,1]}],el:kola(.32,1.52,.24,[1,-.2,-.3])}],
   [.76,{kök:[0,-.5,.2],kökR:[52,0,0],bel:[8,0,0],gög:[6,0,0],boy:[-12,0,0],baş:[-24,0,0],ay:[{h:[.13,.12,-.3],p:60,t:-34,y:6,d:[.12,-.4,1]},{h:[-.14,.09,.34],y:-8}],el:kola(.3,1.24,.5,[.9,-.2,-.4])}],
   [.9,{kök:[0,-.26,.12],kökR:[24,0,0],bel:[8,0,0],gög:[6,0,0],boy:[-8,0,0],baş:[-16,0,0],ay:[{h:[.13,.12,-.2],p:44,t:-20,y:8},{h:[-.13,.09,.24],y:-10}],el:kola(.32,1.04,.22,[.7,-.3,-.8])}],
   [1,{kök:[0,-.05,.04],kökR:[8,0,0],bel:[4,0,0],gög:[4,0,0],boy:[-2,0,0],baş:[-8,0,0],ay:[{h:[.13,.09,-.08],p:8,y:10},{h:[-.13,.09,.14],y:-10}],el:kola(.32,1.02,.06)}]]);
 L.push(['röv',56,RÖV,1],['volD',32,VOL,1],['volS',32,t=>ayna(VOL(t)),1],['topD',28,TOP,1],['topS',28,t=>ayna(TOP(t)),1],['uçk',50,UÇK,1]);
 Object.assign(KIT,{çöz,nef,rahat,koş,yür,zıp,cift,ay,anah,yum,karış,ayna,AY,SAR,BAĞ,ALK,ÜST,şutP});
 let n=0;for(const l of L)n+=l[1]+1;const a=new Float32Array(n*SAT);let r=0;
 for(const[ad,N,f,uç_]of L){DUR[ad]={s:r,n:N,u:uç_?1:0};for(let i=0;i<=N;i++,r++)çöz(f(uç_?i/N:(i%N)/N)).forEach((m,b)=>{const e=m.elements;for(let c=0;c<3;c++)for(let q=0;q<4;q++)a[r*SAT+b*12+c*4+q]=e[q*4+c]})}
 return a})();
/* o: 324 sayı; pozdan t anını al, ağırlığıyla ekle (ilk=1 ise üstüne yaz) */
export function pozAl(o,ad,t,w=1,ilk=1){const d=DUR[ad],x=d.u?clamp(t,0,1)*d.n:((t%1)+1)%1*d.n,i=Math.min(d.n-1,x|0),f=x-i,A=(d.s+i)*SAT,B=A+SAT,g=w*(1-f),h=w*f;if(ilk)for(let k=0;k<SAT;k++)o[k]=PZ[A+k]*g+PZ[B+k]*h;else for(let k=0;k<SAT;k++)o[k]+=PZ[A+k]*g+PZ[B+k]*h}
/* pozdaki bir noktanın yeri: b kemik, p dinlenme noktası */
export const nokta=(o,b,p,r=[0,0,0])=>{const k=b*12;for(let c=0;c<3;c++)r[c]=o[k+c*4]*p.x+o[k+c*4+1]*p.y+o[k+c*4+2]*p.z+o[k+c*4+3];return r};
/* iki avucun ortası */
const AV=[8,15].map(b=>JN[b].clone().lerp(JN[b+1],.75)),_a=[0,0,0],_b=[0,0,0];export const avuç=o=>{nokta(o,8,AV[0],_a);nokta(o,15,AV[1],_b);return[(_a[0]+_b[0])/2,(_a[1]+_b[1])/2,(_a[2]+_b[2])/2]};
