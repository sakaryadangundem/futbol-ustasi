/* ANI DUVARI: stadın dışında, yol tarafında duvar. Yanına gelen stattaki anısını yazar; yazı yönetim panelinden kabul edilmeden duvarda görünmez. Kayıt anikayit.js'de.
   Çarpışma kutusunu ve önünde okuyan iki kişiyi ekler; bu yüzden yer.js ve insanlar.js'den önce yüklenir */
import * as T from 'three';
import {$,TAU,V,FONT,DAR,rnd,tohum,Geo,col,sh,std,mat,canvasTex,leke,benek,add,scene,belBoşalt} from './temel.js';
import {kutular} from './cevre.js';
import {DURAN} from './gise.js';
import {EN,YEREL,sade,duvar,sayfa as eskiSayfa,benim,durum,unut,gönder,geriÇek,denemeP} from './anikayit.js';
tohum(2018);
const X=77.1,Z=66.6,r=-Math.PI/2+.36,c=Math.cos(r),s=Math.sin(r),P=(u,y,v)=>V(X+u*c+v*s,y,Z-u*s+v*c),w=8.6,h=2.5,d=.26;
/* duvarın önündeki yer: u duvar boyunca, v önüne doğru */
const yerel=(x,z)=>{const a=x-X,b=z-Z;return[a*c-b*s,a*s+b*c]};
export const ANI={/* v metre önünde durup duvara bakmak için: [x, z, bakılan x, z] */önü:v=>[P(0,0,v),P(0,0,0)].flatMap(p=>[p.x,p.z]),yanında:(x,z,g)=>{if(g>.3)return false;const[u,v]=yerel(x,z);return v>.1&&v<6.6&&Math.abs(u)<w/2+.4}};
kutular.push([X,Z,w/2+.1,d/2+.1,r]);
for(const[u,v,a,tür]of[[-3.3,1.5,.12,'amca'],[3.5,1.75,-.15,'taraftar']]){const p=P(u,0,v);DURAN.push([p.x,p.z,r+Math.PI+a,0,tür,'okuyan'])}
/* ---------- Duvarın gövdesi ---------- */
{const g=new Geo,B=(u,y,v,a,b,e,k,ry=0)=>{const p=P(u,y,v);g.kutu(p.x,p.y,p.z,a,b,e,k,r+ry)},sıva=col('#d9d2ba'),beton=col('#97938a'),yeşil=col('#1f6b43'),siyah=col('#191c1a'),demir=col('#2a3330');
 B(0,.09,0,w+.24,.18,d+.24,sh(beton,.86));B(0,.32,0,w,.28,d,siyah);B(0,.5,0,w,.1,d,yeşil);B(0,.55+(h-.55)/2,0,w,h-.55,d,sıva);B(0,h+.06,0,w+.22,.12,d+.2,beton);B(0,h+.15,0,w+.12,.06,d+.08,sh(beton,.82));
 for(const k of[-1,1]){B(k*(w/2),h/2+.02,0,.34,h+.04,d+.14,sh(sıva,.93));B(k*(w/2),h+.12,0,.46,.14,d+.28,beton)}
 /* dökülmüş sıva */for(let i=0;i<16;i++){const u=(rnd()-.5)*w*.96;B(u,.62+rnd()*.12,d/2+.002,.1+rnd()*.3,.04+rnd()*.1,.006,sh(beton,.85+rnd()*.2))}
 /* arka yüzde yeşil şerit */B(0,1.5,-d/2-.002,w-.4,.34,.006,yeşil);
 /* tabelanın direkleri ve ışığı */for(const k of[-1,1]){g.boru(P(k*2.2,h+.1,0),P(k*2.2,h+1.02,0),.035,demir,7);g.boru(P(k*1.4,h+1,0),P(k*1.4,h+1.16,.42),.014,demir,5);B(k*1.4,h+1.14,.46,.24,.07,.13,demir)}B(0,h+.6,0,5.36,.8,.05,sh(siyah,1.1));
 const m=add(g,mat({roughness:.9},{s:.36,sc:.55,b:.01,c:1.4,st:.24,kir:.4}),{castShadow:true,receiveShadow:true});m.name='anı duvarı'}
