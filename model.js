{
const $=s=>document.querySelector(s),T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI;
T.ColorManagement.legacyMode=false;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let ren;
try{ren=new T.WebGLRenderer({canvas:$('#cv'),antialias:true,alpha:true})}catch(e){$('#msg').textContent='Bu cihaz 3D görüntüyü açamadı. Parçaları alttaki listeden okuyabilirsin.'}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,400);
const nodes=[],pick=[],spins=[];let cur;
// --- malzeme ve şekil yardımcıları
const node=(id,off,parent)=>{const g=new T.Group();(parent||scene).add(g);cur={id,g,off:V(...off),base:null,mats:{}};nodes.push(cur);return g};
const M=(c,r=.55,m=0,x={})=>{const k=c+'|'+r+m+(x.map?x.map.uuid:'')+(x.emissive||'');return cur.mats[k]||(cur.mats[k]=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x}))};
const add=(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,p)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=m.receiveShadow=true;m.userData.id=cur.id;(p||cur.g).add(m);pick.push(m);return m};
const box=(w,h,d,mat,x,y,z,o={})=>add(new T.BoxGeometry(w,h,d),mat,x,y,z,o.rx,o.ry,o.rz,o.p);
const cyl=(r,r2,h,mat,x,y,z,o={})=>add(new T.CylinderGeometry(r,r2,h,o.n||32),mat,x,y,z,o.rx,o.ry,o.rz,o.p);
const rshape=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const slab=(shape,h,b=.06)=>{const g=new T.ExtrudeGeometry(shape,{depth:h-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:16});g.translate(0,0,b);g.rotateX(-PI/2);return g};
const rbox=(w,h,d,r,mat,x,y,z,o={})=>add(slab(rshape(w-.12,d-.12,r),h),mat,x,y,z,o.rx,o.ry,o.rz,o.p);
const hole=(s,x,y,r)=>{const p=new T.Path();p.absarc(x,y,r,0,PI*2,true);s.holes.push(p)};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const label=(w,d,t,x,y,z,o={})=>add(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.6}),x,y,z,o.rx??-PI/2,o.ry||0,o.rz||0,o.p);
const txt=(s,col,bg,w=512,h=128,sz=84)=>tex(w,h,c=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h)}c.fillStyle=col;c.font=`700 ${sz}px Inter,Arial`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2)});
const CF=0x2b2f37,AL=0xc9ced6,GOLD=0xd9ab45,BLK=0x17191d,WHT=0xf4f5f6,BLU=0x2f55bd,RED=0xb23a3a;
const chip=(w,d,x,y,z,o={})=>box(w,o.h||.18,d,M(BLK,.4),x,y,z);
const pins=(n,x,y,z,dx,dz,rows=1)=>{for(let r=0;r<rows;r++)for(let i=0;i<n;i++)box(.09,.5,.09,M(GOLD,.3,.9),x+i*dx+(dz?r*.254:0),y,z+i*dz+(dz?0:r*.254))};
const caps=(l,y)=>l.forEach(([x,z])=>box(.16,.12,.1,M(0xb99a6b,.6),x,y,z));
const conn=(w,x,y,z,ry=0,c=WHT)=>{box(w,.5,.55,M(c,.6),x,y,z,{ry});box(w*.8,.3,.3,M(BLK),x,y+.12,z,{ry})};
const screw=(x,y,z,p)=>{cyl(.24,.24,.18,M(AL,.3,.9),x,y,z,{n:20,p});cyl(.12,.12,.2,M(BLK),x,y+.01,z,{n:6,p})};
const AN=[PI/4,-PI/4,3*PI/4,-3*PI/4]; // on-sag, on-sol, arka-sag, arka-sol (z+ on)
const R=24;

// --- gövde
const plate=(w,d,c)=>{const s=new T.Shape(),x=w/2,y=d/2;s.moveTo(-x+c,-y);s.lineTo(x-c,-y);s.quadraticCurveTo(x-.6,-y+.6,x,-y+c);s.lineTo(x,y-c);s.quadraticCurveTo(x-.6,y-.6,x-c,y);s.lineTo(-x+c,y);s.quadraticCurveTo(-x+.6,y-.6,-x,y-c);s.lineTo(-x,-y+c);s.quadraticCurveTo(-x+.6,-y+.6,-x+c,-y);return s};
node('govde',[0,0,0]);
let s=plate(14,19,4);for(const x of[-4.6,4.6])for(const y of[-3,0,3])hole(s,x,y,.9);add(slab(s,.3),M(CF,.42,.25),0,0,0);
for(let i=0;i<4;i++){const g=new T.Group();g.rotation.y=AN[i];cur.g.add(g);const a=new T.Shape();a.moveTo(-1.9,5.2);a.lineTo(1.9,5.2);a.lineTo(1.15,20.1);a.quadraticCurveTo(2.5,21.9,2.35,R);a.absarc(0,R,2.35,0,PI,false);a.quadraticCurveTo(-2.5,21.9,-1.15,20.1);a.closePath();
 const tri=(y0,y1,w0,w1,f)=>{const p=new T.Path();if(f){p.moveTo(-w0,y0);p.lineTo(w0,y0);p.lineTo(-w1,y1)}else{p.moveTo(w0,y0);p.lineTo(w1,y1);p.lineTo(-w1,y1)}p.closePath();a.holes.push(p)};
 tri(15.2,17.6,.75,.6,1);tri(15.5,17.9,.78,.62,0);hole(a,0,R,.6);for(let k=0;k<4;k++)hole(a,1.35*Math.cos(k*PI/2+.78),R+1.35*Math.sin(k*PI/2+.78),.17);
 const geo=slab(a,1.4,.1);geo.rotateY(PI);const arm=add(geo,M(i<2?BLU:RED,.5,.05),0,.3,0,0,0,0,g);
 for(const[x,z]of[[-1.1,6.3],[1.1,6.3],[0,8.1]])screw(x,1.76,z,g)}
for(const x of[-5.6,5.6])for(const z of[-3.6,3.6]){cyl(.32,.32,5.6,M(AL,.3,.85),x,3.1,z,{n:6});}
node('govde',[0,10,0]);s=plate(13,17,4);{const p=new T.Path();p.moveTo(-3.2,5);p.lineTo(-3.2,7);p.lineTo(3.2,7);p.lineTo(3.2,5);p.closePath();s.holes.push(p);for(const x of[-4.9,4.9])for(const y of[-1.6,1.6])hole(s,x,y,.8)}add(slab(s,.25),M(CF,.42,.25),0,5.9,0);for(const x of[-5.6,5.6])for(const z of[-3.6,3.6])screw(x,6.24,z);
label(5,1,txt('BAAL İHA','#f4f5f6',null,640,128,92),0,6.17,-5.6);

