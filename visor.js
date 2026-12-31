// Visor 360° de los interiores (vistas renderizadas a escala real, 3840x1920)
import * as THREE from './vendor/three.module.js';
export function visor(box,ESP,alCambiar){
 const cam=new THREE.PerspectiveCamera(72,1,.1,60),esc=new THREE.Scene(),r=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputColorSpace=THREE.SRGBColorSpace;box.prepend(r.domElement);r.domElement.setAttribute('aria-label','Vista de 360 grados. Arrastra para mirar alrededor.');r.domElement.tabIndex=0;
 const g=new THREE.SphereGeometry(20,72,48);g.scale(-1,1,1);g.rotateY(-Math.PI/2);const mk=()=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({transparent:true,opacity:0}));m.visible=false;esc.add(m);return m};let A=mk(),B=mk();
 const T={},load=k=>T[k]??=new Promise((ok,no)=>new THREE.TextureLoader().load(ESP[k].img,t=>{t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;ok(t)},undefined,no));
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let lon=0,lat=0,vx=0,vy=0,fov=72,act=null,mez=1,tocado=false,vivo=false,ult=0,pt=null,puntos=[];
 const cap=document.createElement('div');cap.className='pts';box.append(cap);
 const mira=()=>{const a=THREE.MathUtils.degToRad(lon),b=THREE.MathUtils.degToRad(lat);cam.lookAt(Math.cos(b)*Math.sin(a),Math.sin(b),-Math.cos(b)*Math.cos(a))};
 const dir=(lo,la)=>{const a=lo*Math.PI/180,b=la*Math.PI/180;return new THREE.Vector3(Math.cos(b)*Math.sin(a)*10,Math.sin(b)*10,-Math.cos(b)*Math.cos(a)*10)};
 async function ir(k){const e=ESP[k];if(!e||k===act)return;box.classList.add('cargando');let t;try{t=await load(k)}catch{box.classList.remove('cargando');return}box.classList.remove('cargando');act=k;[A,B]=[B,A];A.material.map=t;A.material.needsUpdate=true;A.visible=true;A.renderOrder=2;B.renderOrder=1;A.material.opacity=0;mez=0;lon=e.lon||0;lat=e.lat||0;vx=vy=0;fov=innerWidth<700?82:72;
  cap.innerHTML='';puntos=(e.ir||[]).map(([q,lo,la,n])=>{const b=document.createElement('button');b.className='pt';b.style.visibility='hidden';b.innerHTML='<i></i><span>'+n+'</span>';b.onclick=()=>ir(q);cap.append(b);return{b,v:dir(lo,la)}});alCambiar(k,e);r.domElement.dataset.listo=k}
 const C=r.domElement;let dist=0;const P=new Map();
 C.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);C.setPointerCapture(e.pointerId);tocado=true;pt=[e.clientX,e.clientY];vx=vy=0;dist=0});
 C.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist)fov=Math.max(38,Math.min(90,fov*dist/d));dist=d;return}const k=fov/C.clientHeight;vx=-(e.clientX-pt[0])*k;vy=(e.clientY-pt[1])*k;lon+=vx;lat=Math.max(-78,Math.min(82,lat+vy));pt=[e.clientX,e.clientY]});
 for(const n of['pointerup','pointercancel'])C.addEventListener(n,e=>{P.delete(e.pointerId);pt=[...P.values()][0]||null;dist=0});
 C.addEventListener('keydown',e=>{const m={ArrowLeft:[-9,0],ArrowRight:[9,0],ArrowUp:[0,7],ArrowDown:[0,-7]}[e.key];if(m){e.preventDefault();tocado=true;lon+=m[0];lat=Math.max(-78,Math.min(82,lat+m[1]))}});
 const med=()=>{const w=box.clientWidth,h=box.clientHeight;r.setSize(w,h,false);cam.aspect=w/h};new ResizeObserver(med).observe(box);med();
 new IntersectionObserver(x=>{vivo=x[x.length-1].isIntersecting;if(vivo){ult=performance.now();requestAnimationFrame(bucle)}}).observe(box);
 function bucle(t){if(!vivo)return;requestAnimationFrame(bucle);const d=Math.min(.05,(t-ult)/1000);ult=t;if(!P.size){lon+=vx;lat=Math.max(-78,Math.min(82,lat+vy));vx*=.93;vy*=.9;if(!tocado&&!quieto)lon+=d*3.2}
  if(mez<1){mez=Math.min(1,mez+d/(quieto?.01:.9));A.material.opacity=mez;if(mez>=1)B.visible=false}cam.fov=fov;cam.updateProjectionMatrix();mira();cam.updateMatrixWorld();r.render(esc,cam);
  const w=box.clientWidth,h=box.clientHeight;for(const{b,v}of puntos){const q=v.clone().project(cam),o=q.z<1&&Math.abs(q.x)<1.05&&Math.abs(q.y)<1.05&&v.dot(cam.getWorldDirection(new THREE.Vector3()))>0;b.style.visibility=o?'visible':'hidden';if(o)b.style.transform=`translate(-50%,-50%) translate(${(q.x+1)/2*w}px,${(1-q.y)/2*h}px)`}}
 return{ir,zoom:k=>{fov=Math.max(38,Math.min(90,fov*k));tocado=true},carga:load,get act(){return act}}
}
