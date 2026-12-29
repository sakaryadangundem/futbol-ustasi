/* Kupa töreni: kupa yolunun finali kazanılınca kaptan kupayı kaldırır. Oyuncular maç sahnesindeki on birdir, kupa ve konfeti burada kurulur.
   Yerler maç ölçüsünde: takım maratonun önünde (z = 23), kameraya (-z) bakar. Kupanın yüksekliği kaptanın elinden gelir (sevincpoz.js, kupaEl) */
import * as T from 'three';
import {TÖREN} from '../kariyer/sevinc.js';
import {kupaEl} from '../kariyer/sevincpoz.js';
import {HAFİF} from './temel.js';
const ZK=23,KAPTAN=['Oğuz Çetin','İsmet Kahyaoğlu','Zafer Göncüler','İhsan Özbek','Fikret Aldinç'];
/* parlak metal: yansıma yönüne göre gök, ufuk ve çim karışır; ışığı sahneden alır */
const metal=(U,taban)=>new T.ShaderMaterial({uniforms:{gun:U.gun,gunR:U.gunR,ust:U.ust,alt:U.alt,r:{value:new T.Color(taban)}},vertexShader:`varying vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform vec3 gun,gunR,ust,alt,r;varying vec3 n,p;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);float h=R.y;vec3 g=mix(vec3(.2,.25,.21),vec3(1.),smoothstep(-.12,.06,h));g=mix(g,vec3(.62,.74,.9),smoothstep(.1,.75,h));g*=.72+.28*smoothstep(-.02,.02,sin(R.x*9.+h*4.)*.5+.2);float s=pow(max(dot(R,normalize(gun)),0.),60.),f=pow(1.-max(dot(N,V),0.),4.);vec3 L=ust*1.05+alt*.3+gunR*(.5+.45*max(dot(N,normalize(gun)),0.));gl_FragColor=vec4(r*g*(.55+.45*f+.25)*L+gunR*s*2.2,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
function kupaKur(U){const G=new T.Group,g=metal(U,'#f1f3f6'),s=metal(U,'#4a4d52'),ekle=(q,m)=>{const o=new T.Mesh(q,m);G.add(o);return o},P=L=>new T.LatheGeometry(L.map(([x,y])=>new T.Vector2(x,y)),30);
 /* taban, sap, gövde ve ağız; kulplar ellerin hizasında (y = 0) */ekle(P([[0,-.27],[.1,-.27],[.1,-.215],[.088,-.21],[.088,-.18],[0,-.18]]),s);ekle(P([[.07,-.18],[.06,-.165],[.028,-.14],[.022,-.1],[.034,-.085],[.022,-.07],[.04,-.045],[.09,0],[.117,.07],[.124,.15],[.119,.21],[.131,.245],[.126,.25],[.113,.21],[.1,.12],[0,.06]]),g);
 for(const y of[1,-1]){const E=new T.CatmullRomCurve3([[.118,.17],[.17,.185],[.2,.12],[.185,.03],[.14,-.012],[.085,0]].map(([x,b])=>new T.Vector3(x*y,b,0)));ekle(new T.TubeGeometry(E,18,.0095,7),g)}
 /* yeşil siyah kurdele */for(const[y,k]of[[1,'#0c8a45'],[-1,'#141817']]){const q=new T.PlaneGeometry(.035,.26,1,6),a=q.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.02*Math.sin((a.getY(i)+.13)*16));const o=ekle(q,new T.MeshBasicMaterial({color:k,side:T.DoubleSide}));o.position.set(.185*y,-.1,.02);o.rotation.z=.14*y}
 G.scale.setScalar(1.22);return G}
/* takımın üstüne yağan yeşil, siyah, beyaz ve altın kâğıtlar */
function konfetiKur(U){const n=HAFİF?380:760,A=new Float32Array(n*3),H=new Float32Array(n*4),C=new Float32Array(n*3),R=['#19b566','#0c8a45','#f4f6ef','#e6c04a','#1c2220'].map(k=>new T.Color(k));for(let i=0;i<n;i++){A.set([(Math.random()-.5)*17,0,ZK-6+Math.random()*13],i*3);H.set([Math.random(),Math.random()*6.3,.7+Math.random()*.7,Math.random()*2-1],i*4);R[i*7%5].toArray(C,i*3)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(A,3));g.setAttribute('h',new T.BufferAttribute(H,4));g.setAttribute('c',new T.BufferAttribute(C,3));
 const m=new T.ShaderMaterial({uniforms:{t:{value:0},g:{value:0},b:{value:900},gunR:U.gunR,ust:U.ust},vertexShader:`attribute vec4 h;attribute vec3 c;uniform float t,g,b;varying vec3 r;varying float a;void main(){float T=8.5/h.z,q=fract(t/T+h.x),s=q*T;vec3 p=position;p.y=8.6-s*h.z*1.05;p.x+=sin(s*1.7+h.y)*.45+h.w*s*.12;p.z+=cos(s*1.3+h.y)*.35;a=abs(sin(s*5.+h.y));r=c;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=max(1.5,.075*b*projectionMatrix[1][1]/gl_Position.w*.5);if(p.y<.03||t/T+h.x<1.||h.x>g)gl_Position=vec4(0.,0.,9.,1.);}`,
  fragmentShader:`uniform vec3 gunR,ust;varying vec3 r;varying float a;void main(){vec2 q=gl_PointCoord-.5;if(abs(q.y)>.08+.4*a||abs(q.x)>.34)discard;gl_FragColor=vec4(r*(ust*.8+gunR*.5)*(.6+.5*a),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});const o=new T.Points(g,m);o.frustumCulled=false;return o}
/* mac: biten maç; sahne: MaziSahne. çiz her karede oyuncuları yerine koyar, kupayı ele verir */
export function törenKur(sahne,mac){const U=sahne.A.U,B=mac.o[0],kap=Math.max(1,KAPTAN.map(k=>B.findIndex(p=>p.k==k)).find(i=>i>0)??B.findIndex(p=>p.b!='K')),kupa=kupaKur(U),kon=konfetiKur(U);sahne.s.add(kupa,kon);
 mac.hep.forEach((p,n)=>{p.dışarı=n>10;p.vx=p.vz=0;p.dal=null;p.sev=p.üz=p.elde=0;p.dr='s';p.svn=TÖREN[1+n%4]});/* iki sıra yarım daire, ortada önde kaptan */[...B.slice(1).filter(p=>p!=B[kap]),B[0]].forEach((p,i)=>{const ön=i<6,a=ön?(i<3?-1.36+i*.4:.56+(i-3)*.4):-.72+(i-6)*.48,r=ön?1.75:2.35;p.x=Math.sin(a)*r*1.12;p.z=ZK+Math.cos(a)*r*.92;const bx=-p.x*.35,bz=-1,l=Math.hypot(bx,bz);p.yx=bx/l;p.yz=bz/l;p.ek=(i*.37)%.5});
 const K=B[kap];Object.assign(K,{x:0,z:ZK,yx:0,yz:-1,svn:TÖREN[0],ek:0});let t=0;
 return{get t(){return t},kap,çiz(dt,boy){t+=dt;for(const p of B)p.dt=Math.max(0,t-p.ek*(t>2?1:0));const e=kupaEl(t),k=sahne.H.boy[kap]||1;kupa.position.set(0,e.y*k+.17*e.u,ZK-e.z*k);kupa.rotation.set(-.12*e.u,.25*Math.sin(t*.9)*e.u,.05*Math.sin(t*4.2)*e.u);const M=kon.material.uniforms;M.t.value=Math.max(0,t-2.5);M.g.value=Math.min(1,Math.max(0,t-2.5)/1.5);M.b.value=boy},
  bitir(){sahne.s.remove(kupa,kon);for(const o of[kupa,kon])o.traverse(q=>{q.geometry?.dispose();q.material?.dispose()})}}}