// --- itki
for(let i=0;i<4;i++){const x=R*Math.sin(AN[i]),z=R*Math.cos(AN[i]);
 node('esc',[x*.05,3.6,z*.05]);cur.g.position.set(11.6*Math.sin(AN[i]),1.72,11.6*Math.cos(AN[i]));cur.g.rotation.y=AN[i];
 rbox(2.4,.3,4.6,.3,M(0x1d2230,.5),0,0,0);rbox(2.2,.42,2.3,.2,M(0x3a4152,.35,.2),0,.28,-.3);label(1.9,1,txt('ESC','#e9ecf5',null,256,128,90),0,.72,-.3);for(const q of[-.7,0,.7]){box(.45,.12,.5,M(GOLD,.3,.9),q,.34,1.9)}cyl(.36,.36,1.1,M(0x24324f,.35),.0,.62,-1.8,{rz:PI/2});
 node('motor',[x*.08,3.4,z*.08]);cur.g.position.set(x,1.7,z);
 cyl(1.5,1.7,.35,M(AL,.35,.85),0,.17,0);for(let k=0;k<12;k++){const a=k*PI/6;box(.32,.75,.75,M(0xb8692c,.35,.7),1.0*Math.cos(a),.85,1.0*Math.sin(a),{ry:-a+PI/2})}
 const bell=new T.Group();cur.g.add(bell);spins.push([bell,i==0||i==3?1:-1]);
 add(new T.CylinderGeometry(1.75,1.75,.95,48,1,true),M(0x20232a,.3,.8,{side:2}),0,.95,0,0,0,0,bell);add(new T.TorusGeometry(1.75,.09,10,48),M(i<2?0x6d8bea:0xe07a7a,.3,.6),0,1.42,0,PI/2,0,0,bell);
 for(let k=0;k<6;k++){const a=k*PI/3;box(1.5,.16,.38,M(0x20232a,.3,.8),.95*Math.cos(a),1.5,.95*Math.sin(a),{ry:-a,p:bell})}cyl(.55,.65,.4,M(AL,.3,.9),0,1.55,0,{p:bell});cyl(.25,.25,1.5,M(AL,.25,.95),0,2.3,0,{p:bell});
 node('pervane',[x*.1,8,z*.1]);cur.g.position.set(x,4.35,z);const pg=new T.Group();cur.g.add(pg);spins.push([pg,i==0||i==3?1:-1]);pg.rotation.y=AN[i]+.9;
 const dir=i==0||i==3?1:-1,pos=[],ix=[],N=26;for(let j=0;j<=N;j++){const u=j/N,r=.6+12.1*u,ch=(.75+1.55*Math.sin(Math.min(1,u*1.9)*PI/2))*(1-.72*u*u)+(.02),tw=(.62-.46*u)*dir;for(let e=0;e<=8;e++){const q=e/8*2*PI,cx=Math.cos(q)*ch,cy=Math.sin(q)*.11*(1-.5*u)+.1*(1-Math.cos(q)**2);pos.push(cx*Math.cos(tw)-cy*Math.sin(tw),cx*Math.sin(tw)+cy*Math.cos(tw)+u*u*.5,r)}}
 for(let j=0;j<N;j++)for(let e=0;e<8;e++){const a=j*9+e,b=a+9;ix.push(a,a+1,b,b,a+1,b+1)}const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setIndex(ix);bg.computeVertexNormals();
 const pm=M(i<2?0x3f63cf:0xc24545,.35,.05,{side:2});add(bg,pm,0,0,0,0,0,0,pg);add(bg,pm,0,0,0,0,PI,0,pg);cyl(.85,.85,.6,pm,0,.05,0,{p:pg});cyl(.45,.5,.6,M(AL,.25,.9),0,.55,0,{n:6,p:pg})}

