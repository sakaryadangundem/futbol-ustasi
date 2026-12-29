/* Eski statta seyirci, yalnız efsane maçında: betonda ayakta duranlar, tribünden atılmış kâğıtlar. Hareketi maç motoru (kariyer/sahne.js) yönetir: sov ve zaman oradaki ile aynı anlamda */
import * as T from 'three';
import {scene,HAFİF} from './temel.js';
import {konum,KAP,MER,KMER,uz,ara,dep,rSıra,ySıra,KB,KDER,KY,KYS,KN,N,BAS,BKZ} from './olcu.js';
import {GÜN,günGL} from './isik.js';
let th=11;const rn=()=>(th=th*16807%2147483647)/2147483647;
const U={at:{value:null},...GÜN,amb:{value:new T.Color(1,1,1)},gu:{value:new T.Color(0,0,0)},sov:{value:new T.Vector4(.12,.18,.22,0)},lamba:{value:0},/* bu kadar yakındaki kartlar çizilmez: gezide yerlerini gerçek gövde alır (insanlar.js) */yak:{value:0}};
/* merdivenlerin ve kapı ağızlarının önü boş kalır */
const boş=(u,r,i,ü)=>{const d=v=>Math.abs(u-v)*uz(u,r);return(ü?MER:KMER).some(m=>d(m)<.42)&&rn()<.75||ü&&KAP.some(q=>(q.t?i<=8:i>=2&&i<=8)&&ara(u,q.u,r)<q.w/2+.35)};
/* 80'lerin tribünü: yeşil siyahın yanında beyaz gömlek, krem, gri, lacivert */
const ÜST=[[.95,.94,.9],[.86,.8,.66],[.5,.56,.62],[.16,.22,.36],[.5,.2,.14],[.8,.8,.82],[.42,.34,.24]].map(c=>c.map(v=>v**2.2));
/* at: taraftar.webp dokusu. Dönen liste bayrak ve meşale yerleri için: [x, y, z, dışa bakan yön, sıra, u] */
export function seyirciKur(at,zaman,dolu=.95,grup=scene,boşalt=null){const L=[],ekle=(u,r,y,i)=>{const p=konum(u,r);if(boşalt?.(u,p[1],i))return;L.push([p[0]+(rn()-.5)*.12,y,p[1]+(rn()-.5)*.12,p[2],p[3],i,u])};
 for(const k of[0,1,2])for(let i=0;i<N;i++){const r=rSıra(k+.5,i)+.3,n=Math.floor(uz(k+.5,r)/.5);for(let j=0;j<n;j++){const u=k+(j+.5+(rn()-.5)*.4)/n,R=rSıra(u,i)+dep(u)*.42;if(rn()>dolu||boş(u,R,i,1))continue;const p=konum(u,R);/* basın yeri */if(k==2&&i>=BAS-.5&&p[1]>BKZ[0]-.6&&p[1]<BKZ[1]+.6)continue;ekle(u,R,ySıra(i+1),i)}}
 for(let i=0;i<KN;i++){const r=KB+(i+.42)*KDER,n=Math.floor(uz(3.5,r)/.5);for(let j=0;j<n;j++){const u=3.008+(j+.5+(rn()-.5)*.4)/n*.984;if(rn()>dolu||boş(u,r,i,0))continue;ekle(u,r,KY+i*KYS,i)}}
 U.at.value=at;U.zaman=zaman;
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,vertexShader:`#include <packing>
${günGL}
attribute vec4 iP,iD,iK;uniform vec4 sov;uniform float zaman,lamba,yak;varying vec2 u;varying float vy,ton,ek,gs,par,kx;varying vec4 k_;
void main(){vec3 c=cameraPosition-iP.xyz;if(length(c-vec3(0.,1.13,0.))<yak){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 f=normalize(c.xz+1e-4);vec3 r=vec3(f.y,0.,-f.x);float R=fract(abs(iP.x*3.71+iP.z*7.13)),h=2.16*iP.w,set=R<sov.x?1.:R<sov.x+sov.y?2.:0.;kx=position.x;vy=position.y;ton=.78+.44*fract(R*17.3);k_=iK;ek=length(c)/projectionMatrix[1][1];
/* zıplama, atkı sallama; sov.w üçlüde herkes birlikte */float zp=abs(sin(zaman*(6.2+R*1.2)+R*6.3))*sov.z*(.12+.3*fract(R*5.1))+abs(sin(zaman*2.1+R*20.))*.03+(sov.w>.5?abs(sin(3.1416*(sov.w+(R-.5)*.16)))*(.34+.26*fract(R*5.1)):0.),sw=sin(zaman*2.2+iP.x*.05+iP.z*.05)*.12*vy*vy*step(.5,set);
/* tek tük fotoğraf makinesi flaşı */par=lamba*step(.9991,fract(sin(dot(iP.xz,vec2(12.98,78.23))+floor(zaman*7.+R*7.)*3.17)*4375.5));
vec3 p=iP.xyz+r*(position.x*h*.5)+vec3(0.,vy*h+zp,0.)+vec3(-iD.y,0.,iD.x)*sw,W=iP.xyz-vec3(iD.x,0.,iD.y)*.3+vec3(0.,max(.5,vy*h*.9),0.);gs=0.;if(lamba<.5)for(int i=0;i<4;i++)gs+=.25*gunVar(W+r*(float(i)-1.5)*.11,.0006);
float b=dot(f,iD.xy)>0.?1.:0.;u=vec2((iD.z+position.x+.5)/16.,1.-(set*2.+b+1.-vy)/6.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform sampler2D at;uniform vec3 amb,gu;varying vec2 u;varying float vy,ton,ek,gs,par,kx;varying vec4 k_;
void main(){vec4 t=texture2D(at,u);if(t.a<.45)discard;vec3 c=t.rgb;
/* düz üst giyenler: gövde ve kol boyanır, ten ve pantolon kalır */
if(k_.a>.5&&vy>.44&&vy<.73){float mx=max(c.r,max(c.g,c.b)),ten=step(.045,c.r-c.b)*step(c.g,c.r*.86);float g=dot(c,vec3(.3,.5,.2));c=mix(k_.rgb*(.45+min(g*2.2,.55)),c,ten);}
c*=ton*mix(.34,1.05,smoothstep(.05,.6,vy));vec3 L=amb+gu*gs*(.62+.38*smoothstep(.3,.9,vy));c+=par*vec3(5.,5.2,5.6)*smoothstep(.12,0.,length(vec2(kx,vy-.72)));gl_FragColor=vec4(c*L*mix(1.,.8,smoothstep(20.,60.,ek)),1.);}`});
 /* tribün boyunca parçalara ayrılır, görünmeyen parça çizilmez */const D=14,B=Array.from({length:D},()=>[]);for(const q of L)B[Math.min(D-1,q[6]/4*D|0)].push(q);
 for(const b of B){const n=b.length;if(!n)continue;const P=new Float32Array(n*4),Y=new Float32Array(n*4),K=new Float32Array(n*4),kutu=new T.Box3;b.forEach((q,i)=>{P.set([q[0],q[1]-.03,q[2],.9+rn()*.15],i*4);Y.set([q[3],q[4],rn()*16|0,0],i*4);const c=rn()<.42?ÜST[rn()*ÜST.length|0]:null;if(c)K.set([...c,1],i*4);kutu.expandByPoint(new T.Vector3(q[0],q[1],q[2]))});
  const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('iP',new T.InstancedBufferAttribute(P,4));g.setAttribute('iD',new T.InstancedBufferAttribute(Y,4));g.setAttribute('iK',new T.InstancedBufferAttribute(K,4));g.instanceCount=n;g.boundingSphere=kutu.expandByScalar(2.5).getBoundingSphere(new T.Sphere);grup.add(new T.Mesh(g,m))}
 kâğıtKur(HAFİF?900:2600,grup);return{mat:m,L}}
