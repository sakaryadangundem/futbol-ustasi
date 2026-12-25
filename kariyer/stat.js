/* Sakaryaspor Kariyer: stadyumun planı, koltukları, basamakları ve çatısı. Ölçüler stat gezisinden (01, 02 ve 03 numaralı kaynaklar). */
import * as T from 'three';
const TAU=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),col=h=>new T.Color(h);
let seed=54;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const A=63,Bz=41.5,EXP=4,N=1440,PX=new Float32Array(N),PZ=new Float32Array(N),NX=new Float32Array(N),NZ=new Float32Array(N);
{const M=20000,xs=[],zs=[],c=[0];for(let i=0;i<=M;i++){const t=i/M*TAU,co=Math.cos(t),si=Math.sin(t);
 xs.push(A*Math.sign(co)*Math.abs(co)**(2/EXP));zs.push(Bz*Math.sign(si)*Math.abs(si)**(2/EXP));
 if(i)c.push(c[i-1]+Math.hypot(xs[i]-xs[i-1],zs[i]-zs[i-1]))}
 let j=0;for(let i=0;i<N;i++){const a=i/N*c[M];while(c[j+1]<a)j++;const f=(a-c[j])/(c[j+1]-c[j]||1);PX[i]=lerp(xs[j],xs[j+1],f);PZ[i]=lerp(zs[j],zs[j+1],f);
  const gx=Math.sign(PX[i])*(Math.abs(PX[i])/A)**(EXP-1)/A,gz=Math.sign(PZ[i])*(Math.abs(PZ[i])/Bz)**(EXP-1)/Bz,l=Math.hypot(gx,gz);NX[i]=gx/l;NZ[i]=gz/l}}
function at(s,d){s=((s%1)+1)%1*N;const i=s|0,f=s-i,j=(i+1)%N,k=i%N;let nx=lerp(NX[k],NX[j],f),nz=lerp(NZ[k],NZ[j],f);const l=Math.hypot(nx,nz);nx/=l;nz/=l;
 return{x:lerp(PX[k],PX[j],f)+nx*d,z:lerp(PZ[k],PZ[j],f)+nz*d,nx,nz}}
const P=(s,d,y)=>{const p=at(s,d);return V(p.x,y,p.z)};
const insideOpening=(x,z)=>(Math.abs(x)/A)**EXP+(Math.abs(z)/Bz)**EXP<1;
const west=s=>at(s,0).nz<-.72;

class Geo{constructor(){this.p=[];this.c=[];this.uv=[]}
 tri(a,b,c,k){for(const v of[a,b,c]){this.p.push(v.x,v.y,v.z);this.c.push(k.r,k.g,k.b)}}
 quad(a,b,c,d,k,u=1,v=1){this.tri(a,b,c,k);this.tri(a,c,d,k);this.uv.push(0,0,u,0,u,v,0,0,u,v,0,v)}
 ring(d1,y1,d2,y2,k,n=360,s0=0,s1=1){for(let i=0;i<n;i++){const a=lerp(s0,s1,i/n),b=lerp(s0,s1,(i+1)/n);this.quad(P(a,d1,y1),P(b,d1,y1),P(b,d2,y2),P(a,d2,y2),typeof k=='function'?k((a+b)/2):k)}}
 beam(a,b,r,k){const u=b.clone().sub(a).normalize(),s=(Math.abs(u.y)>.9?V(1,0,0):V(0,1,0)).cross(u).normalize().multiplyScalar(r),t=u.clone().cross(s),q=[s,t,s.clone().negate(),t.clone().negate()];
  for(let i=0;i<4;i++){const m=q[i],n=q[(i+1)%4];this.quad(a.clone().add(m),a.clone().add(n),b.clone().add(n),b.clone().add(m),k)}}
 box(x,y,z,w,h,d,k){const e=(i,j,l)=>V(x+i*w/2,y+j*h/2,z+l*d/2);
  this.quad(e(-1,1,-1),e(-1,1,1),e(1,1,1),e(1,1,-1),k);this.quad(e(-1,-1,1),e(1,-1,1),e(1,1,1),e(-1,1,1),k);this.quad(e(1,-1,-1),e(-1,-1,-1),e(-1,1,-1),e(1,1,-1),k);
  this.quad(e(1,-1,1),e(1,-1,-1),e(1,1,-1),e(1,1,1),k);this.quad(e(-1,-1,-1),e(-1,-1,1),e(-1,1,1),e(-1,1,-1),k)}
 build(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
  if(this.uv.length/2==this.p.length/3)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));g.computeVertexNormals();return g}}