// --- güç
node('bat',[0,-6,-5]);cur.g.position.set(0,-3.6,-3.2);rbox(4.4,3.2,10.4,.5,M(0x22262f,.55),0,0,0);
label(9.6,2.5,tex(1024,268,(c,w,h)=>{c.fillStyle='#b23a3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 120px Inter,Arial';c.textBaseline='middle';c.fillText('4S LiPo',50,100);c.font='500 58px Inter,Arial';c.fillText('14,8 V',54,205);c.fillRect(640,50,320,14);c.fillRect(640,90,220,14)}),2.22,1.6,0,{rx:0,ry:PI/2});label(9.6,2.5,txt('4S LiPo','#fff','#b23a3a',1024,268,130),-2.22,1.6,0,{rx:0,ry:-PI/2});
for(const z of[-2.6,2.6]){box(4.9,.14,1,M(0x4a5162,.9),0,-.05,z);for(const x of[-2.42,2.42])box(.14,3.5,1,M(0x4a5162,.9),x,1.7,z)}box(1.6,.8,1.7,M(0xe5b13a,.5),0,1.8,-5.9);
node('pdb',[0,1.2,0]);cur.g.position.set(0,.75,-1.2);rbox(6.2,.18,6.2,.4,M(0x8d1f24,.5),0,0,0);for(const x of[-2.6,2.6])for(const z of[-2.6,2.6])screw(x,.22,z);
for(let i=0;i<6;i++)chip(.75,.9,-1.9+(i%3)*.95,.3,-1.7+(i>2?1.2:0));box(1.6,.35,1.6,M(0x33383f,.5),1.6,.35,-1.1);chip(1.1,1.1,-.9,.27,1.4);box(1.5,.8,1.4,M(0xe5b13a,.5),1.5,.5,2);cyl(.45,.45,1.1,M(0x24324f,.35),2.2,.7,.4);for(const x of[-2.7,2.7])for(const z of[-1.1,1.1])box(.6,.12,1,M(GOLD,.3,.9),x,.24,z);label(2.6,.5,txt('GÜÇ DAĞITIM','#fff',null,512,100,64),-.9,.21,2.5);
node('bec',[6,1.5,1]);cur.g.position.set(4.9,.6,4.6);rbox(2,.16,3.2,.2,M(0x1f5b39,.5),0,0,0);cyl(.75,.75,.6,M(0x2b2f37,.5),0,.45,.3,{n:28});add(new T.TorusGeometry(.5,.22,12,28),M(0xb8692c,.35,.6),0,.62,.3,PI/2);chip(.6,.6,0,.25,-1);cyl(.28,.28,.7,M(0x24324f,.35),.6,.5,-1.1);
// --- kartlar
node('tasiyici',[0,3.8,0]);cur.g.position.set(0,2.5,-.2);s=rshape(9.4,12.4,.5);for(const x of[-4.1,4.1])for(const y of[-5.6,5.6])hole(s,x,y,.2);add(slab(s,.18,.03),M(0x173f8f,.5),0,0,0);
pins(20,-2.4,.4,-5.4,.254,0,2);conn(1.6,-3.7,.4,1.2,PI/2);conn(1.6,-3.7,.4,3.2,PI/2);conn(1.6,3.7,.4,1.2,PI/2);conn(1.2,3.7,.4,3.4,PI/2,0xe5b13a);caps([[-1.6,1.6],[-1.2,1.6],[1.4,1.7],[2.2,1.5]],.25);chip(.7,.7,2.4,.25,2.4);label(4.6,.7,txt('TAŞIYICI KART','#fff',null,700,110,80),0,.2,1.05);for(const x of[-4.1,4.1])for(const z of[-5.6,5.6])cyl(.2,.2,2.2,M(AL,.3,.85),x,-1,z,{n:6});
node('pi',[0,7,-1.5]);cur.g.position.set(0,3.5,-3.2);rbox(8.5,.16,5.6,.3,M(0x1c6e3c,.5),0,0,0);box(1.5,.24,1.5,M(AL,.3,.9),-.8,.28,.2);chip(1.2,1,1,.25,.2);chip(.8,.8,2.2,.22,1.3);
for(const z of[-1.7,.2]){box(1.7,1.5,1.4,M(AL,.3,.9),3.6,.9,z);box(.05,.5,1.1,M(0x2f55bd,.5),4.46,1.15,z);box(.05,.5,1.1,M(BLK),4.46,.6,z)}box(2,1.3,1.5,M(AL,.3,.9),3.5,.8,2);box(.9,.35,.75,M(AL,.3,.9),-2.9,.32,2.5);for(const x of[-1.6,-.3])box(.7,.32,.75,M(AL,.3,.9),x,.3,2.5);box(5.2,.25,.55,M(BLK),-1.2,.28,-2.4);pins(20,-3.7,.5,-2.5,.254,0,2);box(.35,.35,2,M(WHT),.8,.3,1.7);label(2.2,.5,txt('Raspberry Pi','#fff',null,512,110,72),-2.6,.18,1.4);
node('fpga',[0,7,4.5]);cur.g.position.set(0,3.4,4.3);rbox(7,.16,2.6,.2,M(0x15181f,.45),0,0,0);box(1.5,.2,1.5,M(0x2b2f37,.35),.2,.26,0);label(1.3,1.3,txt('FPGA','#dfe5f6','#2b2f37',256,256,76),.2,.37,0);box(.8,.32,.9,M(AL,.3,.9),-3.2,.32,0);box(1.1,.4,1.5,M(AL,.3,.9),2.9,.35,0);pins(24,-3,.0,-1.15,.254,0);pins(24,-3,.0,1.15,.254,0);for(let i=0;i<6;i++)box(.16,.1,.1,M(0xff9b3d,.4,0,{emissive:0xd96a10}),-1.9+i*.24,.22,.75);
// --- üst kat
node('pix',[0,15,0]);cur.g.position.set(0,6.7,0);for(const x of[-1.7,1.7])for(const z of[-2.8,2.8])cyl(.35,.35,.55,M(0xd9822b,.8),x,-.25,z);rbox(4.6,1.3,8,.7,M(0x24272e,.5),0,0,0);rbox(3.7,.12,5,.5,M(WHT,.5),0,1.26,0);label(3.2,1,txt('Pixhawk','#15171c',null,512,150,110),0,1.4,.6);add(new T.ConeGeometry(.45,.9,3),M(RED,.5),0,1.42,-1.2,PI/2,0,0);for(let i=0;i<5;i++)for(const z of[-3.45,3.45])conn(.7,-1.7+i*.85,1.25,z);
node('gps',[0,17,-3]);cur.g.position.set(0,6.15,-7);cyl(.3,.3,7,M(CF,.35,.3),0,3.5,0);cyl(1,1.1,.3,M(BLK),0,.15,0);cyl(2.2,2.35,.75,M(0x24272e,.45),0,7.2,0,{n:48});cyl(1.9,2.1,.2,M(WHT,.5),0,7.65,0,{n:48});label(2.4,.9,txt('GPS','#15171c',null,300,130,110),0,7.77,.1);
node('tel',[-5,14,-1]);cur.g.position.set(-4.7,6.2,-3.4);rbox(2.4,.9,4.4,.3,M(0x24272e,.5),0,0,0);label(2,1,txt('433 / 868','#e9ecf5',null,400,150,76),0,.92,.4);cyl(.3,.3,.7,M(GOLD,.3,.9),0,.5,-2.5,{rx:PI/2});cyl(.22,.32,7,M(BLK,.6),0,4,-2.9,{rx:-.12});
node('rc',[6,14,1]);cur.g.position.set(4.6,6.2,3.4);rbox(1.5,.5,2.3,.2,M(0x3b3f49,.5),0,0,0);box(.2,.1,.2,M(0x40e070,.4,0,{emissive:0x20a040}),.3,.55,.7);cyl(.06,.06,2.6,M(0x1a1c21),-1.5,.5,1.2,{rz:PI/2,n:8});cyl(.06,.06,1.5,M(0x1a1c21),-.4,1.1,-1,{n:8});for(const[x,y,z,r]of[[-3,.5,1.2,PI/2]])cyl(.13,.13,.9,M(WHT),x,y,z,{rz:r,n:10});cyl(.13,.13,.9,M(WHT),-.4,1.75,-1,{n:10});
// --- ayaklar
for(const x of[-1,1]){node('ayak',[x*5,-4,0]);for(const z of[-5,5]){box(1.5,.9,1.5,M(CF,.45,.2),x*5.4,-.45,z);cyl(.42,.42,12.6,M(CF,.35,.3),x*7,-6.6,z,{rz:x*.26})}cyl(.45,.45,17,M(CF,.35,.3),x*8.65,-12.9,0,{rx:PI/2});for(const z of[-7.6,7.6])cyl(.75,.75,2.2,M(0x3b3f49,.95),x*8.65,-12.9,z,{rx:PI/2})}
// --- gimbal: gömme kameralı yuva
const gb=node('gimbal',[0,-5,5]);gb.position.set(0,0,6.2);rbox(5,.3,4.4,.6,M(CF,.42,.25),0,-1.25,0);for(const x of[-1.9,1.9])for(const z of[-1.5,1.5])add(new T.SphereGeometry(.42,20,14),M(0x40444e,.9),x,-.55,z);
rbox(2.3,1.3,1.4,.2,M(0x24407f,.4),0,-2.6,0);cyl(.55,.55,.3,M(WHT),0,-2.75,0);const yoke=new T.Group();yoke.position.y=-2.9;gb.add(yoke);box(8.6,.5,1.5,M(WHT,.45),0,-.1,0,{p:yoke});for(const x of[-4.05,4.05])rbox(.5,4.5,1.7,.18,M(WHT,.45),x,-4.6,0,{p:yoke});rbox(1.1,1.4,2.3,.15,M(0x24407f,.4),4.85,-5,0,{p:yoke});cyl(.6,.6,.35,M(AL,.3,.8),-4.35,-4.3,0,{rz:PI/2,p:yoke});
const egg=new T.Group();egg.position.y=-4.3;yoke.add(egg);
const shell=M(0xfafbfc,.32,.02),AX=V(0,-.57,.82).normalize();
{const g=new T.SphereGeometry(3.45,200,130),p=g.attributes.position,v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const d=v.dot(AX);if(d>2.84)v.addScaledVector(AX,2.7-d);if(v.y>0)v.y*=1.22;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();add(g,shell,0,0,0,0,0,0,egg)}
add(new T.TorusGeometry(3.42,.07,10,72),M(0x2a2d33,.5),0,.03,0,PI/2,0,0,egg);
const face=new T.Group();egg.add(face);face.quaternion.setFromUnitVectors(V(0,0,1),AX);add(new T.TorusGeometry(2.0,.24,18,72),shell,0,0,2.86,0,0,0,face);
const fw=(r,r2,h,m,x,y,z,n)=>cyl(r,r2,h,m,x,y,z,{rx:PI/2,p:face,n:n||48});fw(1.9,1.9,.16,M(0x101216,.2,.1),0,0,2.74);
for(let k=0;k<3;k++){const a=-PI/2+k*2*PI/3,x=1.32*Math.cos(a+PI),y=1.32*Math.sin(a+PI);fw(.38,.32,.14,M(0xd8dade,.25,.7),x,y,2.88);fw(.25,.25,.16,M(0xfff3b0,.4,0,{emissive:0xb09a40}),x,y,2.9)}
node('picam',[0,-3.6,5.6],egg);{const f=new T.Group();f.quaternion.setFromUnitVectors(V(0,0,1),AX);cur.g.add(f);const c=(r,h,m,z)=>cyl(r,r,h,m,0,0,z,{rx:PI/2,p:f,n:40});box(2.5,2.4,.14,M(0x1c6e3c,.5),0,0,1.5,{p:f});box(1.1,1.1,.8,M(BLK,.4),0,0,1.95,{p:f});c(.74,.4,M(AL,.25,.9),2.86);c(.64,.44,M(0x101216,.25),2.88);const l=add(new T.SphereGeometry(.56,32,16,0,2*PI,0,PI/2),M(0x1b3fb0,.06,.35),0,0,3.02,PI/2,0,0,f);l.scale.y=.45;c(.2,.03,M(0x9fc0ff,.1,0,{emissive:0x27459a}),3.27)}
node('sensor',[4,-2.2,4.4],egg);{const f=new T.Group();f.quaternion.setFromUnitVectors(V(0,0,1),AX);cur.g.add(f);const X=0,Y=-1.36;box(1.5,1.3,.12,M(0x173f8f,.5),X,Y+.3,1.35,{p:f});for(const[r,h,m,z]of[[.34,1.5,M(0x25282f,.4),2.16],[.27,.1,M(AL,.25,.9),2.93]])cyl(r,r,h,m,X,Y,z,{rx:PI/2,p:f,n:28});const l=add(new T.SphereGeometry(.21,24,12,0,2*PI,0,PI/2),M(0x7a2fb0,.06,.35),X,Y,2.96,PI/2,0,0,f);l.scale.y=.5}
// --- dış kabuk (beyaz)
const KA=7.9,KC=11.6,KN=2.4,KV=3,Y0=1.78,HT=8.5;
const sp=(c,e)=>Math.sign(c)*Math.abs(c)**e;
const dome=(top)=>{const U=96,Vn=40,pos=[],ix=[];for(let j=0;j<=Vn;j++){const f=j/Vn*PI/2,k=Math.cos(f)**(2/KV),q=Math.sin(f)**(2/KV);for(let i=0;i<=U;i++){const a=i/U*2*PI,z=KC*k*sp(Math.cos(a),2/KN),x=KA*k*sp(Math.sin(a),2/KN)*(1-.06*z/KC);pos.push(x,top?Y0+HT*q*(1-.07*z/KC):Y0-(4.1+(-1.75)*(z/KC*.5+.5)*1.02+1.75*0+1.6*(1-(z/KC*.5+.5)))*q,z)}}
 for(let j=0;j<Vn;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+U+1;top?ix.push(a,a+1,b,b,a+1,b+1):ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
 const n=g.attributes.normal;for(let j=0;j<=Vn;j++){const a=j*(U+1),b=a+U;const v=V(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}return g};
const KW=()=>M(0xffffff,.24,.02,{side:2,envMapIntensity:1.25});
// yüzeye oturan parça: x tarafında (yan) ya da z tarafında (ön)
const side=(z,y,o)=>{const t=(y-Y0)/(HT*(1-.07*z/KC)),k=Math.max(0,1-t**KV)**(1/KV),q=Math.max(0,1-Math.abs(z/(KC*k))**KN)**(1/KN);return KA*k*q*(1-.06*z/KC)+o};
const front=(x,y,o)=>{let z=KC*.9;for(let i=0;i<12;i++){const t=(y-Y0)/(HT*(1-.07*z/KC)),k=Math.max(0,1-t**KV)**(1/KV),q=Math.max(0,1-Math.abs(x/(KA*k*(1-.06*z/KC)))**KN)**(1/KN);z=KC*k*q}return z+o};
const patch=(f,nx,ny)=>{const p=[],uv=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){p.push(...f(i/nx,j/ny));uv.push(i/nx,j/ny)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g};
node('kabuk',[0,27,0]);add(dome(1),KW());
{const w=tex(1200,300,(c,W,H)=>{c.fillStyle='#15171c';c.font='400 210px Anton,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('BAAL İHA',W/2,H/2+14)}),m=new T.MeshStandardMaterial({map:w,transparent:true,roughness:.4,side:2});
 add(patch((u,v)=>{const z=4.8-u*9.6,y=4.1+v*2.4;return[side(z,y,.05),y,z]},30,8),m);add(patch((u,v)=>{const z=-4.8+u*9.6,y=4.1+v*2.4;return[-side(z,y,.05),y,z]},30,8),m.clone())}
add(patch((u,v)=>{const h=3.6,x=-h+u*2*h,e=1-(Math.abs(x)/h)**6,y=6.1+(v-.5)*1.9*e;return[x,y,front(x,y,.06)]},36,8),M(0x0d0f13,.08,.2,{side:2}));
for(const[f,c]of[[1,BLU],[-1,RED]])for(const x of[-1,1])add(patch((u,v)=>{const z=f*(5.4+u*2.6),y=3+v*.45;return[x*side(z,y,.05),y,z]},14,3),M(c,.4,0,{side:2}));
cyl(.75,.95,.5,M(0x2a2d33,.6),0,8.55,-7,{n:32});
node('kabuk',[0,-8,-13]);add(dome(0),KW());{const p=[];for(let i=0;i<=120;i++){const a=i/120*2*PI,z=KC*sp(Math.cos(a),2/KN);p.push(V((KA)*sp(Math.sin(a),2/KN)*(1-.06*z/KC),Y0,z))}add(new T.TubeGeometry(new T.CatmullRomCurve3(p,true),240,.075,8,true),M(0x2a2d33,.6))}
for(let i=0;i<4;i++){const x=R*Math.sin(AN[i]),z=R*Math.cos(AN[i]);node('kabuk',[x*.14,8.5,z*.14]);cur.g.rotation.y=AN[i];const N=30,K=36,pos=[],ix=[];for(let j=0;j<=N;j++){const u=j/N,rr=7+u*14.1,w=2.25-.75*u,t=3.35-1.25*u,b=.12,en=u>.94?1-(u-.94)*3:1;for(let k=0;k<=K;k++){const a=k/K*2*PI;pos.push(w*en*sp(Math.cos(a),.85),(t+b)/2+(t-b)/2*en*sp(Math.sin(a),.85),rr)}}for(let j=0;j<N;j++)for(let k=0;k<K;k++){const a=j*(K+1)+k,b=a+K+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();add(g,KW())}
// --- yerdekiler
const GY=-13.65;
node('kutu',[7,0,14]);cur.g.position.set(0,GY,21);box(8,4.6,8,M(0xc08d55,.85),0,2.3,0);box(8.04,.04,1,M(0xd9b98a,.6),0,4.61,0);{const b=['111111','100101','111011','101001','110111','111111'];label(5.6,5.6,tex(480,480,c=>{c.fillStyle='#fff';c.fillRect(0,0,480,480);c.fillStyle='#000';c.fillRect(40,40,400,400);c.fillStyle='#fff';for(let y=1;y<5;y++)for(let x=1;x<5;x++)if(b[y][x]=='1')c.fillRect(40+x*66.7,40+y*66.7,67,67)}),0,4.66,0);label(4,1.2,txt('P-102','#2b2018',null,420,126,100),0,2.3,4.02,{rx:0})}
node('yer',[-8,0,4]);cur.g.position.set(-24,GY,15);cur.g.rotation.y=.65;rbox(15,.6,10,.5,M(0x9aa1ad,.35,.6),0,0,0);box(12.4,.05,4.4,M(0x2b2f37,.7),0,.62,-1.6);for(let r=0;r<4;r++)for(let i=0;i<12;i++)box(.82,.08,.82,M(0x15171c,.6),-5.5+i,.66,-3.2+r*1.02);box(4,.05,2.6,M(0x868d99,.35,.5),0,.62,2.9);
const SCR=[0,1].map((ok=>tex(1120,680,c=>{c.fillStyle='#14202b';c.fillRect(0,0,1120,680);c.fillStyle='#1f3a35';c.fillRect(30,110,700,540);c.strokeStyle='#ffd966';c.lineWidth=7;c.setLineDash([18,14]);c.beginPath();c.moveTo(90,590);c.lineTo(220,240);c.lineTo(480,190);c.lineTo(610,420);c.stroke();for(let y=0;y<2;y++)for(let x=0;x<3;x++){c.fillStyle='#c08d55';c.fillRect(300+x*100,350+y*110,60,60)}c.fillStyle='#fff';c.font='700 54px Inter,Arial';c.fillText('Mavi Ufuk-1 görev paneli',34,74);c.font='500 40px Inter,Arial';c.fillText('Kutu: P-102',770,170);c.fillText('Konum: A-3',770,230);c.fillStyle=ok?'#4cc97a':'#ffd966';c.fillRect(765,280,320,96);c.fillStyle='#0c1a10';c.font='700 46px Inter,Arial';c.fillText(ok?'BULUNDU':'ARANIYOR',ok?815:800,346)})));let scrMat;
{const l=new T.Group();l.position.set(0,.6,-4.8);l.rotation.x=-.3;cur.g.add(l);rbox(15,.4,9.4,.4,M(0x9aa1ad,.35,.6),0,4.8,0,{rx:PI/2,p:l});add(new T.PlaneGeometry(14,8.5),M(0xffffff,.5,0,{emissive:0xffffff,emissiveIntensity:.55,map:null}),0,4.8,.45,0,0,0,l)  .material=scrMat=new T.MeshBasicMaterial({map:SCR[1]})}

// --- görev sahnesi (yalnızca hikâyede)
const extra=new T.Group();extra.visible=false;scene.add(extra);const BZ=31;
{const st0=(w,d,t,x,y,z,rx=-PI/2)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8}));m.position.set(x,y,z);m.rotation.x=rx;m.receiveShadow=true;extra.add(m)};
 [[-15,'P-101','A-2',['111111','110011','101101','110101','101011','111111']],[15,'P-103','A-4',['111111','101011','110101','100111','111001','111111']]].forEach(([x,t,a,b])=>{const m=new T.Mesh(new T.BoxGeometry(8,4.6,8),new T.MeshStandardMaterial({color:0xc08d55,roughness:.85}));m.position.set(x,GY+2.3,21+BZ);m.castShadow=m.receiveShadow=true;extra.add(m);
  st0(5.6,5.6,tex(240,240,c=>{c.fillStyle='#fff';c.fillRect(0,0,240,240);c.fillStyle='#000';c.fillRect(20,20,200,200);c.fillStyle='#fff';for(let j=1;j<5;j++)for(let i=1;i<5;i++)if(b[j][i]=='1')c.fillRect(20+i*33.3,20+j*33.3,34,34)}),x,GY+4.64,21+BZ);st0(4,1.2,txt(t,'#2b2018',null,420,126,100),x,GY+2.3,25.03+BZ,0);st0(8,3.4,txt(a,'#ffffff','#5b6270',300,128,96),x,GY+.05,28.5+BZ)});
 st0(8,3.4,txt('A-3','#ffffff','#23459f',300,128,96),0,GY+.05,28.5+BZ)}
const cone=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0x3f78e8,transparent:true,opacity:.2,side:2,depthWrite:false}));cone.visible=false;scene.add(cone);

