/* Stadı gez, maç günü: dolu tribün, bayraklar, davulcular, besteler. Seyirci kartları ve besteler efsane maçındakilerle aynı */
import * as T from 'three';
import {TAU,V,PH,HAFİF,clamp,lerp,rnd,tohum,canvasTex,std,mat,Geo,col,scene,uT} from './temel.js';
import {ters,konum,kz,dep,rSıra,ySıra,RC,GI,KDU,rDuvar} from './olcu.js';
import {seyirciKur,seyirciIşık} from './seyirci.js';
import {tribünVer,YAK,ekle,kitle} from './insanlar.js';
import {uBeat,uZp} from './insan.js';
import {besteKutusu,katKur,katAç,DÜZEY} from '../kariyer/ses.js';
import {VURUŞ} from '../kariyer/vurus.js';
import {sonraki} from '../kariyer/beste.js';
import {satıcıAç} from './gise.js';
export const TR={hazır:false,açık:true,ses:true,coşku:0};const grup=new T.Group;let sm=null;scene.add(grup);
/* ---------- Bayraklar: sallama ekran kartında ---------- */
function bayrakKur(L){tohum(8791);const n=HAFİF?18:PH?34:70,t=canvasTex(768,256,(g,w,h)=>{const G='#12723f',B='#101311',W='#e9e6da';for(let i=0;i<5;i++){g.fillStyle=i%2?B:G;g.fillRect(0,i*h/5,256,h/5+1)}g.fillStyle=G;g.fillRect(256,0,128,h);g.fillStyle=B;g.fillRect(384,0,128,h);for(let i=0;i<8;i++){g.fillStyle=i%2?W:G;g.fillRect(512+i*32,0,32,h)}g.globalAlpha=.1;g.fillStyle='#000';for(let i=0;i<70;i++)g.fillRect(rnd()*w,0,2+rnd()*8,h);g.globalAlpha=1},{ö:.7});
 const p=[],u=[],id=[],N=9,q=4;for(let j=0;j<=q;j++)for(let i=0;i<=N;i++){p.push(i/N*1.5+.02,1.9-j/q*.94,0);u.push(i/N/3,1-j/q)}for(let j=0;j<q;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;id.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}const b=p.length/3;for(const y of[0,1.98])for(const[x,z]of[[-.016,-.016],[.016,-.016],[.016,.016],[-.016,.016]]){p.push(x,y,z);u.push(-1,0)}for(let i=0;i<4;i++){const a=b+i,c=b+(i+1)%4;id.push(a,c,a+4,c,c+4,a+4)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();const iV=new Float32Array(n*2);for(let i=0;i<n;i++){iV[i*2]=rnd()<.5?0:rnd()<.6?1:2;iV[i*2+1]=rnd()*TAU}g.setAttribute('iV',new T.InstancedBufferAttribute(iV,2));
 const m=std({map:t,side:T.DoubleSide,roughness:.8});m.onBeforeCompile=h=>{h.uniforms.uT=uT;h.uniforms.cos_=TR.u;h.vertexShader='uniform float uT,cos_;attribute vec2 iV;varying float vPl;\n'+h.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvPl=uv.x<-.5?1.:0.;vMapUv=vec2(uv.x+iV.x/3.,uv.y);').replace('#include <begin_vertex>','#include <begin_vertex>\nif(uv.x>-.5){float w=position.x,t=uT*5.2+iV.y;transformed.z+=sin(w*4.6-t)*.13*w+sin(w*2.1-t*.7+position.y*2.)*.1*w;transformed.y+=sin(w*3.2-t*.9)*.05*w-w*w*.05;}{float a=sin(uT*(1.6+fract(iV.y)*.8)+iV.y)*(.12+.5*cos_),c=cos(a),s=sin(a);transformed.xy=mat2(c,s,-s,c)*transformed.xy;}');h.fragmentShader='varying float vPl;\n'+h.fragmentShader.replace('#include <map_fragment>','if(vPl>.5)diffuseColor.rgb*=vec3(.3,.2,.11);else{\n#include <map_fragment>\n}')};
 const I=new T.InstancedMesh(g,m,n),o=new T.Object3D;for(let i=0;i<n;i++){let q;for(let j=0;j<30;j++){q=L[rnd()*L.length|0];if(q[5]>1&&(q[6]<1||rnd()<.45))break}o.position.set(q[0],q[1]+1.35,q[2]);o.rotation.y=Math.atan2(-q[3],-q[4])+(rnd()-.5)*.7;o.scale.setScalar(.85+rnd()*.7);o.updateMatrix();I.setMatrixAt(i,o.matrix)}I.frustumCulled=false;grup.add(I)}
/* ---------- Davulcular: maratonun ortasında, ön sıralarda ---------- */
const DVY=[[-13.4,3],[-5.2,3],[5.4,4],[12.4,3]].map(([z,i])=>{const u=kz(z),p=konum(u,rSıra(u,i)+dep(u)*.42);return[p[0],ySıra(i+1),p[1],p[2],p[3],i,u]});function davulKur(){const g=new Geo,kasnak=col('#7a1f1a'),deri=col('#e4dcc6'),ip=col('#d9d2bd');
 for(const q of DVY){ekle({x:q[0],z:q[2],y:q[1]-.03,dx:-q[3],dz:-q[4],pose:7,ad:'davulcu'},'genç');const x=q[0]-q[3]*.33,z=q[2]-q[4]*.33,y=q[1]+.86,r=.25,h=.19,n=18;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,R,Y)=>V(x+Math.cos(t)*R,Y,z+Math.sin(t)*R);g.quad(P(a,r,y-h),P(b,r,y-h),P(b,r,y+h),P(a,r,y+h),kasnak);for(const Y of[y-h,y+h]){g.tri(P(a,r,Y),P(b,r,Y),V(x,Y,z),deri);g.uv.push(0,0,0,0,0,0);g.beam(P(a,r+.012,Y),P(b,r+.012,Y),.013,ip)}g.beam(P(a,r+.008,y-h),P(b,r+.008,y+h),.006,ip)}}
 const m=new T.Mesh(g.build(),mat({roughness:.6},{s:.2,sc:1}));m.castShadow=m.receiveShadow=true;grup.add(m)}
