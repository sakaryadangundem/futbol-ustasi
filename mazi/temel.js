/* Mazi: çizici ve ortak yardımcılar. Yeni stadyumdaki (stad.js) malzeme, doku ve bellek düzeninin aynısı, yalnız gerekenler */
import * as T from 'three';
export const $=i=>document.getElementById(i),TAU=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const PH=Math.min(screen.width,screen.height)<700,FONT='"Plus Jakarta Sans",system-ui,sans-serif',DAR='"Barlow Semi Condensed","Arial Narrow",sans-serif';
let seed=54;export const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647},tohum=n=>seed=n;
export const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
/* maç ekranının tuvalinde (class s3) kuruluyorsa efsane maçıdır: kaleleri ve ağı maç motoru çizer */export const MAÇ=!!$('c')?.classList.contains('s3');
export const HAFİF=PH&&!!store.get('stad54-hafif');
export const col=h=>new T.Color(h),sh=(k,m)=>k.clone().multiplyScalar(m),K_=(...h)=>h.map(col),std=(o={})=>new T.MeshStandardMaterial({roughness:.82,metalness:0,...o});
/* ---------- Geometri toplayıcı ---------- */
export class Geo{constructor(){this.p=[];this.c=[];this.uv=[]}
 tri(a,b,c,k){for(const v of[a,b,c]){this.p.push(v.x,v.y,v.z);this.c.push(k.r,k.g,k.b)}}
 quad(a,b,c,d,k,u=1,v=1){this.tri(a,b,c,k);this.tri(a,c,d,k);this.uv.push(0,0,u,0,u,v,0,0,u,v,0,v)}
 /* köşe başına uv ile */quv(a,b,c,d,k,A,B,C,D){this.tri(a,b,c,k);this.tri(a,c,d,k);this.uv.push(...A,...B,...C,...A,...C,...D)}
 beam(a,b,r,k){const u=b.clone().sub(a).normalize(),s=(Math.abs(u.y)>.9?V(1,0,0):V(0,1,0)).cross(u).normalize().multiplyScalar(r),t=u.clone().cross(s),q=[s,t,s.clone().negate(),t.clone().negate()];for(let i=0;i<4;i++){const m=q[i],n=q[(i+1)%4];this.quad(a.clone().add(m),a.clone().add(n),b.clone().add(n),b.clone().add(m),k)}}
 boru(a,b,r,k,n=8){const u=b.clone().sub(a).normalize(),s=(Math.abs(u.y)>.9?V(1,0,0):V(0,1,0)).cross(u).normalize(),t=u.clone().cross(s),q=i=>s.clone().multiplyScalar(Math.cos(i/n*TAU)*r).addScaledVector(t,Math.sin(i/n*TAU)*r);for(let i=0;i<n;i++){const c=q(i),d=q(i+1);this.quad(a.clone().add(c),a.clone().add(d),b.clone().add(d),b.clone().add(c),k)}}
 /* dönük kutu: ry düşey eksende */kutu(x,y,z,w,h,d,k,ry=0){const c=Math.cos(ry),s=Math.sin(ry),e=(i,j,l)=>{const a=i*w/2,b=l*d/2;return V(x+a*c+b*s,y+j*h/2,z-a*s+b*c)};this.quad(e(-1,1,-1),e(-1,1,1),e(1,1,1),e(1,1,-1),k);this.quad(e(-1,-1,1),e(1,-1,1),e(1,1,1),e(-1,1,1),k);this.quad(e(1,-1,-1),e(-1,-1,-1),e(-1,1,-1),e(1,1,-1),k);this.quad(e(1,-1,1),e(1,-1,-1),e(1,1,-1),e(1,1,1),k);this.quad(e(-1,-1,-1),e(-1,-1,1),e(-1,1,1),e(-1,1,-1),k);this.quad(e(-1,-1,-1),e(1,-1,-1),e(1,-1,1),e(-1,-1,1),k)}
 box(x,y,z,w,h,d,k){this.kutu(x,y,z,w,h,d,k)}
 build(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));if(this.uv.length/2==this.p.length/3)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));if(this.ek)for(const k in this.ek)g.setAttribute(k,new T.Float32BufferAttribute(this.ek[k],1));g.computeVertexNormals();this.p=this.c=this.uv=[];return boşaltG(g)}}
/* telefonda ekran kartına giden dizilerin asılları bırakılır */
export const boşaltG=g=>{if(PH){g.computeBoundingSphere();for(const k in g.attributes)g.attributes[k].onUpload(function(){this.array=new Float32Array(0)})}return g};
/* ---------- Doku ---------- */
export const noiseT=(()=>{const n=512,d=new Uint8Array(n*n*4),G=(px,py)=>{const g=Float32Array.from({length:px*py},()=>Math.random());return(x,y)=>{const a=x/n*px,b=y/n*py,i=a|0,j=b|0,u=a-i,v=b-j,U=u*u*(3-2*u),W=v*v*(3-2*v),A=g[j%py*px+i%px],B=g[j%py*px+(i+1)%px],C=g[(j+1)%py*px+i%px],D=g[(j+1)%py*px+(i+1)%px];return A+(B-A)*U+(C-A)*W+(A-B-C+D)*U*W}};
 const f1=G(160,160),f2=G(70,70),f3=G(30,30),g1=G(7,7),g2=G(15,15),g3=G(34,34),s1=G(90,3),s2=G(40,5);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k]=255*(.42*f1(x,y)+.24*f2(x,y)+.14*f3(x,y)+.2*Math.random());d[k+1]=255*(.5*g1(x,y)+.3*g2(x,y)+.2*g3(x,y));d[k+2]=255*(.6*s1(x,y)+.4*s2(x,y));d[k+3]=255}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