/* ---------- Yazılı yüz: üstte tabela, altta kâğıtlar. Tek doku, anılar değişince yeniden çizilir ---------- */
const EW=1536,EH=512,TY=128,yüzM=std({roughness:.86,side:T.DoubleSide,emissive:0xffffff,emissiveIntensity:0}),SÜT=6,SAT=2;let yüz=null,L_=[];
{const g=new Geo,W=col('#fff'),L=(u,y,a,b,v,x0,y0,x1,y1)=>g.quv(P(u-a/2,y-b/2,v),P(u+a/2,y-b/2,v),P(u+a/2,y+b/2,v),P(u-a/2,y+b/2,v),W,[x0/EW,1-y1/EH],[x1/EW,1-y1/EH],[x1/EW,1-y0/EH],[x0/EW,1-y0/EH]);
 L(0,h+.6,5.2,.65,.032,0,0,1024,TY);L(0,1.53,w-.36,1.9,d/2+.008,0,TY+4,EW,EH);yüz=add(g,yüzM,{receiveShadow:true})}
const satırla=(g,m,en,çok)=>{const o=[];let q='';for(let k of m.split(' ')){while(g.measureText(k).width>en){let n=k.length;while(n>1&&g.measureText(k.slice(0,n)).width>en)n--;if(q){o.push(q);q=''}o.push(k.slice(0,n));k=k.slice(n)}const y=q?q+' '+k:k;if(g.measureText(y).width>en){o.push(q);q=k}else q=y}if(q)o.push(q);if(o.length>çok){o.length=çok;let t=o[çok-1];while(t&&g.measureText(t+'…').width>en)t=t.slice(0,-1);o[çok-1]=t.replace(/[ ,.;:]+$/,'')+'…'}return o};
const KÂĞIT=['#f4ecd0','#efe6be','#e6ecd6','#f3f0e6','#e9dfc4'];
function yüzÇiz(l){const eski=yüzM.map;tohum(1954);const t=canvasTex(EW,EH,g=>{g.fillStyle='#d8d1b8';g.fillRect(0,0,EW,EH);leke(g,EW,EH,26,'92,82,60',24,120,.13);leke(g,EW,EH,12,'255,250,232',30,110,.22);benek(g,EW,EH,900,.05,2);
  /* sıva çatlakları */g.strokeStyle='rgba(70,60,44,.3)';g.lineWidth=1.4;for(let i=0;i<7;i++){let x=rnd()*EW,y=TY+rnd()*300,a=rnd()*TAU;g.beginPath();g.moveTo(x,y);for(let j=0;j<9;j++){a+=(rnd()-.5)*1.1;x+=Math.cos(a)*17;y+=Math.sin(a)*13;g.lineTo(x,Math.max(TY+4,y))}g.stroke()}
  /* tabela */g.fillStyle='#ece8d8';g.fillRect(0,0,1024,TY);g.fillStyle='#141815';g.fillRect(1024,0,EW-1024,TY);g.strokeStyle='#155f39';g.lineWidth=8;g.strokeRect(9,9,1006,TY-18);{const S='ANI DUVARI';g.font=`800 104px ${DAR}`;g.textBaseline='middle';g.fillStyle='#155f39';const en=[...S].map(q=>g.measureText(q).width*1.24+4);let x=512-en.reduce((a,b)=>a+b,0)/2;[...S].forEach((q,i)=>{g.save();g.translate(x+en[i]/2,68+(rnd()-.5)*4);g.rotate((rnd()-.5)*.03);g.scale(1.24,1);g.textAlign='center';g.fillText(q,0,0);g.restore();x+=en[i]})}leke(g,1024,TY,7,'110,82,50',14,60,.2);
  g.textAlign='center';if(!l.length){g.globalAlpha=.8;g.fillStyle='#1b5a38';g.font=`800 74px ${DAR}`;g.fillText('BU STATTAKİ ANINI YAZ',EW/2,TY+162);g.font=`700 44px ${DAR}`;g.fillStyle='#26302a';g.fillText('İLK SATIR SENİN OLSUN',EW/2,TY+232);g.globalAlpha=1}
  const cw=EW/SÜT,ch=(EH-TY-4)/SAT;l.slice(0,SÜT*SAT).forEach((a,i)=>{const x=(i%SÜT+.5)*cw+(rnd()-.5)*8,y=TY+4+((i/SÜT|0)+.5)*ch+(rnd()-.5)*5,q=236,p=174;g.save();g.translate(x,y);g.rotate((rnd()-.5)*.055);g.shadowColor='rgba(30,24,12,.45)';g.shadowBlur=9;g.shadowOffsetY=4;g.fillStyle=KÂĞIT[rnd()*KÂĞIT.length|0];g.fillRect(-q/2,-p/2,q,p);g.shadowColor='transparent';
   g.strokeStyle='rgba(60,90,120,.16)';g.lineWidth=1;for(let j=0;j<6;j++){g.beginPath();g.moveTo(-q/2,-p/2+31+j*24.5);g.lineTo(q/2,-p/2+31+j*24.5);g.stroke()}/* bant */g.fillStyle='rgba(214,200,150,.75)';g.save();g.translate(0,-p/2+1);g.rotate((rnd()-.5)*.12);g.fillRect(-27,-7,54,15);g.restore();
   g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=['#1c2b4a','#1d241f','#184a31'][rnd()*3|0];g.font=`600 22px ${DAR}`;satırla(g,a.m,q-26,5).forEach((s,j)=>g.fillText(s,-q/2+13,-p/2+28+j*24.5));g.textAlign='right';g.font=`700 19px ${DAR}`;g.globalAlpha=.8;g.fillText(satırla(g,a.ad||'İsimsiz',q-26,1)[0],q/2-13,p/2-9);g.globalAlpha=1;g.restore()})},{ö:.85});
 yüzM.map=yüzM.emissiveMap=t;yüzM.needsUpdate=!eski;eski?.dispose();belBoşalt()}