// --- ışık, zemin
scene.updateMatrixWorld(true);nodes.forEach(n=>n.base=n.g.position.clone());
const byId={};nodes.forEach(n=>(byId[n.id]=byId[n.id]||[]).push(n));
nodes.forEach(n=>{n.meshes=[];n.g.traverse(o=>{if(o.isMesh&&o.userData.id==n.id){n.meshes.push(o);const m=o.material;m.userData.o??=m.opacity;m.userData.t??=m.transparent}})});
const floorMat=new T.ShadowMaterial({opacity:.22}),floor=new T.Mesh(new T.CircleGeometry(90,48),floorMat);floor.rotation.x=-PI/2;floor.position.y=GY;floor.receiveShadow=true;scene.add(floor);
const sun=new T.DirectionalLight(0xffffff,1.7);sun.position.set(24,48,26);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:140});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;scene.add(sun,sun.target,new T.HemisphereLight(0xffffff,0x9a9da6,.25));
if(ren){ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=.92;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const e=new T.Scene();e.background=new T.Color(0x70757f);const L=(x,y,z,w,h,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};L(0,20,0,24,16,3);L(20,8,10,10,18,2.4);L(-20,6,6,8,18,1.8);L(0,4,-22,26,8,1.4);L(0,-20,0,40,40,.35);
 const pm=new T.PMREMGenerator(ren);scene.environment=pm.fromScene(e,.03).texture}

