import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],Q=new URLSearchParams(location.search);
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),C=h=>new THREE.Color(h),{sin,cos,PI,hypot,atan2,min,max,abs,random,floor}=Math;
const clamp=(x,a,b)=>min(max(x,a),b),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},wrap=a=>atan2(sin(a),cos(a));
let sd=7;const R=(a=1,b)=>{sd=(sd*16807)%2147483647;const x=sd/2147483647;return b===undefined?x*a:a+x*(b-a);};
const hsh=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s);};
const vn=(x,y)=>{const i=floor(x),j=floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(hsh(i,j,1),hsh(i+1,j,1),u),mix(hsh(i,j+1,1),hsh(i+1,j+1,1),u),v);};

/* ---- renderer ---- */
const cv=$('#c');let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){document.body.classList.add('plain');$('nav').style.display='none';throw e;}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.toneMapping=THREE.NoToneMapping;
const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,90);
const grad=new THREE.DataTexture(new Uint8Array([105,105,105,255,172,172,172,255,226,226,226,255,255,255,255,255]),4,1);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;
const mats={};const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshToonMaterial({color:c,gradientMap:grad,...o}));};
const VC=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad}),VC2=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad,side:THREE.DoubleSide});
const sun=new THREE.DirectionalLight('#fff1d6',2.5);sun.position.set(-8,15,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:45});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=3;
const hemi=new THREE.HemisphereLight('#e2f6ff','#7d9a6a',1.45),lamp=new THREE.PointLight('#ffb050',0,9,1.6),kL=new THREE.PointLight('#ffd9a8',0,7,1.3),tvL=new THREE.PointLight('#7fd4ff',0,6,1.8);kL.position.set(-3.2,3,3.2);const L1=new THREE.PointLight("#ffa54f",6,8,1.3),L2=new THREE.PointLight("#ffa54f",6,8,1.3);L1.position.set(-2.7,2.5,-.3);L2.position.set(3.4,2.7,-.6);scene.add(sun,hemi,lamp,tvL,kL,L1,L2);
const world=new THREE.Group();scene.add(world);
const add=(g,m,x=0,y=0,z=0,p=world,sh=true)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p.add(o);return o;};
const flat=g=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();return g;};
const box=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,2,min(r,w/2.01,h/2.01,d/2.01));

const HT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(.6,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
function halo(c,s,o){const h=new THREE.Sprite(new THREE.SpriteMaterial({map:HT,color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending}));h.scale.set(s,s,1);h.renderOrder=6;return h;}
/* ---- land ---- */
const pf=a=>1+.09*sin(2*a+.6)+.06*sin(3*a+2),lf=a=>1+.05*sin(3*a+.4)+.04*sin(5*a+1)+.02*sin(9*a);
const pondP=(a,u=1)=>[cos(a)*4.9*pf(a)*u,.7+sin(a)*3.45*pf(a)*u],landP=(a,u=1)=>[cos(a)*8.7*lf(a)*u,.35+sin(a)*6.7*lf(a)*u];
const pr=(x,z)=>{const a=atan2((z-.7)/3.45,x/4.9);return hypot((z-.7)/3.45,x/4.9)/pf(a);};
const ground=(x,z)=>.10+.22*(vn(x*.45+9,z*.45)-.4);
{const A=120,cols=[],pos=[],rows=[];const top=u=>a=>{let x,z,y;if(u<=1){[x,z]=pondP(a,u);y=mix(-1.5,-.28,sm(.25,1.02,u))-.08*vn(x*2,z*2);}else{const t=u-1,p=pondP(a),l=landP(a);x=mix(p[0],l[0],t);z=mix(p[1],l[1],t);y=mix(-.12,ground(x,z),sm(0,.10,t))-.10*sm(.93,1,t);}return[x,y,z];};
 const us=[0,.2,.4,.6,.78,.9,1,1.035,1.08,1.2,1.35,1.5,1.66,1.82,.95+1,2];for(const u of us)rows.push([...Array(A)].map((_,i)=>top(u)(i/A*2*PI)));
 const nt=rows.length;for(const[u,y]of[[.985,-.55],[.94,-1.15],[.80,-2.1],[.60,-3.1],[.36,-4.1],[.13,-5.0],[0,-5.3]])rows.push([...Array(A)].map((_,i)=>{const a=floor(i/3)*3/A*2*PI*1+ (i%3)/A*2*PI,j=1+.16*(hsh(floor(i/4),y,3)-.5)*(y<-.6?1:.15),l=landP(a,u*j);return[l[0],y+.35*(hsh(floor(i/3),y,8)-.5)*(y<-.8?1:0),l[1]];}));
 const push=(p,c)=>{pos.push(...p);cols.push(c.r,c.g,c.b);};
 const G1=C('#7dbb4e'),G2=C('#5fa348'),G3=C('#93c957'),S1=C('#c9b68a'),S2=C('#8aa38a'),D1=C('#8a5f3f'),D2=C('#6f4a34'),D3=C('#7c7687'),D4=C('#5b566a');
 for(let r=0;r<rows.length-1;r++)for(let i=0;i<A;i++){const j=(i+1)%A,q=[rows[r][i],rows[r][j],rows[r+1][i],rows[r+1][j]];
  for(const t of[[0,1,2],[1,3,2]]){const p=t.map(k=>q[k]),cx=(p[0][0]+p[1][0]+p[2][0])/3,cz=(p[0][2]+p[1][2]+p[2][2])/3,cy=(p[0][1]+p[1][1]+p[2][1])/3;let c;
   if(r<nt-1){const u=us[r];c=u<.88?C('#8fc7ae').lerp(C('#1f8f9c'),sm(.85,.25,u)):u<1.03?S1.clone():(vn(cx*.7,cz*.7+4)>.56?G3:vn(cx*.9+7,cz*.9)>.5?G1:G2).clone();c.offsetHSL(0,0,(hsh(cx,cz,1)-.5)*.035);}
   else{c=(cy>-.75?G2:cy>-1.6?D1:cy>-2.4?D2:hsh(cx,cy,cz)>.5?D3:D4).clone();c.offsetHSL(0,0,(hsh(cx,cy,cz)-.5)*.06);}
   p.forEach(v=>push(v,c));}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 add(g,VC);}
function rock(x,y,z,s,sy=.75,moss=.35,tone='#8d929b',det=1){let g=new THREE.IcosahedronGeometry(1,det);const p=g.attributes.position,k=R(99);for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),f=.80+.34*hsh(Math.round(a*50)+k,Math.round(b*50),Math.round(c*50));p.setXYZ(i,a*f*s,clamp(b*f,-.8,.78)*s*sy,c*f*s);}
 g=flat(g);const n=g.attributes.normal,col=[],c0=C(tone),mo=C('#6fae49');for(let i=0;i<n.count;i++){const f=floor(i/3);const c=(n.getY(i)>1-moss?mo:c0).clone();c.offsetHSL(0,0,(hsh(f,k,2)-.5)*.07);col.push(c.r,c.g,c.b);}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const o=add(g,VC,x,y,z);o.rotation.y=R(6.28);return o;}
const SEAT=PI*1.06,tones=['#8d929b','#a09a92','#7b8390','#969aa0'];
for(let i=0;i<46;i++){const a=i/46*2*PI+R(-.05,.05),d=abs(wrap(a-SEAT)),back=abs(wrap(a+PI/2));if(d<.24||back<.27)continue;const s=R(.24,.56)*(back<.9?1.25:1),[x,z]=pondP(a,1.03+s*.11);rock(x,-.12+s*.18,z,s,R(.62,.85),R()<.6?.32:0,tones[i%4]);if(R()<.4){const[b,c]=pondP(a+.06,.93);rock(b,-.36,c,R(.14,.24),.7,0,tones[(i+1)%4]);}}
// the cliff and its spring
[[-1.55,.7,-3.9,1.45,1.0],[1.35,.6,-3.95,1.4,1.0],[-.1,.8,-4.5,1.6,1.15],[-1.45,1.9,-4.4,1.15,.9],[1.25,1.75,-4.5,1.15,.9],[-.1,2.1,-4.85,1.25,.95],[-2.7,.35,-3.6,.95,.9],[2.55,.3,-3.6,.95,.8],[-1.05,2.75,-4.55,.62,.8],[1.0,2.7,-4.5,.66,.8],[.05,2.95,-5.3,.8,.8],[-3.5,.2,-3.0,.6,.8],[3.3,.2,-3.1,.6,.8],[-.75,.0,-2.75,.42,.8],[.72,.0,-2.72,.45,.8]].forEach((r,i)=>rock(...r,i%5==2?.12:.36,tones[i%3],r[3]>1?2:1));

/* ---- water ---- */
const noiseG=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}vec2 h2(vec2 p){return vec2(h(p),h(p+7.7));}
float vor(vec2 p,float t){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g);o=.5+.42*sin(t+6.283*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else b=min(b,d);}return b-a;}
float vno(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const rip=[...Array(16)].map(()=>new THREE.Vector4(0,0,-99,1));let ripI=0;const ripple=(x,z,s=1)=>{rip[ripI++%16].set(x,z,now,s);};
const WU={t:{value:0},rp:{value:rip},c0:{value:C('#2f9fae')},c1:{value:C('#6fd6cf')},fo:{value:C('#ffffff')},night:{value:0}};
const WY=-.24;{const g=new THREE.CircleGeometry(1,96),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=hypot(x,y),[a,b]=pondP(atan2(y,x),r*1.03);p.setXYZ(i,a,0,b);}const id=g.index.array;for(let i=0;i<id.length;i+=3){const t=id[i];id[i]=id[i+1];id[i+1]=t;}
 const m=new THREE.ShaderMaterial({uniforms:WU,transparent:true,depthWrite:false,vertexShader:`varying vec2 w;uniform float t;void main(){w=position.xz;vec3 p=position;p.y+=.018*sin(p.x*1.7+t*1.3)+.014*sin(p.z*2.1-t);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:noiseG+`varying vec2 w;uniform float t,night;uniform vec4 rp[16];uniform vec3 c0,c1,fo;
 float pr(vec2 p){vec2 q=(p-vec2(0,.7))/vec2(4.9,3.45);float a=atan(q.y,q.x);return length(q)/(1.+.09*sin(2.*a+.6)+.06*sin(3.*a+2.));}
 void main(){float r=pr(w),ring=0.;vec2 d=vec2(0);for(int i=0;i<16;i++){float e=t-rp[i].z;if(e<0.||e>2.6)continue;vec2 q=w-rp[i].xy;float l=length(q),R=.12+e*1.15,k=(1.-e/2.6)*rp[i].w;float b=smoothstep(.075*k+.012,.02,abs(l-R))+.7*smoothstep(.05*k+.01,.01,abs(l-R*.62));ring=max(ring,b*step(.12,k));d+=normalize(q+.001)*b*.05;}
  float c=vor(w*1.05+d+.1*sin(w.yx*2.+t*.6),t*.55),v2=vor(w*.62+3.,t*.32);
  vec3 col=mix(c0,c1,smoothstep(.45,1.02,r)*.75+.25*step(.42,v2));float al=mix(.25,.16,smoothstep(.5,1.,r));
  float lines=smoothstep(.055,.03,c);col=mix(col,fo,lines*.42);al=mix(al,.75,lines*.26);
  float fall=length((w-vec2(-.02,-2.2))*vec2(.8,1.15));float fz=.55+.22*vno(w*4.+vec2(0.,-t*2.2))+.10*sin(t*3.);
  float foam=step(1.-.026-.018*sin(atan(w.y-.7,w.x)*9.+t*1.1),r);foam=max(foam,step(fall,fz));foam=max(foam,smoothstep(.05,.02,abs(fall-(.8+fract(t*.45)*1.1)))*step(fract(t*.45),.72)*.8);foam=max(foam,ring);
  col=mix(col,fo,foam*.9);al=max(al,foam*.92);gl_FragColor=vec4(col,al);
  #include <colorspace_fragment>
 }`});const o=add(g,m,0,WY,0,world,false);o.renderOrder=5;o.name='water';}
{const pts=[[3.02,-4.35],[3.0,-3.75],[2.92,-3.25],[2.6,-2.86],[2.0,-2.66],[1.0,-2.52],[.2,-2.42],[-.26,-2.36]],g=new THREE.PlaneGeometry(1,1,8,pts.length-1),p=g.attributes.position;for(let j=0;j<pts.length;j++)for(let i=0;i<=8;i++){const u=i/8*2-1,w=.52+.13*j/7;p.setXYZ(j*9+i,u*w-.02,pts[j][0]-.10*u*u,pts[j][1]-.16*u*u);}
 const m=new THREE.ShaderMaterial({uniforms:WU,side:THREE.DoubleSide,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:noiseG+`varying vec2 u;uniform float t;uniform vec3 c0,c1,fo;void main(){float n=vno(vec2(u.x*9.,u.y*3.2+t*2.6)),m=vno(vec2(u.x*17.+4.,u.y*2.2+t*3.6));vec3 c=mix(c0,c1,step(.42,n));c=mix(c,fo,step(.62,m)*.85);c=mix(c,fo,step(.90-.10*n,abs(u.x*2.-1.))*.9);c=mix(c,fo,step(u.y,.07+.09*n));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});add(g,m,0,0,0,world,false);}
const mist=[...Array(9)].map((_,i)=>{const o=add(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8}),0,0,0,world,false);o.userData.s=i/9;return o;});

/* ---- plants ---- */
const M4=new THREE.Matrix4(),QT=new THREE.Quaternion(),EU=new THREE.Euler();
function inst(g,m,list,sh=true){const o=new THREE.InstancedMesh(g,m,list.length);list.forEach((l,i)=>{EU.set(l.rx||0,l.ry||0,l.rz||0);M4.compose(V(l.x,l.y,l.z),QT.setFromEuler(EU),V(l.s,l.sy||l.s,l.sz||l.s));o.setMatrixAt(i,M4);if(l.c)o.setColorAt(i,C(l.c));});o.castShadow=sh;o.receiveShadow=true;world.add(o);return o;}
const free=(x,z)=>pr(x,z)>1.16&&!(abs(x)<3.3&&z<-2.4);const spots=(n,lo=.05,hi=.95)=>{const o=[];let g=0;while(o.length<n&&g++<9999){const a=R(2*PI),t=R(lo,hi),p=pondP(a,1.1),l=landP(a,.97),x=mix(p[0],l[0],t),z=mix(p[1],l[1],t);if(free(x,z))o.push([x,ground(x,z),z]);}return o;};
{const blade=new THREE.ConeGeometry(.05,.5,4);blade.translate(0,.25,0);const L=[];for(const[x,y,z]of spots(120,0,1)){const c=['#4f9440','#6bb04a','#88c152'][floor(R(3))];for(let i=0;i<5;i++)L.push({x:x+R(-.13,.13),y:y-.04,z:z+R(-.13,.13),s:R(.6,1.15),rx:R(-.4,.4),rz:R(-.4,.4),c});}inst(blade,M('#ffffff'),L);
 const reed=new THREE.ConeGeometry(.06,1.5,4);reed.translate(0,.75,0);const K=[];for(const a of[.25,.42,2.45,2.62,3.9,5.75])for(let i=0;i<8;i++){const[x,z]=pondP(a+R(-.09,.09),R(.96,1.06));K.push({x,y:-.35,z,s:R(.6,1.1),rx:R(-.25,.25),rz:R(-.25,.25),c:R()<.5?'#5aa04a':'#7cb853'});}inst(reed,M('#ffffff'),K);
 const petal=new THREE.IcosahedronGeometry(.075,0),F=[];for(const[x,y,z]of spots(26,.1,1))F.push({x,y:y+.12,z,s:R(.7,1.2),c:['#fff4d8','#ffd166','#f7a8c4'][floor(R(3))]});inst(petal,M('#ffffff'),F);}
const sway=[];
function hydrangea(x,z,s,n=5){const g=new THREE.Group(),y=ground(x,z);g.position.set(x,y,z);world.add(g);sway.push([g,R(6),.02]);for(let i=0;i<n;i++){const a=i/n*6.28+R(.6),r=i?s*.55:0,X=cos(a)*r,Z=sin(a)*r,Y=s*(i?R(.45,.7):.85);const l=add(flat(new THREE.IcosahedronGeometry(s*.5,1)),M('#3f8a45'),X*.8,Y-s*.3,Z*.8,g);l.scale.y=.7;
  const col=['#d9367e','#c22a72','#e85a9b','#9c4fc4'][floor(R(4))],hd=add(flat(new THREE.IcosahedronGeometry(s*R(.30,.40),1)),M(col),X,Y,Z,g);for(let k=0;k<7;k++){const b=R(6.28),e=R(.2,1.3),q=s*.34;add(new THREE.IcosahedronGeometry(s*.085,0),M(k%2?'#ff9cc8':'#f06aa8'),cos(b)*sin(e)*q,cos(e)*q,sin(b)*sin(e)*q,hd,false);}}}