export const aniIşık=k=>{yüzM.emissiveIntensity={day:0,dusk:.1,night:.42}[k]??0};
async function yükle(taze){try{const y=await duvar(taze);const a=JSON.stringify(y.l.slice(0,SÜT*SAT)),b=JSON.stringify(L_.slice(0,SÜT*SAT));L_=y.l;if(a!=b)yüzÇiz(L_);return y}catch{return null}}
/* harfler yazı tipi inince çizilir; anılar gezi açıldıktan sonra gelir */
export const aniKur=async()=>{try{await Promise.race([Promise.all([600,700].map(k=>document.fonts.load(`${k} 40px ${DAR}`,'ANIığşİ'))),new Promise(r=>setTimeout(r,2500))])}catch{}yüzÇiz([]);setTimeout(()=>yükle(),900)};
/* ---------- Yazma ekranı ---------- */
const el=(e,a,...q)=>{const x=Object.assign(document.createElement(e),a);x.append(...q.filter(v=>v!=null));return x},TS='futbolustasi-ani-taslak',gün=t=>t?new Date(t).toLocaleDateString('tr',{day:'numeric',month:'long',year:'numeric'}):'';
const HATA={ret:'Anın gönderilemedi. Birkaç saniye bekleyip yeniden dene.',sınır:'Duvar bugün çok kalabalık, yarın yeniden dene.',bağlantı:'Bağlantı kurulamadı, internetine bakıp yeniden dene.'};
let kap=null,açık=30,eski=[],n_=0,panel=false;const saklı=()=>{try{return JSON.parse(sessionStorage.getItem(TS))||{}}catch{return{}}},sakla=v=>{try{v?sessionStorage.setItem(TS,JSON.stringify(v)):sessionStorage.removeItem(TS)}catch{}};
const kart=a=>el('li',{},el('p',{textContent:a.m}),el('small',{textContent:[a.ad||'İsimsiz',gün(a.t)].filter(Boolean).join(', ')}));
function form(){const v=saklı(),m=el('textarea',{id:'anM',maxLength:EN.m,rows:4,placeholder:'İlk maçın, yanında kim vardı, ne gördün?',value:v.m||'',enterKeyHint:'enter'}),ad=el('input',{id:'anA',type:'text',maxLength:EN.ad,placeholder:'İstersen boş bırak',value:v.ad||'',autocomplete:'given-name',enterKeyHint:'done'}),say=el('small',{className:'anN'}),h=el('p',{className:'anHt',role:'alert',hidden:true}),b=el('button',{type:'submit',className:'main',textContent:'Duvara gönder'});
 const tut=()=>{sakla({m:m.value,ad:ad.value});say.textContent=`${m.value.length} / ${EN.m}`;h.hidden=true};m.oninput=ad.oninput=tut;tut();ad.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();ad.blur()}};
 const f=el('form',{id:'anF',noValidate:true},el('label',{},el('span',{},'Stattaki anın',say),m),el('label',{},el('span',{textContent:'Adın'}),ad),h,b,el('p',{className:'anY',textContent:'Yazın önce okunur. Kabul edilince duvarda görünür.'}));
 f.onsubmit=async e=>{e.preventDefault();const a=sade(m.value);if([...a].length<EN.az){h.textContent='Bir iki kelime daha yaz.';h.hidden=false;m.focus();return}b.disabled=true;b.textContent='Gönderiliyor…';const s=await gönder({m:a,ad:ad.value});b.disabled=false;b.textContent='Duvara gönder';if(s!='tamam'){h.textContent=HATA[s]||HATA.bağlantı;h.hidden=false;return}sakla(null);document.activeElement?.blur();çiz('bekliyor');kap.closest('.kay').scrollTop=0};return f}