// --- kablolar
const ctl=ren&&new T.OrbitControls(cam,$('#cv'));
const COL={g:0xe0961c,b:0x3f78e8,h:0x3f78e8};
const wires=WIRES.map(([k,a,b])=>{const f=q=>{const[i,n]=q.split('#');return byId[i][+(n||0)]};const m=new T.MeshStandardMaterial({color:COL[k],roughness:.5,transparent:k=='h',opacity:k=='h'?.4:1});const mesh=new T.Mesh(new T.BufferGeometry(),m);mesh.castShadow=k!='h';scene.add(mesh);const bead=[0,1,2].map(()=>{const s=new T.Mesh(new T.SphereGeometry(k=='h'?.5:.36,14,10),new T.MeshBasicMaterial({color:k=='g'?0xffc34d:0x8fb4ff}));s.visible=false;scene.add(s);return s});return{k,a:f(a),b:f(b),ia:a.split('#')[0],ib:b.split('#')[0],mesh,bead}});
const ANCH={pdb:[0,.5,0],bat:[0,1.9,-5.9],tasiyici:[-3.7,.5,2.2],pi:[-2.6,.6,-1.2],fpga:[0,.3,-.9],pix:[0,1.4,3.3],gps:[0,.6,.6],tel:[0,.6,2],rc:[0,.5,1],gimbal:[0,-1.8,-.8],picam:[0,1.2,-1.4],sensor:[.8,.8,-1.2],yer:[0,6,-5],esc:[0,.3,-1.9],motor:[0,.4,0],bec:[0,.4,0]};
const wp=(n,l)=>n.g.localToWorld(V(...(l||ANCH[n.id]||[0,0,0])));
const drawWires=()=>{for(const w of wires){const a=wp(w.a),b=wp(w.b),d=a.distanceTo(b),m=a.clone().lerp(b,.5);if(w.k=='h')m.y+=16;else{const o=V(m.x,0,m.z);if(o.length()<2)o.set(w.k=='g'?1:-1,0,.4);o.normalize().multiplyScalar(Math.min(2.6,.5+d*.12));if((w.ib=='esc'||w.ib=='motor'))o.set(0,.5+(w.k=='b'?1:0),0);m.add(o)}w.curve=new T.CatmullRomCurve3([a,a.clone().lerp(m,.55).add(V(0,w.k=='h'?6:.15,0)),m,b.clone().lerp(m,.55).add(V(0,w.k=='h'?6:.15,0)),b]);w.mesh.geometry.dispose();w.mesh.geometry=new T.TubeGeometry(w.curve,30,w.k=='h'?.12:w.k=='g'?.2:.13,8)}};