const BM=1440,BX=new Float64Array(BM),BZ=new Float64Array(BM),BU=new Float64Array(BM),BW=new Float64Array(BM);
{const p=[],n=z=>64.2-2.2*(z/35)**2-1.3*(z/35)**4,e=x=>43.6-1.6*(x/55.5)**2-2.4*(x/55.5)**4,w=x=>-41.6+2.2*(x/55.5)**6,part=(f,a,b)=>{const o=[],m=Math.ceil(Math.abs(b-a)*4);for(let i=0;i<=m;i++)o.push(f(lerp(a,b,i/m)));return o};
 const Q=[part(z=>[n(z),z],0,35),part(x=>[x,e(x)],55.5,-55.5),part(z=>[-n(z),z],35,-35),part(x=>[x,w(x)],-55.5,55.5),part(z=>[n(z),z],-35,0)];
 Q.forEach((q,i)=>{p.push(...q);if(i<4){const a=q[q.length-1],a0=q[q.length-2],b=Q[i+1][0],b0=Q[i+1][1],L=Math.hypot(b[0]-a[0],b[1]-a[1])*.4,u=(c,d)=>{const l=Math.hypot(d[0]-c[0],d[1]-c[1]);return[(d[0]-c[0])/l*L,(d[1]-c[1])/l*L]},t=u(a0,a),v=u(b,b0);for(let k=1;k<20;k++){const h=k/20,g=1-h,A3=g*g*g,B3=3*g*g*h,C3=3*g*h*h,D3=h*h*h;p.push([0,1].map(j=>A3*a[j]+B3*(a[j]+t[j])+C3*(b[j]-v[j])+D3*b[j]))}}});
 const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));let j=0;for(let i=0;i<BM;i++){const a=i/BM*c[c.length-1];while(c[j+1]<a)j++;const f=(a-c[j])/(c[j+1]-c[j]||1);BX[i]=lerp(p[j][0],p[j+1][0],f);BZ[i]=lerp(p[j][1],p[j+1][1],f)}
 const u=[],v=[];for(let i=0;i<BM;i++){const a=(i+3)%BM,b=(i+BM-3)%BM,x=BX[a]-BX[b],z=BZ[a]-BZ[b],l=Math.hypot(x,z);u.push(z/l);v.push(-x/l)}for(let i=0;i<BM;i++){let x=0,z=0;for(let k=-7;k<=7;k++){x+=u[(i+k+BM)%BM];z+=v[(i+k+BM)%BM]}const l=Math.hypot(x,z);BU[i]=x/l;BW[i]=z/l}}