/* d: benim anımın durumu */
function çiz(d){if(panel)return;const b=benim(),Ç=[];if(b&&(d==null||d=='bekliyor'))Ç.push(el('div',{className:'anD_'},el('b',{textContent:d?'Anın gönderildi, onay bekliyor':'Anına bakılıyor…'}),el('p',{textContent:b.m}),b.ad?el('small',{textContent:b.ad}):null,el('button',{type:'button',className:'mzk',textContent:'Geri çek',onclick:async e=>{e.target.disabled=true;if(await geriÇek()){sakla({m:b.m,ad:b.ad});çiz()}else e.target.disabled=false}})));
 else{if(b&&d=='duvarda')Ç.push(el('p',{className:'anD_ iyi tek',textContent:'Anın duvarda. Bir tane daha yazabilirsin.'}));if(b&&d=='yok')Ç.push(el('p',{className:'anD_ tek',textContent:'Son yazdığın anı duvara alınmadı. Yeni bir anı yazabilirsin.'}));if(d=='duvarda'||d=='yok')unut();Ç.push(form())}
 const l=[...L_,...eski];if(l.length){Ç.push(el('h3',{textContent:'Duvardaki anılar'}),el('ul',{},...l.slice(0,açık).map(kart)));if(l.length>açık||n_>0)Ç.push(el('button',{type:'button',className:'mzk',textContent:'Daha eski anılar',onclick:async e=>{e.target.disabled=true;açık+=30;if(l.length<açık&&n_>0){try{eski.push(...await eskiSayfa(n_));n_--}catch{}}çiz()}}))}
 if(YEREL)Ç.push(el('button',{type:'button',className:'mzk anT',onclick:onayAç},el('b',{textContent:'Onay panelini dene'}),el('small',{textContent:'Yalnız taslakta. Gerçekte senin şifreli panelinde olacak'})));kap.replaceChildren(...Ç)}
async function onayAç(){panel=true;if(!$('anpS'))document.head.append(Object.assign(document.createElement('link'),{id:'anpS',rel:'stylesheet',href:new URL('anipanel.css',import.meta.url)}));kap.closest('.kay').scrollTop=0;const{aniPaneli}=await import('./anipanel.js'),k=el('div');kap.replaceChildren(el('button',{type:'button',className:'mzk',textContent:'Duvara dön',onclick:()=>{panel=false;aniAç(kap)}}),k);await aniPaneli(k,denemeP,{değişti:()=>yükle(true)}).oku()}
/* düğmeye dokununca çağrılır: yazı kutusu aynı dokunuşta seçilir ki telefonun klavyesi açılsın */
export function aniAç(k){kap=k;panel=false;açık=30;eski=[];çiz();if(!benim())$('anM').focus({preventScroll:true});yükle(true).then(async y=>{n_=y?.n||0;const d=benim()?await durum().catch(()=>'bekliyor'):null;if(kap.offsetParent&&!panel&&!(document.activeElement&&/^(anM|anA)$/.test(document.activeElement.id)))çiz(d);else if(kap.offsetParent&&!panel&&!kap.querySelector('ul')&&L_.length){/* yazarken kutu bozulmasın: yalnız liste eklenir */kap.querySelector('#anF')?.after(el('h3',{textContent:'Duvardaki anılar'}),el('ul',{},...L_.slice(0,açık).map(kart)))}})}
