/* Nerede durulabilir: bir noktadaki zemin yükseklikleri. Aynı noktada iki kat olabilir (tribün ve altındaki koridor), hangisinde olduğun önceki yüksekliğinden bulunur */
import {L,Z0,LS,KD,RT,RC,N,YS,YT,KB,KDER,KY,KYS,KN,KT,KDU,KTY,GI,GD,V0,V1,TZ,UST,rDuvar,rTaban,dep,rSıra,ySıra,uz,ters,konum,KAP,MER,KMER,GEC,GY,uS,BN,LOB,TNL,OD,ODK,BKZ,BAS,kb} from './olcu.js';
import {engel,kutular} from './cevre.js';
import {içEngel} from './ic.js';
import {telK,DİR,kulübe} from './stat.js';
const uB=[kb(BKZ[1]),kb(BKZ[0])],kut=[...kutular,...DİR.map(([x,z])=>[x,z,2.2,2.2,0]),...kulübe.map(z=>[-45.6,z,1.1,4.1,0]),[-66.4,-13,2.1,3.1,0],[1.5,-L-KDU+1.1,5.4,.6,0]],iç=[],dön=[];
for(const q of içEngel)q[0]=='d'?dön.push([q[1],q[2],q[3],q[4],q[5]]):iç.push(q);
{const p=konum(1+(127.5-LS)/(Math.PI*RC),RC+.5);kut.push([p[0],p[1],.55,.55,0])}
/* kale: iki direk, yan ve arka ağ */const çiz=[...telK];for(const s of[-1,1]){const z=s*52.5,y=z+s*2;çiz.push([-3.7,z,-3.7,y],[3.7,z,3.7,y],[-3.7,y,3.7,y])}for(const x of[-10.6,-9,-7.4])çiz.push([x,62,x+.01,62]);
const kutuda=(l,x,z,p)=>{for(const[a,b,w,h,r]of l){const c=Math.cos(r),s=Math.sin(r),X=x-a,Z=z-b;if(Math.abs(X*c-Z*s)<w+p&&Math.abs(X*s+Z*c)<h+p)return true}return false},çizgide=(x,z,p)=>{for(const[a,b,c,d]of çiz){const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));if((x-a-u*t)**2+(z-b-v*t)**2<p*p)return true}return false};
const SINIR=[-87,101,-150,158.5];
export function katlar(x,z){const o=[];if(x<SINIR[0]||x>SINIR[1]||z<SINIR[2]||z>SINIR[3])return o;const{u,r,k}=ters(x,z);
 /* odalar ve kulüp binası */if(x<-57.5&&z>BN.z0-.4&&z<BN.z1+.4&&x>BN.x0-.4){
  const içi=(a,b,c,d,p=.3)=>x>a+p&&x<b-p&&z>c+p&&z<d-p;if(iç.some(([a,b,c,d])=>x>a-.22&&x<c+.22&&z>b-.22&&z<d+.22))return o;
  if(içi(LOB.x0,LOB.x1,LOB.z0,LOB.z1)||x>LOB.x1-.4&&x<TNL_X+.5&&z>TNL.z0+.3&&z<TNL.z1-.3||x<LOB.x0+.4&&Math.abs(z-TZ)<.64||x>TNL_X&&z>TNL.z0+.3&&z<TNL.z1-.3||x>ODK[0]+.24&&x<ODK[1]-.24&&(z<TNL.z0+.4&&z>TNL.z0-.7||z>TNL.z1-.4&&z<TNL.z1+.7))o.push(.05);
  else for(const q of OD)if(içi(q.x0,q.x1,q.z0,q.z1))o.push(.06);
  /* binanın önü */if(x<BN.x0&&Math.abs(z-TZ)>.7)return o;if(o.length||x<-64.4)return o}
 if(k<3){const d=uk=>Math.abs(u-uk)*uz(u,r);let ağ=null;for(const q of KAP)if(d(q.u)<q.w/2+1.2){ağ=q;break}const da=ağ?d(ağ.u):9,uç=Math.min(u*LS,(3-u)*LS)>.4||u>1&&u<2;
  if(r<rDuvar(u)-.62)o.push(.02);
  if(ağ&&ağ.t&&da<ağ.w/2-.34&&r>=rDuvar(u)-.7&&r<GI+.5)o.push(.05);
  if(r>rDuvar(u)+.36&&r<rTaban(u)-.5&&uç)o.push(.04);
  const R0=rTaban(u),D=dep(u),n=(r-R0)/D;
  if(r>R0-.7&&r<RT+.8&&uç){const üst=r>=R0;let kes=false;if(ağ){const a=ağ.t?0:V0;kes=n>=a-.02&&n<V1+.12&&da<ağ.w/2+.3||!üst&&ağ.t&&da<ağ.w/2+.3}const bas=k==2&&n>7.75&&Math.abs(z)<BAS+.1;
   if(!kes&&!bas){if(MER.some(m=>d(m)<.5))o.push(üst?Math.min(YT,ySıra(1)+Math.max(0,n-.3)*YS):.04+(r-R0+.7)/.7*.69);else if(üst){const i=Math.floor(n),f=n-i;if(i<N&&f<.5)o.push(ySıra(i+1));else if(r>RT-.05&&r<RT+.72)o.push(YT)}}}
  /* seyirci ağzı: koridordan çık, basamakla ikinci sıraya */if(ağ&&!ağ.t){const r0=rSıra(u,V0);if(da<ağ.w/2-.28&&r>=r0-.02&&r<GI+.5)o.push(r>r0+1.12?.045:.045+(r0+1.12-r)/1.12*.976);else if(da<ağ.w/2+.1&&r<r0&&r>r0-D*.55)o.push(ySıra(2))}
  /* tribün altı */if(r>GI+.36&&r<GD-.36&&(u<2?u*LS>.4:u*LS-2*LS<(uB[0]-2)*LS-.4||u>uB[1]+.4/LS&&u<UST-.4/LS)&&!kutuda(dön,x,z,.24))o.push(.05);
  /* geçitler */if(r>GD-.5&&r<RC+.6){const s=uS(u);if(GEC.some(g=>Math.abs(s-g)<GY-.4))o.push(.02)}
  if(r>RC+.5&&!kutuda(kut,x,z,.32))o.push(.01)}
 else{const f=u-3,m=uk=>Math.abs(u-uk)*uz(3.5,r);if(f>=0&&f<=1){const uç=Math.min(f,1-f)*uz(3.5,r)>.35;if(r<46.3)o.push(.02);if(r>47.34&&r<KB-.32&&!(r>KB-1.05&&KMER.some(q=>m(q)<.48)))o.push(.04);if(r>KB-1.05&&r<KDU-.55&&uç){if(KMER.some(q=>m(q)<.48))o.push(r<KB?.04+(r-KB+1.05)/1.05*KY:Math.min(KTY,KY+Math.max(0,(r-KB)/KDER-.35)*KYS));else{const n=(r-KB)/KDER,i=Math.floor(n);if(i>=0&&i<KN&&n-i<.44)o.push(KY+i*KYS);else if(r>KT+.02&&!kutuda(kut,x,z,.3))o.push(KTY)}}if(r>KDU+.4)o.push(.01)}else o.push(.02);if(o.length&&r>KDU&&kutuda(kut,x,z,.32))o.length=0}
 /* açık havadaki engeller */if(o.length&&(r>RC||r<rDuvar(Math.min(u,3))||k==3)){if(çizgide(x,z,.24)||r<48&&kutuda(kut,x,z,.28))o.length=0;else if(r>RC)for(const[a,b,q]of engel)if((x-a)**2+(z-b)**2<(q+.22)**2){o.length=0;break}}
 return o}