[[-6.9,.9,.72],[-6.3,-1.2,.66],[-7.4,-.3,.55],[4.4,4.35,.62],[7.3,.2,.60],[-3.25,4.5,.5],[4.2,-3.4,.6],[6.2,-3.1,.58]].forEach(a=>hydrangea(...a));
function bamboo(x,z,h,n){for(let i=0;i<n;i++){const g=new THREE.Group(),X=x+R(-.65,.65),Z=z+R(-.45,.45),H=h*R(.72,1.1);g.position.set(X,ground(X,Z)-.05,Z);g.rotation.set(R(-.06,.06),R(6.28),R(-.08,.08));world.add(g);sway.push([g,R(6),.022]);const seg=floor(H/.55);for(let j=0;j<seg;j++){add(new THREE.CylinderGeometry(.068,.075,.52,6),M(j%2?'#7fb74c':'#8fc458'),0,j*.55+.26,0,g);add(new THREE.CylinderGeometry(.09,.09,.045,6),M('#5d9140'),0,j*.55+.54,0,g,false);
  if(j>seg*.42)for(let k=0;k<3;k++){const l=add(new THREE.ConeGeometry(.085,.72,4),M(k%2?'#4f9a45':'#69b04c'),0,j*.55+.5,0,g);l.scale.z=.3;l.geometry.translate(0,.40,0);l.rotation.set(0,R(6.28),R(1.0,1.9),'YXZ');}}}}
bamboo(4.7,-4.2,4.9,6);bamboo(6.6,-1.7,3.9,4);bamboo(-3.9,-4.6,4.5,5);
function pine(x,z,s){const g=new THREE.Group();g.position.set(x,ground(x,z)-.1,z);g.scale.setScalar(s);world.add(g);sway.push([g,R(6),.012]);let p=V(0,0,0);[[.28,.8,.1],[.55,.8,-.05],[.35,.75,-.15],[-.05,.7,0]].forEach(([a,b,c],i)=>{const q=p.clone().add(V(a,b,c)),d=q.clone().sub(p),o=add(new THREE.CylinderGeometry(.17-.03*i,.21-.03*i,d.length()+.12,7),M('#7a5140'),0,0,0,g);o.position.copy(p).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());p=q;});
 [[1.1,3.15,-.1,1.0],[.2,2.6,.35,.8],[1.95,2.45,.1,.78],[.55,1.75,-.5,.62],[1.1,3.65,-.2,.62]].forEach(([a,b,c,r],i)=>{const o=add(flat(jit(new THREE.IcosahedronGeometry(r,2),.16)),M(i%2?'#3f8757':'#4b9a5e'),a,b,c,g);o.scale.y=.46;const t=add(flat(jit(new THREE.IcosahedronGeometry(r*.72,1),.16)),M('#68b36b'),a-.05,b+r*.24,c-.03,g);t.scale.y=.42;});}
function jit(g,k){const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),f=1+k*(hsh(Math.round(a*40),Math.round(b*40),Math.round(c*40))-.5)*2;p.setXYZ(i,a*f,b*f,c*f);}return g;}
pine(-6.6,-2.7,1.22);
const pads=[];[[2.9,2.2,.52],[3.5,1.5,.38],[2.3,2.75,.3],[-2.9,2.4,.44],[-3.4,1.75,.3],[3.3,-.9,.42],[-2.5,-1.1,.34]].forEach(([x,z,r],i)=>{const g=new THREE.Group();g.position.set(x,WY+.04,z);g.rotation.y=R(6.28);world.add(g);pads.push([g,R(6)]);const p=add(new THREE.CylinderGeometry(r,r*.92,.05,18,1,false,.25,5.75),M(i%2?'#57a552':'#6bb558'),0,0,0,g);
 if(i%3===0)for(let k=0;k<2;k++)for(let j=0;j<7-k*2;j++){const o=add(new THREE.ConeGeometry(.075,.3,4),M(k?'#fff0f5':'#f590b8'),0,.06,0,g);o.scale.z=.45;o.geometry.translate(0,.14,0);o.rotation.set(0,j/(7-k*2)*6.28+k*.4,-(k?.35:.85),'YXZ');}});

/* ---- digital Kevin ---- */
const kev=new THREE.Group(),K={};{const sp=pondP(SEAT,1.10);kev.position.set(sp[0]-.05,.50,sp[1]);kev.rotation.y=.86;kev.scale.setScalar(1.16);world.add(kev);
 const s=rock(sp[0]-.12,.12,sp[1]-.05,.92,.56,.0,'#a3a5a8',2);const f=pondP(SEAT-.02,.86);rock(f[0]+.1,-.42,f[1]+.35,.62,.55,0,'#8d929b');
 const skin=M('#f0bd94'),tee=M('#ffffff'),jean=M('#3f6ea8'),jd=M('#335c90'),hair=M('#1d1b22'),shoe=M('#c9d0d8');
 const limb=(a,b,r1,r2,m,p)=>{const d=b.clone().sub(a),o=add(new THREE.CylinderGeometry(r2,r1,d.length(),10),m,0,0,0,p);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());add(new THREE.SphereGeometry(r1,10,8),m,a.x,a.y,a.z,p);add(new THREE.SphereGeometry(r2,10,8),m,b.x,b.y,b.z,p);return o;};
 add(box(.66,.34,.48,.15),jean,0,.17,-.02,kev);
 K.legs=[1,-1].map(q=>{const h=new THREE.Group();h.position.set(q*.19,.20,.08);kev.add(h);limb(V(0,0,0),V(q*.07,.05,.56),.18,.18,jean,h);const kn=new THREE.Group();kn.position.set(q*.07,.05,.56);h.add(kn);limb(V(0,0,0),V(0,-.56,.08),.175,.215,jean,kn);add(new THREE.CylinderGeometry(.222,.222,.06,10),jd,0,-.62,.085,kn);const sh=add(box(.23,.17,.44,.08),shoe,0,-.74,.18,kn);add(box(.25,.06,.47,.03),M('#ffffff'),0,-.83,.18,kn);add(box(.24,.045,.12,.02),M('#8f9aa6'),0,-.70,.22,kn);return kn;});
 const body=K.body=new THREE.Group();body.position.set(0,.26,-.03);kev.add(body);
 const t=add(new THREE.CylinderGeometry(.29,.40,.74,14),tee,0,.38,0,body);t.scale.z=.74;const sh=add(new THREE.SphereGeometry(.30,14,10),tee,0,.72,0,body);sh.scale.set(1.12,.48,.80);
 add(box(.27,.07,.02,.01),M('#2f7fd0'),0,.60,.262,body,false).rotation.x=-.12;add(box(.20,.04,.02,.01),M('#2f7fd0'),0,.52,.272,body,false).rotation.x=-.12;
 add(new THREE.TorusGeometry(.125,.013,6,18),M('#dfe6ee'),0,.80,.06,body,false).rotation.x=1.15;
 add(new THREE.CylinderGeometry(.095,.11,.2,10),skin,0,.86,0,body);
 const arm=q=>{const a=new THREE.Group();a.position.set(q*.335,.70,0);body.add(a);limb(V(0,0,0),V(q*.09,-.27,.03),.145,.17,tee,a);const e=new THREE.Group();e.position.set(q*.10,-.31,.04);a.add(e);const fo=limb(V(0,0,0),V(0,-.30,.0),.078,.07,skin,e);add(new THREE.SphereGeometry(.10,10,8),skin,0,-.36,0,e);return{a,e};};
 K.r=arm(-1);K.l=arm(1);
 const H=K.head=new THREE.Group();H.position.set(0,.95,.02);body.add(H);
 const hd=add(new THREE.SphereGeometry(.41,20,16),skin,0,.36,0,H);hd.scale.set(.96,1.0,.93);[1,-1].forEach(q=>add(new THREE.SphereGeometry(.085,8,8),skin,q*.395,.32,-.01,H));
 add(new THREE.SphereGeometry(.035,8,8),M('#e2a67c'),0,.29,.385,H,false);
 const mo=add(new THREE.TorusGeometry(.075,.014,6,12,PI),M('#7a3b34'),0,.205,.352,H,false);mo.rotation.z=PI;mo.rotation.x=.25;
 // sunglasses
 [1,-1].forEach(q=>{const g=add(box(.25,.15,.05,.045),M('#15151b'),q*.155,.385,.365,H,false);g.rotation.y=q*.22;const s=add(box(.07,.022,.012,.005),new THREE.MeshBasicMaterial({color:'#a8d8ff'}),q*.155-.04,.415,.396,H,false);s.rotation.set(0,q*.22,.5);const w=add(box(.03,.035,.36,.01),M('#15151b'),q*.375,.395,.19,H,false);w.rotation.y=q*-.10;});add(box(.08,.03,.04,.01),M('#15151b'),0,.40,.392,H,false);
 // hair: a cap, back, and a middle-parted fringe
 const cap=add(new THREE.SphereGeometry(.455,20,12,0,6.283,0,1.42),hair,0,.40,-.035,H);cap.scale.set(1,1.02,1);const bk=add(new THREE.SphereGeometry(.44,16,12),hair,0,.34,-.10,H);bk.scale.set(1,.92,.86);
 [[.30,.56,.27,-.55,.19],[-.30,.56,.27,.55,.19],[.17,.625,.345,-.75,.17],[-.13,.63,.35,.62,.18],[.03,.69,.325,-.95,.16],[.40,.44,.12,-.18,.17],[-.40,.44,.12,.18,.17]].forEach(([x,y,z,r,s])=>{const o=add(new THREE.SphereGeometry(s,10,8),hair,x,y,z,H);o.scale.set(.62,1.05,.42);o.rotation.z=r;});}

/* ---- things to poke ---- */
const pick=[];const tagObj=(o,id)=>{o.traverse(c=>{if(c.isMesh){c.userData.id=id;pick.push(c);}});return o;};
const grp=(x,z,ry,s=1,dy=0)=>{const g=new THREE.Group();g.position.set(x,ground(x,z)+dy,z);g.rotation.y=ry;g.scale.setScalar(s);world.add(g);return g;};
tagObj(kev,'about');
// desk stump with laptop
const lap=grp(-5.0,3.75,.42,1.12);{add(new THREE.CylinderGeometry(.56,.66,.62,9),M('#9a6b48'),0,.28,0,lap);add(new THREE.CylinderGeometry(.55,.55,.04,9),M('#e0b985'),0,.60,0,lap);add(box(.92,.05,.60,.02),M('#c8ced6'),0,.65,.02,lap);add(box(.74,.012,.28,.005),M('#454b57'),0,.681,-.06,lap,false);const s=new THREE.Group();s.position.set(0,.67,-.27);s.rotation.x=-.32;lap.add(s);add(box(.92,.62,.04,.02),M('#c8ced6'),0,.32,0,s);
 const c=document.createElement('canvas');c.width=96;c.height=64;const x=c.getContext('2d'),tx=new THREE.CanvasTexture(c);tx.magFilter=THREE.NearestFilter;tx.colorSpace=THREE.SRGBColorSpace;K.code=()=>{x.fillStyle='#142031';x.fillRect(0,0,96,64);sd=5;const n=floor(now*3)%9;for(let i=0;i<8;i++){let p=6+floor(R(3))*7;for(let j=0;j<3;j++){const w=6+R(20);x.fillStyle=['#ff8a5c','#7fe0c3','#ffd166','#8ab6ff'][floor(R(4))];if(i<n)x.fillRect(p,6+i*7,w,3);p+=w+4;}}tx.needsUpdate=true;};
 K.scr=add(new THREE.PlaneGeometry(.84,.54),new THREE.MeshBasicMaterial({map:tx}),0,.32,.024,s,false);
 {const I=new THREE.InstancedMesh(box(.05,.016,.05,.004),M('#767f92'),49),m=new THREE.Matrix4();let n=0;for(let z=0;z<4;z++)for(let x=0;x<12;x++)I.setMatrixAt(n++,m.makeTranslation(-.325+x*.0591,.692,-.165+z*.062));I.setMatrixAt(n,m.makeScale(5,1,.55).setPosition(0,.692,.064));lap.add(I);const pad=add(box(.24,.008,.11,.003),M('#aeb5c0'),0,.676,.155,lap,false);}
 const mug=add(new THREE.CylinderGeometry(.09,.08,.17,10),M('#e2552e'),.52,.74,.32,lap);mug.position.set(.42,.70,.34);}tagObj(lap,'experience');
// TV
const ALT=.86,ALS=.98,alb=grp(-6.72,2.1,.2,ALS);{rock(-6.77,ground(-6.72,1.7)+.16,1.58,.50,.9,.3);const b=new THREE.Group();b.rotation.x=-ALT;b.position.set(0,.10,.28);alb.add(b);add(box(1.54,1.04,.05,.02),M('#b8453a'),0,.50,-.03,b);add(box(.05,1.04,.07,.02),M('#8f332c'),0,.50,-.03,b);for(const q of[-1,1])add(box(.72,.96,.05,.012),M('#3d3163'),q*.361,.50,.005,b);
 const c=document.createElement('canvas');c.width=432;c.height=288;const x=c.getContext('2d');x.fillStyle='#332a57';x.fillRect(0,0,432,288);x.fillStyle='#241d42';x.fillRect(213,0,6,288);const P=(X,Y,w,h,f,a=0)=>{x.save();x.translate(X+w/2,Y+h/2);x.rotate(a);x.fillStyle='#fff';x.fillRect(-w/2,-h/2,w,h);x.fillStyle=f;x.fillRect(-w/2+4,-h/2+4,w-8,h-14);x.restore();};x.fillStyle='#fff';x.fillRect(18,18,70,12);x.fillStyle='#a79cd0';x.fillRect(18,40,170,4);x.fillRect(18,50,150,4);P(22,64,168,104,'#e7a23a',-.02);P(24,184,78,76,'#5d8a4a',.04);P(112,184,78,76,'#c8633c',-.04);x.fillStyle='#a79cd0';x.fillRect(236,24,160,4);x.fillRect(236,34,130,4);P(234,50,54,78,'#8a5a3c',-.04);P(296,50,54,78,'#2f5f9e',.03);P(358,50,54,78,'#8a93b0',-.02);P(236,146,92,70,'#2b2360',.02);x.fillStyle='#ffd166';x.fillRect(342,156,60,8);x.fillStyle='#a79cd0';for(let i=0;i<3;i++)x.fillRect(342,172+i*10,66-i*8,4);for(let i=0;i<3;i++)x.fillRect(236,234+i*10,170-i*20,4);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;K.alb=add(new THREE.PlaneGeometry(1.44,.96),new THREE.MeshBasicMaterial({map:t}),0,.50,.033,b,false);}tagObj(alb,'about');
const tv=grp(5.75,-.55,-.50,1.12,.34);{rock(5.75,.12,-.6,.82,.45,.0,'#969aa0',2);add(box(1.45,1.08,.80,.12),M('#c8633c'),0,.72,0,tv);add(box(1.10,.84,.06,.08),M('#2a2430'),-.13,.73,.39,tv);[[.56,.98],[.56,.78]].forEach(([a,b])=>add(new THREE.CylinderGeometry(.065,.065,.07,10),M('#f3dcae'),a,b,.42,tv).rotation.x=PI/2);for(let i=0;i<3;i++)add(box(.2,.025,.02,.005),M('#8a3f25'),.56,.56-i*.07,.405,tv,false);
 [[-.5,.12],[.5,.12]].forEach(([a,b])=>add(new THREE.CylinderGeometry(.05,.035,.26,6),M('#6b4432'),a,b,0,tv));[.5,-.5].forEach(q=>{const o=add(new THREE.CylinderGeometry(.018,.018,.72,5),M('#cfd6dd'),q*.32,1.56,0,tv);o.rotation.z=-q*1.0;add(new THREE.SphereGeometry(.045,8,6),M('#cfd6dd'),q*.62,1.86,0,tv);});}
const tc=document.createElement('canvas');tc.width=96;tc.height=72;const tx=tc.getContext('2d'),tt=new THREE.CanvasTexture(tc);tt.magFilter=THREE.NearestFilter;tt.colorSpace=THREE.SRGBColorSpace;add(new THREE.PlaneGeometry(.98,.72),new THREE.MeshBasicMaterial({map:tt}),-.13,.73,.426,tv,false);tagObj(tv,'tv');
let ch=0,chT=-9;
function drawTV(){const x=tx,t=now;if(ch&&t-chT<.28){for(let j=0;j<36;j++)for(let i=0;i<48;i++){const v=70+random()*110|0;x.fillStyle=`rgb(${v},${v},${v+10})`;x.fillRect(i*2,j*2,2,2);}}
 else if(ch)FILM[ch-1][1](t);
 else{x.save();x.scale(1.5,1.5);x.fillStyle='#241a3d';x.fillRect(0,0,64,48);x.fillStyle='#ffd166';const s=(t*12)%64;for(let i=0;i<9;i++){x.fillRect((i*8-s%8),2,4,4);x.fillRect((i*8-s%8),42,4,4);}x.fillStyle='#fff4d8';x.beginPath();x.arc(32,24,13,0,7);x.fill();x.fillStyle='#241a3d';x.font='bold 18px monospace';x.textAlign='center';x.fillText(3-floor(t%3),32,30);x.restore();}tt.needsUpdate=true;}
