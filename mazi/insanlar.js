/* Eski stadın maç günü kalabalığı: dışarıda yürüyenler, sohbet edenler, gişe kuyruğu, satıcılar; tribünde yanı başında duran seyirciler. Gövde ve kıyafetler insan.js'de */
import * as T from 'three';
import {V,PH,HAFİF,TAU,lerp,clamp,scene,uT} from './temel.js';
import {konum,KAP,GEC,RC,GI,sU,rSıra,V0} from './olcu.js';
import {enYakınKat} from './yer.js';
import {bodyG,gölgeG,manM,manZ,shM,shD,kılık} from './insan.js';
import {DURAN,TEZGÂH} from './gise.js';
let th=1987;const rn=()=>(th=th*16807%2147483647)/2147483647;
/* ---------- Çizim: dört ayrıntı düzeyi ---------- */
const NY=HAFİF?5:PH?10:26,NM=PH?170:320,PA=[NM,NM,NY,NM].map(n=>['iA','iB','iC','iD'].map(()=>new Float32Array(n*4))),cl=[0,0,0,0];
const men=[bodyG(1),bodyG(0),bodyG(2),bodyG(5)].map((g,l)=>{['iA','iB','iC','iD'].forEach((n,i)=>g.setAttribute(n,new T.InstancedBufferAttribute(PA[l][i],4).setUsage(T.DynamicDrawUsage)));g.instanceCount=0;const gs=gölgeG(g,l==2||!l&&!PH?0:5),a=new T.Mesh(g,l%2?manZ:manM),b=new T.Mesh(gs,shM),c=l==2||!l&&!PH?new T.Mesh(gs,shD):null;b.renderOrder=1;if(c)b.add(c),c.renderOrder=1;for(const q of[a,b])scene.add(q);for(const q of[a,b,c])if(q)q.frustumCulled=false;a.receiveShadow=true;return{g,a,b}});
const koy=(h,X,y,Z,s,c)=>{if(cl[h]>=PA[h][0].length/4)return;const q=cl[h]++*4,A=PA[h];A[0][q]=X;A[0][q+1]=y;A[0][q+2]=Z;A[0][q+3]=s;A[1][q]=c.dx;A[1][q+1]=c.dz;A[1][q+2]=c.f;A[1][q+3]=c.pose;A[2].set(c.c,q);A[3].set(c.d,q)};
/* ---------- Yollar: iki ucu da görünmeyen yerde (kapıdan girip tribün ağzında biter ya da uzakta başlar) ---------- */
/* gişe kuyruğu (kuyruk.js) da aynı yolları kullanır */const kıvır=(p,adım=1.4)=>{const c=new T.CatmullRomCurve3(p.map(q=>V(q[0],0,q[1])),false,'centripetal');return c.getSpacedPoints(Math.max(2,Math.ceil(c.getLength()/adım))).map(q=>[q.x,q.z])},yolYap=p=>{p=kıvır(p);const d=[0],y=[];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));for(const q of p)y.push(Math.min(.06,enYakınKat(q[0],q[1],.03)??.02));return{p,d,y,L:d.at(-1)}};
/* kapı i: dışarıda, geçidin içinde, koridorda, tribün ağzının içinde */
const AĞ=[0,1,2,3,5,6,7,null,9,10,11,15],/* maraton kapılarının kuzey kanadı kapalı, güney yarısından geçilir */kapı=i=>{const u=sU(GEC[i]+(i<4?.95:0)),a=k=>konum(u,k).slice(0,2),o=[a(RC+3.2),a(RC+.4),a(RC-1.4)];if(AĞ[i]!=null){const k=KAP[AĞ[i]].u,n=Math.max(1,Math.round(Math.abs(k-u)*30));for(let j=0;j<=n;j++)o.push(konum(lerp(u,k,j/n),(RC+GI)/2+.2).slice(0,2));o.push(konum(k,GI-1.2).slice(0,2),konum(k,GI-4.5).slice(0,2))}else o.push(a(RC-4));return o},ters_=p=>[...p].reverse();
/* yol tarafındaki şerit: ışık direklerinin ayakları ile küçük otobüsün arasından geçer */
const ŞR=[[72,-58],[72.2,-45],[72.4,-37.5],[72,-31],[70.6,-18],[70.4,-4],[70.4,8],[72,17],[72.4,23],[71.5,30],[71.4,37],[70.2,44],[70,54],[69.6,62]],şerit=(z0,z1)=>{const l=ŞR.filter(q=>q[1]>Math.min(z0,z1)&&q[1]<Math.max(z0,z1));return z0<z1?l:ters_(l)};
const GÜN_=[[77,156],[78,140],[76,122],[73,106],[70,92],[69,78]],KZY=[[72,-128],[73,-104],[72.8,-88],[72.3,-72]],BAT=[[-76,154],[-66,140],[-55.5,122],[-56.5,106]],ORT=[[-10,157],[-6,146],[24,146],[27,134],[26,118]];
/* direklerin ve otobüsün yanında yol daralır */const dar=(x,z)=>x>69&&(Math.abs(z-23)<5||Math.abs(z+37.5)<5||z>28&&z<39)?.35:1;
const YOLLAR=[];{const E=(p,n=1)=>YOLLAR.push([yolYap(p),n]);
 /* güneydoğudan gelenler */E([...GÜN_,[66,72],...kapı(5)],4);E([...GÜN_,...şerit(66,50),...kapı(4)],6);E([...GÜN_,...şerit(66,17),...kapı(3)],6);E([...GÜN_,...şerit(66,2),...kapı(2)],5);E([...GÜN_,...şerit(66,-22),...kapı(1)],2);
 /* kuzeyden gelenler */E([...KZY,...şerit(-60,-43),...kapı(0)],3);E([...KZY,...şerit(-60,-26),...kapı(1)],3);E([...KZY,...şerit(-60,-3),...kapı(2)],3);E([...KZY,...şerit(-60,12),...kapı(3)],2);E([...KZY,...şerit(-60,46),...kapı(4)],2);
 /* bir kapıdan çıkıp başka kapıya gidenler */E([...ters_(kapı(4)),...şerit(46,-20),...kapı(1)],2);E([...ters_(kapı(1)),...şerit(-22,46),...kapı(4)],2);E([...ters_(kapı(3)),...şerit(16,62),[66.5,70],...kapı(5)],2);
 /* otoparktan ve batıdan */E([...GÜN_.slice(0,3),[62,106],[46,104],...kapı(6)],3);E([...ORT,...kapı(6)],4);E([...ORT,[14,116],[2,113.4],...kapı(7)],3);E([...BAT,...kapı(8)],3);E([...BAT,[-66,90],[-68.6,76],[-68.4,66],...kapı(9)],3);E([...BAT,[-66.4,90],[-70,74],[-71,62],[-70.4,44],[-70.2,28],...kapı(10)],3);E([[24,157],[25,146],[26.4,132],[24.4,118.6],[8,115.8],[-14,115.4],[-32,107],...kapı(8)],3);
 /* bilet alıp kapıya gidenler */E([[72.6,43.4],[70.4,42.6],...kapı(4)],2)}