/* tribün eğrisi: s çevre payı (0 kuzey ortası, doğuya doğru artar), d duvardan geriye metre */
function bt(s,d){s=((s%1)+1)%1*BM;const i=s|0,f=s-i,k=i%BM,j=(i+1)%BM;let nx=lerp(BU[k],BU[j],f),nz=lerp(BW[k],BW[j],f);const l=Math.hypot(nx,nz);nx/=l;nz/=l;return{x:lerp(BX[k],BX[j],f)+nx*d,z:lerp(BZ[k],BZ[j],f)+nz*d,nx,nz}}
const BP=(s,d,y)=>{const p=bt(s,d);return V(p.x,y,p.z)};
function table(d){const c=new Float64Array(BM+1);for(let i=0;i<BM;i++){const a=bt(i/BM,d),b=bt((i+1)/BM,d);c[i+1]=c[i]+Math.hypot(b.x-a.x,b.z-a.z)}return c}
const TB=new Map,tb=d=>{const k=Math.round(d*50);if(!TB.has(k))TB.set(k,table(d));return TB.get(k)};
const inv=(c,a)=>{if(a<0)return inv(c,a+c[BM])-1;if(a>=c[BM])return inv(c,a-c[BM])+1;let l=0,h=BM;while(h-l>1){const m=l+h>>1;c[m]<=a?l=m:h=m}return(l+(a-c[l])/(c[l+1]-c[l]))/BM};
const arc=(c,s)=>{const w=Math.floor(s),q=(s-w)*BM,i=Math.min(BM-1,q|0);return w*c[BM]+lerp(c[i],c[i+1],q-i)};
/* s noktasından, d çizgisi boyunca o metre yana kay */
const off=(s,d,o)=>inv(tb(d),arc(tb(d),s)+o);
const sAt=(x,z)=>{let b=0,m=1e9;for(let i=0;i<BM;i++){const q=(BX[i]-x)**2+(BZ[i]-z)**2;if(q<m)m=q,b=i}return b/BM},sAng=g=>{const a=g*Math.PI/180,x=Math.cos(a),z=Math.sin(a);let b=0,m=-2;for(let i=0;i<BM;i++){const q=BU[i]*x+BW[i]*z;if(q>m)m=q,b=i}return b/BM};
const LOW={rows:23,d0:1.2,y0:.1,dep:.8,rise:.385},UP={rows:12,d0:20,y0:11.4,dep:.8,rise:.53},WST={rows:20,d0:1.2,y0:.1,dep:.8,rise:.33},TIERS=[LOW,UP,WST],TARGET=28154;
const yL=LOW.y0+LOW.rows*LOW.rise,dU=UP.d0+UP.rows*UP.dep,yU=UP.y0+UP.rows*UP.rise,yW=WST.y0+WST.rows*WST.rise,TH=2.5,TR=11,F0=10.8,F1=12;
const con=col("#a3a5a0"),con2=col('#7d807c'),stair=col('#d6d8d2'),dark=col('#15191a'),steel=col('#dfe5e6'),grey=col('#7f868a'),slate=col('#343b3d'),white=col('#fff'),ink=col('#0b0e0d');
/* Sınırlar: merdiven (m), ağızlı merdiven (a), tünel (t) */
const ST={KD:sAng(38.5),GD:sAng(141.5),GB:sAng(-141.5),KB:sAng(-38.5)-1};
const bN=z=>{const s=sAt(64,z);return z<0?s-1:s},bE=x=>sAt(x,44),bS=z=>sAt(-64,z),bW=x=>sAt(x,-42);
const B0=[['t',ST.KB],...[-34.3,-27.9,-14.2,0,14.2,27.9,34.3].map(z=>['m',bN(z)]),['T',ST.KD],...[51.7,41.2,25.4,8.4,-8.4,-25.4,-41.2,-51.7].map(x=>['m',bE(x)]),['T',ST.GD],...[34.3,27.9,14.2,0,-14.2,-27.9,-34.3].map(z=>['m',bS(z)]),['t',ST.GB]],
 B1=[['m',sAng(-49.5)-1],['a',sAng(-30.5)-1],['m',bN(-34.3)],...[-27.9,-14.2,0,14.2,27.9].map(z=>['a',bN(z)]),['m',bN(34.3)],['a',sAng(30.5)],['m',sAng(49.5)],['a',sAng(68.4)],['m',bE(51.7)],...[41.2,25.4,8.4,-8.4,-25.4,-41.2].map(x=>['a',bE(x)]),['m',bE(-51.7)],['a',sAng(111.6)],['m',sAng(130.5)],['a',sAng(149.5)],['m',bS(34.3)],...[27.9,14.2,0,-14.2,-27.9].map(z=>['a',bS(z)]),['m',bS(-34.3)],['a',sAng(-149.5)],['m',sAng(-130.5)],['a',sAng(-111.6)],['m',bW(-51.7)],...[-41,-24,-7.6,7.6,24,41].map(x=>['a',bW(x)]),['m',bW(51.7)],['a',sAng(-68.4)],['m',sAng(-49.5)]],
 B2=[['t',ST.GB],['m',bW(-50)],...[-41,-24,-8,8,24,41].map(x=>['a',bW(x)]),['m',bW(50)],['t',ST.KB+1]];