// mailbox
const mail=grp(6.45,2.65,-.34,1.1);{add(box(.13,1.15,.13,.02),M('#8a5f3f'),0,.52,0,mail);const b=add(box(.56,.40,.86,.16),M('#3f7fd0'),0,1.25,0,mail);add(box(.43,.29,.02,.11),new THREE.MeshBasicMaterial({color:'#101a3a'}),0,1.24,.425,mail,false);const dr=K.door=new THREE.Group();dr.position.set(0,1.085,.437);mail.add(dr);add(box(.47,.33,.03,.12),M('#2f62a8'),0,.158,0,dr);add(box(.13,.035,.03,.01),M('#e8eef5'),0,.25,.025,dr);
 {const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');for(let i=-12;i<26;i++){x.fillStyle=['#e2442e','#f5f7ff','#3f6fd8','#f5f7ff'][((i%4)+4)%4];x.beginPath();x.moveTo(i*20,0);x.lineTo(i*20+20,0);x.lineTo(i*20+220,200);x.lineTo(i*20+200,200);x.fill();}x.fillStyle='#f5f7ff';x.fillRect(6,6,288,188);x.fillStyle='#1a2149';x.fillRect(22,24,60,9);x.fillRect(149,24,1.5,150);x.fillStyle='#9aa5cc';for(const y of[46,58,90,104,118])x.fillRect(22,y,100,3);for(const y of[104,126,148])x.fillRect(166,y,112,3);x.fillStyle='#3f93b5';x.fillRect(236,20,40,32);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;K.card=new THREE.Group();mail.add(K.card);K.cardP=add(new THREE.PlaneGeometry(1.5,1),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}),0,0,0,K.card,false);K.card.visible=false;}const f=K.flag=new THREE.Group();f.position.set(.31,1.22,-.05);mail.add(f);add(box(.03,.38,.05,.01),M('#e2442e'),0,.17,0,f);add(box(.03,.14,.20,.01),M('#e2442e'),0,.32,.08,f);const l=add(box(.36,.25,.02,.01),M('#fffaf0'),.02,1.52,.12,mail);l.rotation.x=-.2;l.rotation.z=.12;}tagObj(mail,'contact');
// a rolled-up scroll on the grass
const scr=grp(.75,5.12,-.16,1.15);{const cy=(r,l,c,x,y,z)=>{const o=add(new THREE.CylinderGeometry(r,r,l,12),M(c),x,y,z,scr);o.rotation.z=PI/2;return o;};cy(.15,.98,'#f1f4ec',0,.17,0);cy(.158,.14,'#1c6a78',-.43,.17,0);cy(.158,.14,'#1c6a78',.43,.17,0);cy(.06,1.2,'#5a3324',0,.17,0);cy(.085,.09,'#d8402a',-.62,.17,0);cy(.085,.09,'#d8402a',.62,.17,0);cy(.166,.05,'#d8402a',0,.17,0);const f=add(box(.98,.02,.42,.005),M('#f1f4ec'),0,.035,.2,scr);f.rotation.x=.04;}tagObj(scr,'projects');let scrA=1;
// volleyball, dumbbell, lantern
const ball=new THREE.Group();world.add(ball);const BH=[2.75,4.95];{const g=new THREE.IcosahedronGeometry(.42,16),p=g.attributes.position,c=[];for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,a=[abs(x),abs(y),abs(z)],m=a.indexOf(max(...a)),u=[y,z,x][m]/a[m];const q=C(abs(u)<.30?'#ffffff':u>0?'#ffd23f':'#2f6fd0');for(let k=0;k<3;k++)c.push(q.r,q.g,q.b);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));add(g,VC,0,0,0,ball);}tagObj(ball,'ball');
const bp={x:BH[0],z:BH[1],y:.6,vy:0,vx:0,vz:0,n:0,t:-9};
const db=grp(-1.9,5.35,.5,1.1);{const o=add(new THREE.CylinderGeometry(.05,.05,.9,8),M('#c9d0d8'),0,.24,0,db);o.rotation.z=PI/2;[-.36,-.25,.25,.36].forEach((x,i)=>{const s=(i===0||i===3)?.19:.25;const p=add(new THREE.CylinderGeometry(s,s,.10,8),M('#33343f'),x,.24,0,db);p.rotation.z=PI/2;});}tagObj(db,'gym');
const lan=grp(3.75,3.95,.3,1.0);const glowM=new THREE.MeshBasicMaterial({color:'#ffe9b0'});{const st=M('#a7a7a8'),sg=M('#8b8d92');add(new THREE.CylinderGeometry(.36,.42,.18,6),sg,0,.05,0,lan);add(new THREE.CylinderGeometry(.13,.18,.62,6),st,0,.42,0,lan);add(new THREE.CylinderGeometry(.34,.24,.14,6),sg,0,.78,0,lan);add(new THREE.CylinderGeometry(.20,.20,.32,6),glowM,0,1.0,0,lan,false);for(let i=0;i<6;i++)add(box(.06,.34,.06,.01),st,cos(i*PI/3)*.22,1.0,sin(i*PI/3)*.22,lan);add(new THREE.ConeGeometry(.52,.32,6),st,0,1.31,0,lan);add(new THREE.SphereGeometry(.09,8,6),sg,0,1.51,0,lan);lamp.position.set(3.75,1.9,4.75);}tagObj(lan,'night');
tvL.position.set(5.3,1.2,.5);{const h=halo('#ffae4a',3.6,.5);h.position.set(0,1.0,.2);lan.add(h);}

// lanterns: hung, floating, standing, and far off in the sky
const LC3=['#ffb04f','#ff8f4a','#ffc873'];
function lantern(s,k,glow=.5){const g=new THREE.Group();g.scale.setScalar(s);let b=new THREE.SphereGeometry(.34,10,7);b.scale(1,.86,1);b=flat(b);const q=b.attributes.position,c=[],A=C(LC3[k%3]),B=C('#fff0c0');for(let i=0;i<q.count;i+=3){const y=(q.getY(i)+q.getY(i+1)+q.getY(i+2))/3,f=max(0,1-abs(y+.06)/.24)*.75,o=A.clone().lerp(B,f);for(let n=0;n<3;n++)c.push(o.r,o.g,o.b);}b.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 const d=new THREE.MeshBasicMaterial({color:'#a8442c'});g.add(new THREE.Mesh(b,new THREE.MeshBasicMaterial({vertexColors:true})));for(const y of[.28,-.28]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.06,8),d);r.position.y=y;g.add(r);}g.add(halo('#ff9a3c',2.3,glow));return g;}
function hang(x,y,z,s,k,drop=.3){const g=new THREE.Group(),l=lantern(s,k);g.position.set(x,y,z);l.position.y=-drop-.28*s;const w=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,drop,4),M('#2b2433'));w.position.y=-drop/2;const t=new THREE.Mesh(new THREE.ConeGeometry(.05*s,.3*s,5),M('#d8432c'));t.position.y=-drop-.72*s;g.add(w,l,t);world.add(g);sway.push([g,R(6),.07]);tagObj(l,'night');}
function rope(a,b,sag,n,s,k0){const pt=u=>V().lerpVectors(a,b,u).add(V(0,-4*sag*u*(1-u),0)),c=new THREE.CatmullRomCurve3([...Array(13)].map((_,i)=>pt(i/12)));world.add(new THREE.Mesh(new THREE.TubeGeometry(c,24,.018,4),M('#2b2433')));for(let i=1;i<=n;i++){const q=pt(i/(n+1));hang(q.x,q.y,q.z,s*R(.9,1.12),k0+i,.10);}}
rope(V(-5.1,3.5,-2.3),V(-1.45,3.15,-3.75),.55,3,.78,0);rope(V(1.45,3.1,-3.75),V(4.75,3.9,-3.6),.6,3,.78,1);rope(V(4.9,3.7,-3.6),V(6.6,3.1,-1.5),.4,2,.74,2);
hang(-7.1,2.3,-1.7,.8,1,.3);hang(-6.1,2.35,-1.4,.66,2,.5);
for(const[x,z,s,k]of[[-6.55,3.95,.74,0],[7.5,1.3,.74,2],[-7.7,.9,.6,1]]){const l=lantern(s,k,.45);l.position.set(x,ground(x,z)+.27*s+.03,z);world.add(l);tagObj(l,'night');}
const boats=[[-1.9,2.95,.66,0],[1.5,.05,.62,2],[3.1,.75,.56,1],[-2.5,.15,.56,2],[.5,3.3,.54,1]].map(([x,z,s,k],i)=>{const g=lantern(s,k,.6),b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.34,.09,6),M('#c98a52'));b.position.y=-.30;g.add(b);g.position.set(x,WY+.33*s,z);world.add(g);return{g,x,z,s,p:i*1.7};});
const far=[...Array(13)].map((_,i)=>{const g=lantern(R(.34,.72),i,.5);g.userData={r:R(-8.6,10.8),u:R(20),v:R(.10,.22),s:R(9),z:i,k:g.scale.x};scene.add(g);return g;}),FU=V(0,cos(.64),-sin(.64)),FW=V(0,-sin(.64),-cos(.64));
function lanterns(){boats.forEach(o=>{const a=now*.16+o.p;o.g.position.set(o.x+sin(a)*.34,WY+.33*o.s+sin(now*1.1+o.p)*.018,o.z+cos(a*.8)*.24);o.g.rotation.z=sin(now*.9+o.p)*.04;});far.forEach(g=>{const u=g.userData,h=(u.u+now*u.v)%20-9;g.scale.setScalar(max(.001,u.k*sm(-9,-7.5,h)*(1-(small()?sm(4.3,6,h):sm(9.6,11,h)))));g.position.set(u.r+sin(now*.16+u.s)*.5,0,0).addScaledVector(FU,h).addScaledVector(FW,17+u.z*.2);g.rotation.z=sin(now*.5+u.s)*.06;});}
// paper lanterns
const papers=[];function release(n){for(let i=0;i<n&&papers.length<28;i++){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.CylinderGeometry(.20,.14,.40,8),new THREE.MeshBasicMaterial({color:['#ffb45a','#ffc777','#ff9f5c'][i%3]})),b=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.05,8),new THREE.MeshBasicMaterial({color:'#fff3c4'}));b.position.y=-.2;g.add(a,b,halo('#ff9a3c',2.0,.55));g.userData={t:-i*.55,x:3.75+(random()-.5)*.5,z:3.95+(random()-.5)*.4,s:random()*9,v:.85+random()*.35,d:(random()-.62)*.55};g.visible=false;scene.add(g);papers.push(g);}}
let tvClr=1;function drift(d){tvClr+=((focus==='tv'?0:1)-tvClr)*(1-Math.exp(-d*9));for(let i=papers.length-1;i>=0;i--){const g=papers[i],u=g.userData;u.t+=d;if(u.t<0)continue;g.visible=true;const k=min(u.t/1.2,1);g.scale.setScalar(max(.001,k*(1-sm(15,18,u.t))*tvClr));g.position.set(u.x+u.d*u.t+sin(u.t*.7+u.s)*.35,1.1+u.v*u.t,u.z-u.t*.12+cos(u.t*.5+u.s)*.2);g.rotation.z=sin(u.t*.9+u.s)*.09;if(u.t>18){scene.remove(g);papers.splice(i,1);}}}
/* ---- koi: a spine that swims, wrapped in a faceted body ---- */
const N=14,SG=8,KV=[['#f6a623','#ffce5a','#e07b16',.35,0,0],['#ffffff','#e8342a','#ffffff',0,0,1],['#fff8ef','#f0522a','#fff',.55,0,0],['#fbf6ee','#ee4a26','#23222b',.42,.5,0],['#9cc3da','#ee6a35','#4a6a80',.3,.35,0],['#fff8ef','#f0522a','#23222b',.4,.25,0],['#ffb03a','#fff0d0','#fff',.3,0,0]];
const PROJ=['yooNova','Lock-In','Lovaslide','EDEN'];
const glowMat=k=>{const m=VC2.clone();m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*'+k+';');};m.customProgramCacheKey=()=>'glow'+k;return m;},KB=glowMat('.42'),KS=glowMat('.06');
class Koi{constructor(i){this.i=i;this.L=i<4?2.15:1.4+.2*(i%3);this.v=KV[i%KV.length];this.a=i*1.7;const q=i*2.4;this.x=cos(q)*2.4;this.z=.9+sin(q)*1.6;this.sp=.5;this.ph=i;this.turn=0;this.e=.4;this.et=.4;this.tm=i*.3;this.w=this.a;this.y=this.yb=-.50-.09*(i%3);this.jump=-1;this.seed=i*7.3+2;
  this.s=[...Array(N)].map((_,j)=>[this.x-cos(this.a)*j*this.L/N,this.z-sin(this.a)*j*this.L/N]);this.g=new THREE.BufferGeometry();const f=(N-1)*SG*6+SG*0+7*3*2;this.pos=new Float32Array(f*3);this.g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage));
  const c=[],B=C(this.v[0]),R1=C(this.v[1]),K1=C(this.v[2]);for(let j=0;j<N-1;j++)for(let k=0;k<SG;k++)for(let t=0;t<2;t++){const u=(j+.5)/N,q=(k+.5)/SG*2*PI,up=sin(q);let o=B.clone();if(this.v[5])o=hypot((u-.14)*7,up<.3?9:cos(q)*.9)<.75?R1:B;else{if(vn(u*5+this.seed,cos(q)*1.1+this.seed)>1-this.v[3]-.08&&up>-.2)o=R1.clone();if(this.v[4]&&vn(u*7+this.seed+40,cos(q)*1.5+this.seed)>1-this.v[4]*.62&&up>-.1)o=K1.clone();if(up<-.3)o=B.clone().lerp(C('#ffffff'),.4);}o=o.clone();o.offsetHSL(0,0,(hsh(j,k,i)-.5)*.03);for(let m=0;m<3;m++)c.push(o.r*1.5+.03,o.g*1.5+.03,o.b*1.5+.03);}
  const fc=B.clone().lerp(this.v[3]>.3?R1:B,.35).lerp(C('#fff'),.25).multiplyScalar(1.4);while(c.length<f*3)c.push(fc.r,fc.g,fc.b);this.g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));this.m=add(this.g,i<4?KB:KS);if(i<4){this.h=halo(['#ffc04a','#fff0e0','#ff9a6a','#ffb98a'][i],3.1,.42);world.add(this.h);}this.m.frustumCulled=false;this.m.userData={id:i<4?'koi':'fish',k:i};pick.push(this.m);
  this.eye=[1,-1].map(()=>add(new THREE.SphereGeometry(.045*this.L/1.6,6,5),M('#15151b'),0,0,0,world,false));}
 leap(){if(this.jump<0){this.jump=0;}}
 step(h){const c=cos(this.a),s=sin(this.a);this.w+=(sin(now*.4+this.seed)+sin(now*.7+this.seed*3))*.55*h;let dx=cos(this.w),dz=sin(this.w),eager=0;const hx=this.x+c*.7,hz=this.z+s*.7,r=pr(hx,hz);
  if(r>.70){const k=(r-.70)*13;dx+=-hx/4.9*k;dz+=-(hz-.7)/3.45*k;this.w=atan2(dz,dx);}
  const wf=hypot(hx,hz+2.2);if(wf<1.5){dx+=hx/wf*(1.5-wf)*2;dz+=(hz+2.2)/wf*(1.5-wf)*3;}
  for(const o of koi)if(o!==this)for(const j of[1,7]){const ex=hx-o.s[j][0],ez=hz-o.s[j][1],d=hypot(ex,ez);if(d<1.0&&d>.01){dx+=ex/d*(1-d)*2.4;dz+=ez/d*(1-d)*2.4;}}
  let b=null,bd=7;for(const f of food)if(f.y<=WY+.05){const d=hypot(f.x-this.x,f.z-this.z);if(d<bd){bd=d;b=f;}}let ty=this.yb;if(b){dx+=(b.x-this.x)/bd*3.4;dz+=(b.z-this.z)/bd*3.4;eager=bd>.6?1.25:.6;ty=-.38;if(bd<.24){food.splice(food.indexOf(b),1);world.remove(b.m);ripple(b.x,b.z,.8);this.w=this.a;}}
  if(tk===0&&!b){const q=school(this);dx+=q[0];dz+=q[1];eager=q[2];if(now-t0<.1)this.w=this.a;}
  this.y+=(ty-this.y)*(1-Math.exp(-h*2));
  this.tm-=h;if(this.tm<0){const bu=this.et<.25;this.et=bu?.4+random()*.3:.12;this.tm=bu?1.4+random()*1.6:.8+random()*1.6;}const df=wrap(atan2(dz,dx)-this.a),want=max(this.et,eager,abs(df)>1?.5:0,this.jump>=0?1.3:0);this.e+=(want-this.e)*(1-Math.exp(-h*(want>this.e?5:1.6)));
  this.ph+=6.283*(.6+1.7*this.e)*h;this.sp+=(this.e*1.25*(.6+.8*sin(this.ph)**2)-this.sp*.95)*h;const cap=(this.sp+.15)/.5;this.turn+=((this.jump>=0?0:clamp(df*2.1,-cap,cap))-this.turn)*(1-Math.exp(-h*3.6));this.a+=this.turn*h;this.x+=cos(this.a)*this.sp*h;this.z+=sin(this.a)*this.sp*h;
  if(this.jump>=0){const q=this.jump;this.jump+=h/.95;if(q<.06&&this.jump>=.06)splash(this.x,this.z);if(q<.9&&this.jump>=.9)splash(this.x,this.z);if(this.jump>1.55)this.jump=-1;}
  const l=this.L/N;this.s[0]=[this.x,this.z];for(let j=1;j<N;j++){const p=this.s[j-1],q=this.s[j];let ex=q[0]-p[0],ez=q[1]-p[1];const d=hypot(ex,ez)||1;ex/=d;ez/=d;if(j===1){ex=mix(ex,-cos(this.a),.8);ez=mix(ez,-sin(this.a),.8);const m=hypot(ex,ez);ex/=m;ez/=m;}this.s[j]=[p[0]+ex*l,p[1]+ez*l];}}
 mesh(){const L=this.L,P=this.pos,A=L*(.015+.075*min(this.e,1.2)),pt=[],nr=[];for(let j=0;j<N;j++){const a=this.s[max(j-1,0)],b=this.s[min(j+1,N-1)];let tx=a[0]-b[0],tz=a[1]-b[1];const d=hypot(tx,tz)||1;tx/=d;tz/=d;const u=j/(N-1),k=A*(.12-.2*u+1.1*u*u)*sin(this.ph-5*u);let y=this.y;if(this.jump>=0){const q=this.jump-u*.42;if(q>0&&q<1)y+=sin(q*PI)*2.0;}pt.push([this.s[j][0]-tz*k,y,this.s[j][1]+tx*k]);nr.push([-tz,tx,tx,tz]);}
  const wd=u=>L*.125*Math.pow(1-Math.pow(1-clamp(u/.32+.05,0,1),2.2),.6)*mix(1,.24,sm(.32,1,u)),ring=(j,k)=>{const q=k/SG*2*PI,w=wd(j/(N-1));return[pt[j][0]+nr[j][0]*cos(q)*w,pt[j][1]+sin(q)*w*1.08,pt[j][2]+nr[j][1]*cos(q)*w];};
  let o=0;const put=v=>{P[o++]=v[0];P[o++]=v[1];P[o++]=v[2];};for(let j=0;j<N-1;j++)for(let k=0;k<SG;k++){const a=ring(j,k),b=ring(j,k+1),c=ring(j+1,k),d=ring(j+1,k+1);put(a);put(c);put(b);put(b);put(c);put(d);}
  const at=(j,s,b,y)=>[pt[j][0]+nr[j][0]*s*L-nr[j][2]*b*L,pt[j][1]+y*L,pt[j][2]+nr[j][1]*s*L-nr[j][3]*b*L],e=N-1,sw=sin(this.ph-5.8)*.10*min(this.e*2,1.2),fl=sin(this.ph*.6)*.05;
  put(at(e,0,-.03,.02));put(at(e,sw+.10,.27,.10));put(at(e,sw*.6,.13,0));put(at(e,0,-.03,-.02));put(at(e,sw*.6,.13,0));put(at(e,sw-.10,.27,-.06));
  for(const q of[1,-1]){put(at(3,q*.09,0,-.02));put(at(4,q*(.27+fl),.09,-.05));put(at(5,q*.10,.03,-.03));}
  put(at(4,0,0,.11));put(at(6,0,.03,.22));put(at(8,0,0,.09));put(at(2,.0,0,0));put(at(2,.0,0,0));put(at(2,.0,0,0));while(o<P.length)P[o++]=0;
  this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();this.g.boundingSphere=new THREE.Sphere(V(pt[5][0],pt[5][1],pt[5][2]),L);this.g.boundingBox=null;this.eye.forEach((m,i)=>{const p=at(1,(i?-1:1)*.088,-.01,.045);m.position.set(...p);});this.mid=pt[5];if(this.h)this.h.position.set(pt[5][0],pt[5][1]+.05,pt[5][2]);}}