// --- durum
let setEx=()=>{};if(!ren)$('#izle').remove();
let st=null,auto=0,tm=0,fly=V(0,0,0),flyA=V(0,0,0),flyB=V(0,0,0),flyT=1;let kab=true,layer='all',sel=null,ex=0,exT=0,spin=false,goal=null,W=1,H=1;
const IN={gimbal:['picam','sensor'],picam:['gimbal'],sensor:['gimbal'],govde:['ayak'],ayak:['govde'],pervane:['motor'],kutu:['picam']};
const rel=id=>new Set([id,...(IN[id]||[]),...wires.filter(w=>w.ia==id||w.ib==id).flatMap(w=>[w.ia,w.ib])]);
const paint=()=>{const lit=sel?rel(sel):null,S=st!=null&&!sel?GOREV[st]:null;
 nodes.forEach(n=>{const on=S?S.tam||S.p.includes(n.id)||n.id=='kutu'||n.id=='yer'?1:n.id=='kabuk'?.07:.2:sel?n.id==sel?1:sel=='gimbal'&&lit.has(n.id)&&n.id!='pix'?1:lit.has(n.id)?.5:.05:layer=='all'||PARTS[n.id].l.includes(layer)?1:.1;
  n.g.visible=n.id=='yer'?!(S&&S.sade):n.id!='kabuk'||kab||sel=='kabuk';n.meshes.forEach(o=>{const m=o.material;m.transparent=on<1||m.userData.t;m.opacity=m.userData.o*on;m.depthWrite=on>.5;m.needsUpdate=true;o.castShadow=on>.5||!!S});n.on=on});
 wires.forEach(w=>{w.dir=1;if(S){const f=S.yol.includes(w.ia+'>'+w.ib),g=S.yol.includes(w.ib+'>'+w.ia);w.mesh.visible=w.flow=f||g;w.dir=g?-1:1;return}const v=sel?w.ia==sel||w.ib==sel:layer=='all'?w.k!='h':layer=='guc'?w.k=='g':layer=='bilgi'?w.k!='g':false;w.mesh.visible=v;w.flow=v&&(sel||layer!='all')});};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const card=$('#card');
