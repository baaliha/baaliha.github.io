// Katı modelleme çekirdeği: manifold-3d (Apache-2.0) üstüne ince bir katman
(function(G){'use strict';
const M={};let A,C;M.kur=w=>{w.setup();A=w.Manifold;C=w.CrossSection;w.setCircularSegments?.(72);M.w=w};M.var=()=>!!A;
// şekil: d dikdörtgen {x,y,w,h,r}, c daire {x,y,d}, s yuva {x,y,L,d,a}, u dik üçgen {x,y,w,h}; ic:1 boşluk; ck çoğaltma (merkez etrafında)
M.kesit=s=>{let c;if(s.t=='d'){const r=Math.min(+s.r||0,s.w/2-.01,s.h/2-.01);c=r>0?C.square([s.w-2*r,s.h-2*r],true).offset(r,'Round',2,72):C.square([s.w,s.h],true)}else if(s.t=='c')c=C.circle(s.d/2,72);else if(s.t=='s'){const L=Math.max(.01,s.L-s.d);c=C.square([L,.001],true).offset(s.d/2,'Round',2,72).rotate(+s.a||0)}else{const p=[[0,0],[+s.w,0],[0,+s.h]];c=new C([s.w*s.h>0?p:p.reverse()])}
 c=c.translate([+s.x||0,+s.y||0]);const n=Math.max(1,Math.min(24,Math.round(s.n||1)));if(n>1){const L=[];for(let i=0;i<n;i++)L.push(c.rotate(i*360/n));c=C.union(L)}return c};
const gecerli=s=>['w','h','d','L'].every(k=>s[k]==null||(s.t=='u'?s[k]!=0:s[k]>0)&&isFinite(s[k]));
M.cizim=f=>{const S=f.s.filter(gecerli),d=S.filter(s=>!s.ic).map(M.kesit),i=S.filter(s=>s.ic).map(M.kesit);if(!d.length)return null;let c=C.union(d);if(i.length)c=c.subtract(C.union(i));return c};
// düzlem dönüşümü: yerel (u,v,w) -> dünya. XY:(u,v,w) XZ:(u,-w,v) YZ:(w,u,v)
const TM={XZ:[1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1],YZ:[0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]};
M.ozellik=f=>{const c=M.cizim(f);if(!c||c.isEmpty())return null;if(f.tip2=='don')return c.revolve(96);const h=+f.h,o=+f.o||0;if(!(h>0))return null;let a=f.yon==0?o-h/2:f.yon<0?o-h:o,b=a+h;if(f.dz=='XZ')[a,b]=[-b,-a];const m=c.extrude(b-a).translate([0,0,a]);return f.dz=='XY'?m:m.transform(TM[f.dz])};
M.kati=a=>{let m=null;for(const f of a.f){const o=M.ozellik(f);if(!o)continue;if(f.tip=='kes'){if(m)m=m.subtract(o)}else m=m?m.add(o):o}return m&&!m.isEmpty()?m:null};
M.ag=m=>{const g=m.getMesh(),v=g.vertProperties,n=g.numProp,t=g.triVerts,P=new Float32Array(t.length*3);for(let i=0;i<t.length;i++)for(let k=0;k<3;k++)P[i*3+k]=v[t[i]*n+k];return P};
M.agirlikM=m=>{const P=M.ag(m);let V=0,x=0,y=0,z=0;for(let i=0;i<P.length;i+=9){const[a,b,c,d,e,f,g,h,k]=P.subarray(i,i+9),q=(a*(e*k-f*h)-b*(d*k-f*g)+c*(d*h-e*g))/6;V+=q;x+=q*(a+d+g)/4;y+=q*(b+e+h)/4;z+=q*(c+f+k)/4}return{V,x:x/V,y:y/V,z:z/V}};
M.kutle=(m,ro)=>m.volume()*ro/1e3;
M.kutu=m=>{const b=m.boundingBox();return{a:b.min,b:b.max,w:b.max[0]-b.min[0],d:b.max[1]-b.min[1],h:b.max[2]-b.min[2]}};
// eksen boyunca silindir / halka sondası
M.sil=(ek,p,d,a,b)=>{let c=A.cylinder(b-a,d/2,d/2,72).translate([p[0],p[1],a]);if(ek=='z')return c;c=A.cylinder(b-a,d/2,d/2,72).translate(ek=='x'?[p[0],p[1],a]:[p[0],p[1],-b]);return c.transform(ek=='x'?TM.YZ:TM.XZ)};
M.blok=(a,b)=>A.cube([b[0]-a[0],b[1]-a[1],b[2]-a[2]]).translate(a);
M.kes=(m,s)=>m.intersect(s).volume();
M.fark=(a,b)=>a.subtract(b).volume()+b.subtract(a).volume();
// delik denetimi: içi boş mu, çevresinde et var mı. ek: eksen, p: diğer iki koordinat (z:[x,y], x:[y,z], y:[x,z]); döner {bos,et,boy}
M.delik=(m,ek,p,dmin,dmax,et,ar)=>{const k=M.kutu(m),e={x:0,y:1,z:2}[ek],[a,b]=ar||[k.a[e]-1,k.b[e]+1],bos=M.kes(m,M.sil(ek,p,dmin*.985,a,b)),D=dmax+2*et,h=M.sil(ek,p,D,a,b).subtract(M.sil(ek,p,dmax*1.004+.02,a,b)),al=Math.PI/4*(D*D-dmax*dmax);const v=M.kes(m,h);return{bos:bos<.02*Math.PI*dmin*dmin/4,boy:v/al}};
const S3={x:[0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1],z:[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]};
// x ya da z'ye dik kesitin alanı ve eğilme atalet momenti. x: yerel (y,z), I z yönlü yük için; z: yerel (x,y), I x yönlü yük için
M.dilim=(m,ek,h)=>{const q=ek=='x'?m.transform(S3.x):m;const L=q.slice(h).toPolygons();let a=0,s=0,I=0,mn=1e9,mx=-1e9;const j=ek=='x'?1:0;for(const p of L)for(let i=0;i<p.length;i++){const u=p[i],w=p[(i+1)%p.length],c=u[0]*w[1]-w[0]*u[1],y=u[j],z=w[j];a+=c/2;s+=c*(y+z)/6;I+=c*(y*y+y*z+z*z)/12;mn=Math.min(mn,y);mx=Math.max(mx,y)}if(a<1e-6)return{a:0,I:0,c:0};const y=s/a;return{a,I:I-a*y*y,c:Math.max(mx-y,y-mn)}};
// konsol kiriş: yük x=0'da +z yönünde F (N), ankastre x=L. E MPa. eğilme mm, gerilme MPa
M.kiris=(m,L,F,E,x0=0)=>{const q=m.transform(S3.x),n=60;let d=0,s=0,en=1e9,yer=0;for(let i=0;i<n;i++){const x=x0+(i+.5)*(L-x0)/n;const t=dl(q.slice(x).toPolygons());if(t.a<.5)return{d:Infinity,s:Infinity,a:0,yer:x};d+=F*x*x/(E*t.I)*(L-x0)/n;const g=F*x*t.c/t.I;if(g>s){s=g;yer=x}en=Math.min(en,t.a)}return{d,s,a:en,yer}};
const dl=L=>{let a=0,s=0,I=0,mn=1e9,mx=-1e9;for(const p of L)for(let i=0;i<p.length;i++){const u=p[i],w=p[(i+1)%p.length],c=u[0]*w[1]-w[0]*u[1],y=u[1],z=w[1];a+=c/2;s+=c*(y+z)/6;I+=c*(y*y+y*z+z*z)/12;mn=Math.min(mn,y);mx=Math.max(mx,y)}const y=s/a;return{a,I:I-a*y*y,c:Math.max(mx-y,y-mn)}};
M.parca=m=>m.decompose().length;
M.siluet=(m,dz)=>{const t=dz=='XY'?m:m.transform(dz=='XZ'?[1,0,0,0, 0,0,-1,0, 0,1,0,0, 0,0,0,1]:S3.x);return t.project().toPolygons()};
M.stl=m=>{const P=M.ag(m),n=P.length/9,b=new ArrayBuffer(84+50*n),d=new DataView(b);d.setUint32(80,n,true);for(let i=0;i<n;i++){const o=84+50*i,p=P.subarray(i*9,i*9+9),u=[p[3]-p[0],p[4]-p[1],p[5]-p[2]],w=[p[6]-p[0],p[7]-p[1],p[8]-p[2]];let c=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...c)||1;c.forEach((q,k)=>d.setFloat32(o+k*4,q/l,true));p.forEach((q,k)=>d.setFloat32(o+12+k*4,q,true))}return b};
M.dxf=(m,z)=>'0\nSECTION\n2\nENTITIES\n'+m.slice(z).toPolygons().map(p=>p.map((u,i)=>{const w=p[(i+1)%p.length];return`0\nLINE\n8\n0\n10\n${u[0].toFixed(4)}\n20\n${u[1].toFixed(4)}\n11\n${w[0].toFixed(4)}\n21\n${w[1].toFixed(4)}\n`}).join('')).join('')+'0\nENDSEC\n0\nEOF\n';
// tanımsız ölçü sayısı
const BOY={d:['x','y','w','h'],c:['x','y','d'],s:['x','y','L','d'],u:['x','y','w','h']};M.BOY=BOY;
M.tanimsiz=a=>a.f.reduce((t,f)=>t+f.s.reduce((q,s)=>q+BOY[s.t].filter(k=>!(s.k&&s.k[k])).length,0),0);
// hazır parçalar
M.motor=p=>{let m=A.cylinder(18,14,14,72).add(A.cylinder(14,2.5,2.5,48).translate([0,0,18]));for(const[x,y]of[[p.a/2,0],[-p.a/2,0],[0,p.b/2],[0,-p.b/2]])m=m.subtract(A.cylinder(5.5,1.6,1.6,48).translate([x,y,-1]));return m};
M.pervane=()=>{const k=C.square([118,14],true).offset(3,'Round',2,48).extrude(3);return k.add(A.cylinder(8,6,6,72).translate([0,0,-2.5])).subtract(A.cylinder(20,2.55,2.55,48).translate([0,0,-10]))};
M.civata=L=>A.cylinder(3,2.75,2.75,48).translate([0,0,-3]).add(A.cylinder(L,1.5,1.5,48));
M.tasi=(m,q)=>m.rotate([0,0,+q.r||0]).translate([+q.x||0,+q.y||0,+q.z||0]);
M.birlestir=L=>A.union(L);
G.MK=M;if(typeof module!='undefined')module.exports=M;
})(typeof self!='undefined'?self:globalThis);