let now=0,koi=[],food=[],bits=[];
const dropG=new THREE.IcosahedronGeometry(.07,0),dropM=new THREE.MeshBasicMaterial({color:'#e9fbff'});
function splash(x,z){ripple(x,z,1.3);ripple(x+.1,z,.8);for(let i=0;i<12;i++){const m=add(dropG,dropM,x,WY,z,world,false),a=random()*6.28;m.scale.setScalar(.6+random()*.9);bits.push({m,v:V(cos(a)*(.5+random()),2.2+random()*2.2,sin(a)*(.5+random()))});}}
const feed=(x,z)=>{for(let i=0;i<5;i++){const m=add(dropG,M('#a8642f'),0,0,0,world,false),q=K.r.e.getWorldPosition(V());food.push({m,x:x+(random()-.5)*.8,z:z+(random()-.5)*.8,y:9,f:q,t:-i*.05});}K.toss=now;while(food.length>30)world.remove(food.shift().m);};
for(let i=0;i<8;i++)koi.push(new Koi(i));
const flies=[...Array(18)].map((_,i)=>{const o=add(new THREE.IcosahedronGeometry(.045,0),new THREE.MeshBasicMaterial({color:'#ffe27a'}),0,0,0,world,false);const[x,y,z]=spots(1,.1,.9)[0];o.userData={x,y:y+R(.6,2),z,s:R(99)};o.add(halo('#ffe27a',.75,.75));return o;});
const puffs=[[-12.5,5.6,-7,.9],[10.4,-4.2,-3,1.2],[-8.2,-6.1,2,.8],[8.3,-6.6,3,.7]].map(([x,y,z,s])=>{const g=new THREE.Group();[[0,0,0,1],[1,-.1,.1,.75],[-1,-.12,0,.7],[.4,.35,0,.7]].forEach(([a,b,c,r])=>{const o=add(new THREE.IcosahedronGeometry(r,2),M('#ffffff'),a,b,c,g,false);o.scale.y=.62;});g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g;});

/* ---- look, camera, layout ---- */
let W=0,H=0,night=1,nT=1,yaw=0,pit=0,tyaw=0,tpit=0,zoom=1,focus=null,fk=0,ds=1;const tgt=V(),bg=[['#bfe6e0','#8fcad0'],['#1b2350','#0d1230']];
function resize(){W=innerWidth;H=innerHeight;const d=min(devicePixelRatio||1,2)*ds;renderer.setPixelRatio(d);renderer.setSize(W,H,false);}
const small=()=>W<800;
const SPOT={experience:lap,projects:null,about:kev,contact:mail,tv};
function mood(dt){night+=(nT-night)*(1-Math.exp(-dt*3));const n=night;sun.intensity=mix(2.5,.85,n);sun.color.set('#fff1d6').lerp(C('#8fa8ff'),n);hemi.intensity=mix(1.45,.85,n);hemi.color.set('#e2f6ff').lerp(C('#6d7fd6'),n);hemi.groundColor.set('#7d9a6a').lerp(C('#2b3560'),n);lamp.intensity=n*9;tvL.intensity=n*5;kL.intensity=n*9;WU.c0.value.set('#2f9fae').lerp(C('#17508a'),n);WU.c1.value.set('#6fd6cf').lerp(C('#3f93b5'),n);WU.fo.value.set('#ffffff').lerp(C('#a9d3ff'),n);glowM.color.set('#ffe9b0').lerp(C('#ffc65c'),n);
flies.forEach(f=>f.visible=n>.4);}

/* ---- Projects: a hanging scroll, each project beside its painted koi ---- */
const K_BODY='M60 14C79 18 85 48 82 80C80 112 70 138 66 160C64 168 58 168 56 160C48 136 38 112 38 80C36 46 43 18 60 14Z';
const K_PAT=[{b:'#f2a71f',f:'#f7c869',r:-14,s:'<path fill="#fbd98a" d="M52 20Q60 60 54 130L40 90 38 40Z"/>'},
{b:'#fbfcff',f:'#dbe4ee',r:12,s:'<ellipse fill="#d8301f" cx="60" cy="36" rx="13" ry="12"/>'},
{b:'#fbfcff',f:'#f3c9b8',r:-10,s:'<path fill="#ea5226" d="M40 20Q62 6 82 26Q84 52 64 54Q44 56 40 40ZM34 72Q58 62 70 78Q74 100 54 106Q38 102 34 72ZM54 122Q72 114 74 130Q70 146 56 146Z"/>'},
{b:'#fbfcff',f:'#9aa3b4',r:14,s:'<path fill="#23232e" d="M36 16Q58 20 56 44Q48 60 36 58ZM66 58Q86 52 86 84Q82 102 68 92ZM44 108Q62 104 64 124Q60 138 48 134Z"/><path fill="#ea5226" d="M62 18Q84 24 82 50Q68 56 62 40ZM36 70Q56 66 60 86Q52 104 38 98ZM60 138Q70 134 68 156L58 158Z"/>'}];
const koiArt=(i,name)=>{const k=K_PAT[i];return`<figure aria-hidden="true"><svg viewBox="-14 0 148 212"><g class="wv" fill="none" stroke="#7fa9b8" stroke-width="2.6" stroke-linecap="round"><path d="M-6 60q10-9 20 0t20 0M92 30q9-8 18 0t18 0M88 148q10-9 20 0t20 0M-8 172q9-8 18 0t18 0"/></g><g transform="rotate(${k.r} 60 100)"><g class="fish" stroke="#1b2747" stroke-width="2.4" stroke-linejoin="round"><path fill="${k.f}" d="M61 154C72 168 90 174 95 196C80 192 69 186 61 176C53 186 42 194 26 196C32 174 50 168 61 154Z"/><path fill="${k.f}" d="M79 58C99 58 114 74 115 92C100 94 87 86 79 76ZM41 58C21 58 6 74 5 92C20 94 33 86 41 76ZM71 120Q86 124 88 138Q76 138 68 130ZM50 120Q35 124 33 138Q45 138 53 130Z"/><clipPath id="kc${i}"><path d="${K_BODY}"/></clipPath><path fill="${k.b}" stroke="none" d="${K_BODY}"/><g clip-path="url(#kc${i})" stroke="none">${k.s}</g><path fill="none" d="${K_BODY}"/><path fill="none" stroke-linecap="round" d="M61 62Q64 92 61 122M53 17Q46 8 40 10M67 17Q74 8 80 10"/><g fill="#1b2747" stroke="none"><circle cx="46" cy="32" r="3.4"/><circle cx="74" cy="32" r="3.4"/></g></g></g></svg><figcaption>${name}</figcaption></figure>`;};
function dress(a,i){a.insertAdjacentHTML('afterbegin',koiArt(i,a.querySelector('.k').textContent));const im=[...a.querySelectorAll('.im img')];if(im.length<2)return;const big=im[0];
 im.slice(1).forEach(t=>{const b=document.createElement('button');b.className='th';b.setAttribute('aria-label','Show this screenshot larger: '+t.getAttribute('src').match(/(\d)\./)[1]);t.replaceWith(b);b.append(t);b.onclick=()=>{for(const p of['src','width','height']){const v=big.getAttribute(p);big.setAttribute(p,t.getAttribute(p));t.setAttribute(p,v);}};});}

/* ---- projects take over the island ---- */
const panel=$('#panel'),stage=$('#stage'),sky=$('#sky'),card=$('#card'),cap=$('#cap'),ov=$('#ov'),ox2=ov.getContext('2d');
const NOTE=['Nova captions the lesson live and answers a question from the class.','It notices a hand going to my face and speaks up.','Every claim gets checked before it makes the slide.','Staged with things on the island. The real one watches 25+ live camera feeds.'];
let tk=null,t0=0,cutId=-1,caught=0,flag={};
const age=()=>now-t0;
function play(k){if(k===tk)k=null;tk=k;t0=now;cutId=-1;caught=0;flag={};document.body.dataset.tk=k===null?'':PROJ[k].toLowerCase();cap.className='';
 cv.style.clipPath='';stage.style.transform='';if(k===null)ox2.clearRect(0,0,ov.width,ov.height);
 panel.querySelectorAll('.play').forEach((b,i)=>{b.setAttribute('aria-pressed',i===k);b.textContent=i===k?'Stop':'See it on the island';b.nextElementSibling.hidden=i!==k;});}
const region=()=>small()?{x:0,y:0,w:W,h:H*.38-16}:{x:0,y:0,w:W-min(520,W*.42)-40,h:H};
// Lovaslide: the live island becomes the picture on a slide
function slideBox(){const g=region(),w=min(g.w*.84,(g.h*.80)*1.34),h=w/1.34,x=(g.w-w)/2,y=(g.h-h)/2;return{x,y,w,h,px:x+w*.035,py:y+w*.035,pw:w*.93,ph:h*.665};}
const SL=[{t:'A pond, summarized',a:'Nine koi live here.',b:'Eight koi live here.',r:'Corrected. Counted them twice.',s:()=>({t:V(0,.6,.3),w:18.5,h:11.5,yaw:0})},
 {t:'The person in charge',a:'He has never dropped a volleyball.',b:'',r:'Removed. No source found.',s:()=>({t:kev.position.clone().add(V(.3,.55,.3)),w:7,h:4.3,yaw:.62})},
 {t:'The waterfall',a:'The water runs downhill.',b:'The water runs downhill.',r:'Checked. Still true.',s:()=>({t:V(0,1.5,-2.6),w:10,h:5.6,yaw:-.2})}],SD=5.6;
// EDEN: security cameras
const CAM=[{n:'Camera 1, pond',d:5.2,t:()=>V(0,.3,.9),w:15.5,h:10.5,yaw:0},{n:'Camera 2, rock',d:4.2,t:()=>V(-4.7,.7,1.5),w:7.4,h:6.6,yaw:.5},{n:'Camera 3, lawn',d:4.6,t:()=>V(4.3,.9,2.7),w:8.4,h:7.4,yaw:-.3},{n:'Camera 1, pond',d:5,t:()=>V(0,.3,.9),w:11.5,h:9,yaw:.12}],CT=CAM.reduce((a,c)=>a+c.d,0);
const camAt=()=>{let t=age()%CT,i=0;while(t>CAM[i].d)t-=CAM[i++].d;return[i,t];};
function shot(){if(tk===0)return{t:V(-2.1,.25,.7),w:10.5,h:8.6,yaw:.34,g:region()};
 if(tk===1)return{t:V(-4.75,.85,1.35),w:5.6,h:5.6,yaw:.66,g:region()};
 if(tk===2){const i=floor(age()/SD)%SL.length,b=slideBox();return{...SL[i].s(),id:i,g:{x:b.px,y:b.py,w:b.pw,h:b.ph}};}
 const[i]=camAt(),c=CAM[i];return{t:c.t(),w:c.w,h:c.h,yaw:c.yaw,id:i,g:region()};}
const Z={t:V(),vh:0,fx:.5,fy:.5,yaw:0};
function view(dt){if(SEC[focus]||L0){lapView(dt);yaw+=(tyaw+ptr.nx*.05-yaw)*(1-Math.exp(-dt*4.2));return setCam();}const e0=1-Math.exp(-dt*4.2);let e=Z.vh?e0:1;yaw+=(tyaw+ptr.nx*.05-yaw)*e0;pit+=(tpit-ptr.ny*.02-pit)*e0;
 const a=W/H,base=Q.has('card')?16:small()?max(16.3/a,22):max(17.2,28.5/a);let t,vh,fx=Q.has('card')?.675:small()?.5:.635,fy=small()?(H<720?.6:.545):.5,yw=0;const sh=tk===null?null:shot();
 if(sh){const g=sh.g;t=sh.t;vh=max(sh.h*H/g.h,sh.w*W/g.w/a);fx=(g.x+g.w/2)/W;fy=(g.y+g.h/2)/H;yw=sh.yaw;if(sh.id!==undefined&&cutId!==-1&&cutId!==sh.id)e=1;if(sh.id!==undefined)cutId=sh.id;}
 else if(focus==='tv'){t=tv.getWorldPosition(V()).add(V(0,.92,0));vh=max(2.75,2.0/a);fx=.5;fy=.47;yw=tv.rotation.y;}
 else if(focus){t=SPOT[focus]?SPOT[focus].getWorldPosition(V()).add(V(0,.7,0)):V(0,.5,.6);vh=base*(small()?.62:focus==='projects'?.74:.5);if(small())fy=.24;else fx=.31;}
 else{t=V(0,small()?.5:-.15,0);vh=base;}
 Z.t.lerp(t,e);Z.vh=Z.vh?mix(Z.vh,vh,e):vh;Z.fx=mix(Z.fx,fx,e);Z.fy=mix(Z.fy,fy,e);Z.yaw=mix(Z.yaw,yw,e);setCam();}
let phP=innerWidth<800?.2:0;function setCam(){tgt.copy(Z.t);const a=W/H,h=Z.vh,w=h*a,ox=w*(.5-Z.fx),oy=h*(Z.fy-.5);cam.left=-w/2+ox;cam.right=w/2+ox;cam.top=h/2+oy;cam.bottom=-h/2+oy;cam.updateProjectionMatrix();
 phP+=((small()&&!focus?.2:0)-phP)*.08;const p=.64+(pit+phP)*(1-lk),D=34,y=yaw*(1-lk)+Z.yaw;cam.position.set(tgt.x+sin(y)*cos(p)*D,tgt.y+sin(p)*D,tgt.z+cos(y)*cos(p)*D);cam.lookAt(tgt);cam.updateMatrixWorld();}

// yooNova: a lesson for the koi
const LES=[[0,3.4,'Kevin','Okay class, today is swimming in circles.','Bueno, clase, hoy toca nadar en círculos.'],[3.6,6.8,'Kevin','Start anywhere. Keep turning.','Empiecen donde quieran. Sigan girando.'],[7.2,9.6,'A koi','Hey Nova, what’s a circle?','Oye Nova, ¿qué es un círculo?'],[9.9,13.8,'Nova','A path that ends where it started.','Un camino que termina donde empezó.'],[14.2,18.6,'Kevin','Exactly. Look at you go.','Exacto. Miren cómo van.']],LT=19.4;
const lesson=()=>{const t=age()%LT;return LES.find(l=>t>=l[0]&&t<l[1]);};
function school(k){const t=age()%LT;if(t>13.2){const a=atan2(k.z-.9,k.x),r=hypot(k.x,k.z-.9),f=(1.95-r)*1.4;return[-sin(a)*3+cos(a)*f,cos(a)*3+sin(a)*f,.62];}
 const i=k.i,row=i%2,th=-.62+(i>>1)*.42+row*.18,R0=2.35+row*1.15,x=kev.position.x+cos(th)*R0,z=kev.position.z+.5+sin(th)*R0,d=hypot(x-k.x,z-k.z)||1,f=min(d,1.2)*3.2,n=hypot(kev.position.x-k.x,kev.position.z-k.z)||1,g=d<.8?2.2:0;return[(x-k.x)/d*f+(kev.position.x-k.x)/n*g,(z-k.z)/d*f+(kev.position.z-k.z)/n*g,d>1.1?.85:.1];}