/* ---------- Kişiler ---------- */
export const kişiler=[];const W=YOLLAR.flatMap(([w,n])=>Array(n).fill(w));
export const ekle=(o,tür)=>{const k=kılık(tür,rn),c={ph:rn()*TAU,q:rn(),y:.02,dx:0,dz:1,pose:0,f:0,...o,...k};kişiler.push(c);return c};
for(const[x,z,r,po,tür,ad,y]of DURAN)ekle({x,z,dx:Math.sin(r),dz:Math.cos(r),pose:po,ad,y:y??.02},tür);
{const n=HAFİF?40:PH?88:150;let i=0;while(i<n){const w=W[rn()*W.length|0],g=Math.min(n-i,rn()<.3?1:rn()<.72?2:3+(rn()*2|0)),d=rn()*w.L,v=1.05+rn()*.35,o=rn()*1.1-.55,t0=rn();for(let j=0;j<g;j++){const ç=j==1&&rn()<.2;ekle({w,D:d+rn()*.5-(j>2?1.1:0),v,o:o+(j%3)*.62-.3,pose:1,i:0},ç?'çocuk':t0<.2?'amca':t0<.42?'genç':'taraftar');i++}}}
/* ---------- Tribün: ziyaretçinin çevresindeki seyirciler kart yerine gerçek gövdeyle ---------- */
let TRB=null;/* 4 metrelik kareler */export const YAK=PH?4.6:6.5;
export function tribünVer(L){TRB=new Map;for(const q of L){const k=Math.floor(q[0]/4)*1000+Math.floor(q[2]/4);TRB.has(k)?TRB.get(k).push(q):TRB.set(k,[q])}}
const trKişi=q=>q.k??=(()=>{const s=Math.abs(Math.sin(q[0]*12.98+q[2]*78.23)*43758.5)%1,r0=th;th=1+Math.floor(s*2147483000);for(let i=0;i<3;i++)rn();const k=kılık(rn()<.06?'çocuk':rn()<.2?'amca':rn()<.45?'genç':'taraftar',rn),c={x:q[0],z:q[2],y:q[1]-.03,dx:-q[3],dz:-q[4],ph:rn()*TAU,q:rn(),pose:0,...k};{const a=(rn()-.5)*.5,cs=Math.cos(a),sn=Math.sin(a);[c.dx,c.dz]=[c.dx*cs+c.dz*sn,c.dz*cs-c.dx*sn]}c.dv=rn()<.55?6:rn()<.6?30:rn()<.5?10:0;th=r0;return c})();
/* ---------- Her kare ---------- */
const yn=V(0,0,0),yk=[];export const kitle={dış:true,tribün:true,duran:true,k:1};
/* gör: ziyaretçi yürüyor (kuşbakışında uzaktaki gövdeler yeter). gizle: [x,z,r] otururken önünü kapatanlar için */
export function insanYürüt(dt,cam,yürüyor,coşku=0,gizle){cl.fill(0);const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z;let kx=0,kz=0,kc=-2;if(yürüyor){cam.getWorldDirection(yn);const l=Math.hypot(yn.x,yn.z);if(l>.35){kx=yn.x/l;kz=yn.z/l;kc=Math.cos(Math.min(3,Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.max(1,cam.aspect))+.12))}}
 const çiz=(X,y,Z,s,c)=>{const D0=(X-cx)**2+(Z-cz)**2;if(D0>30&&kc>-2&&(X-cx)*kx+(Z-cz)*kz<Math.sqrt(D0)*kc-3)return;const D=D0+(cy-y-1)**2;if(D<(PH?36:80))yk.push([D,X,y,Z,s,c]);else koy(D<(PH?460:1700)?0:D<(PH?2600:7000)?1:3,X,y,Z,s,c)};
 if(kitle.dış){const N=kişiler.length;let yür=0;for(let i=0;i<N;i++){const c=kişiler[i];let s=c.s;/* boş statta yalnız birkaç kişi dolaşır */if(!kitle.duran&&(c.git||!c.w))continue;if(c.w){if(yür++>=N*kitle.k)continue;c.D+=c.v*dt;const{p,d,y,L}=c.w;if(c.D>=L){if(c.son){c.D=L-.001;c.son(c);if(!c.w)continue}else{c.D=0;c.i=0}}if(c.D<0)c.D=0;let k=c.i;if(k&&d[k]>c.D)k=0;while(k<d.length-2&&d[k+1]<c.D)k++;c.i=k;const a=p[k],b=p[k+1],n=p[Math.min(p.length-1,k+2)],t=(c.D-d[k])/(d[k+1]-d[k]);let dx=lerp(b[0]-a[0],n[0]-b[0],t),dz=lerp(b[1]-a[1],n[1]-b[1],t);const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;/* kapıya yaklaşınca sıra daralır */const o=(c.o+Math.sin(c.D*.18+c.ph)*.25)*clamp(Math.min(L-c.D-14,c.D+4)/8,.3,1)*dar(a[0],a[1]);c.x=lerp(a[0],b[0],t)-dz*o;c.z=lerp(a[1],b[1],t)+dx*o;c.y=lerp(y[k],y[k+1],t);c.dx=dx;c.dz=dz;c.f=c.D*4.2/c.s+c.ph;s*=Math.min(1,c.uç&1?1:c.D/1.2,c.uç&2?1:(L-c.D)/1.2)}else{if(c.git)c.git(dt);else c.f=c.ph+uT.value*(.6+c.q)}
   if(s<.02)continue;let X=c.x,Z=c.z;const D0=(X-cx)**2+(Z-cz)**2;if(yürüyor&&D0<16&&Math.abs(cy-c.y-1.6)<1.2){if(c.w){const d=Math.sqrt(D0)||.01,g=Math.max(d,Math.sqrt(D0+1.1)-d*d*.033)/d;X=cx+(X-cx)*g;Z=cz+(Z-cz)*g}else if(D0<.16)continue}çiz(X,c.y,Z,s,c)}}
 if(kitle.tribün&&TRB&&yürüyor){const a=Math.floor((cx-YAK)/4),b=Math.floor((cx+YAK)/4),e=Math.floor((cz-YAK)/4),f=Math.floor((cz+YAK)/4);for(let i=a;i<=b;i++)for(let j=e;j<=f;j++)for(const q of TRB.get(i*1000+j)||[]){const D=(q[0]-cx)**2+(q[2]-cz)**2+(q[1]+1.1-cy)**2;if(D>YAK*YAK)continue;const d0=(q[0]-cx)**2+(q[2]-cz)**2;if(d0<.42)continue;/* tam önündeki alçakta duranlar kalır, gözün hizasını kapatanlar çizilmez */if(gizle&&(q[0]-cx)*gizle[0]+(q[2]-cz)*gizle[1]>Math.sqrt(d0)*.86&&q[1]+1.9>cy-.1&&d0<9)continue;const c=trKişi(q);c.pose=coşku>.05?c.dv:c.dv==6?0:c.dv;c.f=c.ph+uT.value*(.6+c.q);çiz(c.x,c.y,c.z,c.s,c)}}
 yk.sort((a,b)=>a[0]-b[0]);yk.forEach((k,i)=>koy(i<NY?2:0,k[1],k[2],k[3],k[4],k[5]));yk.length=0;
 men.forEach((l,j)=>{const n=cl[j];l.g.instanceCount=n;l.a.visible=n>0;l.b.visible=n>0&&(j<3||yürüyor);if(n)for(const k of['iA','iB','iC','iD']){const a=l.g.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true}})}
export const yolSına=()=>YOLLAR.map(([w])=>w.p);
export{yolYap,kapı,ters_};
