/* Bilet gişesinin önündeki kuyruk: gelenler sıranın sonuna geçer, bileti alan kapıya yürür. Ziyaretçi de sıraya girebilir */
import {ekle,yolYap,kapı,ters_} from './insanlar.js';
import {GİŞE} from './gise.js';
const gel=yolYap([...ters_(kapı(5)),[67.4,68.4],[71.4,62],[73.7,56],[73.98,52.9]]),git=yolYap([[74.0,44.8],[73.4,43.3],[71.2,43.4],[69.6,45.6],...kapı(4)]);
export const S=[];/* sıradakiler, önden arkaya. {ben:1} ziyaretçi */
const katıl=c=>{c.w=null;c.pose=1;S.push(c)},ayrıl=c=>{c.w=git;c.D=0;c.i=0;c.pose=1;c.uç=1;c.v=1.15+c.q*.2;c.o=0;c.son=c=>{c.w=gel;c.D=0;c.i=0;c.uç=2;c.v=1.05+c.q*.2;c.son=katıl}};
/* sıradaki kişi kendi yerine yürür, durunca önüne bakar */
const yürü=c=>dt=>{const k=S.indexOf(c),[x,z]=GİŞE.sıra(k),dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz);if(d>.03){const a=Math.min(d,dt*.95),n=k?[0,-1]:[1,0],w=Math.min(1,d*3);c.x+=dx/d*a;c.z+=dz/d*a;let ex=dx/d*w+n[0]*(1-w),ez=dz/d*w+n[1]*(1-w);const l=Math.hypot(ex,ez)||1;c.dx+=(ex/l-c.dx)*Math.min(1,dt*7);c.dz+=(ez/l-c.dz)*Math.min(1,dt*7);c.yl=(c.yl||0)+a;c.f=c.yl*4.2/c.s+c.ph;c.pose=1}else{const n=k?[0,-1]:[1,0];c.dx+=(n[0]-c.dx)*Math.min(1,dt*6);c.dz+=(n[1]-c.dz)*Math.min(1,dt*6);const l=Math.hypot(c.dx,c.dz)||1;c.dx/=l;c.dz/=l;c.pose=k?0:4;c.f=c.ph+performance.now()/1000*(.6+c.q)}c.y=.02};
{const t=['amca','taraftar','taraftar','genç','amca','taraftar','taraftar','genç','amca','taraftar','genç','taraftar'];t.forEach((tür,i)=>{const[x,z]=GİŞE.sıra(i),c=ekle({x,z,dx:i?0:1,dz:i?-1:0,ad:'kuyruk'},tür);c.git=yürü(c);if(i<5)S.push(c);else{c.w=i%2?git:gel;c.D=c.w.L*(.12+.78*((i-5)/7));c.v=1.15;c.o=0;c.i=0;c.pose=1;if(i%2){c.uç=1;c.son=q=>{q.w=gel;q.D=0;q.i=0;q.uç=2;q.son=katıl}}else{c.uç=2;c.son=katıl}}})}
let bek=5;const yerinde=c=>{const[x,z]=GİŞE.sıra(0);return Math.hypot(c.x-x,c.z-z)<.05};
export const BEN={ben:1,x:0,z:0,var:false};
/* tr: ziyaretçi sırada bekliyorsa kuyruk biraz hızlı akar */
export function kuyrukKare(dt){if(BEN.var){const k=S.indexOf(BEN),[x,z]=GİŞE.sıra(k),d=Math.hypot(x-BEN.x,z-BEN.z);BEN.yol=0;if(d>.01){const a=Math.min(d,dt*1.05);BEN.x+=(x-BEN.x)/d*a;BEN.z+=(z-BEN.z)/d*a;BEN.yol=a}BEN.k=k;BEN.ulaştı=!k&&d<.02}
 const c=S[0];if(!c||c.ben||!yerinde(c))return;if((bek-=dt)>0)return;bek=BEN.var?1.7:S.length<4?10:5+c.q*4;S.shift();ayrıl(c)}
export const sırayaGir=(x,z)=>{if(BEN.var)return;BEN.var=true;BEN.k=S.length;BEN.x=x;BEN.z=z;BEN.ulaştı=false;S.push(BEN);bek=Math.min(bek,1.2);return S.length-1},sıradanÇık=()=>{const i=S.indexOf(BEN);if(i>=0)S.splice(i,1);BEN.var=false};