/* pistte ve saha kenarında duran kâğıtlar */
function kâğıtKur(n,grup){const g=new T.PlaneGeometry(.16,.1).rotateX(-Math.PI/2),I=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#f2efe6',roughness:.95,side:T.DoubleSide}),n),o=new T.Object3D;for(let i=0;i<n;i++){const u=rn()*4,k=u<3?46.4-Math.pow(rn(),2.2)*9:46-Math.pow(rn(),2)*8,p=konum(Math.min(u,3.999),k);o.position.set(p[0],.03+rn()*.02,p[1]);o.rotation.set((rn()-.5)*.5,rn()*6,(rn()-.5)*.5);o.scale.setScalar(.6+rn()*1.1);o.updateMatrix();I.setMatrixAt(i,o.matrix)}I.receiveShadow=true;grup.add(I)}
export const seyirciIşık=k=>{const a={day:[.5,.54,.6,1.05,.97,.82],dusk:[.4,.35,.36,.95,.6,.36],night:[.62,.68,.7,0,0,0]}[k];U.amb.value.setRGB(...a.slice(0,3));U.gu.value.setRGB(...a.slice(3));U.lamba.value=k=='night'?1:0};
/* veda gecesi: f projektörün açık payı, m meşalenin kızıllığı. null: eski hâli */
let kS=null;export const seyirciKıs=(f,m=0)=>{if(f==null){if(kS)U.amb.value.copy(kS);kS=null;return}kS??=U.amb.value.clone();const k=.1+.9*f,a=m*(1-f);U.amb.value.setRGB(kS.r*k+.6*a,kS.g*k+.13*a,kS.b*k+.07*a)};