/* ---------- Kurulum ---------- */
TR.u={value:0};
export async function tribünKur(){const i=new Image;i.src=new URL('../kariyer/taraftar.webp',import.meta.url).href;await i.decode();const t=canvasTex(1536,1152,g=>g.drawImage(i,0,0,1536,1152),{ö:HAFİF?.6:PH?.75:1,premultiplyAlpha:false}),z={value:0},s=seyirciKur(t,z,.95,grup,(u,z,i)=>DVY.some(q=>u<1&&i==q[5]&&Math.abs(z-q[2])<.62));sm=s.mat;TR.L=s.L;TR.zaman=z;sm.uniforms.yak.value=YAK;davulKur();bayrakKur(s.L);tribünVer(s.L);seyirciIşık(TR.gün||'day');TR.hazır=true;aç(TR.açık)}
export const tribünIşık=k=>{TR.gün=k;if(sm)seyirciIşık(k)};
/* maç günü ya da boş stat: boşken dışarıda birkaç kişi dolaşır, satıcı yok */
export const aç=f=>{TR.açık=f;grup.visible=f;kitle.tribün=f;kitle.duran=f;kitle.k=f?1:.1;satıcıAç(f);if(!f)sesSus()};
/* ---------- Ses: beste ve ona uyan davul ---------- */
let a=null,kat=null;const sesSus=()=>{if(a&&!a.paused){a.pause(.4);kat.dur()}};
/* yalnız dokunuşun içinden çağrılır (iPhone kuralı) */
export function sesAç(){if(!TR.ses||!TR.açık||!TR.hazır)return;katAç();if(!a){a=besteKutusu();kat=katKur();a.onended=()=>{sonraki(a);a.play()};sonraki(a)}if(a.paused)a.play()}
export const sesDurum=f=>{TR.ses=f;f?sesAç():sesSus()};export const sesBitir=()=>{if(a){a.onended=null;a.boşalt();kat.dur();a=null}};
/* bulunduğun yere göre: sahada ve tribünde tam, tribün altında kısık, dışarıda uzaklaştıkça azalır */
const uzaklık=(x,z,y,kuş)=>{if(kuş)return .45;const{u,r,k}=ters(x,z),D=k<3?RC:KDU;if(r>D)return .42*Math.exp(-(r-D)/38)+.05;if(k<3&&y<.4&&r>rDuvar(Math.min(u,2.999))+1.2)return r>GI-1.5?.42:.8;return 1};
let sv=.4,tT=0;export function tribünKare(dt,x,z,y,kuş){if(!TR.hazır||!TR.açık)return;sv+=(uzaklık(x,z,y,kuş)-sv)*Math.min(1,dt*2.2);if(a&&TR.ses){const d=DÜZEY*1.15*sv;kat.kare(dt,{düzey:d,davul:d*.5,a,solo:false,gerilim:0,rakipte:false})}
 /* beste duyulunca tribün vuruşlara uyar; ses kapalıyken kendi temposunda */
 let faz,güç;const B=a&&a.duyulur&&VURUŞ[a.dosya];if(B&&B.length>8){const s=a.currentTime;let i=0,j=B.length-1;while(i<j-1){const m=(i+j)>>1;B[m]<=s?i=m:j=m}const p=B[i+1]-B[i]||.5;faz=((s-B[i])/p%1+1)%1;if(p>.68)faz=faz*2%1;güç=a.duy}else{tT+=dt;faz=tT*1.9%1;güç=a&&TR.ses&&!a.paused?0:.55+.35*Math.sin(tT*.13)}
 TR.coşku+=(güç-TR.coşku)*Math.min(1,dt*1.6);uZp.value.x=faz;uZp.value.y=clamp(TR.coşku*1.25,0,1);uBeat.value=.5+.5*Math.sin(faz*TAU);TR.u.value=TR.coşku;TR.faz=faz;TR.zaman.value=(TR.zaman.value+dt)%700;const v=sm.uniforms.sov.value,k=Math.min(1,dt*2);v.x+=(.14+TR.coşku*.26-v.x)*k;v.y+=(.2+TR.coşku*.2-v.y)*k;v.z+=(.05+TR.coşku*.95-v.z)*k;v.w=0}
