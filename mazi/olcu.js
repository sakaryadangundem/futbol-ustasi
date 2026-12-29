/* Eski Sakarya Atatürk Stadyumu: ölçüler. Birim metre, x doğu, z güney, y yukarı.
   Yerler havadan çekilmiş fotoğraftan çözüldü (saha çizgileri bilinen nokta, hata 1-3 m); sıra sayısı, kapı içleri ve odalar tahmin.
   u: 0-1 maraton (kuzeyden güneye), 1-2 güney kale arkası, 2-3 kapalı (güneyden kuzeye), 3-4 kuzey açık tribün (batıdan doğuya). r: orta eksene uzaklık */
export const L=42.2,Z0=-55.5,LS=L-Z0,KI=36.5,KD=43.8,RT=63,RC=64.5,RF=66,N=16,YB=.45,YS=.285,YT=YB+N*YS,RI=47.2,CI=8.25,CD=7.55;
export const KN=13,KB=48.6,KDER=.88,KY=.9,KYS=.3,KT=KB+KN*KDER,KDU=61.7,KTY=KY+KN*KYS,KA0=24*Math.PI/180,KA=132*Math.PI/180;
/* tribün altı: iç ve dış duvar; kapı çukuru 2. sıradan 8. sıraya kadar */
export const GI=58.3,GD=64.2,V0=2,V1=8,TZ=1,UST=3-1e-6;
const yum=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),eğ=u=>u>1&&u<2?yum(Math.min(u-1,2-u)/.16):0;
export const rDuvar=u=>u>=3?46.9:46.8+3.7*eğ(u),rTaban=u=>48.4+3.6*eğ(u),rİç=u=>RI+5.6*eğ(u),dep=u=>(RT-rTaban(u))/N,rSıra=(u,i)=>rTaban(u)+dep(u)*i,ySıra=i=>YB+i*YS;
export const kz=z=>(z-Z0)/LS,kb=z=>2+(L-z)/LS,uz=(u,r)=>{const k=Math.min(3,Math.floor(u));return k==1?Math.PI*r:k==3?KA*r:LS};
/* iki u arasının r'deki uzunluğu, tribün köşesinden (düzden kavise) geçerken de doğru */export const ara=(u,v,r)=>{const a=Math.floor(u),b=Math.floor(v),s=Math.max(a,b);return a==b?Math.abs(u-v)*uz(u,r):Math.abs(u-s)*uz(u,r)+Math.abs(v-s)*uz(v,r)};
/* (u, r) → x, z ve dışa bakan yön */
export function konum(u,r){const k=Math.max(0,Math.min(3,Math.floor(u))),f=u-k;if(k==0)return[r,Z0+LS*f,1,0];if(k==1){const a=Math.PI*f,c=Math.cos(a),s=Math.sin(a);return[r*c,L+r*s,c,s]}if(k==2)return[-r,L-LS*f,-1,0];const a=Math.PI+KA0+KA*f,c=Math.cos(a),s=Math.sin(a);return[r*c,-L+r*s,c,s]}
/* x, z → u, r. Kuzeyde tribünün iki ucunun dışı "ara": u 3'ten küçük (batı) ya da 4'ten büyük (doğu) çıkar */
export function ters(x,z){if(z>L){const a=Math.atan2(z-L,x);return{u:1+a/Math.PI,r:Math.hypot(x,z-L),k:1}}if(z>=Z0)return x>0?{u:kz(z),r:x,k:0}:{u:kb(z),r:-x,k:2};let a=Math.atan2(z+L,x);if(a>0)a-=Math.PI*2;return{u:3+(a+Math.PI-KA0)/KA,r:Math.hypot(x,z+L),k:3}}
/* seyirci kapıları (sarı ağızlar): u, genişlik, t: 1 ise ön sıralar da kesik, sahaya kadar düz (güney ortası ve oyuncu tüneli) */
export const KAP=[...[-46.5,-28.5,-10,8.5,27,41].map((z,i)=>({u:kz(z),w:2.5,ad:'MARATON '+(i+1)})),...[.13,.3,.7,.87].map((f,i)=>({u:1+f,w:2.5,ad:'GÜNEY '+(i+1)})),{u:1.5,w:5,t:1,ad:'SAHA'},...[21,12.6].map((z,i)=>({u:kb(z),w:2.3,ad:'KAPALI '+(i+1)})),{u:kb(TZ),w:3.2,t:1,ad:'TÜNEL'},...[-12.6,-21].map((z,i)=>({u:kb(z),w:2.3,ad:'KAPALI '+(i+3)}))].sort((a,b)=>a.u-b.u);
export const kapY=(k,r)=>k.w/2/uz(k.u,r);
/* ağzın sarı duvarı: yarım kalınlık, başladığı yer, arka duvarın önü ve arkası, üstünün yüksekliği. Üstünde yürünür (yer.js duvar) */
export const DVK=.14,dvR=k=>{const r=rSıra(k.u,V1);return[k.t?rTaban(k.u):rSıra(k.u,V0),r-.1,r+.18]},dvY=(k,r)=>YB+Math.max(0,Math.min(r,dvR(k)[1])-rTaban(k.u))/dep(k.u)*YS+(k.t?.75:.95);
/* merdivenler: ağızların iki yanı ve aralar */
export const MER=[];for(const m of KAP){const d=(m.w/2+.75)/uz(m.u,56);MER.push(m.u-d,m.u+d)}for(const z of[-37.5,-19,-1,17.5,35])MER.push(kz(z));for(const z of[-48,-34,34])MER.push(kb(z));for(const f of[.045,.21,.4,.6,.79,.955])MER.push(1+f);
export const KMER=[1,2,3,4,5,6,7,8].map(i=>3+i/9);
/* dış cephe boyunca s: maraton, güney, kapalı */
export const S1=LS,S2=LS+Math.PI*RC,SS=S2+LS,sU=s=>s<S1?s/S1:s<S2?1+(s-S1)/(S2-S1):Math.min(UST,2+(s-S2)/LS),uS=u=>u<1?u*S1:u<2?S1+(u-1)*(S2-S1):S2+(u-2)*LS;
/* cephedeki geçitler: s ortası, yarım genişlik 1.8 */export const GEC=[10.6,31,54.6,69.6,103,121,166,199,238,281,322,372],GY=1.8,DY=4.15,BACA=127,İKİ=[131,236];
/* kapalının orta yeri: kulüp binası, giriş, tünel, soyunma odaları (tahmin) */
export const BN={x0:-70.1,x1:-64.7,z0:-9,z1:11,h:10.2},LOB={x0:-69.8,x1:-64.75,z0:-3.6,z1:5.6,h:3.05},TNL={z0:-.6,z1:2.6,h:2.5},OD=[{ad:'ev',x0:-64.15,x1:-57.95,z0:-9.6,z1:-.8,h:2.9},{ad:'konuk',x0:-64.15,x1:-57.95,z0:2.8,z1:11.2,h:2.9}],ODK=[-61.6,-60.4],BKZ=[-9.9,11.5];
/* basın yeri, 8. sıradan sonra */export const BAS=8.4;
/* tribün altının tavanı: basamakların altı */export const tavan=(u,r)=>Math.min(4.55,YB+(r-rTaban(u))/dep(u)*YS-.28);