const show=id=>{if(!id&&st!=null){step(st);return}clearTimeout(tm);auto=0;sel=id;paint();document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==id));$('#hint').hidden=!!id;
 if(!id){card.hidden=true;goal=home();return}
 const p=PARTS[id],l=[...rel(id)].filter(x=>x!=id);
 card.innerHTML=`<button id="x" aria-label="Kartı kapat">×</button>${st!=null?'<button id="don">← Göreve dön</button><br>':''}<span class="tag ${p.own?'own':''}">${p.tag||(p.own?'Kendi parçamız':'Hazır alınıyor')}</span><h2>${esc(p.t)}</h2><p class="kim">Sorumlu: ${esc(p.k)}</p><p>${esc(p.ne)}</p><h3>Neden lazım</h3><p>${esc(p.ned)}</p><h3>Dikkat</h3><p>${esc(p.dik)}</p>${l.length?`<h3>Bağlı olduğu parçalar</h3><div id="lk">${l.map(i=>`<button data-id="${i}">${esc(PARTS[i].t)}</button>`).join('')}</div>`:''}`;
 card.hidden=false;card.scrollTop=0;document.querySelector(`#chips [data-id=${id}]`)?.scrollIntoView({block:'nearest',inline:'center',behavior:still?'auto':'smooth'});
 const c=center(id),r=c.r;const VD={kabuk:[.7,.35,1],gimbal:[.4,-.05,1],picam:[.3,-.25,1],sensor:[.3,-.25,1],bat:[1,.1,-.5],kutu:[.4,.8,1],yer:[.55,.45,.8]};goal={t:c.p,d:Math.max(30,r*4.4)*fit(),dir:V(...(VD[id]||(['tasiyici','pi','fpga','pdb','bec'].includes(id)?[.45,1.1,.9]:[.6,.55,1]))).normalize()}};