/* s: ince ve büyük leke gücü, sc: doku sıklığı, b: kabartı, st: duvardan akan kir izi, kir: yerden yükselen kir */
export function grain(m,{s=.3,sc=.3,b=0,st=0,c=1.5,kir=0}={}){const pre=m.onBeforeCompile;m.onBeforeCompile=(h,R)=>{pre.call(m,h,R);h.uniforms.nT={value:noiseT};
  h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 gW,gN;').replace('#include <project_vertex>',`#include <project_vertex>
vec4 gp=vec4(transformed,1.);vec3 gn=normal;
#ifdef USE_INSTANCING
gp=instanceMatrix*gp;gn=mat3(instanceMatrix)*gn;
#endif
gW=(modelMatrix*gp).xyz;gN=mat3(modelMatrix)*gn;`);
  h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nT;varying vec3 gW,gN;').replace('#include <color_fragment>',`#include <color_fragment>
vec3 ga=abs(gN)/max(length(gN),1e-4);vec2 gq=ga.y>.6?gW.xz:ga.x>ga.z?gW.zy:gW.xy;float gH=texture2D(nT,gq*${sc.toFixed(4)}).r,gB=texture2D(nT,gq*${(sc*.09).toFixed(5)}).g;
diffuseColor.rgb*=1.+(gH-.5)*${s.toFixed(3)}+(gB-.5)*${(s*c).toFixed(3)};
${st?`if(ga.y<.6)diffuseColor.rgb*=1.-smoothstep(.52,.85,texture2D(nT,gq*vec2(.045,.02)).b)*${st.toFixed(3)};`:''}
${kir?`if(ga.y<.6)diffuseColor.rgb*=1.-${kir.toFixed(3)}*smoothstep(.9,0.,gW.y+(gB-.5)*1.6);`:''}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(gH-.5)*.25,.05,1.);')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>${b?`
{vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),R1=cross(Y,normal),R2=cross(normal,X);float D=dot(X,R1)*faceDirection,q=gH*${b.toFixed(4)};vec3 pN=abs(D)*normal-sign(D)*(dFdx(q)*R1+dFdy(q)*R2);float pL=dot(pN,pN);if(pL>1e-20)normal=pN/sqrt(pL);}`:''}`)};
 const id=`mz${c}|${s}|${sc}|${b}|${st}|${kir}|${m.userData.k||''}`;m.customProgramCacheKey=()=>id;return m}
export const mat=(o={},g)=>{const m=std({vertexColors:true,side:T.DoubleSide,...o});return g===0?m:grain(m,g||{s:.34,sc:.32,b:.012,st:.22})};
/* telefonda büyük dokular tek bir karalama tuvalinde çizilip küçültülerek saklanır; tuval ekran kartına gidince boşaltılır */
let krK=null,krM=false;export const BŞ=[];export const boşK={n:0};
export function canvasTex(w,h,draw,{ö,...o}={}){const s=PH?(ö??(w*h>=2e6?.5:w*h>=7e5?.7:1))*(HAFİF&&w*h>=2e5?.7:1):1,c=document.createElement('canvas');if(s<1){const iç=krM,k=iç?document.createElement('canvas'):krK??=document.createElement('canvas');krM=true;k.width=w;k.height=h;draw(k.getContext('2d'),w,h);c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(k,0,0,c.width,c.height);k.width=k.height=1;krM=iç}else{c.width=w;c.height=h;draw(c.getContext('2d'),w,h)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;Object.assign(t,o);
 if(PH){BŞ.push(t);t.onUpdate=()=>{t.onUpdate=null;if(t.image===c){c.width=c.height=1;boşK.n++}}}return t}
export const tekrar={wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping};
/* köşeleri dikişsiz yumuşak leke */
export const leke=(g,w,h,n,renk,r0,r1,a=1)=>{for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,r=r0+rnd()*(r1-r0);for(const[p,q]of[[0,0],[-w,0],[w,0],[0,-h],[0,h]]){const X=x+p,Y=y+q;if(X<-r||X>w+r||Y<-r||Y>h+r)continue;const l=g.createRadialGradient(X,Y,0,X,Y,r);l.addColorStop(0,`rgba(${renk},${a})`);l.addColorStop(1,`rgba(${renk},0)`);g.fillStyle=l;g.fillRect(X-r,Y-r,2*r,2*r)}}};
export const benek=(g,w,h,n,a,r=3)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,.5+rnd()*r,.5+rnd()*r,rnd()*3,0,TAU);g.fill()}};
/* ---------- Çizici ---------- */
export const R=new T.WebGLRenderer({canvas:$('c'),antialias:!PH,powerPreference:PH?'default':'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.ACESFilmicToneMapping;
export const scene=new T.Scene,cam=new T.PerspectiveCamera(62,1,.18,2600);scene.fog=new T.Fog(0xffffff,260,1700);scene.add(cam);
export const add=(g,m,o={})=>{const q=new T.Mesh(g instanceof Geo?g.build():g,m);Object.assign(q,o);scene.add(q);return q};
export const uT={value:0};
export const belBoşalt=()=>{for(const t of BŞ)if(t.onUpdate&&t.image)R.initTexture(t);BŞ.length=0};
