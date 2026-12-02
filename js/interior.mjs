import {paletteFor} from './appearance.mjs';
import * as THREE from 'three';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {createAnimeCharacter} from './anime-character.mjs';
import {GALLERIES,CENTRAL_ARTISTS} from './gallery-data.mjs';

// 原創剖面室內：中央島為四面牆藝術家肖像殿堂（含備課室家具）；各課程島為 3D 美術館展廳。
export function createInterior(renderer,host,{appearance,onMaterial,onExit,onArtwork,onInvalidate}){
 const palette=paletteFor(appearance),scene=new THREE.Scene();scene.background=new THREE.Color(palette.mist);
 const camera=new THREE.PerspectiveCamera(46,1,.1,100);camera.position.set(14,12,17);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.5,0);controls.minDistance=11;controls.maxDistance=30;controls.minPolarAngle=.25;controls.maxPolarAngle=1.42;controls.enablePan=false;controls.enabled=false;controls.update();
 controls.addEventListener('change',()=>onInvalidate?.());
 scene.add(new THREE.HemisphereLight('#fff5dd','#bfa8c8',2.4));const sun=new THREE.DirectionalLight('#fff0ce',2.3);sun.position.set(4,12,6);sun.castShadow=true;scene.add(sun);
 const mats=new Map(),mat=c=>{if(!mats.has(c))mats.set(c,new THREE.MeshStandardMaterial({color:c,roughness:.75}));return mats.get(c);};
 const add=(parent,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,typeof c==='string'?mat(c):c);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
 const box=(p,w,h,d,c,x=0,y=0,z=0)=>add(p,new THREE.BoxGeometry(w,h,d),c,x,y,z),cyl=(p,r,h,c,x=0,y=0,z=0)=>add(p,new THREE.CylinderGeometry(r,r,h,20),c,x,y,z);

 const textureLoader=new THREE.TextureLoader();
 const texCache=new Map();
 function loadArtTexture(src){
  if(texCache.has(src))return texCache.get(src);
  if(src.endsWith('.svg')){
   const canvas=document.createElement('canvas');canvas.width=400;canvas.height=480;
   const ctx=canvas.getContext('2d');ctx.fillStyle='#efe2cc';ctx.fillRect(0,0,400,480);
   const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
   const img=new Image();img.onload=()=>{ctx.drawImage(img,0,0,400,480);tex.needsUpdate=true;onInvalidate?.();};img.src=src;
   texCache.set(src,tex);return tex;
  }
  const tex=textureLoader.load(src,()=>onInvalidate?.());
  tex.colorSpace=THREE.SRGBColorSpace;
  texCache.set(src,tex);return tex;
 }

 // 共用門組（置於南牆右側）與導覽島主啾比
 const door=new THREE.Group();door.position.set(5.2,0,6.8);scene.add(door);const doorMeshes=[];
 box(door,2.25,3.55,.28,'#b99d8a',0,1.775,0);box(door,1.85,3.2,.31,'#a8cbbf',0,1.6,0);box(door,1.2,.85,.34,'#e9e3f4',0,2.25,0);box(door,.95,.55,.36,'#d9d0e9',0,.85,0);cyl(door,.09,.12,'#d3a75f',.65,1.4,.22).rotation.x=Math.PI/2;cyl(door,.09,.12,'#d3a75f',.65,1.4,-.22).rotation.x=Math.PI/2;
 door.traverse(m=>{if(m.isMesh){m.userData.exitRoom=true;doorMeshes.push(m);}});

 const doorButton=document.createElement('button');doorButton.id='interior-door';doorButton.className='interior-door';doorButton.textContent='門口 · 回到建築外觀';doorButton.hidden=true;host.append(doorButton);doorButton.addEventListener('click',onExit);
 const actor=createAnimeCharacter(0,true);actor.g.scale.setScalar(1.3);scene.add(actor.g);const pickables=[];actor.g.traverse(m=>{if(m.isMesh)pickables.push(m);});
 let time=0,active=false,paused=false,hover=false,roomId='center';

 const button=document.createElement('button');button.id='interior-host';button.className='person-label island-host interior-host';button.innerHTML='<span>啾比 · 開啟廣場教材</span>';button.setAttribute('aria-label','點室內啾比開啟教材');button.hidden=true;host.append(button);button.addEventListener('click',()=>onMaterial(roomId));for(const ev of ['pointerenter','focus'])button.addEventListener(ev,()=>hover=true);for(const ev of ['pointerleave','blur'])button.addEventListener(ev,()=>hover=false);
 const exit=document.createElement('button');exit.id='exit-interior';exit.className='interior-exit';exit.textContent='← 返回中央島';exit.hidden=true;host.append(exit);exit.addEventListener('click',onExit);
 const hint=document.createElement('p');hint.className='interior-note';hint.textContent='中央島 · 備課室｜拖曳旋轉，點四面牆上藝術家照片看人物生平；點啾比開啟教材';hint.hidden=true;host.append(hint);
 const galleryBar=document.createElement('div');galleryBar.id='gallery-bar';galleryBar.className='gallery-bar';galleryBar.hidden=true;host.append(galleryBar);

 // 1. 中央島：四面牆藝術家肖像殿堂（16×14 空間，保留 2 桌 3 椅 1 檯燈）
 const centerGroup=new THREE.Group();scene.add(centerGroup);
 box(centerGroup,16,.3,14,'#f3dfbe',0,-.15,0);for(let x=-7.2;x<=7.2;x+=1.2)box(centerGroup,.025,.008,13.6,'#d9bd98',x,.006,0);
 const centerWalls=[
  box(centerGroup,16,4.6,.18,'#f7efe2',0,2.3,-7),   // 北牆 Back
  box(centerGroup,.18,4.6,14,'#f3e7d3',-8,2.3,0),   // 西牆 Left
  box(centerGroup,.18,4.6,14,'#f3e7d3',8,2.3,0),    // 東牆 Right
  box(centerGroup,16,4.6,.18,'#f7efe2',0,2.3,7)     // 南牆 Front
 ];
 for(const m of centerWalls){m.material=m.material.clone();m.material.transparent=true;}
 box(centerGroup,15.6,.18,.12,'#224b8f',0,.1,-6.85);
 box(centerGroup,.12,.18,13.6,'#224b8f',-7.85,.1,0);
 box(centerGroup,.12,.18,13.6,'#224b8f',7.85,.1,0);
 box(centerGroup,15.6,.18,.12,'#224b8f',0,.1,6.85);
 const carpet=cyl(centerGroup,3.2,.035,palette.pink,0,.03,0);carpet.scale.z=.85;
 const tables=[],chairs=[],lamps=[],pictures=[],centerArtPickables=[];
 function table(x,z,w=3.4,d=1.6){const g=new THREE.Group();g.position.set(x,0,z);centerGroup.add(g);box(g,w,.18,d,'#f0c8a8',0,1.5,0);for(const a of [-1,1])for(const b of [-1,1])box(g,.13,1.4,.13,'#bca18f',a*(w/2-.2),.7,b*(d/2-.2));tables.push(g);return g;}
 function chair(x,z,angle){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=angle;centerGroup.add(g);box(g,.85,.15,.85,'#a5cfc4',0,.85,0);box(g,.85,.85,.14,'#b5d4ca',0,1.27,-.38);for(const a of [-1,1])for(const b of [-1,1])box(g,.09,.8,.09,'#bca18f',a*.31,.4,b*.31);chairs.push(g);}
 function lamp(g,x,z){const l=new THREE.Group();l.position.set(x,1.62,z);g.add(l);cyl(l,.25,.06,'#a791bb',0,0,0);cyl(l,.045,.65,'#b39b77',0,.32,0);const shade=add(l,new THREE.ConeGeometry(.38,.45,24),'#ffe3a6',0,.78,0);shade.material=new THREE.MeshStandardMaterial({color:'#ffe3a6',emissive:'#ffd685',emissiveIntensity:.45});const glow=new THREE.PointLight('#ffe1a2',3,5);glow.position.set(0,.6,0);l.add(glow);lamps.push(l);}
 const desk=table(0,-.6);lamp(desk,-1.05,0);const book=box(desk,.65,.07,.48,'#adbed8',.4,1.64,0);book.rotation.y=.25;box(desk,.52,.02,.46,'#fff8ed',.4,1.69,0);
 table(1.2,1.5,1.3,1);chair(-.6,.8,Math.PI);chair(.9,-2.2,0);chair(2.5,1.5,Math.PI/2);

 // 在中央島四面牆上掛滿 18 位藝術家人物肖像（可點擊以燈箱檢視人物、原文名與生平）
 const portraitSpots=[
  // 北牆 5 位
  {x:-5.6,y:2.45,z:-6.82,ry:0},{x:-2.8,y:2.45,z:-6.82,ry:0},{x:0,y:2.45,z:-6.82,ry:0},{x:2.8,y:2.45,z:-6.82,ry:0},{x:5.6,y:2.45,z:-6.82,ry:0},
  // 西牆 5 位
  {x:-7.82,y:2.45,z:-4.8,ry:Math.PI/2},{x:-7.82,y:2.45,z:-2.4,ry:Math.PI/2},{x:-7.82,y:2.45,z:0,ry:Math.PI/2},{x:-7.82,y:2.45,z:2.4,ry:Math.PI/2},{x:-7.82,y:2.45,z:4.8,ry:Math.PI/2},
  // 東牆 5 位
  {x:7.82,y:2.45,z:-4.8,ry:-Math.PI/2},{x:7.82,y:2.45,z:-2.4,ry:-Math.PI/2},{x:7.82,y:2.45,z:0,ry:-Math.PI/2},{x:7.82,y:2.45,z:2.4,ry:-Math.PI/2},{x:7.82,y:2.45,z:4.8,ry:-Math.PI/2},
  // 南牆 3 位（右側留空給出口門）
  {x:-5.0,y:2.45,z:6.82,ry:Math.PI},{x:-1.8,y:2.45,z:6.82,ry:Math.PI},{x:1.4,y:2.45,z:6.82,ry:Math.PI}
 ];
 CENTRAL_ARTISTS.artworks.forEach((artist,idx)=>{
  const pos=portraitSpots[idx];if(!pos)return;
  const frame=new THREE.Group();frame.position.set(pos.x,pos.y,pos.z);frame.rotation.y=pos.ry;centerGroup.add(frame);
  box(frame,1.95,2.35,.10,'#c89f53',0,0,0);
  box(frame,1.72,2.10,.11,'#fffdf8',0,0,.02);
  const artMat=new THREE.MeshStandardMaterial({map:loadArtTexture(artist.image),roughness:.55});
  const canvasMesh=new THREE.Mesh(new THREE.PlaneGeometry(1.48,1.86),artMat);
  canvasMesh.position.set(0,0,.085);frame.add(canvasMesh);
  box(frame,1.0,.18,.04,'#c89f53',0,-1.35,.04);
  frame.traverse(m=>{if(m.isMesh){m.userData.artwork=artist;centerArtPickables.push(m);}});
  pictures.push(frame);
 });

 // 2. 各課程島：3D 美術館展覽空間（牆上掛滿該島畫家名畫，點選可開燈箱）
 const galleries=new Map();
 function ensureGallery(id){
  if(galleries.has(id))return galleries.get(id);
  const spec=GALLERIES[id];if(!spec)return null;
  const g=new THREE.Group();g.visible=false;scene.add(g);
  box(g,15,.3,13,spec.floorColor,0,-.15,0);
  for(let x=-7;x<=7;x+=1.4)box(g,.03,.008,12.8,'#d4c4aa',x,.006,0);
  const gWalls=[];
  gWalls.push(box(g,15,4.6,.18,spec.wallColor,0,2.3,-6));
  gWalls.push(box(g,.18,4.6,13,spec.wallColor,-7.5,2.3,0));
  for(const m of gWalls){m.material=m.material.clone();m.material.transparent=true;}
  box(g,14.8,.24,.14,spec.trimColor,0,.12,-5.86);
  box(g,.14,.24,12.8,spec.trimColor,-7.36,.12,0);
  box(g,3.2,.18,1.1,'#9b3b3b',0,.68,.4);
  for(const sx of [-1.2,1.2])box(g,.24,.56,.85,'#4a3c35',sx,.28,.4);
  box(g,12,.1,.1,'#3a3d47',0,4.3,-5.4);
  const artPickables=[];
  const spots=[
   {x:-4.4,y:2.45,z:-5.82,ry:0},
   {x:0,y:2.45,z:-5.82,ry:0},
   {x:4.4,y:2.45,z:-5.82,ry:0},
   {x:-7.32,y:2.45,z:-.8,ry:Math.PI/2}
  ];
  spec.artworks.forEach((art,idx)=>{
   const pos=spots[idx];if(!pos)return;
   const frame=new THREE.Group();frame.position.set(pos.x,pos.y,pos.z);frame.rotation.y=pos.ry;g.add(frame);
   box(frame,3.1,2.35,.12,'#c89f53',0,0,0);
   box(frame,2.8,2.05,.13,'#fffdf8',0,0,.02);
   const artMat=new THREE.MeshStandardMaterial({map:loadArtTexture(art.image),roughness:.55});
   const canvasMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.55,1.82),artMat);
   canvasMesh.position.set(0,0,.095);frame.add(canvasMesh);
   box(frame,1.2,.22,.05,'#c89f53',0,-1.42,.04);
   const spot=new THREE.Group();spot.position.set(0,1.82,.42);frame.add(spot);
   cyl(spot,.11,.22,'#2e3138',0,0,0).rotation.x=.55;
   const bulb=new THREE.MeshStandardMaterial({color:'#fff3cc',emissive:'#ffe099',emissiveIntensity:.9});
   add(spot,new THREE.SphereGeometry(.08,8,6),bulb,0,-.06,.06);
   frame.traverse(m=>{if(m.isMesh){m.userData.artwork=art;artPickables.push(m);}});
  });
  const entry={group:g,walls:gWalls,pickables:artPickables,spec};
  galleries.set(id,entry);
  return entry;
 }

 function updateGalleryBar(id){
  const spec=id==='center'?CENTRAL_ARTISTS:GALLERIES[id];
  if(!spec){galleryBar.hidden=true;galleryBar.replaceChildren();return;}
  galleryBar.hidden=false;
  galleryBar.classList.toggle('is-center',id==='center');
  galleryBar.innerHTML=`<span class="gallery-hall-title">🏛️ ${spec.hallName}</span>`+spec.artworks.map((a,idx)=>`<button type="button" class="gallery-art-chip" data-art-idx="${idx}">${a.title}</button>`).join('');
  galleryBar.querySelectorAll('.gallery-art-chip').forEach(btn=>{
   btn.addEventListener('click',()=>{const art=spec.artworks[Number(btn.dataset.artIdx)];if(art)onArtwork?.(art,spec);});
  });
 }

 function place(){actor.g.position.set(Math.sin(time*.24)*4.7,.04,Math.cos(time*.24)*3.7);actor.g.rotation.y=time*.24+Math.PI/2;actor.legs[0].rotation.x=paused||hover?0:Math.sin(time*5)*.4;actor.legs[1].rotation.x=-actor.legs[0].rotation.x;}
 place();const ray=new THREE.Raycaster();
 function keepDoorClear(w,h){
  const b=new THREE.Box3().setFromObject(door),points=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const p=new THREE.Vector3(x,y,z).project(camera);points.push({x:(p.x+1)*w/2,y:(1-p.y)*h/2});}
  const minX=Math.min(...points.map(p=>p.x))-6,maxX=Math.max(...points.map(p=>p.x))+6,minY=Math.min(...points.map(p=>p.y))-6,maxY=Math.max(...points.map(p=>p.y))+6;
  const reserved=[{x:minX,y:minY,w:maxX-minX,h:maxY-minY}];if(!doorButton.hidden)reserved.push({x:parseFloat(doorButton.style.left)-doorButton.offsetWidth/2-4,y:parseFloat(doorButton.style.top)-doorButton.offsetHeight-4,w:doorButton.offsetWidth+8,h:doorButton.offsetHeight+8});
  const rawX=parseFloat(button.style.left),rawY=parseFloat(button.style.top),bw=button.offsetWidth,bh=button.offsetHeight;
  const fits=(x,y)=>x-bw/2>=4&&x+bw/2<=w-4&&y-bh>=60&&y<=h-60&&!reserved.some(r=>x-bw/2<r.x+r.w&&x+bw/2>r.x&&y-bh<r.y+r.h&&y>r.y);
  if(fits(rawX,rawY))return;const choices=[];for(const dx of [0,-80,80,-160,160,-240,240])for(const dy of [0,-60,60,-120,120,-180,180,-240,240]){const x=rawX+dx,y=rawY+dy;if(fits(x,y))choices.push({x,y,cost:Math.hypot(dx,dy)});}choices.sort((a,b)=>a.cost-b.cost);if(choices[0]){button.style.left=choices[0].x+'px';button.style.top=choices[0].y+'px';}
 }

 return {
  get active(){return active;},
  get roomId(){return roomId;},
  enter(id='center'){
   roomId=id||'center';active=true;controls.enabled=true;
   centerGroup.visible=roomId==='center';
   for(const [gid,entry] of galleries)entry.group.visible=gid===roomId;
   const g=roomId==='center'?null:ensureGallery(roomId);
   if(g)g.group.visible=true;
   button.innerHTML=roomId==='center'?'<span>啾比 · 開啟廣場教材</span>':'<span>啾比 · 看教材與測驗</span>';
   exit.textContent=roomId==='center'?'← 返回中央島':'← 返回島嶼外觀';
   hint.textContent=roomId==='center'?'中央島 · 四面牆藝術家肖像展｜拖曳360°旋轉，點牆上照片看人物生平；點啾比開啟教材':`${g?.spec.hallName||'美術館展廳'}｜拖曳旋轉，點牆上名畫開燈箱介紹；點啾比讀教材與測驗`;
   updateGalleryBar(roomId);
   button.hidden=exit.hidden=hint.hidden=false;
   onInvalidate?.();
  },
  leave(){
   active=false;controls.enabled=false;
   button.hidden=exit.hidden=hint.hidden=doorButton.hidden=galleryBar.hidden=true;
  },
  render(dt,reduced){
   paused=reduced;if(!reduced&&!hover)time+=dt;place();
   camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();controls.update();
   if(roomId==='center'){
    centerWalls[0].material.opacity=camera.position.z<-2?.12:1;
    centerWalls[1].material.opacity=camera.position.x<-2?.12:1;
    centerWalls[2].material.opacity=camera.position.x>2?.12:1;
    centerWalls[3].material.opacity=camera.position.z>2?.12:1;
   }else{
    const cw=galleries.get(roomId)?.walls||[];
    if(cw[0])cw[0].material.opacity=camera.position.z<0?.16:1;
    if(cw[1])cw[1].material.opacity=camera.position.x<0?.16:1;
   }
   renderer.render(scene,camera);
   const p=actor.g.position.clone().add(new THREE.Vector3(0,2.8,0)).project(camera);
   const w=host.clientWidth,h=host.clientHeight;
   button.style.left=Math.max(100,Math.min(w-100,(p.x+1)*w/2))+'px';
   button.style.top=Math.max(88,Math.min(h-65,(-p.y+1)*h/2))+'px';
   const dp=door.position.clone().add(new THREE.Vector3(0,3.9,0)).project(camera);
   const dx=(dp.x+1)*w/2,dy=(-dp.y+1)*h/2;
   doorButton.hidden=!(camera.position.z<3&&dx>90&&dx<w-90&&dy>65&&dy<h-65);
   doorButton.style.left=dx+'px';doorButton.style.top=dy+'px';
   keepDoorClear(w,h);
  },
  pick(e){
   const r=renderer.domElement.getBoundingClientRect();
   ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
   const artPick=roomId==='center'?centerArtPickables:(galleries.get(roomId)?.pickables||[]);
   const hit=ray.intersectObjects([...doorMeshes,...artPick,...pickables],false)[0];
   if(hit?.object.userData.exitRoom)onExit();
   else if(hit?.object.userData.artwork)onArtwork?.(hit.object.userData.artwork,roomId==='center'?CENTRAL_ARTISTS:GALLERIES[roomId]);
   else if(hit)onMaterial(roomId);
  },
  snapshot(){
   const g=galleries.get(roomId);
   return {
    active,
    roomId,
    artworks:roomId==='center'?CENTRAL_ARTISTS.artworks.length:(g?.spec.artworks.length||0),
    door:door.position.toArray(),
    doorScreen:(()=>{const p=door.position.clone().add(new THREE.Vector3(0,1.7,0)).project(camera);return {x:(p.x+1)*host.clientWidth/2,y:(1-p.y)*host.clientHeight/2};})(),
    tables:tables.length,chairs:chairs.length,lamps:lamps.length,murals:pictures.length,
    host:actor.g.position.toArray(),camera:camera.position.toArray()
   };
  }
 };
}