const TNL_X=-64.7;
/* y0'dan en çok bir basamak farkla durulabilecek yükseklik; yoksa null */
export const bas=(x,z,y0)=>{let b=null,m=.62;for(const y of katlar(x,z)){const d=Math.abs(y-y0);if(d<m)m=d,b=y}return b};
export const enYakınKat=(x,z,y0)=>{let b=null,m=1e9;for(const y of katlar(x,z)){const d=Math.abs(y-y0);if(d<m)m=d,b=y}return b};
/* bulunduğun yerin adı */
export function yerAdı(x,z,y){const{u,r,k}=ters(x,z);if(x<-57.5&&x>BN.x0&&z>BN.z0-.7&&z<BN.z1+.3&&y<.5){if(x<-64.7)return'Kulüp girişi';if(z<TNL.z0)return'Soyunma odası';if(z>TNL.z1)return'Konuk takım odası';return'Oyuncu tüneli'}
 if(k<3){if(r<rDuvar(u)-.5)return r<36.5?'Saha':'Koşu pisti';if(r>RC+.2)return Math.hypot(x-57,z-121)<19?'dükkan54':k==0?'Yol tarafı':k==2?'Mahalle tarafı':'Otopark';if(y<.2&&r>GI-1.6)return'Tribün altı';if(kb(TZ)&&Math.abs(z-TZ)<1.8&&k==2&&y<.2&&r>49)return'Oyuncu tüneli';return k==0?'Maraton tribünü':k==1?'Güney kale arkası':'Kapalı tribün'}
 const f=u-3;if(r<46.4)return r<KD-7.3?'Saha':'Koşu pisti';return r>KDU+.3||f<0||f>1?(z<-90||r>KDU?'Kuzey arkası':'Saha kenarı'):'Açık tribün'}