// Lock-In: reach for the face, get caught
const LC=5.6;const reach=()=>{if(tk!==1)return 0;const t=age()%LC;return sm(.5,1.25,t)*(1-sm(3.0,3.28,t));};
const IK={E:V(-.10,-.31,.04),L2:.36};
function touchFace(w){if(K.rb){K.r.a.quaternion.copy(K.rb[0]);K.r.e.quaternion.copy(K.rb[1]);K.rb=null;}return()=>{if(w<=0)return;K.rb=[K.r.a.quaternion.clone(),K.r.e.quaternion.clone()];
 const T=V(-.13,1.0,.47).sub(K.r.a.position),L1=IK.E.length(),L2=IK.L2,d=min(T.length(),L1+L2-.01),n=T.clone().normalize(),x=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(max(0,L1*L1-x*x)),p=V(-.9,-1,.1);p.addScaledVector(n,-p.dot(n)).normalize();
 const U=n.clone().multiplyScalar(x).addScaledVector(p,h),F=n.clone().multiplyScalar(d).sub(U).normalize(),qa=new THREE.Quaternion().setFromUnitVectors(IK.E.clone().normalize(),U.normalize()),qe=new THREE.Quaternion().setFromUnitVectors(V(0,-1,0),F.applyQuaternion(qa.clone().invert()));
 K.r.a.quaternion.slerp(qa,w);K.r.e.quaternion.slerp(qe,w);};}

// tight boxes: a few vertices of every mesh in an object
const samp=o=>{const l=[];o.updateWorldMatrix(true,true);o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,n=max(1,floor(p.count/10));for(let i=0;i<p.count;i+=n)l.push([m,V().fromBufferAttribute(p,i)]);});return l;};
let THING=null;const tv3=V();
function bounds(pts){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){const[x,y]=toS(p);a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y);}return[a,b,c,d];}
const boxOf=s=>bounds(s.map(([m,v])=>tv3.copy(v).applyMatrix4(m.matrixWorld).clone()));
const font=(n,w=600)=>ox2.font=`${w} ${n}px "Hanken Grotesk",system-ui,sans-serif`;
function tag(b,name,col,dark){const[x0,y0,x1,y1]=[b[0]-4,b[1]-4,b[2]+4,b[3]+4],c=ox2,l=min(14,(x1-x0)/3,(y1-y0)/3);c.strokeStyle=col;c.lineWidth=1;c.globalAlpha=.55;c.strokeRect(x0,y0,x1-x0,y1-y0);c.globalAlpha=1;c.lineWidth=2.5;c.beginPath();for(const[x,y,i,j]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){c.moveTo(x+i*l,y);c.lineTo(x,y);c.lineTo(x,y+j*l);}c.stroke();
 if(!name)return;if(small())name=name.replace(/ [\d.]+$/,'');font(small()?11:13);const w=c.measureText(name).width+12;c.fillStyle=col;c.fillRect(x0-1,y0-21,w,20);c.fillStyle=dark||'#14211f';c.fillText(name,x0+5,y0-6.5);}
function plate(t,x,y,size=15,bg='rgba(12,24,26,.78)',fg='#fff'){const c=ox2;font(size);const w=c.measureText(t).width+22;c.fillStyle=bg;c.beginPath();c.roundRect(x,y,w,size+17,8);c.fill();c.fillStyle=fg;c.fillText(t,x+11,y+size+6);return w;}
function eden(g){const c=ox2,[i,t]=camAt(),q=floor(now*4),conf=(k,b)=>(b+.03*hsh(k,q,3)).toFixed(2),Y='#ffd75e',A='#ff6a45';if(!THING)THING=[['person',kev,.95],['laptop',lap,.91],['tv',tv,.93],['mailbox',mail,.84],['dumbbell',db,.88],['lantern',lan,.79]].map(([n,o,b])=>[n,samp(o),b]);
 const loop=floor(age()/CT);if(i===2&&t>1.1&&flag.b!==loop){flag.b=loop;bp.vy=6.6;bp.vx=-.25;bp.vz=0;bp.n=0;bp.t=now;}if(i===3&&t>.9&&flag.k!==loop){flag.k=loop;koi[0].leap();}
 THING.forEach(([n,s,b],k)=>tag(boxOf(s),n+' '+conf(k,b),Y));
 const air=i===2&&t>1.1&&t<4.6;{const p=ball.getWorldPosition(V()),[x,y]=toS(p.clone()),r=.46/Z.vh*H;tag([x-r,y-r,x+r,y+r],(air?'ball in the air ':'volleyball ')+conf(9,.94),air?A:Y);}
 koi.forEach((k,j)=>{const u=i===3&&j===0&&t>.5,pts=k.s.map(p=>V(p[0],k.y,p[1]));if(k.jump>=0)pts.push(V(k.mid[0],k.mid[1]+.2,k.mid[2]));const b=bounds(pts),p=.16/Z.vh*H;tag([b[0]-p,b[1]-p,b[2]+p,b[3]+p],u?'koi, responding':small()?'':'koi '+conf(20+j,.86+.01*j),u?A:Y);});
 const gr=c.createRadialGradient(g.w/2,g.h/2,min(g.w,g.h)*.35,g.w/2,g.h/2,hypot(g.w,g.h)*.56);gr.addColorStop(0,'rgba(4,16,18,0)');gr.addColorStop(1,'rgba(2,14,10,.42)');c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='rgba(4,16,18,.07)';for(let y=0;y<H;y+=4)c.fillRect(0,y,W,1.5);
 if(cutT()<.14){for(let k=0;k<26;k++){c.fillStyle=`rgba(220,235,230,${.10+.25*random()})`;c.fillRect(0,random()*H,W,2+random()*16);}}
 const m=small()?10:22,w=plate(CAM[i].n,m,m);plate(new Date().toLocaleTimeString(),m+w+8,m);if(floor(now*1.5)%2){c.fillStyle=A;c.beginPath();c.arc(g.w-m-10,m+16,7,0,7);c.fill();}
 const msg=i===0?'All clear.':i===1?'One person, sitting. All clear.':i===2?(air?'Incident: volleyball in the air. Sending one koi.':'All clear.'):t<.9?'Koi on the way.':t<2.6?'Koi on scene.':'Incident closed. Good fish.';plate(msg,m,g.h-m-34,small()?14:17,air?A:undefined,air?'#1d0d08':'#fff');}
let lastCut=-1,cutAt=0;const cutT=()=>now-cutAt;
function lockin(g){const c=ox2,t=age()%LC,hot=t>1.25&&t<3.12,col=hot?'#ff5a36':'#ffffff',n=floor(age()/LC);if(hot&&flag.c!==n){flag.c=n;caught++;}
 const P=[];for(let k=0;k<12;k++){const a=k/12*6.283;P.push(V(cos(a)*.35,.33+sin(a)*.33,.30-.06*abs(cos(a))));}P.push(V(0,.29,.42),V(-.08,.2,.39),V(.08,.2,.39));const s=P.map(p=>toS(K.head.localToWorld(p)));
 c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1.5;c.globalAlpha=.85;c.beginPath();for(let k=0;k<12;k++){const a=s[k],b=s[(k+1)%12];c.moveTo(...a);c.lineTo(...b);c.moveTo(...a);c.lineTo(...s[12+(k%3)]);}c.globalAlpha=.35;c.stroke();c.globalAlpha=1;s.forEach(p=>{c.beginPath();c.arc(p[0],p[1],2.6,0,7);c.fill();});
 const wr=toS(K.r.e.localToWorld(V(0,-.24,0)));c.beginPath();const F=[];for(let f=0;f<5;f++){const a=-.8+f*.4;let q=wr;for(const r of[.10,.17,.235]){const z=toS(K.r.e.localToWorld(V(sin(a)*r*.75,-.26-cos(a)*r,.09)));c.moveTo(...q);c.lineTo(...z);q=z;F.push(z);}}c.stroke();F.concat([wr]).forEach(p=>{c.beginPath();c.arc(p[0],p[1],2.4,0,7);c.fill();});
 const m=small()?10:22;plate(caught===0?'Watching':caught===1?'Caught once':'Caught '+caught+' times',m,m,small()?14:17);
 if(t>1.45&&t<3.9){const[x,y]=toS(lap.localToWorld(V(0,1.5,-.2))),tx='Hand off your face.';font(small()?15:19);const w=c.measureText(tx).width+22,px=clamp(x-w/2,8,g.w-w-8);plate(tx,px,y-36,small()?15:19,'#ff5a36','#1d0d08');c.fillStyle='#ff5a36';c.beginPath();c.moveTo(x-8,y-1);c.lineTo(x+8,y-1);c.lineTo(x,y+11);c.fill();}}