const BD=[B0,B1,B2],KT=BD.map(b=>b.length-1),NO=[101,201,101+KT[0]],bounds=BD.map(b=>b.map(x=>x[1]));
const S8=(t,i)=>t==0&&BD[0][i][0]=='T'?sAng(i==8?31:149):0; /* tünel üstünde merdiven tünelin yanında */
const bs_=(t,i,r)=>t==0&&r>=TR&&BD[0][i][0]=='T'?S8(t,i):bounds[t][i];
/* sınırdan koltuğa boşluk (yan: -1 sınırın solu, 1 sağı) */
function gap(t,i,r,q){const k=BD[t][i][0];if(k=='T')return r>=TR?.95:TH+.45;if(k=='t')return t==2?TH+.45+(r>9?0:0):r>=20?TH+7.2:r>=TR?TH+2.1:TH+.45;
 if(t==1&&k=='a')return r<5?.95:r<10?2.15:1.25;if(t==2&&k=='a')return r<16?.95:r<19?2.3:1.4;return.95}
const wx=s=>{const p=bt(s,0);return p.nz<-.8?p.x:999};
function skip(t,r,s){const x=wx(s);if(x==999)return false;if(t==2)return Math.abs(x)<19.7&&r<5||Math.abs(x)<2.9&&r<11;if(t==1)return x>8.5&&x<34.5&&r>5||Math.abs(x)<7.6&&r>8;return false}
const rowsT=TIERS.map(t=>Array.from({length:t.rows},(_,r)=>table(t.d0+r*t.dep+.42)));
function layout(sp,emit){let n=0;TIERS.forEach((T0,t)=>{for(let r=0;r<T0.rows;r++){const c=rowsT[t][r];for(let k=0;k<KT[t];k++){
  const a=arc(c,bs_(t,k,r))+gap(t,k,r,1),b=arc(c,bs_(t,k+1,r))-gap(t,k+1,r,-1),m=Math.floor((b-a)/sp),jus=t==0&&k==3?1:t==0&&k==4?0:.5;let j=0;for(let i=0;i<m;i++){const s=inv(c,a+(b-a-m*sp)*jus+(i+.5)*sp);if(skip(t,r,s))continue;n++;if(emit)emit(t,k,r,j++,m,s,i)}}}});return n}
let lo=.38,hi=.6;for(let i=0;i<22;i++){const m=(lo+hi)/2;layout(m)>=TARGET?lo=m:hi=m}
const S=[],index=new Map,key=(t,k,r,j)=>t*1e6+k*1e4+r*100+j;let extra=layout(lo)-TARGET;const CN=new Map;
layout(lo,(t,k,r,j,m,s,i)=>{if(extra>0&&t==1&&r==11&&i==m-1){extra--;return}
 const T0=TIERS[t],p=bt(s,T0.d0+r*T0.dep+.42);index.set(key(t,k,r,j),S.length);CN.set(key(t,k,r,0),j+1);S.push({t,k,r,j,i,m,s:((s%1)+1)%1,x:p.x,y:T0.y0+r*T0.rise,z:p.z,nx:p.nx,nz:p.nz})});
const TOTAL=S.length,standOf=(t,k)=>{const p=bt((bounds[t][k]+bounds[t][k+1])/2,14);return Math.abs(p.z)/72>Math.abs(p.x)/86?(p.z>0?'Doğu':'Batı'):(p.x>0?'Kuzey':'Güney')};
const stands=TIERS.map((_,t)=>Array.from({length:KT[t]},(_,k)=>standOf(t,k)));
/* maçta batı dışında herkes ayakta */
const ends=q=>stands[q.t][q.k]!='Batı',count=(t,k,r)=>CN.get(key(t,k,r,0))||0;

