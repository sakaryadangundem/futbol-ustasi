/* Eski stadın insanları: gövde, duruşlar ve 80'lerin kıyafetleri. Ağ ve duruş tarifleri stad.js'teki (yeni stadyum) ile aynı (MakeHuman, CC0), kıyafetler ayrı:
   ceket, gömlek, süveter, kazak, kısa kollu, dikine çizgili eski forma, satıcı önlüğü, görevli; bere, sekiz köşe kasket, bıyık, İspanyol paça. Telefon yok. */
import * as T from 'three';
import {İNV,İNB} from '../kariyer/insan-veri.js';
import {TAU,V,lerp,clamp,PH,std,noiseT,uT} from './temel.js';
/* uBeat: beste vuruşu, uZp: zıplama (vuruşlar arası 0-1, güç) */
export const uBeat={value:0},uZp={value:new T.Vector4(0,1,0,0)},uN={value:.03},uSd={dir:{value:V(0,1,0)},col:{value:new T.Color(.1,.1,.1)},ac:{value:new T.Color(.5,.5,.5)}};
const İA=(()=>{const s=atob(İNB),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);const al=(C,k)=>new C(b.buffer,İNV.t[k][0],İNV.t[k][1]),A=(a,n,z)=>new T.BufferAttribute(a,n,z),P=al(Int16Array,'p'),U=al(Uint16Array,'u'),p=new Float32Array(P.length),u=new Float32Array(U.length);P.forEach((v,i)=>p[i]=v/16000);U.forEach((v,i)=>u[i]=v/65535);
 return{a:{position:A(p,3),normal:A(al(Int8Array,'n'),4,true),uv:A(u,2),aB:A(al(Uint8Array,'b'),4),aW:A(al(Uint8Array,'w'),4,true),aK:A(al(Uint8Array,'k'),4),aX:A(al(Int16Array,'dx'),4,true),aY:A(al(Int16Array,'dy'),4,true),aZ:A(al(Int16Array,'dz'),4,true)},i:[2,1,0,3,4,5].map(k=>A(al(Uint16Array,'i'+k),1))}})();