function slides(g){const n=floor(age()/SD),i=n%SL.length,t=age()-n*SD,b=slideBox(),s=SL[i];card.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;--u:${b.w/100}px`;card.firstElementChild.style.height=b.ph+'px';
 cv.style.clipPath=`inset(${b.py}px ${W-b.px-b.pw}px ${H-b.py-b.ph}px ${b.px}px round 6px)`;stage.style.transformOrigin=`${b.x+b.w/2}px ${b.y+b.h/2}px`;const r=t>SD-.3?mix(0,90,((t-SD+.3)/.3)**2):t<.3&&n>0?mix(-90,0,1-(1-t/.3)**2):0;stage.style.transform=r?`perspective(1600px) rotateY(${r}deg)`:'';
 const st=t<2.2?0:1,k=i+'-'+st;if(card.dataset.k!==k){card.dataset.k=k;card.querySelector('h3').textContent=s.t;const a=card.querySelector('.cl'),d=card.querySelector('.ck');a.innerHTML='';const old=document.createElement('span');old.textContent=s.a;a.append(old);if(st&&s.a!==s.b){old.className='no';if(s.b){const y=document.createElement('span');y.textContent=' '+s.b;a.append(y);}}d.textContent=st?s.r:'Checking this claim';card.classList.toggle('done',!!st);}}
function takeover(){if(tk===null)return;const g=region(),d=min(devicePixelRatio||1,2);if(ov.width!==Math.round(W*d)||ov.height!==Math.round(H*d)){ov.width=Math.round(W*d);ov.height=Math.round(H*d);}ox2.setTransform(d,0,0,d,0,0);ox2.clearRect(0,0,W,H);if(cutId!==lastCut){lastCut=cutId;cutAt=now;}
 if(tk===3)eden(g);else if(tk===1)lockin(g);else if(tk===2)slides(g);else{const l=lesson();cap.className=l?'on':'';cap.style.left=g.w/2+'px';cap.style.bottom=(H-g.h+(small()?8:34))+'px';cap.style.width=min(g.w-32,600)+'px';if(l){const t=age()%LT-l[0],w=l[3].split(' '),k=min(w.length,1+floor(t*5));cap.children[0].textContent=l[2];cap.children[1].textContent=w.slice(0,k).join(' ');cap.children[2].textContent=l[4];}
  const n=floor(age()/LT);if(age()%LT>7.1&&flag.q!==n){flag.q=n;koi[0].leap();}}}

/* ---- input ---- */
const ptr={x:0,y:0,nx:0,ny:0,on:false},ray=new THREE.Raycaster(),wp=new THREE.Plane(V(0,1,0),-WY),lab=$('#labels');let down=null,hov=null,lastR=0;
const cast=()=>{ray.setFromCamera({x:ptr.x/W*2-1,y:1-ptr.y/H*2},cam);const h=ray.intersectObjects(pick,false)[0],u=h?h.object.userData:null;if(u&&u.id!=='fish'&&u.id!=='koi')return u;let m=small()?30:38,b=u;for(let i=0;i<4;i++)if(koi[i].mid){const[x,y]=toS(V(...koi[i].mid)),q=hypot(x-ptr.x,y-ptr.y);if(q<m){m=q;b={id:'koi',k:i};}}return b;};
const water=()=>{const p=V();return ray.ray.intersectPlane(wp,p)&&pr(p.x,p.z)<.97?p:null;};
addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.nx=e.clientX/W*2-1;ptr.ny=e.clientY/H*2-1;ptr.on=true;if(down){const dx=e.clientX-down.x;if(abs(dx)>6)down.drag=true;if(down.drag)tyaw=clamp(down.yaw-dx*.004,-.62,.62);}
 if(e.target===cv&&!down){hov=cast();const p=water();cv.style.cursor=hov&&hov.id!=='fish'?'pointer':p?'crosshair':'grab';if(p&&!hov&&now-lastR>.13){ripple(p.x,p.z,.42);lastR=now;}}else if(e.target!==cv){hov=null;over=false;}if(e.target===cv)over=true;});let over=false;
cv.addEventListener('pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY;down={x:e.clientX,yaw:tyaw};cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointerup',()=>{const d=down;down=null;if(!d||d.drag)return;const h=cast(),p=water();if(focus){if((focus==='projects'&&h&&h.id==='koi')||(focus==='tv'&&h&&h.id==='tv'))act(h);else close();return;}if(h)act(h);else if(p){feed(p.x,p.z);}});
cv.addEventListener('pointercancel',()=>down=null);
let sayT=0;const bub=$('#bubble');function say(t,o,s=2.4){bub.textContent=t;bub.obj=o;bub.classList.add('on');sayT=now+s;}
function act(h){const id=h.id;if(id==='koi'){koi[h.k].leap();if(focus==='projects')go(h.k);else setTimeout(()=>open('projects',h.k),420);}else if(id==='fish')koi[h.k].leap();else if(id==='tv')tvWatch();
 else if(id==='ball'){bp.vy=5.6;bp.vx=(random()-.5)*1.4;bp.vz=(random()-.5)*.8;bp.n=now-bp.t<1.9?bp.n+1:1;bp.t=now;say(bp.n>1?bp.n+' in a row':'Nice bump',ball,1.6);}
 else if(id==='gym'){K.flex=now;say('Gymrat?',kev);}else if(id==='night'){release(7);say('Make a wish',lan);}else open(id);}
/* ---- the TV: six favourite films as little pixel scenes, 96 x 72 ---- */
const px=(c,x,y,w,h)=>{tx.fillStyle=c;tx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const disc=(c,x,y,r,ry=r)=>{tx.fillStyle=c;for(let j=-Math.ceil(ry);j<=ry;j++){const w=Math.round(r*Math.sqrt(max(0,1-j*j/(ry*ry))));if(w)tx.fillRect(Math.round(x)-w,Math.round(y)+j,w*2,1);}};
const bands=(y0,y1,cs)=>cs.forEach((c,i)=>{const h=(y1-y0)/cs.length;px(c,0,y0+i*h,96,Math.ceil(h)+1);});
const poly=(c,p)=>{tx.fillStyle=c;const ys=p.map(q=>q[1]);for(let y=min(...ys);y<=max(...ys);y++){const X=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))X.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]));});X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)tx.fillRect(Math.round(X[i]),y,Math.round(X[i+1])-Math.round(X[i]),1);}};
const rain=(c,n,t,v,sl)=>{for(let i=0;i<n;i++){const k=(i*37.7+t*v*(1+i%3*.2))%84-8;px(c,((i*53.3-k*sl)%104+104)%104-4,k,1,4);}};
const FILM=[
['Green Book',t=>{bands(0,44,['#2b2a5e','#5a3a74','#a04c74','#e0705c','#f6a65a','#ffd07a']);disc('#fff0b8',70,37,7);
 for(let i=0;i<8;i++){const x=((i*17-t*3)%136+136)%136-20;disc('#4b3a63',x,47,13,8);}px('#3d5a3c',0,46,96,8);
 for(let i=0;i<3;i++){const x=((i*48-t*22)%144+144)%144-20;px('#2a1f38',x,16,2,34);px('#2a1f38',x-5,20,12,1);}px('#34303f',0,53,96,19);px('#4a4557',0,53,96,1);
 for(let i=0;i<6;i++)px('#f2d16b',((i*22-t*46)%132+132)%132-18,66,11,1);
 const b=floor(t*5)%2?0:1,y=39+b;poly('#0f5f5c',[[32,y+9],[40,y],[60,y],[67,y+9]]);poly('#bfeaf0',[[35,y+9],[41,y+2],[49,y+2],[49,y+9]]);poly('#bfeaf0',[[51,y+9],[51,y+2],[59,y+2],[64,y+9]]);px('#1c2733',43,y+4,4,5);px('#1c2733',55,y+4,4,5);
 poly('#1d9a92',[[12,y+5],[18,y+9],[82,y+9],[85,y+12],[85,y+19],[11,y+19]]);px('#46c9bd',17,y+10,66,1);px('#e9f3f5',11,y+16,74,1);px('#e84a3a',11,y+10,2,3);px('#fff6c8',83,y+12,3,3);px('#dfe7ea',84,y+17,4,2);px('#dfe7ea',9,y+17,4,2);
 for(const x of[26,69]){disc('#15131c',x,60,6);disc('#f4f6f8',x,60,3);px('#8a929c',x-(floor(t*12)%2),59,1,2);}
 for(let i=0;i<14;i++)px('#fff3c0',87+i*.7,52+b-(i>>2),1,4+(i>>1));}],
['The Prestige',t=>{bands(0,50,['#0d1426','#131e36','#1b2a48','#263a5c','#35506f']);for(let i=0;i<15;i++){const x=i*7-2,h=34+(i*29%15);px('#0a101f',x,50-h,2+(i%3),h);}
 px('#c9d6e4',0,49,96,23);for(let i=0;i<26;i++)px('#a7b8cc',(i*41)%96,51+(i*17)%20,4,1);
 const c=t%7,n=1+min(6,floor(c)),zap=c%1<.34;px('#6b4a2c',44,28,8,22);for(let i=0;i<6;i++)px(i%2?'#d08a45':'#8f5a2c',43,29+i*3,10,2);px('#39424f',40,49,16,3);disc(zap?'#eaf6ff':'#9fb2c6',48,22,6);px('#fff',45,19,2,2);
 const P=[[19,61],[76,60],[34,66],[62,67],[9,68],[88,68],[48,61]];
 if(zap){const[hx,hy]=P[n-1];for(let k=0;k<2;k++){let x=48,y=22;for(let i=1;i<=9;i++){const u=i/9,a=mix(48,hx,u)+(random()-.5)*9*(1-u),b=mix(22,hy-8,u)+(random()-.5)*7*(1-u),s=max(abs(a-x),abs(b-y),1);for(let j=0;j<s;j++)px(k?'#8cc8ff':'#f2fbff',mix(x,a,j/s),mix(y,b,j/s),1,1);x=a;y=b;}}}
 P.slice(0,n).sort((a,b)=>a[1]-b[1]).forEach(([x,y])=>{px('#8596ab',x-8,y+1,17,1);px('#12131c',x-8,y-1,16,2);px('#12131c',x-5,y-10,10,9);px('#7c2432',x-5,y-4,10,2);px('#3a3f52',x-4,y-9,1,5);});
 for(let i=0;i<22;i++)px('#e6eef7',(i*31+sin(t+i)*4+t*3)%96,(i*23+t*9)%72,1,1);}],
['Fight Club',t=>{const s=sin(t*1.5),lx=48+s*13;px('#1b2320',0,0,96,72);for(let j=0;j<8;j++)for(let i=0;i<9;i++)px((i+j)%3?'#222c27':'#26322c',i*12-(j%2)*6,j*6,11,5);px('#141a18',0,48,96,24);
 tx.globalAlpha=.16;poly('#e9f0a0',[[lx-3,13],[lx+3,13],[lx+38,71],[lx-38,71]]);poly('#e9f0a0',[[lx-2,13],[lx+2,13],[lx+24,71],[lx-24,71]]);tx.globalAlpha=1;
 for(let i=0;i<13;i++)px('#0c100e',mix(48,lx,i/12),i,1,1);px('#3b3f38',lx-2,11,4,3);disc('#fff6b0',lx,16,3);
 disc('#0c110f',48-s*3,62,29,5);poly('#a83f63',[[22,50],[74,50],[77,60],[72,64],[24,64],[19,60]]);poly('#ee8fb0',[[24,42],[72,42],[77,50],[77,57],[19,57],[19,50]]);poly('#f9b7cc',[[26,43],[70,43],[74,49],[22,49]]);px('#d76e94',28,52,40,1);px('#fff',28+((t*9)%60<38?(t*9)%60:0),44,5,1);
 for(let i=0;i<9;i++){const u=(t*.22+i*.137)%1,x=16+i*8+sin(t*2+i)*3,r=1+i%3;disc('#dfeee8',x,58-u*50,r+1);disc('#26332e',x,58-u*50,r);px('#fff',x-1,57-u*50,1,1);}}],
['Whiplash',t=>{px('#0c0806',0,0,96,72);tx.globalAlpha=.5;poly('#3d220d',[[36,0],[60,0],[92,60],[4,60]]);poly('#6b3b12',[[41,0],[55,0],[76,60],[20,60]]);tx.globalAlpha=1;disc('#4a290f',48,61,44,8);
 const q=t*7,a=abs(sin(q)),b=abs(cos(q)),cr=(t%2.4)<.35?sin(t*60)*1.5:0;
 for(const[x,d]of[[16,cr],[80,-cr]]){px('#7d7f88',x,27,1,36);px('#7d7f88',x-4,62,9,1);poly('#e8b13c',[[x-13,27+d],[x+13,25-d],[x+13,26-d],[x-13,29+d]]);px('#fff0b0',x-4,26,6,1);}
 disc('#8f1d1d',48,53,15);disc('#f0e6d2',48,53,12);disc('#d9ccb2',48,53,4);for(const[x,y]of[[33,36],[63,36]]){px('#a92626',x-9,y,18,10);px('#f4ecdc',x-9,y-1,18,2);px('#d6d8de',x-9,y+9,18,1);}px('#c9ccd4',20,48,16,7);px('#f6f0e2',20,47,16,2);px('#c9ccd4',61,48,15,8);px('#f6f0e2',61,47,15,2);
 poly('#14100f',[[37,34],[40,20],[56,20],[59,34]]);disc('#d9a47c',48,14,5,6);px('#2a1812',43,7,10,5);px('#2a1812',42,9,2,5);px('#f4f4f4',45,20,6,4);
 const st=(x0,y0,x1,y1)=>{for(let i=0;i<=16;i++)px('#f3d9a4',mix(x0,x1,i/16),mix(y0,y1,i/16),1,2);};disc('#d9a47c',37,28-a*5,2);disc('#d9a47c',59,28-b*5,2);st(37,28-a*5,26,45-a*22);st(59,28-b*5,70,45-b*22);
 if(a<.2)for(let i=0;i<4;i++)px('#fff',22+i*3,43-i%2*2,1,1);if(b<.2)for(let i=0;i<4;i++)px('#fff',66+i*3,43-i%2*2,1,1);for(let i=0;i<4;i++){const u=(t*1.1+i*.25)%1;px('#a9dcf5',48+(i-1.5)*6*(1+u),12+u*u*24,1,2);}}],
['Shutter Island',t=>{bands(0,48,['#1a222c','#222d38','#2c3a46','#384953','#465a62']);const a=t*.9,c=cos(a),L=62;
 if(sin(a)>-.25){tx.globalAlpha=.3+.25*max(0,sin(a));const e=L+c*100;poly('#fff3b8',[[L,13],[L,17],[e,15+13],[e,15-13]].sort(()=>0));tx.globalAlpha=1;}
 for(let i=0;i<6;i++)disc('#2a3540',((i*23+t*2)%130)-16,5+i%2*4,15,4);
 poly('#171d22',[[38,50],[46,40],[55,35],[72,35],[84,42],[96,47],[96,58],[36,58]]);poly('#262f35',[[46,41],[55,36],[71,36],[66,42],[52,46]]);px('#171d22',80,34,1,9);disc('#171d22',80,33,4,3);px('#171d22',88,38,1,8);disc('#171d22',88,37,3,3);
 poly('#d7d5cb',[[58,36],[60,18],[65,18],[67,36]]);px('#a8352d',59,28,8,4);px('#a8352d',60,21,5,3);px('#23272c',58,17,9,1);px('#fff0a0',60,12,5,5);px('#23272c',59,10,7,2);px('#23272c',61,8,3,2);if(sin(a)>.8)disc('#fffbe0',62,14,5);
 for(let r=0;r<5;r++){const y=50+r*5;px(['#23404a','#1e3842','#19303a','#142831','#102129'][r],0,y,96,6);for(let i=0;i<9;i++)px(r<2?'#7f9ca3':'#55747d',((i*14+r*6+sin(t*1.3+r)*5)%104+104)%104-5,y+sin(t*2+i+r),6,1);}
 const f=8+(t*1.6)%34,by=55+sin(t*2);poly('#0d1115',[[f,by],[f+17,by],[f+14,by+5],[f+2,by+5]]);px('#c9cdc8',f+4,by-4,8,4);px('#ffd36b',f+6,by-3,1,1);px('#ffd36b',f+9,by-3,1,1);px('#0d1115',f+6,by-7,2,3);rain('#8ea3ab',34,t,62,.35);}],
['Prisoners',t=>{bands(0,46,['#10141c','#151b25','#1b232e','#232d38']);for(let i=0;i<5;i++){const x=i*23-4;px('#0c1017',x,30,15,16);poly('#0c1017',[[x-2,31],[x+7,23],[x+17,31]]);}px('#d99a4a',23,36,3,3);px('#1d242d',0,46,96,26);px('#2c3742',0,46,96,1);
 const tr=(x,y,l,a,w)=>{const X=x+cos(a)*l,Y=y-sin(a)*l;for(let i=0;i<=l;i++)px('#07090d',mix(x,X,i/l),mix(y,Y,i/l),w,1);if(l>5){tr(X,Y,l*.68,a+.5,max(1,w-1));tr(X,Y,l*.66,a-.45,max(1,w-1));}};tr(83,50,19,1.65,3);
 const y=31;tx.globalAlpha=.22;poly('#ffe6a0',[[15,y+15],[15,y+19],[-2,y+31],[-2,y+12]]);tx.globalAlpha=1;
 px('#b9b09a',18,y,46,22);px('#b9b09a',14,y+10,6,12);poly('#b9b09a',[[14,y+11],[19,y+2],[22,y+2],[22,y+11]]);poly('#27323b',[[15,y+10],[19,y+3],[21,y+3],[21,y+10]]);px('#d8d0bb',18,y,46,2);px('#7a4a2c',14,y+13,50,2);px('#a8683c',14,y+15,50,1);px('#8d8570',55,y+4,7,17);px('#2b333a',56,y+6,4,4);
 const g=sin(t*.9)>-.5;px(g?'#f0b04e':'#2b333a',27,y+5,10,6);px(g?'#f0b04e':'#2b333a',41,y+5,9,6);if(g){const s=30+sin(t*.6)*12;if(s>27&&s<34)px('#3a2616',s,y+6,3,5);else if(s>40&&s<47)px('#3a2616',s,y+6,3,5);}px('#8d8570',32,y+5,1,6);
 px('#fff0b4',13,y+16,2,3);px('#c8382c',63,y+17,1,3);for(const x of[24,52]){disc('#0b0d11',x,y+22,5);disc('#7d8288',x,y+22,2);}px('#11161c',10,y+27,58,2);
 for(let i=0;i<8;i++){const u=(t*1.4+i*.3)%1;px('#5b6b78',(i*31+floor(t*1.4+i*.3)*17)%96-u*2,62+(i*5)%9,2+u*4,1);}px('#4a3c22',26,65,12,1);px('#4a3c22',40,67,10,1);rain('#8394a1',46,t,78,.18);}]];
const tvbar=$('#tvbar'),tvT=tvbar.querySelector('b');
function tvNext(){ch=ch%FILM.length+1;chT=now;tvT.textContent=FILM[ch-1][0];}
function tvWatch(){if(focus&&focus!=='tv')return;if(focus!=='tv'){last=document.activeElement;focus='tv';document.body.classList.add('open');tk=null;play(null);tvbar.hidden=false;tvbar.querySelector('.nx').focus({preventScroll:true});}tvNext();}
tvbar.querySelector('.nx').onclick=tvNext;tvbar.querySelector('.bk').onclick=()=>close();

let last=null;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function open(id,k){if(document.body.classList.contains('plain')){$('#'+id).scrollIntoView();return;}if(SEC[id])return secOpen(id);last=document.activeElement;focus=id;panel.innerHTML='<div class="bar"><button class="x">Close</button></div>'+$('#'+id).innerHTML;panel.querySelector('.bar').prepend(panel.querySelector('h2'));panel.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));panel.classList.add('on');panel.inert=false;panel.scrollTop=0;panel.querySelector('.x').onclick=close;panel.querySelector('.x').focus({preventScroll:true});document.body.classList.add('open');if(id==='about')K.wave=now;tk=null;play(null);if(id==='projects')panel.querySelectorAll('article').forEach((a,i)=>{const b=document.createElement('button'),n=document.createElement('p');b.className='play';b.textContent='See it on the island';b.onclick=()=>play(i);n.className='m note';n.textContent=NOTE[i];n.hidden=true;a.querySelector('.k').before(b,n);dress(a,i);});if(k!==undefined)go(k);}
function go(k){const a=panel.querySelectorAll('article')[k];if(tk!==k)play(k);setTimeout(()=>panel.scrollTo({top:a.offsetTop-panel.querySelector('.bar').offsetHeight-6,behavior:'smooth'}),60);}
function close(){tvbar.hidden=true;if(SEC[focus]){secClose();return;}tk=null;play(null);focus=null;panel.classList.remove('on');panel.inert=true;document.body.classList.remove('open');last&&last.focus&&last.focus({preventScroll:true});}
addEventListener('keydown',e=>{if(e.key==='Escape'&&focus)close();});
$$('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open));
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;const pl=()=>$('#pause').textContent=paused?'Play':'Pause';pl();$('#pause').onclick=()=>{paused=!paused;pl();};
$('#factsb').onclick=()=>{close();const p=document.body.classList.toggle('plain');$('#factsb').textContent=p?'Back to pond':'Just the facts';scrollTo(0,0);};
const LB=[['experience',()=>lap.getWorldPosition(V()).add(V(0,-.35,1.0))],['projects',()=>V(.72,.2,6.3)],['about',()=>K.head.getWorldPosition(V()).add(V(0,small()?1.9:1.45,0))],['contact',()=>mail.getWorldPosition(V()).add(V(0,-.35,.6))]].map(([id,f])=>({el:$(`#labels [data-open=${id}]`),f}));
let want=null;$$('nav [data-open]').forEach(b=>{b.onmouseenter=b.onfocus=()=>want=b.dataset.open;b.onmouseleave=b.onblur=()=>want=null;});const touch=matchMedia('(hover:none)').matches;if(matchMedia('(pointer:coarse)').matches||innerWidth<800)$('#hero .h').textContent='Tap a glowing koi to see a project, or the water to feed them. Poke anything else.';if(Q.has('card')){document.body.classList.add('cardshot');$('#hero p').innerHTML='Software engineer at OneAuris, CS senior at UB';}const KL=$$('#kl span'),load0=performance.now();
function labels(){const intro=touch||performance.now()-load0<6500,h=over&&hov?hov.id:null;for(const l of LB){const id=l.el.dataset.open;l.el.classList.toggle('show',h===id||want===id);}const put=[];KL.forEach((e,i)=>{const on=!focus&&(want==='projects'||(h==='koi'&&hov.k===i));e.classList.toggle('show',on);if(on){let[x,y]=toS(V(...koi[i].mid).add(V(0,.55,0)));for(let n=0;n<4;n++)for(const q of put)if(abs(q[0]-x)<98&&abs(q[1]-y)<34)y=q[1]-35;put.push([x,y]);e.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;}});}
const toS=v=>{v.project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};

/* ---- pinned pages: real page content held exactly on a 3D surface ---- */
const dimE=$('#dim');let lk=0,lkT=0,L0=null,job=0,cur=null;const desk=$('#desk'),album=$('#album');
const ez=k=>k*k*(3-2*k);
const SEC={experience:{el:desk,m:()=>K.scr,hw:.42,hh:.27,s:1.12,tilt:.32,g:lap,w:.72,h:.70,max:1240,fy:.445,draw:()=>art()},
 about:{el:album,m:()=>K.alb,hw:.72,hh:.48,s:ALS,tilt:ALT-.64,g:alb,w:.86,h:.86,max:1500,fy:.495,fs:1160,draw:()=>{}},
 contact:{el:$('#card2'),m:()=>K.cardP,hw:.75,hh:.5,s:1.1,tilt:0,g:mail,w:.84,h:.76,max:1320,fy:.46,fs:1000,pose:t=>cardPose(t),draw:()=>{}}};
for(const k in SEC){const s=SEC[k];s.ph=2*s.hh*cos(s.tilt);s.a=2*s.hw/s.ph;s.LH=s.ph*s.s;}
const LC0=()=>SEC[cur].m().getWorldPosition(V());
const secBox=()=>{const s=SEC[cur];if(small())return{x:10,y:12,w:W-20,h:H-24};const w=min(W*s.w,H*s.h*s.a,s.max),h=w/s.a;return{x:(W-w)/2,y:H*s.fy-h/2,w,h};};
const lapCam=()=>{const s=SEC[cur],w=small()?W*.94:secBox().w;return{vh:s.LH*H/(w/s.a),fx:.5,fy:small()?.3:s.fy,yaw:s.g.rotation.y};};
function lapView(dt){ // the object stays the anchor, so zooming in and out never swims
 const to=SEC[focus]?1:0,ps=SEC[cur].pose;if(to&&!L0){ps&&ps(0);const[x,y]=toS(LC0());L0={vh:Z.vh,fx:x/W,fy:y/H,yaw:Z.yaw};}
 lkT=calm?to:clamp(lkT+(to?dt/.9:-dt/.65),0,1);lk=ez(lkT);ps&&ps(lkT);const e=lapCam(),k=lk;Z.t.copy(LC0());Z.vh=Math.exp(mix(Math.log(L0.vh),Math.log(e.vh),k));
 const q=(1/Z.vh-1/L0.vh)/(1/e.vh-1/L0.vh),m=mix(k,clamp(q,0,1),.35);Z.fx=mix(L0.fx,e.fx,m);Z.fy=mix(L0.fy,e.fy,m);Z.yaw=mix(L0.yaw,e.yaw,k);
 if(!to&&lkT===0){L0=null;SEC[cur].el.classList.remove('on');document.body.classList.remove('open');if(after){const f=after;after=null;setTimeout(f,350);}}}
let after=null;
const quad=()=>{const s=SEC[cur];return[[-s.hw,s.hh],[s.hw,s.hh],[-s.hw,-s.hh]].map(([x,y])=>toS(s.m().localToWorld(V(x,y,0))));};
function pin(){dimE.style.opacity=lk;if(!L0)return;const el=SEC[cur].el,b=secBox(),[a,r,d]=quad(),k=small()?sm(.45,1,lkT):sm(.93,1,lkT),I=(v,i)=>mix(v,i,k);el.style.width=b.w+'px';el.style.height=b.h+'px';
 if(SEC[cur].fs&&!small())el.style.fontSize=clamp(b.w/SEC[cur].fs,.66,1.25)*16+'px';else el.style.fontSize='';
 el.style.transform=lkT===1?`translate(${Math.round(b.x)}px,${Math.round(b.y)}px)`:`matrix(${I((r[0]-a[0])/b.w,1)},${I((r[1]-a[1])/b.w,0)},${I((d[0]-a[0])/b.h,0)},${I((d[1]-a[1])/b.h,1)},${I(a[0],b.x)},${I(a[1],b.y)})`;SEC[cur].draw();}
function secOpen(id){if(L0)return;last=document.activeElement;cur=id;focus=id;const el=SEC[id].el;el.classList.add('on');el.inert=false;document.body.classList.add('open');tk=null;play(null);if(id==='experience')pickJob(0);else if(id==='about')albumOpen();el.focus({preventScroll:true});}
function secClose(){if(cur==='experience'&&!look.hidden)return closeLook();if(cur==='about'&&!zoomE.hidden)return unzoom();focus=null;SEC[cur].el.inert=true;still();last&&last.focus&&last.focus({preventScroll:true});}

/* ---- About: the photo album ---- */
const abP=$$('#about p').map(p=>p.textContent),[fg,dac]=abP[1].split(/(?<=\.) (?=With the)/);
const PH=[{id:'vb',vid:'volleyball',cap:'Volleyball at Broadview Arena',act:'ball',alt:'Kevin setting a volleyball in a campus arena, then a run-up and a spike'},
{id:'gym',cap:'Gymrat?',act:'gym',alt:'Kevin’s island character curling two dumbbells'},
{id:'tv',cap:'Movies and shows',act:'tv',alt:'The old TV on the island, glowing at night'},
{id:'directors',cap:'Forge directors, 2026',src:'directors.jpg',alt:'The UB Forge directors posing on a brick stairwell'},
{id:'demo-day',cap:'Demo Day at 43North',src:'demo-day.jpg',alt:'Collage of students presenting projects at the 2026 Forge Demo Day'},
{id:'jeopardy',cap:'Jeopardy night',src:'jeopardy.jpg',alt:'Collage of students laughing and cheering at Forge Jeopardy night'},
{id:'rally',cap:'Presenting Rally with the team',src:'rally.jpg',alt:'The four-person Rally team presenting behind a podium, next to the app’s profile screen'},
{id:'pol1',raw:1,cap:'UB Hacking 2026',src:'polaroid-1.jpg',alt:'Polaroid of the four-person team, handwritten UB Hacking 2026'},
{id:'pol2',raw:1,cap:'Most Over-Engineered Hack',src:'polaroid-2.jpg',alt:'Polaroid of the team holding their prizes, handwritten Most Over-Engineered Hack'},
{id:'dressed',cap:'Dressed up for once',src:'dressed-up.jpg',alt:'Six friends in kurtas at a party with purple lights'},
{id:'snow',cap:'Night on the slopes',src:'snow.jpg',alt:'A big group with snowboards at night under pine trees'},
{id:'vt',vid:'vermont',cap:'Vermont, 2024',alt:'Friends in ski goggles circling up in a kitchen, filmed from above'},
{id:'bridge',cap:'New York, late',src:'bridge.jpg',alt:'Four friends by the water with the Manhattan Bridge lit up behind them'},
{id:'mirror',cap:'Seven people, one mirror',src:'mirror.jpg',alt:'Seven friends squeezed into a mirror selfie'}];
const pic=p=>p.vid?`<video muted loop playsinline preload="none" data-poster="/island/img/about/${p.vid}.jpg" aria-label="${p.alt}"><source src="/island/img/about/${p.vid}.mp4" type="video/mp4"></video>`:p.src?`<img decoding="async" data-src="/island/img/about/${p.src}" alt="${p.alt}">`:`<canvas role="img" aria-label="${p.alt}"></canvas>`;
const print=i=>`<button class="print p-${PH[i].id}${PH[i].raw?' raw':''}" data-p="${i}"><span class="im">${pic(PH[i])}</span><span class="cap">${PH[i].cap}</span></button>`;
album.innerHTML=`<button class="x">Close</button><div class="book"><div class="page p1"><h2>About me</h2><p>${abP[0]}</p>${print(0)}<div class="row">${print(1)}${print(2)}</div></div><div class="page p4"><h3>With friends</h3><div class="row r1">${print(10)}${print(11)}</div><div class="row r2">${print(12)}${print(13)}</div></div><div class="leaf"><div class="page p2"><p class="f">${fg}</p><div class="row three">${print(3)}${print(4)}${print(5)}</div><div class="row two">${print(6)}<p class="win"><b>First place</b>${dac}</p></div><p class="sk">${abP[2]}</p><button class="turn">More photos</button></div><div class="page p3"><h3>Winning with yooNova</h3><div class="row pols">${print(7)}${print(8)}</div>${print(9)}<button class="turn">First page</button></div></div></div><div class="zoom" hidden role="dialog" aria-label="Photo"><div class="big"></div><p class="zc"></p><div class="zb"><button class="see play">See it on the island</button><button class="back play">Back to the album</button></div></div>`;
const vids=[...album.querySelectorAll('.print video')],vid=vids[0],zoomE=album.querySelector('.zoom');let zFrom=null;
album.querySelector('.x').onclick=()=>{zoomE.hidden=true;close();};
let spread=0;const roll=()=>{if(!calm)vids.forEach((v,i)=>small()||i===spread?v.play().catch(()=>{}):v.pause());},still=()=>vids.forEach(v=>v.pause());
function turn(n,quiet){spread=n;album.classList.toggle('turned',n===1);[0,1,1,0].forEach((_,i)=>{const s=i<2?0:1;album.querySelector('.p'+(i+1)).inert=!small()&&s!==n;});if(!quiet){roll();album.querySelector(n?'.p3 .turn':'.p2 .turn').focus({preventScroll:true});}}
album.querySelector('.p2 .turn').onclick=()=>turn(1);album.querySelector('.p3 .turn').onclick=()=>turn(0);addEventListener('resize',()=>turn(spread,true));
album.addEventListener('keydown',e=>{if(!zoomE.hidden||small())return;if(e.key==='ArrowRight'&&!spread)turn(1);if(e.key==='ArrowLeft'&&spread)turn(0);});
function wake(){album.querySelectorAll('[data-src],[data-poster]').forEach(e=>{if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src;}if(e.dataset.poster){e.poster=e.dataset.poster;delete e.dataset.poster;}});}
$$('[data-open=about]').forEach(b=>b.addEventListener('pointerenter',wake));
function albumOpen(){wake();zoomE.hidden=true;album.scrollTop=0;turn(0,true);K.wave=now;roll();}
album.querySelectorAll('.print').forEach(b=>b.onclick=()=>{const p=PH[b.dataset.p],big=zoomE.querySelector('.big');zFrom=b;big.innerHTML='';const s=b.querySelector('video,img,canvas'),n=s.cloneNode(true);n.className='z-'+p.id;
 if(n.tagName==='CANVAS'){n.width=s.width;n.height=s.height;n.getContext('2d').drawImage(s,0,0);if(p.id==='gym')gymC.push(n);}if(n.tagName==='VIDEO'){n.muted=true;n.controls=calm;big.append(n);still();if(!calm)n.play().catch(()=>{});}else big.append(n);
 zoomE.querySelector('.zc').textContent=p.cap;const see=zoomE.querySelector('.see');see.hidden=!p.act;see.onclick=()=>{zoomE.hidden=true;after=()=>act({id:p.act});close();};wake();zoomE.hidden=false;zoomE.querySelector(p.act?'.see':'.back').focus({preventScroll:true});});
