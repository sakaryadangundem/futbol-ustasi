/* Işık: güneşin ortak değerleri, havada süzülen ışık (gölge haritası içinden geçen ışın adımları), direk ve lamba halesi, ışıkta uçuşan toz */
import * as T from 'three';
import {Pass,FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {V,PH,TAU,scene,cam,uT,lerp} from './temel.js';
/* tS, sM: güneşin gölge haritası ve dönüşümü; sD: güneş yönü; sR: içeri vuran güneşin gücü */
export const GÜN={tS:{value:null},sM:{value:new T.Matrix4},sD:{value:V(0,1,0)},sR:{value:new T.Color(0,0,0)}};
/* içeri vuran gün ışığının rengi (ic.js) */export const içGün={value:new T.Color(1,1,1)};
export const günGL=`uniform sampler2D tS;uniform mat4 sM;uniform vec3 sD;
float gunVar(vec3 w,float e){vec4 q=sM*vec4(w,1.);vec3 p=q.xyz/q.w;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.||p.z>1.)return 1.;return step(p.z-e,unpackRGBAToDepth(texture2D(tS,p.xy)));}
float gunYum(vec3 w){vec4 q=sM*vec4(w,1.);vec3 p=q.xyz/q.w;float n=float(textureSize(tS,0).x);vec2 t=p.xy*n-.5,f=fract(t),b=floor(t)+.5;float s=0.;for(int i=0;i<16;i++){vec2 o=vec2(float(i-(i/4)*4),float(i/4))-1.,k=mix(vec2(1.),1.-f,step(o,vec2(-.5)))*mix(vec2(1.),f,step(vec2(1.5),o));s+=k.x*k.y*step(p.z-.0003,unpackRGBAToDepth(texture2D(tS,(b+o)/n)));}return s/9.;}`;
const LN=14,DÜZ='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
/* çıkış: r gün, g uzaklık, b sokak lambası, a ışık direği */
const adımM=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tD:{value:null},iP:{value:new T.Matrix4},cW:{value:new T.Matrix4},o:{value:V(0,0,0)},...GÜN,kG:{value:1},kD:{value:0},kL:{value:0},dr:{value:[V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)]},lm:{value:Array.from({length:LN},()=>V(0,-99,0))}},vertexShader:DÜZ,
 fragmentShader:`varying vec2 u;uniform highp sampler2D tD;uniform mat4 iP,cW;uniform vec3 o,dr[4],lm[${LN}];uniform float kG,kD,kL;
#include <packing>
${günGL}
/* çatı altı: direk ışığı girmez */float cati(vec3 q){float r=q.z>42.2?length(vec2(q.x,q.z-42.2)):abs(q.x);return q.z>-55.5&&r>47.4&&r<65.5&&q.y<8.?0.:1.;}
void main(){float d=texture2D(tD,u).r;vec4 v=iP*vec4(u*2.-1.,d*2.-1.,1.);vec3 p=v.xyz/v.w;float U=max(length(p),.05);vec3 y=(cW*vec4(p/U,0.)).xyz;float T=min(U,110.),f;{vec2 m=mod(floor(gl_FragCoord.xy),4.);f=fract((m.x+m.y*4.)*.38197+.03);}
float s=0.,A=0.,h=0.;for(int i=0;i<ADIM;i++){float x=(float(i)+f)/float(ADIM),t=T*x*x,w=2.*x*T/float(ADIM)*exp(-t*.016);vec3 q=o+y*t;A+=w;
if(kG>0.)s+=w*gunVar(q,.0014);
if(kD>0.){float c=cati(q);for(int j=0;j<4;j++){vec3 a=q-dr[j];float l=max(length(a),1.);vec3 n=normalize(vec3(-dr[j].x*.9,-dr[j].y,dr[j].z*-.25));h+=c*w*smoothstep(.8,.99,dot(a/l,n))/(1.+l*l*.0045);}}}
float F=s/max(A,1e-3),m=dot(y,sD),g=.74,hg=min((1.-g*g)/pow(max(1.+g*g-2.*g*m,1e-3),1.5)*.08,1.1);
/* tümü aydınlık yerde ince pus, gölgeyle bölünen yerde belirgin huzme */
float gun=kG*s*(.013*(.05+hg)*(.35+1.4*(1.-F))+.066*(.12+.6*hg)*(1.-F)*(1.-F)*smoothstep(0.,.12,F));
float lb=0.;if(kL>0.)for(int j=0;j<${LN};j++){vec3 a=o-lm[j];float b=dot(a,y),q=sqrt(max(dot(a,a)-b*b,.05));lb+=(atan((U+b)/q)-atan(b/q))/q;}
float ba=0.;if(kD>0.)for(int j=0;j<4;j++){vec3 a=o-dr[j];float b=dot(a,y),q=sqrt(max(dot(a,a)-b*b,4.));ba+=(atan((U+b)/q)-atan(b/q))/q;}
gl_FragColor=vec4(gun>=0.?min(gun,4.):0.,min(U,500.),kL*lb*.055,kD*(h*.02+ba*.045));}`.replace(/ADIM/g,PH?'14':'22')}),
 yayM=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},px:{value:new T.Vector2}},vertexShader:DÜZ,fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,u),s=vec4(0.);float w=1e-4;for(int i=0;i<16;i++){vec4 v=texture2D(t,u+(vec2(float(i-(i/4)*4),float(i/4))-1.5)*px);float k=max(.02,1.-abs(v.g-c.g)/(.12*c.g+.4));s+=v*k;w+=k;}gl_FragColor=vec4(s.r/w,c.g,s.b/w,s.a/w);}`});
export const HÜZ=adımM.uniforms;
export class IşıkGeçiş extends Pass{constructor(w,h){super();this.needsSwap=false;const o={type:T.HalfFloatType,depthBuffer:false};this.a=new T.WebGLRenderTarget(1,1,{...o,minFilter:T.NearestFilter,magFilter:T.NearestFilter});this.b=new T.WebGLRenderTarget(1,1,{...o,minFilter:T.LinearFilter,magFilter:T.LinearFilter});this.q=new FullScreenQuad(adımM);this.setSize(w,h)}
 setSize(w,h){const k=PH?4:3;w=Math.max(1,w/k|0);h=Math.max(1,h/k|0);this.a.setSize(w,h);this.b.setSize(w,h);yayM.uniforms.px.value.set(1/w,1/h)}
 render(R,yaz,oku){HÜZ.tD.value=oku.depthTexture;HÜZ.iP.value.copy(cam.projectionMatrixInverse);HÜZ.cW.value.copy(cam.matrixWorld);HÜZ.o.value.setFromMatrixPosition(cam.matrixWorld);this.q.material=adımM;R.setRenderTarget(this.a);this.q.render(R);yayM.uniforms.t.value=this.a.texture;this.q.material=yayM;R.setRenderTarget(this.b);this.q.render(R)}
 dispose(){this.a.dispose();this.b.dispose();this.q.dispose()}}
/* ---------- Toz ---------- */
export const tozK={value:0};
{const n=PH?170:320,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=Math.random();const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...GÜN,uT,tk:tozK,h:{value:900}},
 vertexShader:`#include <packing>
${günGL}
uniform float uT,tk,h;varying float a;void main(){vec3 s=vec3(11.,5.,11.),q=position*s+vec3(sin(uT*.13+position.y*40.)*.5+uT*.05,sin(uT*.21+position.x*50.)*.25-uT*.03,cos(uT*.11+position.z*45.)*.5);q=mod(q-cameraPosition,s)-s*.5+cameraPosition;vec4 v=viewMatrix*vec4(q,1.);float l=length(v.xyz);a=tk*gunVar(q,.0014)*smoothstep(.35,1.2,l)*(1.-smoothstep(3.6,5.4,l))*(.45+.55*sin(uT*.9+position.x*90.));gl_Position=projectionMatrix*v;gl_PointSize=a>.01?clamp(h*.0042/l,1.,5.):0.;}`,
 fragmentShader:'varying float a;uniform vec3 sR;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(sR*smoothstep(.5,.1,d)*a*.55,1.);}'});m.uniforms.sR=GÜN.sR;const q=new T.Points(g,m);q.frustumCulled=false;q.renderOrder=4;scene.add(q)}