const terr=new Geo,sh=(c,a)=>c.clone().multiplyScalar(a),ao=(t,r)=>t==1?1-.16*r/11:t==0?(r<13?1:lerp(1,.5,(r-13)/9)):r<12?1:lerp(1,.62,(r-12)/7);
function strip(g,A,B,d1,y1,d2,y2,k,st=3.6){/* A,B: iç ve dış kenardaki s uçları */const L=arc(tb(d2),B[1])-arc(tb(d2),A[1]),n=Math.max(1,Math.ceil(L/st));if(L<.02)return;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;g.quad(BP(lerp(A[0],B[0],a),d1,y1),BP(lerp(A[0],B[0],b),d1,y1),BP(lerp(A[1],B[1],b),d2,y2),BP(lerp(A[1],B[1],a),d2,y2),k)}}
const hole=(s,d1,d2,w)=>[[off(s,d1,-w),off(s,d2,-w)],[off(s,d1,w),off(s,d2,w)]],WC=sAt(0,-42);
TIERS.forEach((T0,t)=>{const s0=bounds[t][0],s1=bounds[t][KT[t]];for(let r=0;r<T0.rows;r++){const d=T0.d0+r*T0.dep,e=d+T0.dep,y=T0.y0+r*T0.rise,a=ao(t,r),H=[];
  if(t!=1){H.push(hole(s0,d,e,TH),hole(s1,d,e,TH));if(t==0&&r<TR)H.push(hole(ST.KD,d,e,TH),hole(ST.GD,d,e,TH));if(t==2&&r<5)H.push(hole(WC,d,e,19.6));else if(t==2&&r<11)H.push(hole(WC,d,e,2.2))}
  BD[t].forEach(([k,s],i)=>{if(k=='a'&&(t==1?r>=5&&r<10:r>=16&&r<19)&&!(t==1&&i==KT[1]))H.push(hole(s,d,e,t==1?1:1.2))});H.sort((p,q)=>p[0][0]-q[0][0]);
  let A=t==1?[s0,s0]:H.shift()[1];const go=B=>{strip(terr,A,B,d,y,e,y,sh(con,a*.46));strip(terr,[A[1],A[1]],[B[1],B[1]],e,y,e,y+T0.rise,sh(con2,a*.46))};for(const h of H){if(h[0][0]>A[0])go(h[0]);A=h[1]}if(t==1)go([s1,s1])}});