function unzoom(){zoomE.hidden=true;zoomE.querySelector('.big').innerHTML='';gymC.length=1;roll();zFrom&&zFrom.focus({preventScroll:true});}
zoomE.querySelector('.back').onclick=unzoom;zoomE.onclick=e=>{if(e.target===zoomE)unzoom();};
// "photos" taken of the island itself
const gymC=[album.querySelector('.p-gym canvas')],gymF=[];
function snap(t,yw,pt,vh,lift=0){const w=760,h=570,c=new THREE.OrthographicCamera(-vh*w/h/2,vh*w/h/2,vh/2,-vh/2,.1,90),D=30,o=document.createElement('canvas');o.width=w;o.height=h;c.position.set(t.x+sin(yw)*cos(pt)*D,t.y+sin(pt)*D,t.z+cos(yw)*cos(pt)*D);c.lookAt(t);renderer.setPixelRatio(1);renderer.setSize(w,h,false);const a=[kL.intensity,hemi.intensity];kL.intensity+=lift*10;hemi.intensity+=lift;renderer.render(scene,c);[kL.intensity,hemi.intensity]=a;const x=o.getContext('2d'),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#131a47');g.addColorStop(1,'#3a3468');x.fillStyle=g;x.fillRect(0,0,w,h);x.drawImage(renderer.domElement,0,0);return o;}
function shoot(){mood(5);lap.visible=alb.visible=false;const put=(c,s)=>{c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);};const keep=[K.r,K.l].map(o=>[o,o.a.rotation.clone(),o.e.rotation.clone()]),hd=K.head.rotation.clone(),bells=[K.r,K.l].map(o=>{const b=db.clone();b.scale.setScalar(.8);b.position.set(0,-.38,.0);b.rotation.set(0,0,0);b.children.forEach(m=>m.position.y=0);o.e.add(b);return b;});
 K.head.rotation.set(-.12,-.05,0);for(const q of[0,1]){[K.r,K.l].forEach((o,i)=>{const up=i?q:1-q;o.a.rotation.set(-.35,0,(i?1:-1)*.30);o.e.rotation.set(up?-2.15:-.75,0,0);});K.head.rotation.z=q?.09:-.09;gymF.push(snap(kev.getWorldPosition(V()).add(V(0,1.02,0)),.78,.16,3.05,1));}
 bells.forEach(b=>b.removeFromParent());keep.forEach(([o,a,e])=>{o.a.rotation.copy(a);o.e.rotation.copy(e);});K.head.rotation.copy(hd);put(gymC[0],gymF[0]);
 drawTV();put(album.querySelector('.p-tv canvas'),snap(tv.getWorldPosition(V()).add(V(0,.86,0)),-.38,.3,2.7,.2));lap.visible=alb.visible=true;resize();}
SEC.about.draw=()=>{if(!gymF.length||paused)return;const f=gymF[floor(performance.now()/520)%2];gymC.forEach(c=>{if(c.f!==f){c.f=f;c.getContext('2d').drawImage(f,0,0);}});};

/* ---- Contact: a postcard out of the mailbox. Details come from the page's own Contact section ---- */
const cardE=$('#card2'),ctA=$$('#contact a'),mailA=ctA.find(a=>a.protocol==='mailto:'),LINKS=ctA.filter(a=>a!==mailA).map(a=>[a.textContent,(a.textContent==='X'?'@':'')+a.pathname.split('/').filter(Boolean).pop(),a.href]);let flagUp=0,flagA=0,mailGo=h=>{location.href=h;};
function cardPose(t){const a=sm(.04,.36,t),b=sm(.26,.84,t),c=K.card;c.visible=t>0;K.door.rotation.x=sm(0,.22,t)*1.95;
 c.position.set(0,mix(1.23,2.5,b),mix(mix(-.05,.95,a),.5,b)+sin(b*PI)*.35);c.rotation.x=mix(-PI/2,-.64,b);c.rotation.z=sin(b*PI)*.16;c.scale.setScalar(mix(.27,1,b));cardE.style.opacity=sm(.40,.58,t);}