// --- görev hikâyesi
const stepGoal=i=>{const c=GOREV[i].kam;return{t:V(...c[0]),d:c[1]*Math.max(1,(c[3]||.95)/Math.min(1.25,cam.aspect||1)),dir:V(...c[2]).normalize()}};
const flyTo=a=>{const b=V(...a);if(b.distanceTo(flyB)<.01)return;flyA.copy(fly);flyB.copy(b);flyT=still?1:0;if(still){fly.copy(b);setEx()}};
const step=i=>{const fid=document.activeElement&&document.activeElement.id,S=GOREV[i],n=GOREV.length;clearTimeout(tm);
 if(st==null){exT=ex=0;$('#ex').value=0;layer='all';kab=true;$('#kb').setAttribute('aria-pressed',true);document.querySelectorAll('#lay button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.l=='all'));$('#app').classList.add('gorev');extra.visible=true;sun.position.set(30,58,46);sun.target.position.set(0,0,22);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:190});sun.shadow.camera.updateProjectionMatrix()}
 st=i;sel=null;scrMat.map=SCR[S.bul?1:0];paint();$('#hint').hidden=true;cone.visible=!!S.koni;setEx();flyTo(S.uc);
 card.innerHTML=`<button id="x" aria-label="Görevden çık">×</button><p class="kim" id="say">Adım ${i+1} / ${n}</p><div id="cub"><i style="width:${(i+1)/n*100}%"></i></div><h2>${esc(S.t)}</h2><p>${esc(S.y)}</p><p class="kim">Şu an çalışan parçalar</p><div id="lk">${S.p.map(q=>`<button data-id="${q}">${esc(PARTS[q].t)}</button>`).join('')}</div><div id="nav"><button id="ger" ${i?'':'disabled'}>Geri</button><button id="oto" aria-pressed="${!!auto}">${auto?'Duraklat':'Oynat'}</button><button id="ile">${i<n-1?'İleri':'Bitir'}</button></div>`;
 card.hidden=false;card.scrollTop=0;if(['ger','oto','ile'].includes(fid)){const b=$('#'+fid);(b.disabled?$('#ile'):b).focus({preventScroll:true})}
 goal=stepGoal(i);if(auto){if(i<n-1)tm=setTimeout(()=>step(i+1),S.sn*1000);else{auto=0;$('#oto').textContent='Oynat';$('#oto').setAttribute('aria-pressed',false)}}};
const quit=()=>{clearTimeout(tm);auto=0;st=null;fly.set(0,0,0);flyA.set(0,0,0);flyB.set(0,0,0);flyT=1;extra.visible=cone.visible=false;scrMat.map=SCR[1];$('#app').classList.remove('gorev');sun.position.set(24,48,26);sun.target.position.set(0,0,0);Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,far:140});sun.shadow.camera.updateProjectionMatrix();setEx();cam.position.copy(START);ctl.target.set(0,-1,2);show(null);$('#izle').focus({preventScroll:true})};
const center=id=>{const b=new T.Box3();byId[id].forEach(n=>n.meshes.forEach(m=>b.expandByObject(m)));const s=V(0,0,0);b.getSize(s);return{p:b.getCenter(V(0,0,0)),r:Math.min(20,s.length()/2)}};
const fit=()=>Math.max(1,.86/Math.min(1.2,cam.aspect||1));
const home=()=>({t:V(0,-1.5+exT*(kab&&layer=='all'?11:4),2),d:(84+exT*(kab&&layer=='all'?62:30))*fit()*(cam.aspect<1?1.08:1)});
$('#chips').innerHTML=Object.entries(PARTS).map(([i,p])=>`<button data-id="${i}" class="${p.own?'own':''}" aria-pressed="false">${esc(p.t)}</button>`).join('');
const dots=Object.fromEntries(Object.entries(PARTS).map(([i,p])=>{const b=document.createElement('button');b.className=p.own?'own':'';b.dataset.id=i;b.tabIndex=-1;b.innerHTML=`<span>${esc(p.t)}</span>`;b.setAttribute('aria-label',p.t);$('#dots').append(b);return[i,b]}));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.id)show(b.dataset.id==sel&&b.closest('#chips')?null:b.dataset.id);else if(b.id=='don')show(null);else if(b.id=='x'){if(st!=null&&!sel)quit();else show(null)}
 else if(b.id=='izle')step(0);else if(b.id=='ger')step(st-1);else if(b.id=='ile'){if(st<GOREV.length-1)step(st+1);else quit()}
 else if(b.id=='oto'){auto=auto?0:1;step(auto&&st==GOREV.length-1?0:st)}
 else if(b.dataset.l){layer=b.dataset.l;document.querySelectorAll('#lay button').forEach(q=>q.setAttribute('aria-pressed',q==b));show(null)}
 else if(b.id=='spin'){spin=!spin;b.setAttribute('aria-pressed',spin)}
 else if(b.id=='kb'){kab=!kab;b.setAttribute('aria-pressed',kab);if(sel=='kabuk')show(null);else{paint();if(!sel)goal=home()}}
 else if(b.id=='home'){kab=true;$('#kb').setAttribute('aria-pressed',true);layer='all';exT=0;$('#ex').value=0;document.querySelectorAll('#lay button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.l=='all'));cam.position.copy(START);show(null)}});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(st!=null&&!sel)quit();else show(null)}if(st!=null&&!sel){if(e.key=='ArrowRight'&&st<GOREV.length-1)step(st+1);if(e.key=='ArrowLeft'&&st)step(st-1)}});
$('#ex').addEventListener('input',e=>{exT=e.target.value/100;if(!sel)goal=home()});
const START=V(38,17,64);
if(ren){
ctl.enableDamping=!still;ctl.dampingFactor=.09;ctl.minDistance=12;ctl.maxDistance=230;ctl.maxPolarAngle=PI*.78;ctl.enablePan=false;ctl.addEventListener('start',()=>goal=null);
const ray=new T.Raycaster(),m2=new T.Vector2();let dn;
const hit=(x,y)=>{m2.set(x/W*2-1,-(y/H)*2+1);ray.setFromCamera(m2,cam);const h=ray.intersectObjects(pick.filter(o=>kab||o.userData.id!='kabuk'),false);const q=h.find(i=>layer=='all'&&!sel&&st==null||nodes.find(n=>n.id==i.object.userData.id).on>.3)||(st==null&&h[0]);return q&&q.object.userData.id};
$('#cv').addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY,performance.now()]);
$('#cv').addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8||performance.now()-dn[2]>600)return;const r=$('#cv').getBoundingClientRect(),id=hit(e.clientX-r.left,e.clientY-r.top);if(id||st==null||sel)show(id||null)});
const size=()=>{const r=$('#stage').getBoundingClientRect();W=r.width;H=r.height;ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();goal=st!=null&&!sel?stepGoal(st):sel&&goal?goal:sel?null:home()};
const ro=new ResizeObserver(size);ro.observe($('#stage'));
setEx=()=>{nodes.forEach(n=>{n.g.position.copy(n.base).addScaledVector(n.off,ex);if(st!=null){if(n.id=='kutu')n.g.position.z+=BZ;else if(n.id!='yer'&&n.g.parent===scene)n.g.position.add(fly)}});scene.updateMatrixWorld(true);drawWires();if(cone.visible){const a=wp(byId.picam[0],DOT.picam),y=GY+4.7,z=21+BZ,q=[[-3,y,z-3],[3,y,z-3],[3,y,z+3],[-3,y,z+3]],p=[];q.forEach((c,i)=>p.push(a.x,a.y,a.z,...c,...q[(i+1)%4]));cone.geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))}};
let last=0,occ=0,ox=0,oy=0;const v=V(0,0,0);
const DOT={kabuk:[2.6,9.6,2.5],govde:[5.2,.4,-6.5],motor:[0,1.6,0],pervane:[0,.6,0],esc:[0,.8,0],bat:[2.3,1.6,2],pdb:[2.4,.4,0],bec:[0,.8,0],tasiyici:[-3.7,.6,3.2],pi:[-2.6,.4,.4],fpga:[1.8,.4,.6],pix:[0,1.6,.6],gps:[0,7.9,0],tel:[0,1,.6],rc:[0,.8,0],gimbal:[2.2,-5.8,2.4],picam:[0,-1.9,2.75],sensor:[0,-2.85,1.75],ayak:[8.6,-12.4,4],yer:[0,6,-5.6],kutu:[3,4.8,3]};
const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
 if(Math.abs(exT-ex)>.0008){ex=still?exT:ex+(exT-ex)*Math.min(1,dt*7);setEx()}
 if(flyT<1){flyT=Math.min(1,flyT+dt/3.4);const e=flyT*flyT*(3-2*flyT);fly.lerpVectors(flyA,flyB,e);setEx()}
 if(spin||!still&&st!=null&&(fly.y>.02||flyB.y>0))spins.forEach(([g,d])=>g.rotation.y+=d*dt*14);
 if(!still&&(sel=='gimbal'||st!=null&&!sel&&GOREV[st].sal)){egg.rotation.x=.22*Math.sin(t/900);yoke.rotation.y=.35*Math.sin(t/1400)}else{egg.rotation.x*=.9;yoke.rotation.y*=.9}
 if(goal){const k=still?1:Math.min(1,dt*5);ctl.target.lerp(goal.t,k);const o=cam.position.clone().sub(ctl.target);const L=o.length();const nl=L+(goal.d-L)*k;if(goal.dir)o.normalize().lerp(goal.dir,k);o.setLength(nl);cam.position.copy(ctl.target).add(o);if(Math.abs(L-goal.d)<.1&&ctl.target.distanceTo(goal.t)<.05&&(!goal.dir||o.normalize().distanceTo(goal.dir)<.01))goal=null}
 ctl.update();
 const wide=W>700,cx=card.hidden?0:wide?183:0,cy=0;ox+=(cx-ox)*(still?1:.15);oy+=(cy-oy)*(still?1:.15);cam.setViewOffset(W,H,ox,oy,W,H);
 wires.forEach(w=>w.bead.forEach((b,i)=>{b.visible=!!w.flow&&!still;if(b.visible)b.position.copy(w.curve.getPoint(w.dir>0?((t/1900)+i/3)%1:1-((t/1900)+i/3)%1))}));
 ren.render(scene,cam);
 if(t-occ>180){occ=t;for(const id in dots){const n=byId[id][0],b=dots[id];v.set(...DOT[id]);n.g.localToWorld(v);const w=v.clone();v.project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;let ok=st==null&&!sel&&n.on>.5&&v.z<1&&x>10&&x<W-10&&y>90&&y<H-10;if(ok){ray.set(cam.position,w.clone().sub(cam.position).normalize());ray.far=cam.position.distanceTo(w)-.9;ok=!ray.intersectObjects(pick.filter(o=>kab||o.userData.id!='kabuk'),false).some(h=>h.object.userData.id!=id&&h.object.material.opacity>.4);ray.far=1e9}b.style.display=ok?'':'none';b._w=w}}
 for(const id in dots){const b=dots[id];if(b.style.display!='none'&&b._w){v.copy(b._w).project(cam);b.style.transform=`translate(${(v.x+1)/2*W}px,${(1-v.y)/2*H}px)`}}};
cam.position.copy(START);ctl.target.set(0,-1,2);setEx();paint();size();{const h=home();cam.position.sub(ctl.target).setLength(h.d).add(ctl.target)}$('#msg').remove();requestAnimationFrame(loop);
}}