/* ön duvarlar, gezinti katı, üst kat döşemesi */
const ring=(g,d1,y1,d2,y2,k,s0=0,s1=1,st=4)=>strip(g,[s0,s0],[s1,s1],d1,y1,d2,y2,k,st);
const R3=[off(ST.KB,20,TH+.3),off(ST.GB,20,-TH-.3)],RW=[off(ST.GB,18,-TH-.3),off(ST.KB+1,18,TH+.3)]; /* 3 tribünün gezinti katı, batıda loca katı */
ring(terr,19.6,yL,26.5,yL,sh(con,.5),...R3);ring(terr,19.4,F0,26.5,F0,sh(con2,.8),0,1);ring(terr,19.45,F1,20,F1,con2);ring(terr,20,F1,20,UP.y0,con2);
ring(terr,WST.d0+16,yW,WST.d0+16,yW+1.55,grey,...RW);ring(terr,17.2,yW+1.55,17.4,yW+1.55,con2,...RW);ring(terr,17.4,yW+.95,20.2,yW+.95,con2,...RW);ring(terr,17.2,yW-.1,26,yW-.1,sh(con2,.5),...RW);
{const n=300,ang=(x,z)=>{let l=0,h=1;const T=Math.atan2(z,x),f=s=>{const p=at(s,45);let a=Math.atan2(p.z,p.x)-T;if(a<-Math.PI)a+=TAU;if(a>Math.PI)a-=TAU;return a};let b=0,m=9;for(let i=0;i<360;i++){const a=Math.abs(f(i/360));if(a<m)m=a,b=i/360}return b},P2=i=>{const p=bt(i/n,dU),s=ang(p.x,p.z),o=at(s,44.8);return[V(p.x,yU,p.z),V(o.x,yU,o.z)]};let a=P2(0);for(let i=0;i<n;i++){const b=P2(i+1);terr.quad(a[0],b[0],b[1],a[1],con);a=b}}
const cG=col('#0f9a48'),cK=col('#17191c'),cW=col('#eef1ee'),cD=col('#1f4a3b'),cN=col('#1b2027');
/* Koltuk yazıları: fotoğraf düzleştirilip sıra sıra okundu. 30 sütun, en üst satır 18. sıra */
const LT={S:`11.12 9.16 7.7+18.7 7.6+19.6 6.6 6.10 7.14 8.15 11.13 16.8 4.6+17.7 4.7+16.7 5.18 5.16 7.13`,A:`14.3 13.5 12.7 11.9 10.5+16.5 9.5+17.5 9.5+17.5 8.5+18.4 8.5+18.5 7.16 7.16 6.18 6.5+19.5 6.5+19.5 6.5+19.5`,K:`7.5+17.5 7.4+16.5 7.4+15.5 7.4+14.5 7.4+13.5 7.4+12.5 7.10 7.11 7.10 7.11 7.4+14.5 7.4+15.6 7.4+16.5 7.4+17.5 7.4+17.6`,R:`6.12 6.14 6.4+15.5 6.4+17.4 6.4+17.4 6.4+17.4 6.4+16.4 6.14 6.13 6.4+13.6 6.4+14.6 6.4+15.5 6.4+15.6 6.4+16.6 6.5+17.6`,Y:`4.6+19.6 5.5+19.5 6.5+18.5 7.5+17.5 8.5+16.5 9.11 10.9 11.7 12.5 12.5 12.5 12.5 12.5 12.5 12.5`,B:`11.3 10.6 8.9 7.12 6.6+14.6 5.6+15.6 5.7+16.6 4.7+17.6 4.7+18.7 3.23 3.23 2.25 2.7+22.7 3.7+22.7 3.7+22.7`,
 1:`15.4 13.6 12.7 10.9 7.12 7.12 7.4+13.6 13.6 13.6 13.6 13.6 13.6 13.6 13.6 13.6`,9:`10.8 8.12 7.14 6.6+17.5 6.6+17.5 6.6+17.5 6.6+17.5 7.15 7.15 8.7+17.5 17.5 7.6+17.5 7.7+17.5 8.13 11.7`,6:`11.6 10.8 9.11 8.6+16.5 7.5+16.5 6.6 6.6+14.7 6.16 6.16 6.6+17.5 6.5+17.5 7.5+17.5 8.6+16.6 9.13 11.10`,5:`8.13 8.13 8.13 8.4 8.4 8.4 8.4+13.6 8.12 8.13 14.8 17.5 17.6 7.4+17.6 8.6+15.7 10.11`};
const bmp=Object.fromEntries(Object.entries(LT).map(([k,v])=>[k,v.split(' ').map(r=>{const o=new Uint8Array(30);for(const p of r.split('+')){const[a,n]=p.split('.').map(Number);o.fill(1,a,a+n)}return o})]));
const WORD={9:['S',17],10:['A',17],11:['K',17],12:['A',17],13:['R',17],14:['Y',17],15:['B',17],19:['1',18],20:['9',18],21:['6',18],22:['5',18]};
/* Baklava amblem: orta merdivenden dışa doğru sütunlar. Kuzey tribünü, 19. sıradan 1. sıraya; w beyaz, k siyah, . yeşil */
const DI=[[`k`,`wkk`,`wwwkk`,`ww.wwkk`,`ww...wwkk`,`ww....wwkk`,`ww......wwkk`,`ww...ww...wwkk`,`wwwwwwwww...wwkk`,`ww............wwkk`,`ww............wwkk`,`ww..wwwwwwwwwwkk`,`ww..ww....wwkk`,`ww......wwkk`,`ww.....wwkk`,`ww...wwkk`,`ww.wwkk`,`wwwkk`,`wkk`],
 [`k`,`wkk`,`wwwkk`,`wwkwwkk`,`wwkkkwwkk`,`wwkkkkkwwkk`,`wwkkkkkkkwwkk`,`wwkkwwwkkkwwkk`,`wwkkwwwwwwwwwwkk`,`wwkkkkkkkkkkkkwwkk`,`wwkkkkkkkkkkkwwwkk`,`wwwwwwwwkkkwwwkk`,`wwkkkwkkkwwwkk`,`wwkkkkkwwwkk`,`wwkkkkwwwkk`,`wwkkwwwkk`,`wwkwwkk`,`wwwkk`,`wkk`]];
