/* Efsane maçının 3D sahnesi: oyuncular, top, kamera ve kurallar kariyer motorundan (kariyer/sahne.js), stat Mazi'den. İkisi tek çizicide aynı resme üst üste çizilir, telefonda ikinci bir grafik ekranı açılmaz.
   Maç motorunda x sahanın boyu, z eni; Mazi'de tersi: (x, y, z) → (z, y, -x) */
import * as T from 'three';
import {Pass} from 'three/addons/postprocessing/Pass.js';
import {Sahne} from '../kariyer/sahne.js';
import {R,cam,uT,PH,HAFİF,store,belBoşalt} from './temel.js';
import {setTime,gölgeVer} from './gun.js';
import {PS,post} from './son.js';
import {HÜZ} from './isik.js';
import {cepheKur} from './cephe.js';
import {elPankart} from './pankart.js';
import {seyirciKur,seyirciIşık} from './seyirci.js';
import {koreoKur} from './koreo.js';
cepheKur();const elP=elPankart();
const DÖN=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI/2),ÇİM=.02,FİLM=.62;
/* güneş maçta batıdan gelir: maraton ve oyuncular aydınlık kalır. kat: oyunculara vuran [güneş, gök, yer] ışığının çarpanı */
const VAKİT={gündüz:{k:'day',yön:[-.62,.62,.42],kat:[1,1,1]},akşam:{k:'dusk',huz:.55,yön:[-.8,.36,.5],poz:1.15,kat:[1,.9,.9]},gece:{k:'night',huz:.34,kat:[1,1,1]}};
class OyuncuGeçiş extends Pass{constructor(S){super();this.S=S;this.needsSwap=false}render(R_,yaz,oku){const a=R_.autoClear;R_.autoClear=false;R_.setRenderTarget(oku);R_.render(this.S.s,this.S.cam);R_.autoClear=a}}
export class MaziSahne extends Sahne{
 constructor(){super(R.domElement,R);this.cam.far=2600;PS.ara=new OyuncuGeçiş(this);PS.film=FİLM;PS.gölge=!PH;PS.huzme=!HAFİF;if(HAFİF)this.zor=1}
 async yükle(){await super.yükle();this.panT=null;this.gök.visible=this.saha.visible=false;const s=seyirciKur(this.tarT,this.A.U.zaman);this.tarM=s.mat;
  /* bayrak ve meşale: maç motorunun kurduğu, yerleri eski tribünden */const G=this.yapı=new T.Group,L=s.L.map(([x,y,z,a,b,r,u])=>[{x:-z,y,z:x,nx:-b,nz:a,t:0,r},1,null,1,u>=2&&u<3?'Batı':'']);this.s.add(G);this.bayrakKur(G,L);this.meşaleKur(G,L);this.mşL=L.filter(l=>l[0].z>30&&Math.abs(l[0].x)<48);belBoşalt()}
 statKur({vakit='gündüz',koreo=null,veda=false}){this.biz=true;this.vedaM=veda;this.koV=koreo!=null;if(this.koV)this.ko??=koreoKur(koreo);this.kart=null;this.konf=null;this.şovT=0;this.şovD={};this.koreoA=this.kartT=0;this.vakitKur(vakit);this.cisim.topla();if(!PS.comp)this.etki()}
 vakitKur(ad){super.vakitKur(ad);const v=VAKİT[ad],U=this.A.U;this.mv=v;U.sisG.value=0;U.karY.value=0;U.cati.value=v.yön?2:0;if(v.yön)U.gun.value.set(-v.yön[2],v.yön[1],v.yön[0]).normalize();['gunR','ust','alt'].forEach((n,i)=>U[n].value.multiplyScalar(v.kat[i]));seyirciIşık(v.k);this.ışık()}
 /* maç kamerası kariyerdekinden alçakta ve geride: karşı tribün, çatıdaki pankartlar ve arkadaki ağaçlar da görünür. Koreografili maçın girişinde önce bütün maraton, sonra ortadaki arma, sonra saha */
 kamera(mac,dt,kip){const K=this.kam,e0=K.yeni;super.kamera(mac,dt,kip);if(kip=='oyun'&&!this.dik){const e=e0||K.mz!=1?1:1-Math.exp(-dt*14),k=K.oz*.82,L=(a,b)=>a+(b-a)*e,q=this.mk??={y:0,z:0,by:0,bz:0};q.y=L(q.y,17.6);q.z=L(q.z,-57.5+k);q.by=L(q.by,.9);q.bz=L(q.bz,12+k);K.y=q.y;K.z=q.z;K.by=q.by;K.bz=q.bz;K.fov=2*Math.atan(.236*Math.sqrt(2.16/Math.min(2.16,Math.max(1.2,this.cam.aspect))))*57.2958;const D=K.bz-K.z,H=K.y-K.by,B=Math.hypot(D,H);K.yakın=Math.max(.3,((-37.6-K.z)*D+K.y*H)/B);K.mz=1;this.özKam(mac,dt,K);this.kamYaz(K);return}K.mz=0;if(kip=='oyun'&&this.özKam(mac,dt,K))this.kamYaz(K);
  if(kip=='giriş'&&this.koV){const g=this.girişT,a=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},y=a((g-2.6)/2.4),b=a((g-6.4)/2.2),d=this.dik,L=(p,q,r)=>p+(q-p)*y+(r-q)*b;K.x=L(-3+g*.5,.9,-9);K.y=L(6.4,4.9,8.6);K.z=L(-34,d?6:14,-34);K.bx=L(-.6,-.6,-1);K.by=L(d?6:5.2,4.6,4.6);K.bz=47;K.fov=L(d?62:29,d?36:27,d?64:36);this.kamYaz(K)}}
 /* tarihi maçın özel anı (mac.js, özelAdım): kamera topa yaklaşır, kaleyi de alır */
 özKam(mac,dt,K){const v=mac.özS||mac.faz=='gol'&&this.öa>.4;if(!v&&!this.öa)return false;if(v){const Y=mac.yön[1],t=mac.top,q=this.öq??={x:t.x,z:t.z},e=1-Math.exp(-dt*4);q.x+=(t.x-q.x)*e;q.z+=(t.z-q.z)*e;q.Y=Y}this.öa=v?Math.min(1,(this.öa||0)+dt/.9):0;if(!v){this.öq=null;return false}const q=this.öq,a=this.öa,k=a*a*(3-2*a),d=this.dik,L=(n,b)=>{K[n]+=(b-K[n])*k};L('x',q.x+q.Y*6);L('y',d?8:5.4);L('z',q.z-(d?19:21));L('bx',q.x-q.Y*1.5);L('by',1.2);L('bz',q.z+1);L('fov',d?58:33);K.yakın=.3;return true}
 /* kupa töreni (toren.js): kamera önce alçakta ve yakında, kupa kalkınca geri çekilip takımın çevresinde ağır ağır döner; arkada maraton */
 async törenBaşla(mac){const kur=this.vedaM?(await import('./veda.js')).vedaKur:(await import('./toren.js')).törenKur;this.işaretGizle();this.tör=kur(this,mac);this.hak.dışarı=true;this.H.sıfırla();this.koV=!!this.ko}
 törenÇiz(mac,dt){const q=this.tör;if(q.veda)return this.vedaÇiz(mac,dt,q);this.A.U.zaman.value=(this.A.U.zaman.value+dt)%700;q.çiz(dt,R.domElement.height);const y=this.topY;y[0]=0;y[1]=-4;y[2]=0;const W=this.H.oku(mac,this.hak,1,0);W[13]&=~16;this.kareYaz(W,y,dt);this.og.attributes.iA.needsUpdate=true;const v=this.tarM.uniforms.sov.value;v.x+=(.7-v.x)*dt;v.y+=(.4-v.y)*dt;v.z+=(1-v.z)*dt*2;this.girişT=0;this.süsle(mac,dt,'giriş');
  const K=this.kam,t=q.t,d=this.dik,k=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},a=k((t-2.1)/3.2),b=.5*Math.sin((t-2)*.16)*a-.34*(1-a),D=(d?5:4.3)+(d?2.6:2)*a;K.x=Math.sin(b)*D;K.z=23.4-Math.cos(b)*D;K.y=1.35+.25*a;K.bx=0;K.by=1.36+(d?.8:.52)*a;K.bz=23.6;K.fov=d?52:37;K.yakın=.3;K.kip='tören';this.kamYaz(K);this.bas();return t}
 vedaÇiz(mac,dt,q){this.A.U.zaman.value=(this.A.U.zaman.value+dt)%700;q.çiz(dt);const y=this.topY;y[0]=0;y[1]=-4;y[2]=0;const W=this.H.oku(mac,this.hak,1,0);W[13]&=~16;this.kareYaz(W,y,dt);this.og.attributes.iA.needsUpdate=true;const v=this.tarM.uniforms.sov.value,z=this.zıp>=0;v.x+=(.55-v.x)*dt;v.y+=(.4-v.y)*dt;v.z+=((z?.04:.3)-v.z)*dt*3;v.w=z?1+this.zıp:0;this.girişT=0;this.süsle(mac,dt,'veda');if(this.mş){this.mş.material.uniforms.guc.value=q.m;this.mş.visible=q.m>.015}elP.visible=true;const K=this.kam;q.kam(K,this.dik);this.kamYaz(K);this.bas();return q.t}
 törenBitir(){this.tör?.bitir();this.tör=null;this.hak.dışarı=false;this.H.sıfırla();this.kam.yeni=1}
 süsle(mac,dt,kip,golB){super.süsle(mac,dt,kip,golB);if(!this.ko)return;const ist=kip!='veda'&&this.koV&&(kip=='giriş'||mac.t<7&&mac.faz!='gol'),k=this.ko;k.kare(dt,this.A.U.zaman.value,ist,{day:1.15,dusk:.8,night:.9}[this.mv.k],R.domElement.height);elP.visible=k.a<.02}
 ışık(){const v=this.mv;setTime(v.k,{yön:v.yön,poz:v.poz,toz:false});/* projektör huzmeleri oyuncuların önünde tül gibi durmasın */const h=v.huz||1;HÜZ.kD.value*=h;HÜZ.kL.value*=h}
 /* parlama, köşe gölgesi, huzme: telefon zorlanırsa sırayla kapanır */
 etki(){post(!this.sadeE);this.ışık()}
 boy(w,h){super.boy(w,h);this.etB()}
 etB(w,h){if(!PS.comp)return;const v=R.getSize(new T.Vector2);PS.comp.setPixelRatio(w?1:R.getPixelRatio());PS.comp.setSize(w||v.x,h||v.y)}
 uyu(){super.uyu();this.etB(64,64)}
 hafifle(){super.hafifle();if(PS.gölge||PS.huzme){PS.gölge=PS.huzme=false;this.sadeE=1;this.etki()}}
 hızAyar(dt,oyn){const n=this.kareS;super.hızAyar(dt,oyn);if(n&&!this.kareS&&this.kareO>.0225&&(PS.gölge||PS.huzme)){this.istek=0;this.etA=1}if(this.etA&&(!oyn||this.kareO>.036)){this.etA=0;PS.gölge=PS.huzme=false;this.etki()}}
 bas(){const c=this.cam,p=c.position,z=this.A.U.zaman.value;cam.position.set(p.z,p.y+ÇİM,-p.x);cam.quaternion.multiplyQuaternions(DÖN,c.quaternion);cam.projectionMatrix.copy(c.projectionMatrix);cam.projectionMatrixInverse.copy(c.projectionMatrixInverse);uT.value=z;gölgeVer();const U=PS.fin.uniforms;U.t.value=(U.t.value+.37)%6.28;/* gren saniyede 12 kez değişir */U.nt.value=Math.floor(z*12)%61*1.7;PS.comp.render()}
 /* grafik ekranı koparsa eski stat yerinde kurulamaz (resimleri telefonda bırakılıyor): sayfa yenilenir, maç kaldığı dakikadan sürer. Kısa sürede ikinci kez koparsa kullanıcıya sorulur */
 yenile(){const s=store.get('stad54-yenile')||0;if(Date.now()-s<3e4)return false;store.set('stad54-yenile',Date.now());if(PH)store.set('stad54-hafif',1);window.KORU?.yaz();location.reload();return true}
}
