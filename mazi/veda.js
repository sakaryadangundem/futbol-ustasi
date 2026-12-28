/* Veda maçının sonu: projektörler direk direk söner, maratonda meşaleler yanar, tribün son üçlüyü çeker, sonra kamera karanlıkta kalan stadın üstüne yükselir.
   7 Eylül 2018 gecesinden (fanatik.com.tr): Tatangalar maraton tribününde toplanıp meşale yaktı ve son tezahüratlarını yaptı. Dış yüzü toren.js ile aynı: t, çiz, bitir; kamerayı da kendisi verir */
import {TÖREN} from '../kariyer/sevinc.js';
import {karart} from './gun.js';
import {seyirciKıs} from './seyirci.js';
import {DİR,ışıkM,parıltı,hale} from './stat.js';
import {scene} from './temel.js';
const yum=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},SÖN=[2.6,4,5.4,6.8]/* direklerin söndüğü saniyeler */,ZK=27;
export function vedaKur(sahne,mac){const U=sahne.A.U,B=mac.o[0],ilk={gunR:U.gunR.value.clone(),ust:U.ust.value.clone(),alt:U.alt.value.clone()},lamba=[];scene.traverse(o=>{if(o.isMesh&&o.material===ışıkM)lamba.push(o)});
 mac.hep.forEach((p,n)=>{p.dışarı=n>10;p.vx=p.vz=0;p.dal=null;p.sev=p.üz=p.elde=0;p.dr='s';p.svn=TÖREN[5+n%3]});/* on bir yan yana, yüzü maratona dönük */[...B.slice(1),B[0]].forEach((p,i)=>{const a=(i-5)*(sahne.dik?.72:.86);p.x=a;p.z=ZK-Math.abs(i-5)*.05;p.yx=0;p.yz=1;p.ek=(i*.37)%.5});
 /* bu gece meşaleler maratonda toplanır */const eski=sahne.mş;if(eski)eski.visible=false;sahne.meşaleKur(sahne.yapı,sahne.mşL,22);
 let t=0,kaç=0;/* sönen direklerin ışıkları çizilmez */const dir=k=>{for(const[g,n]of[[parıltı.geometry,parıltı.geometry.attributes.position.count],[hale.geometry,DİR.length]])g.setDrawRange(n*k/DİR.length,Infinity);for(const o of lamba){const g=o.geometry,n=g.index?g.index.count:g.attributes.position.count;g.setDrawRange(Math.round(n*k/DİR.length/3)*3,Infinity)}};dir(0);
 return{veda:true,get t(){return t},
  çiz(dt){t+=dt;for(const p of B)p.dt=Math.max(0,t-p.ek);const k=SÖN.filter(s=>t>s).length;if(k!=kaç)dir(kaç=k);/* her direk sönünce saha bir kademe kararır, lambanın soğuması yarım saniye sürer */let f=1;for(const s of SÖN)f-=.25*yum((t-s)/.55);
   const m=yum((t-7.4)/3.2)*(1-yum((t-36)/5)),tit=1+.13*Math.sin(t*9.1)+.09*Math.sin(t*14.7+1)+.05*Math.sin(t*23.3);this.f=f;this.m=m;karart(f,m*tit);seyirciKıs(f,m*tit);
   for(const[n,taban]of[['gunR',.02],['ust',.1],['alt',.08]])U[n].value.copy(ilk[n]).multiplyScalar(taban+(1-taban)*f);/* oyunculara meşalenin kızıllığı vurur */const a=m*tit*(1-f);U.ust.value.r+=.34*a;U.ust.value.g+=.07*a;U.ust.value.b+=.035*a;U.alt.value.r+=.16*a;U.alt.value.g+=.035*a},
  /* maç ölçüsünde: önce oyuncuların arkasından maraton, sonra yavaşça yükselip bütün stat */
  kam(K,d){const a=yum((t-1)/8),b=yum((t-24)/15),L=(p,q,r)=>p+(q-p)*a+(r-q)*b;K.x=L(-5.5,1.5,-6)+Math.sin(t*.12)*.5*(1-b);K.y=L(1.5,2.5,d?96:58);K.z=L(ZK-6.5,ZK-(d?17:9.5),d?-92:-86);K.bx=L(1.5,.4,0);K.by=L(2.6,d?4.6:3.9,0);K.bz=L(47,47,d?12:10);K.fov=L(d?62:44,d?56:42,d?58:42);K.yakın=.3;K.kip='tören'},
  bitir(){const y=sahne.mş;if(y&&y!==eski){y.removeFromParent();y.geometry.dispose();y.material.dispose();sahne.mş=eski}dir(0);for(const n in ilk)U[n].value.copy(ilk[n]);karart(null);seyirciKıs(null)}}}