function seatColor(q){const u=rnd();if(q.t==0){const W=WORD[q.k];if(W){const y=W[1]-q.r,f=(q.i+.5)/q.m*30;if(y>=0&&y<15&&bmp[W[0]][y][Math.min(29,f|0)])return cK}
  if(q.k==3||q.k==4){const c=q.k==3?q.m-1-q.i:q.i,h=(DI[q.k-3][19-q.r]||'')[c];if(h=='w')return cW;if(h=='k')return cK}}
 if(q.t==1){const x=wx(q.s);if(Math.abs(x)<8)return q.r?cN:cK;if(Math.abs(x)<34.5&&x>-24)return cD}
 return u<.985?cG:col('#2fae62')}
const EA=136,EB=118,EN=4000,EL=new Float64Array(EN+1);for(let i=1;i<=EN;i++){const a=(i-1)/EN*TAU,b=i/EN*TAU;EL[i]=EL[i-1]+Math.hypot(EA*(Math.cos(b)-Math.cos(a)),EB*(Math.sin(b)-Math.sin(a)))}
function eAt(f,d=0){f=((f%1)+1)%1;const L=f*EL[EN];let l=0,h=EN;while(h-l>1){const m=l+h>>1;EL[m]<=L?l=m:h=m}const t=(l+(L-EL[l])/(EL[l+1]-EL[l]))/EN*TAU,x=EA*Math.cos(t),z=EB*Math.sin(t);let nx=x/EA**2,nz=z/EB**2;const n=Math.hypot(nx,nz);nx/=n;nz/=n;return{x:x+nx*d,z:z+nz*d,nx,nz}}
const E=(f,d,y)=>{const p=eAt(f,d);return V(p.x,y,p.z)},RP=(f,u,y)=>{const a=at(f,0),b=eAt(f);return V(lerp(a.x,b.x,u),y,lerp(a.z,b.z,u))};
const BAY=40,roof=new T.Group;
const edge=s=>28.5+1.1*Math.cos(TAU*2*s),RIB=8,base0=(s,u)=>lerp(30,edge(s),u)+13*u*(1-u);
const roofY=(s,u)=>{const f=(((s*BAY)%1)+1)%1,w=lerp(376,EL[EN],u)/BAY,e=u>.94?Math.sqrt(Math.max(0,1-((u-.94)/.06)**2)):1;return base0(s,u)+4*f*(1-f)*w*.21*e*(.86+.14*Math.sqrt(Math.abs(Math.sin(Math.PI*RIB*(u-.085)/.915))))};
function skin(u0,u1,nu,k){const g=[],id=[],uv=[],M=8;for(let b=0;b<BAY;b++){const o=g.length/3;for(let j=0;j<=nu;j++)for(let i=0;i<=M;i++){const u=lerp(u0,u1,j/nu),f=clamp(i/M,1e-4,.9999),s=(b+f)/BAY,p=RP(s,u,roofY(s,u));g.push(p.x,p.y,p.z);uv.push(i/M,(u-.085)/.915*RIB)}
 for(let j=0;j<nu;j++)for(let i=0;i<M;i++){const a=o+j*(M+1)+i,c=a+M+1;id.push(a,a+1,c+1,a,c+1,c)}}
 const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(g,3));q.setAttribute('uv',new T.Float32BufferAttribute(uv,2));q.setIndex(id);q.computeVertexNormals();const m=new T.Mesh(q,k);roof.add(m);return m}

export {at,P,bt,BP,X_ as X,off,S,stands,TIERS,Geo,terr,roof,skin,BAY,RP,roofY,base0,edge,seatColor,lerp,clamp,col,V,TAU,F0,F1,yL,dU,yU,RW,tb,inv,arc,BM,bE,ST};
const X_=(s,d,o,y)=>{const p=bt(s,d);return V(p.x-p.nz*o,y,p.z+p.nx*o)};