/* 0 uzak, 1 orta, 2 yakın, 5 çok uzak */export const bodyG=k=>{const g=new T.InstancedBufferGeometry;for(const n in İA.a)g.setAttribute(n,İA.a[n]);g.setIndex(İA.i[k]);return g};
/* gölge için aynı kişiler, daha az üçgen */export const gölgeG=(g,k)=>{const s=bodyG(k);for(const n of['iA','iB','iC','iD'])s.setAttribute(n,g.attributes[n]);Object.defineProperty(s,'instanceCount',{get:()=>g.instanceCount,set(){},configurable:true});return s};
const KUL=new Set(['o0','o1','o2','d0','d1','d2','d3','d5','d6','dy','da','dü','dk','ds','y0','y1','y2','yü','iş','z0','z1','z2','dv']);
const KEM=27,JN=İNV.j.map(q=>V(...q)),DUR={},{dT:durT,K:uKlV}=(()=>{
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
 /* koşu */
 const koş=t=>{const f=(q,s)=>{const a=q*TAU;const z=.1+.46*Math.cos(a),hv=Math.max(0,-Math.sin(a));return{h:[s*.075,.13+.42*hv**1.2+.05*(1+Math.cos(a))*.5+.1*Math.max(0,-Math.cos(a)),z-.14],p:lerp(-8,62,.5-.5*Math.cos(a+.7)),t:-10,y:s*4}},k=(q,s)=>{const z=-.24*cos(q);return{h:[s*(.215-.12*Math.max(0,z*3)),1.13+.42*Math.max(0,z)+.1*Math.max(0,-z),z+.14],d:[s*.35,-.3,-1],y:[-s*.2,.5+z,.7],a:[-s,0,0],k:58}};
  return{kök:[0,-.05+.035*cos(2*t+.1),0],kökR:[9,-9*cos(t),0],bel:[5,5*cos(t),0],gög:[4,13*cos(t),0],boy:[-4,-5*cos(t),0],baş:[-9,-4*cos(t),0],ay:[f(t,1),f(t+.5,-1)],el:[k(t,1),k(t+.5,-1)]}};
 const OTB=(o=0)=>[{h:[.13+o*.02,.1,.42],d:[.25,.6,1],y:10},{h:[-.13-o*.02,.1,.42-o*.03],d:[-.25,.6,1],y:-12}],otur=(t,e,l=0,x=0)=>({kök:[0,-.475,-.02],kökR:[-7+l*.55,x*3,0],bel:[4+l*.5,0,0],gög:[4+l*.4+sin(t),x*5,0],boy:[4-l*.25,0,0],baş:[-3-l*.6,7*sin(t*.5+x)+x*6,0],ay:OTB(x),el:e}),DİZ=cift({h:[.175,.99,.40],d:[1,-.4,-.3],y:[-.2,-.55,.95],a:[-.1,-1,-.25],k:14});
 const zıp=(t,e,x=0)=>{const h=4*t*(1-t),y=.5+.5*h;return{kök:[0,-.075*(1-h),0],kökR:[4*(1-h)+x,0,0],bel:[4*(1-h),0,0],gög:[-2-3*h,0,0],boy:[-2,0,0],baş:[-7+4*h,0,0],ay:[{h:[.115,.09+.015*h,-.03*h],p:26*h,t:-10*h,y:12},{h:[-.115,.09+.015*h,-.05*h],p:30*h,t:-10*h,y:-12}],el:e}};
 const konuş=t=>{const a=sin(t),b=sin(2*t+.2);return[{h:[.2+.05*a,1.14+.055*b,.33+.03*a],d:[.6,-.8,-.4],y:[.02+.3*a,.35+.25*b,1],a:[-.55,.75,.2],k:20},{h:[-.24,1.06+.03*b,.25],d:[-.5,-.6,-.7],y:[.25,.05,1],a:[.75,.6,0],k:28}]},tele=[{h:[.105,1.225,.315],d:[.7,-.8,-.2],y:[-.42,.72,.42],a:[-.3,.45,-.9],k:44,k2:46},{h:[-.045,1.17,.285],d:[-.8,-.7,-.2],y:[.8,.4,.35],a:[.2,.6,-.7],k:34}],
  arka=[{h:[.1,1.0,-.2],d:[1,-.2,-.6],y:[-.9,-.35,-.1],a:[0,.1,-1],k:30},{h:[-.06,1.035,-.225],d:[-1,-.2,-.6],y:[.9,-.3,-.1],a:[0,.1,-1],k:36}],bel_=[SAR[0],{h:[-.21,1.06,.045],d:[-1,.1,-.35],y:[.75,-.55,.35],a:[.55,0,-.8],k:34}];
 /* --- takım listesi: ad, kare sayısı, tarif(t 0-1) --- */
 const L=[['d0',16,t=>({...rahat(t,1),el:SAR})],['d1',16,t=>({...rahat(t,-1),el:CEP})],['d2',16,t=>({...rahat(t,1),el:BAĞ(t)})],['d3',32,t=>({...nef(t),gög:[2,5*sin(t),0],baş:[-3+3*sin(2*t),6*sin(t+.3),2*sin(t)],el:konuş(t)})],['d4',16,t=>({...rahat(t,-1),boy:[14,0,0],baş:[13+sin(t),2,0],el:tele})],['d5',16,t=>({...nef(t,1),el:arka})],['d6',16,t=>({...rahat(t,1),baş:[-2+3*sin(2*t),12*sin(t),0],el:bel_})],
  ['dy',12,t=>({...rahat(t,-1),el:[BAY(t),SAR[1]]})],['da',12,t=>({...nef(t),baş:[-8,0,0],el:ATK(t)})],['dü',12,t=>({...nef(0),gög:[-2-2*t,0,0],baş:[-9,0,0],el:ÜST(t)}),1],['dk',12,t=>({...rahat(0,1),el:ALK(t)}),1],['ds',12,t=>({...nef(0),gög:[-1,-6,0],baş:[-9,0,0],el:[YUM(t),{h:[-.22,1.1,.2],d:[-.8,-.5,-.5],y:[.5,.5,.7],a:[.9,0,-.2],k:70}]}),1],
  ['y0',32,t=>yür(t)],['y1',32,t=>yür(t,{g:1.35,b:1.02,k:1})],['y2',32,t=>yür(t,{g:.6,b:.94,k:3,e:CEP})],['y3',32,t=>({...yür(t,{g:.4,b:.92,k:1,e:tele}),boy:[12,0,0],baş:[12,0,0]})],['yb',32,t=>{const y=yür(t);return{...y,el:[BAY(t),y.el[1]]}}],['ya',32,t=>yür(t,{e:ATK(t)})],['yü',32,t=>yür(t,{e:ÜST(.5+.5*cos(2*t))})],
  ['ko',32,koş],
  ['o0',12,t=>otur(t,DİZ)],['o1',12,t=>otur(t,cift({h:[.09,1.05,.42],d:[1,-.5,-.1],y:[-.5,-.2,.9],a:[-.8,-.5,0],k:36}),26)],['o2',12,t=>otur(t,BAĞ(t),-4,1)],['o3',12,t=>({...otur(t,tele,6),boy:[14,0,0],baş:[12,0,0]})],['oa',12,t=>otur(t,ATK(t))],['oü',12,t=>otur(0,ÜST(t),-2),1],['ok',12,t=>otur(0,ALK(t),8),1],['oy',12,t=>otur(t,[BAY(t),DİZ[1]])],
  ['iş',24,t=>({...nef(t,.6),kök:[0,-.02,.0],bel:[7,0,0],gög:[8,5*sin(t),0],boy:[9,0,0],baş:[8+3*sin(t),5*sin(t),0],el:[{h:[.15+.05*sin(t),1.075+.02*sin(2*t),.36+.035*cos(t)],d:[.8,-.5,-.5],y:[-.35,-.1,1],a:[-.35,-1,0],k:30},{h:[-.13+.05*sin(t+.3),1.085+.025*sin(2*t+.4),.35-.03*cos(t)],d:[-.8,-.5,-.5],y:[.4,-.05,1],a:[.35,-1,0],k:34}]})],
  /* şut: t 0 geride, 1 önde (sağ ayak) */['şu',24,t=>{const a=lerp(-1.15,1.3,t);return{kök:[.03,-.03,.02],kökR:[lerp(8,-9,t),lerp(-24,16,t),4],bel:[3,lerp(10,-6,t),0],gög:[lerp(3,9,t),lerp(16,-10,t),0],boy:[6,0,0],baş:[8,0,0],ay:[{h:[.07,.09,-.03],y:6},{h:[-.09,.93-.80*Math.cos(a)+.26*clamp(.35-a,0,1.2),.80*Math.sin(a)-.16*clamp(.35-a,0,1.2)],p:lerp(58,32,t),y:-4}],el:[{h:[.52,1.3-.1*t,lerp(.3,-.05,t)],d:[.3,-.5,-1],k:14},{h:[-.42,1.15,lerp(-.3,.28,t)],d:[-.4,-.4,-1],k:18}]}},1],
  ['z0',16,t=>zıp(t,ÜST(Math.pow(Math.abs(cos(t/2)),2.4)))],['z1',16,t=>{const h=4*t*(1-t);return zıp(t,[YUM(h*.9),{h:[-.24,1.12+.05*h,.2],d:[-.8,-.5,-.5],y:[.5,.6,.6],a:[.9,0,-.2],k:70}])}],['z2',16,t=>{const h=4*t*(1-t);return zıp(t,[YUM(h),ay(YUM(h))],-2)}],
  ['dv',24,t=>{const e=(q,s)=>{const c=.5+.5*cos(q);return{h:[s*(.17+.01*c),1.09+.24*c,.36-.05*c],d:[s*.95,-.45,-.45],y:[-s*.28,-.42+1.0*c,.85],a:[-s*.55,-.85,0],k:62,k2:78,b:40}};return{...nef(t,.4),bel:[4,0,0],gög:[5,5*cos(t),0],boy:[8,0,0],baş:[2+3*cos(2*t),0,0],el:[e(t,1),e(t+.5,-1)]}}],
  ['ka',16,t=>({kök:[.03*sin(t),-.13+.012*sin(2*t),0],kökR:[16,0,0],bel:[8,0,0],gög:[6,0,0],boy:[-8,0,0],baş:[-20,0,0],ay:[{h:[.23,.09,.02],y:20},{h:[-.23,.09,.02],y:-20}],el:cift({h:[.37,1.16+.012*sin(2*t),.42],d:[.8,-.4,-.7],y:[-.05,.35,1],a:[-.35,.3,.9],k:14})})],
  ['ku',12,t=>({kök:[0,.0,0],kökR:[-2,0,0],gög:[-6,0,0],boy:[-6,0,0],baş:[-12,0,0],ay:[{h:[.12,.1,-.03],p:30,y:8},{h:[-.13,.13,-.12],p:44,y:-10}],el:cift({h:[.12,1.95,.13],d:[.9,0,-.3],y:[-.12,1,.15],a:[-.15,.1,1],k:10})})]];
 for(let i=L.length;i--;)if(!KUL.has(L[i][0]))L.splice(i,1);
 let n=0;for(const l of L)n+=l[1]+1;const H=n,a=new Uint16Array(KEM*3*H*4),hf=T.DataUtils.toHalfFloat,K=[];let r=0;
 for(const[ad,N,f,uç]of L){DUR[ad]=K.length;K.push(new T.Vector4((r+.5)/H,(uç?N:N)/H,0,0));for(let i=0;i<=N;i++,r++)çöz(f(uç?i/N:(i%N)/N)).forEach((m,b)=>{const e=m.elements;for(let c=0;c<3;c++)for(let q=0;q<4;q++)a[(r*KEM*3+b*3+c)*4+q]=hf(e[q*4+c])})}
 const t=new T.DataTexture(a,KEM*3,H,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return{dT:t,K}})();
const uDr={value:durT},uKl={value:uKlV},dn=k=>{if(DUR[k]==null)throw Error('duruş '+k);return'uKl['+DUR[k]+'].xy'};
/* aK.x parça: 0 gövde, 1 baş, 3 pantolon üstü, 13 pantolon altı, 4 ayakkabı, 5 boyunda atkı, 6 kol ve el, 9 göz, 11 bacak teni, 12 çorap, 20-22 saç, 23 bere
   iB.w = duruş (0 ayakta, 1 yürür, 2 oturur, 4 iş yapar, 6 zıplayıp beste söyler, 7 davul çalar) + 10*kol (0 serbest, 1 sol kol havada, 3 alkış)
   iC = üst rengi, üst türü (0 ceket, 1 gömlek, 2 süveter, 3 kazak, 4 kısa kollu, 5 eski forma, 6 önlük, 7 mont, 8 görevli)
   iD = pantolon rengi, ten + 4*saç (0 siyah, 1 kahve, 2 bere, 3 kasket) + 16*atkı; kesirli kısmı/.45 kişinin değişmeyen tohumu */
const LIMB=`
attribute vec4 iA,iB,iC,iD,aB,aW,aK,aX,aY,aZ;uniform highp sampler2D uDr;uniform vec4 uKl[${uKlV.length}];uniform float uT,uBeat;uniform vec4 uZp;
float gK,gS,gH,gY;/* kadın, saç biçimi, yüz, kasket */
float kisi(){float q=fract(iD.w);return q>.001?q/.45:fract(iB.z*.1592);}
float hs(float r,float k){return fract(sin(r*127.1+k*311.7)*4375.85);}
mat4 kem(float b,float y){float x=b*3.;return mat4(texture2D(uDr,vec2((x+.5)/${(KEM*3).toFixed(1)},y)),texture2D(uDr,vec2((x+1.5)/${(KEM*3).toFixed(1)},y)),texture2D(uDr,vec2((x+2.5)/${(KEM*3).toFixed(1)},y)),vec4(0.));}
void body(inout vec3 p,inout vec3 n){float pose=mod(iB.w,10.),st=floor(iB.w*.1+.01),r=kisi(),jp=0.,sw=0.,cd=mod(iD.w,32.),hr=mod(floor(cd/4.),4.);bool ck=iA.w<.84;
 float R1=hs(r,1.),R2=hs(r,2.),R3=hs(r,3.),R4=hs(r,4.);gK=step(R1,.17);gH=gK>.5?3.:ck?0.:floor(R2*2.99);gS=hr>1.5?23.:gK>.5?22.:R3<.3?20.:21.;gY=step(2.5,hr);
 vec2 q;float g=fract((iB.z-1.5708)*.159155),t=fract(uT*.19+r*9.);
 if(pose<.5){if(st<.5){if(r<.22)q=${dn('d0')};else if(r<.42)q=${dn('d1')};else if(r<.54)q=${dn('d2')};else if(r<.8)q=${dn('d3')};else if(r<.92)q=${dn('d5')};else q=${dn('d6')};}else if(st<1.5)q=${dn('dy')};else if(st<2.5)q=${dn('d3')};else{q=${dn('dk')};t=uBeat;}}
 else if(pose<1.5){t=g;q=st>2.5?${dn('yü')}:r<.5?${dn('y0')}:r<.74?${dn('y1')}:${dn('y2')};}
 else if(pose<2.5)q=r<.4?${dn('o0')}:r<.7?${dn('o1')}:${dn('o2')};
 else if(pose<4.5)q=${dn('iş')};
 else if(pose<6.5){float u=fract(uZp.x+(r-.5)*.12+1.),zh=4.*u*(1.-u)*uZp.y;jp=zh*(.1+.08*r);sw=sin(uT*1.6+r*6.)*.05;t=mix(.0,u,uZp.y);q=r<.42?${dn('z0')}:r<.72?${dn('z1')}:${dn('z2')};}
 else{q=${dn('dv')};t=fract(uZp.x*.5*uZp.y);}
 float y=q.x+t*q.y,k=aK.x;
 vec4 w=vec4(ck?0.:max(0.,R4*1.5-.55)*(1.-gK),gH>1.5&&gK<.5?.9:R2*.35*(1.-gK),gK,(hs(r,5.)*2.-1.)*(1.-gK))*.51187;
 if(k<4.5||k>5.5&&k<6.5||k>8.5)p+=vec3(dot(aX,w),dot(aY,w),dot(aZ,w));
 if(ck&&aB.x>3.5&&aB.x<4.5)p=mix(p,(p-vec3(0.,1.62,.03))*1.17+vec3(0.,1.62,.03),smoothstep(1.55,1.64,position.y));
 /* uzun kol; ceket ve montun eteği kalçaya iner */
 bool lng=abs(iC.w-4.)>.5,cek=iC.w<.5||iC.w>6.5;
 if(lng&&k>5.5&&k<6.5&&aK.z<206.)p+=n*(cek?.017:.012)*smoothstep(206.,196.,aK.z);
 if(cek&&k<.5)p+=n*.006;if(cek&&k>2.5&&k<3.5)p+=n*.02*smoothstep(.83,.87,position.y);
 /* İspanyol paça */if(k>12.5&&k<13.5&&hs(r,8.)<.42){vec2 c=vec2(sign(position.x)*mix(.196,.156,clamp((position.y-.09)/.45,0.,1.)),.02);p.xz+=(p.xz-c)*.42*smoothstep(.42,.09,position.y);}
 /* kasket: berenin üstü yassı ve geniş, önü siperli */if(k>22.5&&k<23.5&&gY>.5){float a=smoothstep(1.69,1.73,position.y);p.xz=vec2(0.,.045)+(p.xz-vec2(0.,.045))*(1.+.26*a);p.y=mix(p.y,1.735+(p.y-1.735)*.5+.012*a-(p.z-.05)*.12,a);p.z+=.07*(1.-a)*smoothstep(.09,.15,position.z);p.y-=.004*(1.-a)*smoothstep(.09,.15,position.z);}
 /* kasketin altında kafanın tepesi de yassılır, yoksa kumaştan dışarı çıkar */if(gY>.5&&(k>.5&&k<1.5||k>19.5&&k<22.5)){float a=smoothstep(1.69,1.73,position.y);p.y=mix(p.y,min(p.y,1.705+(p.y-1.735)*.42-(p.z-.05)*.12),a);}
 bool yok=k>19.5&&(k>23.5?(k<24.5?gS<19.5||gS>21.5:abs(gS-22.)>.4):abs(k-gS)>.4)||k>4.5&&k<5.5&&mod(floor(iD.w/16.),2.)<.5||k>6.5&&k<8.5;
 mat4 M=kem(aB.x,y)*aW.x;
#ifndef AZ
 float wt=aW.x;if(aW.y>.02){M+=kem(aB.y,y)*aW.y;wt+=aW.y;}if(aW.z>.02){M+=kem(aB.z,y)*aW.z;wt+=aW.z;}p=(vec4(p,1.)*M).xyz/wt;
#else
p=(vec4(p,1.)*M).xyz/aW.x;
#endif
 n=n*mat3(M);n/=max(length(n),1e-5);
 if(yok)p=vec3(0.,.5,0.);
 p.x+=max(p.y-.9,0.)*sw;p.y+=jp;p*=iA.w*(gK>.5?.93:1.);vec2 d=iB.xy;p.xz=vec2(p.x*d.y+p.z*d.x,-p.x*d.x+p.z*d.y);n.xz=vec2(n.x*d.y+n.z*d.x,-n.x*d.x+n.z*d.y);p+=iA.xyz;}`;
/* baş, kol, kot ve saç dokusu (doku/insan.webp) */
const inT=await(async()=>{let i=null;try{const r=await fetch(new URL('../doku/insan.webp',import.meta.url));if(r.ok)i=await createImageBitmap(await r.blob())}catch{}const s=PH?.75:1,c=document.createElement('canvas');c.width=2048*s;c.height=1024*s;const g=c.getContext('2d');if(i){g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);i.close?.()}else{g.fillStyle='#999';g.fillRect(0,0,c.width,c.height)}const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=PH?4:8;t.onUpdate=()=>{if(PH){t.onUpdate=null;c.width=c.height=1}};return t})();
export const manMat=az=>{const m=std({roughness:.86,side:T.DoubleSide});m.customProgramCacheKey=()=>'mzin'+(az?'z':'');m.onBeforeCompile=h=>{Object.assign(h.uniforms,{uT,uBeat,uZp,uDr,uKl,nT:{value:noiseT},inT:{value:inT},uN});
 h.vertexShader=(az?'#define AZ\n':'')+h.vertexShader.replace('#include <common>',`#include <common>\n${LIMB}\nvarying vec2 kU;varying vec3 kP,kI;varying vec4 kC,kS;vec3 bP,bN;`).replace('#include <beginnormal_vertex>',`bP=position;bN=normal;body(bP,bN);vec3 objectNormal=bN;
kP=position;kU=uv;float sl=aK.x,cd=mod(iD.w,32.),sk=mod(cd,4.),hr=mod(floor(cd/4.),4.),rr=kisi(),hz=hs(rr,6.);
vec3 SK=(sk<.5?vec3(.83,.76,.70):sk<1.5?vec3(.75,.65,.56):sk<2.5?vec3(.9,.84,.78):vec3(.66,.55,.46))*(.93+.14*hs(rr,7.)),HR=gH>1.5&&gH<2.5?mix(vec3(.05,.04,.035),vec3(.42,.4,.38),smoothstep(.2,.9,hz)):hr<.5||hr>1.5?vec3(.028,.02,.016):mix(vec3(.05,.03,.018),vec3(.13,.075,.04),hz);
bool lng=abs(iC.w-4.)>.5;float c=sl;vec3 cl=vec3(1.);
/* gömlek rengi: ceketin, süveterin ve önlüğün altından görünür */vec3 gm=hs(rr,9.)<.55?vec3(.82,.8,.74):hs(rr,9.)<.8?vec3(.46,.58,.72):vec3(.72,.62,.44);
kS=vec4(iC.w,hz,hs(rr,10.),rr*40.);
if(sl<.5){cl=iC.rgb;kS.yzw=vec3(hs(rr,9.),hz,hs(rr,10.));}
else if(sl<1.5){cl=SK;kU=vec2(uv.x+gH*${(340/2048).toFixed(6)},uv.y);/* bıyık: erkeklerin yarısında */kS=vec4(gK<.5&&iA.w>.84&&hs(rr,11.)<.55?1.:0.,HR);}
else if(sl<3.5||sl>12.5&&sl<13.5){cl=iD.rgb;c=hs(rr,12.)<.35?3.:3.2;if((iC.w<.5||iC.w>6.5)&&sl<3.5){c=3.4;kS=vec4(iC.w,iC.rgb);}}
else if(sl<4.5)cl=hz<.6?vec3(.10,.07,.05):hz<.82?vec3(.2,.1,.05):vec3(.75,.74,.7);
else if(sl<5.5)cl=vec3(1.);
else if(sl<6.5){cl=SK;if(lng){c=6.2;kS=vec4(iC.w,iC.w>1.5&&iC.w<2.5||iC.w>5.5&&iC.w<6.5?gm:iC.rgb);}}
else if(sl<9.5);else if(sl<11.5){cl=SK;c=11.;}else if(sl<12.5){cl=vec3(.06);c=4.;}else if(sl<22.5){cl=HR;c=20.;}else if(sl>23.5){cl=HR;c=30.;}else{cl=hz<.4?vec3(.09,.085,.08):hz<.7?vec3(.2,.17,.13):vec3(.13,.14,.17);kS.x=gY;}
kC=vec4(cl,c);kI=vec3(aK.y/255.,aK.z/255.,gK);`).replace('#include <begin_vertex>','vec3 transformed=bP;');
 h.fragmentShader='uniform sampler2D nT,inT;uniform float uN;\n'+h.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 kU;varying vec3 kP,kI;varying vec4 kC,kS;\nconst vec3 YSL=vec3(.012,.2,.06);').replace('#include <color_fragment>',`float w=kC.w,yk=1.-smoothstep(5.,16.,length(vViewPosition)),kv=1.;diffuseColor.rgb=kC.rgb;
if(w<.25){float x=abs(kP.x),y=kP.y,t=kS.x;bool on=kP.z>0.;vec3 gm=kS.y<.55?vec3(.82,.8,.74):kS.y<.8?vec3(.46,.58,.72):vec3(.72,.62,.44);
 /* ceket: yakası açık, içinde gömlek, kiminde V yaka kazak ya da kravat */if(t<.5){float v=(y-1.16)*.3;if(on&&y>1.16&&x<v){vec3 c=gm*(1.-.4*smoothstep(.003,.001,x));if(kS.z<.4&&x>(y-1.34)*.42)c=kS.w<.35?vec3(.02,.13,.06):kS.w<.7?vec3(.2,.05,.05):vec3(.07,.08,.12);else if(kS.z>.72&&x<.012+.03*(1.5-y))c=kS.w<.5?vec3(.02,.12,.05):vec3(.16,.02,.03);diffuseColor.rgb=c;}
  else if(on){float a=abs(x-v-.052*smoothstep(1.16,1.36,y)),b=y>1.16?smoothstep(.005,.001,a)+smoothstep(.006,.001,x-v):smoothstep(.0035,.001,abs(kP.x-.012));diffuseColor.rgb*=1.-.5*min(b,1.);if(length(vec2(kP.x+.012,min(abs(y-1.13),abs(y-1.03))))<.009)diffuseColor.rgb*=.35;diffuseColor.rgb*=1.-.35*smoothstep(.004,.001,abs(y-1.03))*step(.09,x)*step(x,.17);}}
 /* gömlek: ortada düğme sırası, cep, yaka */else if(t<1.5||t>5.5&&t<6.5||t>3.5&&t<4.5){if(on){diffuseColor.rgb*=1.-.35*smoothstep(.0032,.001,abs(x-.013));if(x<.005&&fract(y*10.5)<.09)diffuseColor.rgb*=.5;diffuseColor.rgb*=1.-.28*smoothstep(.004,.001,min(abs(abs(kP.x-.09)-.042)+step(.055,abs(y-1.31)),abs(abs(y-1.31)-.055)+step(.042,abs(kP.x-.09))));if(y>1.49&&x<.05&&x>.012)diffuseColor.rgb*=1.12;}if(kS.z<.3)diffuseColor.rgb*=1.-.22*step(.5,fract(kP.x*24.));else if(kS.z>.8)diffuseColor.rgb*=(1.-.24*step(.5,fract(kP.x*11.)))*(1.-.24*step(.5,fract(y*11.)));
  if(t>5.5){if(on&&y<1.42&&x<.135+.04*smoothstep(1.2,1.1,y))diffuseColor.rgb=vec3(.78,.77,.72)*(1.-.3*smoothstep(.004,.001,abs(y-1.1)));}}
 /* süveter: kolsuz, V yaka, baklava dilimli */else if(t<2.5){if(on&&y>1.3&&x<(y-1.3)*.34)diffuseColor.rgb=gm;else{if(on&&y>1.3&&x<(y-1.3)*.34+.013)diffuseColor.rgb*=.55;if(kS.z<.5&&on&&y<1.42){float a=abs(fract(kP.x*7.+.5)-.5)+abs(fract(y*5.)-.5);diffuseColor.rgb=mix(diffuseColor.rgb,gm*.7,.55*step(a,.32));}if(y<1.03)diffuseColor.rgb*=.72+.28*step(.5,fract(kP.x*60.));}}
 /* kazak: göğsünde desen kuşağı, lastikli etek */else if(t<3.5){float b=step(1.22,y)*step(y,1.4);if(kS.z<.65&&b>.5){float z=abs(fract(kP.x*9.)-.5)*.09;diffuseColor.rgb=mix(diffuseColor.rgb,kS.w<.5?vec3(.7,.67,.58):YSL,step(.5,fract((y+z)*16.)));}if(y<1.03||y>1.49)diffuseColor.rgb*=.7+.3*step(.5,fract(kP.x*60.));}
 /* eski forma: dikine kalın çizgi, beyaz yaka */else if(t<5.5){diffuseColor.rgb=mix(YSL,vec3(.014),step(.5,fract(kP.x*7.4+.25)));if(y>1.5&&x<.088||on&&y>1.4&&x<(y-1.4)*.3)diffuseColor.rgb=vec3(.76,.75,.7);}
 /* mont ve görevli: fermuar, cep */else{if(on){diffuseColor.rgb*=1.-.5*smoothstep(.0035,.0015,x);if(t<7.5){diffuseColor.rgb*=1.-.3*smoothstep(.02,.0,abs(fract(y*11.)-.5)*.07);}else{if(min(abs(abs(kP.x-.095)-.045)+step(.05,abs(y-1.32)),abs(abs(y-1.32)-.05)+step(.045,abs(kP.x-.095)))<.004)diffuseColor.rgb*=.6;if(abs(y-1.05)<.018)diffuseColor.rgb=vec3(.012);}}}
}else if(w<1.5){diffuseColor.rgb*=texture2D(inT,kU).rgb;if(kS.x>.5&&kP.z>.1){float x=abs(kP.x),y=kP.y+x*.28,a=texture2D(nT,kP.xy*vec2(9.,3.)).r;diffuseColor.rgb=mix(diffuseColor.rgb,kS.yzw*(.6+a),smoothstep(.038,.03,x)*smoothstep(1.612,1.617,y)*smoothstep(1.6345,1.629,y-x*.05)*.92);}}
else if(w<3.6){float g=texture2D(inT,kU).g;kv=g;if(w>3.3&&kP.y>.845){diffuseColor.rgb=kS.yzw*(kP.y<.86?.7:1.);w=6.2;if(kP.z>0.&&abs(kP.x)<.004)diffuseColor.rgb*=.4;}else diffuseColor.rgb=w>3.1?diffuseColor.rgb*(.8+.6*(g-.25)):diffuseColor.rgb*(.22+2.*g)+vec3(.035,.04,.045)*smoothstep(.3,.65,g);}
else if(w<4.5)diffuseColor.rgb*=.3+1.2*texture2D(inT,kU).g;
else if(w<5.5)diffuseColor.rgb=mix(YSL,vec3(.014),step(.5,fract(kU.y*7.)))*(.75+.4*step(.4,fract(kU.x*22.)));
else if(w<6.5){if(kI.y>.02&&kI.y<.165)discard;bool y=w>6.1&&kI.y<.797;diffuseColor.rgb*=texture2D(inT,kU).rgb;if(y){vec3 c=kS.yzw*(kI.y>.765?.8:.95);if(kS.x>4.5&&kS.x<5.5)c=kI.y>.75?vec3(.76,.75,.7):YSL;diffuseColor.rgb=c;}else w=6.;}
else if(w<9.5)diffuseColor.rgb=min(texture2D(inT,kU).rgb*1.3,vec3(.8));
else if(w<11.5)diffuseColor.rgb*=texture2D(inT,kU).rgb;
else if(w<21.5){vec3 s=texture2D(inT,kU).rgb;${az?'if(s.g<.12)discard;':'if(s.g<.3)discard;'}kv=s.r;diffuseColor.rgb*=.3+4.6*s.r;}
else if(w>29.){float a=atan(kP.x,kP.z-.03);kv=texture2D(nT,vec2(a*1.6+kS.w,kP.y*.9)).g;diffuseColor.rgb*=.55+1.1*kv;}
else if(kS.x<.5){float a=atan(kP.x,kP.z-.03),y=kP.y;diffuseColor.rgb=mix(YSL,vec3(.014),step(.5,fract(y*21.)))*(.72+.45*smoothstep(-1.,1.,sin(a*60.+step(.5,fract(y*90.))*3.14)));if(y<1.735)diffuseColor.rgb=YSL*(.7+.5*step(.4,fract(a*16.)));}
else{float a=atan(kP.x,kP.z-.03);diffuseColor.rgb*=.8+.4*texture2D(nT,kP.xz*9.).r;diffuseColor.rgb*=1.-.4*step(1.735,kP.y)*smoothstep(.05,.0,abs(fract(a*1.2732)-.5)*.785);if(kP.y<1.715)diffuseColor.rgb*=.6;}
{float f=texture2D(nT,kP.xy*vec2(.9,.55)+kS.w*.31).g;if(w<.25||w>2.5&&w<3.6||w>6.1&&w<6.5)diffuseColor.rgb*=1.+(f-.5)*.3;diffuseColor.rgb*=mix(.32,1.,pow(clamp(kI.x,0.,1.),.8));}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(w>.9&&w<1.5||w>5.8&&w<6.1||w>10.5&&w<11.5)roughnessFactor=.5;else if(w>8.5&&w<9.5)roughnessFactor=.12;else if(w>19.5&&w<21.5||w>29.)roughnessFactor=.74;else if(w>3.7&&w<4.5)roughnessFactor=.5;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(yk>.01&&(w<.75||w>2.5&&w<3.6||w>4.9&&w<5.5||w>6.1&&w<6.5||w>19.5)){float y=kP.y,a=.006,h;if(w>19.5){h=kv;a=.012;}else if(w>2.5&&w<3.6){h=kv;a=.007;}else if(w>4.9&&w<5.5){h=texture2D(nT,vec2(kU.x*14.,kU.y*3.)).g;a=.004;}else if(w>6.1){h=texture2D(nT,vec2(kI.y*2.6+kP.z*.7+kS.w,kP.x*1.2)).g;a=.009;}else{float b=smoothstep(1.2,.98,y);h=texture2D(nT,vec2(kP.x*.5+kP.z*.45+(y-1.)*.35*clamp(kP.x*7.,-1.,1.)+kS.w,y*.28)).b*(.38+.75*b)+texture2D(nT,vec2(kP.x*.8+kS.w,y*1.25+abs(kP.x)*1.3)).g*.55*(.6+b);a=.0095;}
vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),R1=cross(Y,normal),R2=cross(normal,X);float D=dot(X,R1)*faceDirection,q=h*a*yk;vec3 pN=abs(D)*normal-sign(D)*(dFdx(q)*R1+dFdy(q)*R2);float pL=dot(pN,pN);if(pL>1e-20)normal=pN/sqrt(pL);}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
/* tende ışığın içe sızması */if(w>.9&&w<1.5||w>5.8&&w<6.1)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(normal.z))*(1.-abs(normal.z))*(.3+uN*4.);totalEmissiveRadiance+=diffuseColor.rgb*uN*.6;`)};return m};
export const manM=manMat(0),manZ=manMat(1);
/* yere düşen gölge: dıştaki açık ve geniş, içteki koyu; ayaktan uzaklaştıkça açılır. Gölge yalnız koyulaştırır (en küçük renk), stadın gölgesindeyken görünmez */
const shMat=dış=>new T.ShaderMaterial({uniforms:{sd:uSd.dir,sc:uSd.col,sa:uSd.ac,uT,uBeat,uZp,uDr,uKl},vertexShader:`#define AZ\n${LIMB}\nuniform vec3 sd;varying float vh;void main(){vec3 p=position,n=normal;body(p,n);p.y-=iA.y;${dış?'p+=n*(.012+.03*max(p.y,0.));':''}vh=clamp(p.y/1.8,0.,1.);p.xz-=sd.xz/max(sd.y,.14)*max(p.y,0.);p.y=iA.y+${dış?'.035':'.04'};gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform vec3 sc,sa;varying float vh;void main(){gl_FragColor=vec4(mix(sc,sa,${dış?'.62+.3*vh':'.5*vh*vh'}),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,blending:T.CustomBlending,blendEquation:T.MinEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,transparent:true,depthWrite:false,side:T.DoubleSide});export const shM=shMat(0),shD=shMat(1);
/* günün saati: gölge yönü ve rengi (ölçülen asfalt değerleri), gece biraz öz ışık */
export const insanIşık=(k,d)=>{uSd.dir.value.copy(d).normalize();const[a,b,n]={day:[[.12,.118,.148],[.37,.31,.265],.03],dusk:[[.055,.043,.036],[.1,.068,.05],.08],night:[[.022,.02,.016],[.07,.06,.045],.2]}[k];uSd.col.value.setRGB(...a);uSd.ac.value.setRGB(...b);uN.value=n};
/* kişi tarifi: tür → kıyafet. rn: 0-1 rastgele */
const K=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},sin1=(q,k)=>{const v=Math.sin(q*127.1+k*311.7)*4375.85;return v-Math.floor(v)};
const CEKET=['#4a3b2c','#5c5648','#2b3038','#3d3a36','#6a5a42','#23262b','#4d4f45','#6b4a35'],GÖMLEK=['#e8e4d6','#dfe3e6','#a9c0d4','#d8c9a0','#b9c9a8','#c79a83','#8fa3b8'],KAZAK=['#6b2a26','#2c4a38','#8a6a3c','#38445c','#75664f','#1c3f2b','#8c8478'],PANT=['#3a332b','#2b2d31','#4c4538','#5a5145','#23262b','#3f4650','#6b604e'],KOT='#4a5a72';
export function kılık(tür,rn){const s=a=>a[rn()*a.length|0],q=rn();let t=1,c=K(s(GÖMLEK)),p=K(rn()<.22?KOT:s(PANT)),hr=rn()<.62?0:1,atkı=0,kadın=false,b=.95+rn()*.12;
 if(tür=='taraftar'){if(q<.2){t=5}else if(q<.46){t=0;c=K(s(CEKET))}else if(q<.62)t=1;else if(q<.76){t=2;c=K(s(KAZAK))}else if(q<.88){t=3;c=K(s(KAZAK))}else if(q<.94)t=4;else{t=7;c=K(s(CEKET))}atkı=rn()<.34?1:0;if(rn()<.2)hr=2;else if(rn()<.2)hr=3;kadın=rn()<.06}
 else if(tür=='amca'){t=q<.65?0:2;c=K(s(t?KAZAK:CEKET));hr=rn()<.55?3:0}
 else if(tür=='satıcı'){t=6;c=K(s(GÖMLEK));hr=rn()<.4?3:0}
 else if(tür=='gişeci'){t=2;c=K('#7d3a30');p=K('#2b2d31');hr=3;b=1}
 else if(tür=='görevli'){t=8;c=K('#1d2536');p=K('#1d2536');hr=0}
 else if(tür=='çocuk'){t=q<.45?5:q<.75?3:4;c=K(s(KAZAK));b=.66+rn()*.1;atkı=rn()<.4?1:0;hr=rn()<.25?2:rn()<.5?0:1}
 else if(tür=='genç'){t=q<.4?5:q<.6?7:q<.8?1:3;c=K(s(t==7?CEKET:t==3?KAZAK:GÖMLEK));atkı=rn()<.5?1:0;if(rn()<.15)hr=2}
 let z=rn();for(let i=0;i<40&&(sin1(z,1)<.17)!=kadın;i++)z=rn();if(kadın&&hr>1)hr=0;
 return{s:b,c:[...c,t],d:[...p,(rn()*4|0)+4*hr+16*atkı+.004+z*.44]}}