cardE.innerHTML=`<button class="x">Close</button><div class="in"><div class="msg"><h2>Say hi</h2><p>The fastest way to reach me is email.</p><div class="em"><a></a><button class="cp">Copy</button></div><label for="note">Or write it right here</label><textarea id="note" placeholder="Hi Kevin," spellcheck="true"></textarea><button class="send play">Send with your email app</button><p class="st" role="status"></p></div>
<div class="adr"><div class="post"><svg viewBox="0 0 190 90" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="45" cy="45" r="40"/><circle cx="45" cy="45" r="29"/>${[22,36,50,64].map(y=>`<path d="M88 ${y}q12-8 24 0t24 0 24 0 24 0"/>`).join('')}</g><text x="45" y="42" text-anchor="middle">Buffalo</text><text x="45" y="56" text-anchor="middle">NY</text></svg><div class="stamp"><canvas role="img" aria-label="A stamp showing the island"></canvas></div></div><ul>${LINKS.map(([n,h,u])=>`<li><a href="${u}" target="_blank" rel="noopener"><span>${n}</span><b>${h}</b></a></li>`).join('')}</ul><p class="sg">Kevin</p></div></div>`;
const emA=cardE.querySelector('.em a');emA.href=mailA.href;emA.textContent=mailA.textContent;
const note=$('#note'),stE=cardE.querySelector('.st'),cp=cardE.querySelector('.cp');let cpT=0;
cardE.querySelector('.x').onclick=()=>close();
cp.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(emA.textContent);}catch{const t=document.createElement('textarea');t.value=emA.textContent;cardE.append(t);t.select();ok=document.execCommand('copy');t.remove();cp.focus();}cp.textContent=ok?'Copied':'Select it to copy';clearTimeout(cpT);cpT=setTimeout(()=>cp.textContent='Copy',2000);};
const mailHref=()=>mailA.href+'?subject='+encodeURIComponent('Hi from your island')+'&body='+encodeURIComponent(note.value.trim());
cardE.querySelector('.send').onclick=()=>{if(!note.value.trim()){stE.textContent='Write something first.';note.focus();return;}stE.textContent='';mailGo(mailHref());after=()=>{flagUp=1;say('Over to your email app',mail,3.2);};close();};
note.oninput=()=>{stE.textContent='';};
function stampShot(){lanterns();renderer.initTexture(K.cardP.material.map);K.card.visible=true;snap(mail.getWorldPosition(V()).add(V(0,1.2,0)),0,.5,4);K.card.visible=false;mist.forEach(m=>m.visible=false);const s=snap(V(.1,1.35,-.6),0,.5,9.2,.35);mist.forEach(m=>m.visible=true);const c=cardE.querySelector('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);}

/* ---- the laptop ---- */
const JOBS=$$('#experience .job').map(j=>{const[role,when]=j.querySelector('.m').textContent.split('. ');return{n:j.querySelector('h3').textContent,role,when,p:j.querySelectorAll('p')[1].textContent,li:[...j.querySelectorAll('li')].map(l=>l.textContent),site:j.querySelector('.site')?.outerHTML||'',shots:[...j.querySelectorAll('.jobshots img')].map(i=>({src:i.getAttribute('src'),alt:i.alt}))};});
const AC=['#ffd166','#ff8a5c','#8ab6ff','#7fe0c3'];
desk.innerHTML=`<header><h2>Experience</h2><button class="x">Close</button></header><div class="files" role="tablist" aria-label="Jobs">${JOBS.map((j,i)=>`<button role="tab" id="jt${i}" aria-controls="jobp" style="--a:${AC[i]}"><b>${j.n}</b><span>${j.when}</span></button>`).join('')}</div><div id="jobp" role="tabpanel" tabindex="0"><canvas aria-hidden="true"></canvas><div class="shots" hidden></div><div class="tx"></div></div><div class="look" hidden><img alt=""><button>Back to the laptop</button></div>`;
const look=desk.querySelector('.look');let lookFrom=null;
function openLook(b,s){lookFrom=b;const i=look.querySelector('img');i.src=s.src;i.alt=s.alt;look.hidden=false;[...desk.children].forEach(e=>{if(e!==look)e.inert=true;});look.querySelector('button').focus({preventScroll:true});}
function closeLook(){look.hidden=true;[...desk.children].forEach(e=>e.inert=false);lookFrom&&lookFrom.focus({preventScroll:true});}
look.onclick=e=>{if(e.target.tagName!=='IMG')closeLook();};
const tabs=[...desk.querySelectorAll('[role=tab]')],jp=$('#jobp'),ac=jp.querySelector('canvas');let jobT=0;
function pickJob(i){job=i;jobT=performance.now();const j=JOBS[i];tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;});jp.setAttribute('aria-labelledby','jt'+i);jp.style.setProperty('--a',AC[i]);jp.querySelector('.tx').innerHTML=`<h3>${j.n}</h3><p class="r">${j.role}</p><p class="s">${j.p}</p>${j.site}${j.li.length?`<ul>${j.li.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}`;jp.scrollTop=0;
 const sh=jp.querySelector('.shots'),on=cur==='experience'&&j.shots.length>0;sh.hidden=!on;jp.querySelector('canvas').hidden=on;jp.querySelector('canvas').style.display=on?'none':'';sh.innerHTML='';if(on)j.shots.forEach(s=>{const b=document.createElement('button'),m=new Image();m.src=s.src;m.alt=s.alt;b.append(m);b.setAttribute('aria-label','Enlarge: '+s.alt);b.onclick=()=>openLook(b,s);sh.append(b);});}
tabs.forEach((t,i)=>{t.onclick=()=>pickJob(i);t.onkeydown=e=>{const n={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i+3,ArrowLeft:i+3,Home:0,End:3}[e.key];if(n===undefined)return;e.preventDefault();pickJob(n%4);tabs[n%4].focus();};});
desk.querySelector('.x').onclick=()=>close();pickJob(0);
// one small moving picture per job
const rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
const ART=[(c,w,h,t)=>{const sx=w*.44,y=h/2;for(let i=0;i<4;i++){const u=((t*.16+i/4)%1),x=mix(-60,sx+30,u);c.save();c.beginPath();c.rect(0,0,sx,h);c.clip();c.translate(x,y+sin(i*9)*5);c.rotate(sin(i*5)*.07);rr(c,-27,-37,54,74,3,'#eef2ff');for(let l=0;l<6;l++)rr(c,-19,-27+l*10,[36,30,38,24,34,18][(l+i)%6],3.5,1,l===(i+2)%6?'#ff8a5c':'#a9b5d6');c.restore();}
 const g=c.createLinearGradient(sx-46,0,sx,0);g.addColorStop(0,'rgba(255,209,102,0)');g.addColorStop(1,'rgba(255,209,102,.38)');c.fillStyle=g;c.fillRect(sx-46,14,46,h-28);rr(c,sx-2,10,4,h-20,2,'#ffd166');
 const x0=sx+44,x1=w-34,n=6,p=(t*.64)%(n+2.5);rr(c,x0,y-1.5,x1-x0,3,1,'#3c4d72');for(let i=0;i<n;i++){const x=mix(x0,x1,i/(n-1)),on=clamp((p-i)*3,0,1),up=i%2?1:-1;c.fillStyle=on?'#ffd166':'#3c4d72';c.beginPath();c.arc(x,y,5+2*sin(on*PI),0,7);c.fill();c.globalAlpha=on;const bw=min(46,(x1-x0)/n*.8),bx=clamp(x-bw/2,x0-8,x1+8-bw);rr(c,bx,y+up*26-7,bw,5,2,'#eef2ff');rr(c,bx,y+up*26+2,bw*.62,5,2,'#8fa0cc');c.globalAlpha=1;}},
(c,w,h,t)=>{const fl=h-20,cx=w/2,d=min(w*.3,210);rr(c,cx-d-50,fl,2*d+100,3,1,'#ff8a5c');rr(c,cx-1.5,fl-62,3,62,1,'#eef2ff');for(let i=0;i<4;i++)rr(c,cx-8,fl-60+i*7,16,1.5,0,'#8fa0cc');const T=1.25,q=(t%T)/T,s=floor(t/T)%2?-1:1,bx=cx-s*d+s*2*d*q,by=fl-44-sin(q*PI)*(h-84);
 [[-1,'#8ab6ff'],[1,'#ffd166']].forEach(([k,f])=>{const near=k===-s?max(0,1-q*4):max(0,(q-.75)*4),j=near*9,x=cx+k*(d+6);rr(c,x-8,fl-30-j,16,30,6,f);c.fillStyle='#f0c39b';c.beginPath();c.arc(x,fl-38-j,8,0,7);c.fill();c.strokeStyle='#f0c39b';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x-k*5,fl-25-j);c.lineTo(x-k*(13-near*2),fl-28-j-near*20);c.stroke();});
 for(let i=1;i<7;i++){const u=q-i*.035;if(u<0)break;c.globalAlpha=.22*(1-i/7);c.fillStyle='#fff';c.beginPath();c.arc(cx-s*d+s*2*d*u,fl-44-sin(u*PI)*(h-84),8-i*.7,0,7);c.fill();}c.globalAlpha=1;c.save();c.translate(bx,by);c.rotate(t*5*s);c.fillStyle='#fff';c.beginPath();c.arc(0,0,9,0,7);c.fill();c.strokeStyle='#3f6fd8';c.lineWidth=2;c.beginPath();c.arc(-9,0,9,-.9,.9);c.moveTo(9,-7);c.arc(9,0,9,PI+.9,PI-.9,true);c.stroke();c.restore();},
(c,w,h,t)=>{const st=floor(t*1.1)%5,cx=w/2,u=min(w/620,1),X=x=>cx+x*u,lx=X(-280);for(let i=0;i<5;i++){const y=22+i*(h-44)/4;if(i===st)rr(c,lx-10,y-9,150*u,18,3,'rgba(138,182,255,.28)');rr(c,lx+(i===1||i===2?16:0),y-3,[96,74,88,60,82][i]*u,6,2,i===st?'#fff':'#6c7fac');}
 const B=[[0,'#8ab6ff'],[1,'#8ab6ff'],[2,'#8ab6ff']],hx=X(150);B.forEach(([i])=>{const on=st>=i,y=16+i*(h-32)/3,bh=(h-32)/3-8;c.globalAlpha=on?1:.25;rr(c,X(-60),y,110*u,bh,4,'#31456f');rr(c,X(-50),y+bh/2-3,34*u,6,2,'#c8d6ff');rr(c,X(18),y+bh/2-8,20*u,16,3,'#8ab6ff');c.globalAlpha=1;});
 [[0,0],[1,1],[2,0]].forEach(([i,j])=>{if(st<i+1)return;const bh=(h-32)/3-8,y=16+i*(h-32)/3+bh/2,ty=j?h-36:36,x=X(30);c.strokeStyle=st===i+1?'#ffd166':'#8ab6ff';c.lineWidth=2.5;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+60*u,y,hx-50*u,ty,hx-7,ty);c.stroke();c.fillStyle=c.strokeStyle;c.beginPath();c.moveTo(hx-1,ty);c.lineTo(hx-10,ty-5);c.lineTo(hx-10,ty+5);c.fill();});
 [36,h-36].forEach((y,j)=>{c.globalAlpha=st>=j+1?1:.25;for(let k=0;k<4;k++)rr(c,hx+k*32*u,y-14,28*u,28,3,k===(j?1:2)&&st===4?'#ffd166':'#4b6296');c.globalAlpha=1;});},
(c,w,h,t)=>{const cx=w/2;rr(c,cx-74,10,148,h*.44,5,'#eef2ff');const n=floor(t*3)%14;for(let i=0;i<8;i++){if(i>=n)break;rr(c,cx-60+(i%4)*32,20+floor(i/4)*16,[26,20,24,28][i%4],6,2,['#ff8a5c','#3f9f86','#d99a1c','#5a86d8'][(i*3)%4]);}
 const k=w<480?5:7,g=min(74,w/(k+.6));for(let i=0;i<k;i++){const x=cx+(i-(k-1)/2)*g,y=h-16,u=sin(t*1.5+i*2.4)>.45?1:0,a=clamp((sin(t*1.5+i*2.4)-.3)*4,0,1),f=['#ff8a5c','#8ab6ff','#ffd166','#7fe0c3','#c79bff'][i%5],sk=['#f0c39b','#b97f56','#e3ac80','#8a5a3c'][i%4];c.strokeStyle=sk;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x+13,y-6);c.lineTo(x+17,y-6-34*a);c.stroke();rr(c,x-16,y-14,32,34,9,f);c.fillStyle=sk;c.beginPath();c.arc(x,y-24,11,0,7);c.fill();c.fillStyle=['#2b2230','#5a3a26','#15151c'][i%3];c.beginPath();c.arc(x,y-26,11.5,PI*.95,PI*2.05);c.fill();}}];
function art(){const w=ac.clientWidth,h=ac.clientHeight;if(!w||!h)return;const d=min(devicePixelRatio||1,2);if(ac.width!==Math.round(w*d)||ac.height!==Math.round(h*d)){ac.width=Math.round(w*d);ac.height=Math.round(h*d);}const c=ac.getContext('2d');const z=max(h/142,.75);c.setTransform(d*z,0,0,d*z,0,0);c.clearRect(0,0,w/z,h/z);ART[job](c,w/z,h/z,paused?3.1:(performance.now()-jobT)/1000+1.2);}

/* ---- loop ---- */
let was=0,wasD=1,gave=false,hc=0,lt=0,ft=[],slow=0,nextJ=5;K.wave=.6;
// The browser's back button closes whatever is open instead of leaving the site.
let inHist=false,undoing=false;
function syncHistory(){const open=!!focus||document.body.classList.contains('plain');if(undoing||open===inHist)return;inHist=open;if(open)history.pushState({open:true},'');else{undoing=true;history.back();}}
addEventListener('popstate',()=>{if(undoing){undoing=false;return;}if(!inHist)return;inHist=false;if(focus)close();else if(document.body.classList.contains('plain'))$('#factsb').click();});
function frame(t){requestAnimationFrame(frame);syncHistory();const raw=(t-lt)/1000;lt=t;if(raw<=0||document.body.classList.contains('plain'))return;const dt=min(raw,.05),d=paused?0:dt;now+=d;view(dt);mood(dt);
 if(d){WU.t.value=now;const n=Math.ceil(d*120);for(let i=0;i<n;i++)for(const k of koi)k.step(d/n);for(const k of koi)k.mesh();
  if(now>nextJ){nextJ=now+6+random()*6;const k=koi[floor(random()*8)];if(pr(k.x,k.z)<.62)k.leap();}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.v.y-=9*d;b.m.position.addScaledVector(b.v,d);if(b.m.position.y<WY-.1){world.remove(b.m);bits.splice(i,1);}}
  for(let i=food.length-1;i>=0;i--){const f=food[i];f.t+=d;const q=clamp((f.t-.22)/.55,0,1);if(q<1){f.m.visible=q>0;f.y=9;f.m.position.set(mix(f.f.x,f.x,q),mix(f.f.y+.4,WY,q)+sin(q*PI)*1.3,mix(f.f.z,f.z,q));}else{if(f.y===9){ripple(f.x,f.z,.5);f.y=WY;}f.m.position.set(f.x,WY+.03,f.z);if(f.t>16){world.remove(f.m);food.splice(i,1);}}}
  for(const[g,p,k]of sway){g.rotation.x=(g.userData.rx??=g.rotation.x)+sin(now*1.1+p)*k;g.rotation.z=(g.userData.rz??=g.rotation.z)+cos(now*.9+p)*k;}
  for(const[g,p]of pads){g.position.y=WY+.045+sin(now*1.2+p)*.015;}
  mist.forEach(m=>{const u=(m.userData.s+now*.42)%1,a=m.userData.s*31;m.position.set(-.02+cos(a)*(.25+u*.55),WY+.05+sin(u*PI)*.34,-2.22+abs(sin(a))*(.1+u*.5));m.scale.setScalar(.05+.17*sin(u*PI));m.material.opacity=1-night*.35;});
  flies.forEach(f=>{const u=f.userData,b=sin(now*1.6+u.s);f.position.set(u.x+sin(now*.5+u.s)*.7,u.y+sin(now*.8+u.s*2)*.3,u.z+cos(now*.4+u.s)*.6);f.scale.setScalar(max(b,.05)*1.2);});
  bp.vy-=11*d;bp.y+=bp.vy*d;bp.x+=bp.vx*d;bp.z+=bp.vz*d;const fl=ground(bp.x,bp.z)+.40;if(bp.y<fl){bp.y=fl;bp.vy=bp.vy<-1.2?-bp.vy*.58:0;bp.vx*=.7;bp.vz*=.7;}if(now-bp.t>2){bp.vx=(BH[0]-bp.x)*1.2;bp.vz=(BH[1]-bp.z)*1.2;}ball.position.set(bp.x,bp.y,bp.z);ball.rotation.x+=bp.vz*d*2.4;ball.rotation.z-=bp.vx*d*2.4;if(bp.vy)ball.rotation.x+=d*2;
  // Kevin breathes, looks around, waves, tosses food
  const br=sin(now*1.7);K.body.scale.y=1+br*.012;K.body.rotation.x=.05+br*.008;let ry=clamp((ptr.on?ptr.x/W*2-1:0)*.8-.25,-.8,.55),rx=clamp((ptr.on?ptr.y/H*2-1:0)*.35,-.2,.35);if(focus==='about'){ry=-.55;rx=-.12;}if(tk===1){ry=-.1;rx=-.30;}if(tk===0){ry=-.15;rx=.05;}K.head.rotation.y+=(ry-K.head.rotation.y)*(1-Math.exp(-d*5));K.head.rotation.x+=(rx-K.head.rotation.x)*(1-Math.exp(-d*5));K.head.rotation.z=sin(now*.9)*.03;
  K.legs.forEach((l,i)=>l.rotation.x=.05+sin(now*1.5+i*2.2)*.10);
  const wv=now-K.wave,ts=now-(K.toss??-9),fx=now-(K.flex??-9);let ra=[-.72,0,-.16],re=-.75,la=[-.72,0,.16],le=-.75;if(wv>0&&wv<2.6){const q=sm(0,.3,wv)*sm(2.6,2.2,wv);la=[mix(la[0],-.15,q),0,mix(la[2],2.45,q)];le=mix(le,0,q);K.l.e.rotation.z=q*(.35+sin(now*11)*.45);}else K.l.e.rotation.z=0;
  if(ts<.8){const q=sm(0,.18,ts),z=sm(.18,.42,ts);ra=[mix(mix(-.72,-2.5,q),-1.1,z),0,-.2];re=mix(-1.2,-.1,z);}if(fx<1.9){const q=sm(0,.25,fx)*sm(1.9,1.6,fx);ra=[mix(ra[0],0,q),0,mix(ra[2],-1.5,q)];la=[mix(la[0],0,q),0,mix(la[2],1.5,q)];re=mix(re,0,q);le=mix(le,0,q);K.r.e.rotation.z=-q*(1.75+sin(now*9)*.12);K.l.e.rotation.z=q*(1.75+sin(now*9)*.12);}else K.r.e.rotation.z=0;
  if(tk===0){const l=lesson();if(l&&l[2]==='Kevin'){la=[-1.35+sin(now*3)*.2,0,.55];le=-.5+sin(now*3.7)*.3;}}const rw=reach(),pose=touchFace(rw);const s=1-Math.exp(-d*14);[[K.r,ra,re],[K.l,la,le]].forEach(([o,a,e])=>{o.a.rotation.x+=(a[0]-o.a.rotation.x)*s;o.a.rotation.z+=(a[2]-o.a.rotation.z)*s;o.e.rotation.x+=(e-o.e.rotation.x)*s;});pose();
  drift(d);lanterns();world.position.y=sin(now*.7)*.09*(1-lk);puffs.forEach((p,i)=>p.position.x+=sin(now*.12+i*2)*.0025);flagA+=(flagUp-flagA)*(1-Math.exp(-d*7));scrA+=((focus==='projects'?0:1)-scrA)*(1-Math.exp(-d*9));scr.scale.setScalar(1.15*max(scrA,.001));K.flag.rotation.x=mix(1.5,0,flagA)+sin(now*2)*.03;
  if(!K.tick||now-K.tick>(focus==='tv'?.045:.09)){K.tick=now;drawTV();K.code();}}
 renderer.render(scene,cam);
 takeover();pin();if(over&&!down&&(++hc%5===0)){hov=cast();cv.style.cursor=hov&&hov.id!=='fish'?'pointer':water()?'crosshair':'grab';}labels();for(const l of LB){const[x,y]=toS(l.f());l.el.style.transform=`translate(${clamp(x,58,W-58)}px,${y}px) translate(-50%,-50%)`;}
 if(now>sayT)bub.classList.remove('on');else if(bub.obj){const v=bub.obj===kev?K.head.getWorldPosition(V()).add(V(0,1.75,0)):bub.obj.getWorldPosition(V()).add(V(0,bub.obj===tv?2.75:1.0,0)),[x,y]=toS(v);bub.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;}
 if(raw<.25){ft.push(raw*1000);if(ft.length>90)ft.shift();if(ft.length===90&&ft.reduce((a,b)=>a+b)/90>21&&ds>.55){if(++slow>90&&!gave){const v=ft.reduce((a,b)=>a+b)/90;if(was&&v>was*.93){ds=wasD;gave=true;}else{was=v;wasD=ds;ds*=.82;}slow=0;ft.length=0;resize();}}else slow=0;}}
addEventListener('resize',resize);resize();for(let i=0;i<240;i++){now+=1/60;for(const k of koi)k.step(1/60);}K.wave=now+.7;nextJ=now+4;fk=0;
requestAnimationFrame(t=>{shoot();lt=t-16;frame(t);stampShot();resize();document.body.classList.add('ready');});
const st=$('#stars'),s2=$('#stars2');function stars(){const d=min(devicePixelRatio||1,2);[st,s2].forEach((c,j)=>{c.width=innerWidth*d;c.height=innerHeight*d;const x=c.getContext('2d');x.scale(d,d);sd=j?41:97;const n=innerWidth*innerHeight/(j?26000:7000);for(let i=0;i<n;i++){const y=R(innerHeight),a=(j?.95:R(.25,.75))*(1-.55*y/innerHeight);x.globalAlpha=a;x.fillStyle=['#fff','#cfdcff','#ffeec9'][floor(R(2.99))];x.beginPath();x.arc(R(innerWidth),y,j?R(1,1.7):R(.5,1.1),0,7);x.fill();}});}stars();addEventListener('resize',stars);setTimeout(()=>!paused&&release(3),900);
