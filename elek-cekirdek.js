// BAAL İHA Devre Atölyesi: hesap ve kural motoru (arayüz yok)
(function(G){'use strict';
const K={};
K.hash=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
K.rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
K.ohm=v=>v>=1e3?String(+(v/1e3).toFixed(2)).replace('.',',')+' kΩ':v+' Ω';
const RV=[];for(const m of[100,1e3,1e4])for(const e of E12)RV.push(Math.round(e*m));RV.push(100000);
K.RV=RV;

// ---------- SEMBOLLER ----------
// pin: {n,ad,t,x,y,d}  t: pas, gin(güç giriş), gout(güç çıkış), in, out, io
const S={};
const ic=(k,ad,ref,L,Rr,w,o={})=>{const n=Math.max(L.length,Rr.length),y0=-Math.floor((n-1)/2),P=[];
 const f=(a,s)=>a.forEach((q,i)=>{if(!q)return;const[no,nm,t='pas']=q.split('|');P.push({n:no,ad:nm,t,x:s*(w+2),y:y0+i,d:s})});f(L,-1);f(Rr,1);
 S[k]={k,ad,ref,pins:P,kutu:[-w,y0-1,w,y0+n],...o}};
const iki=(k,ad,ref,o)=>S[k]={k,ad,ref,pins:[{n:'1',ad:'1',t:'pas',x:-2,y:0,d:-1},{n:'2',ad:'2',t:'pas',x:2,y:0,d:1}],kutu:[-1,-.5,1,.5],...o};
iki('R','Direnç','R',{vals:RV,val:1000,fps:['R_THT_10.16','R_0805_SMD','R_0402_SMD'],fp1:'R_THT_10.16'});
iki('C','Kondansatör 100 nF','C',{fps:['C_THT_5.08','C_0402_SMD'],fp1:'C_THT_5.08'});
iki('CE','Kondansatör 470 µF','C',{fps:['CP_THT_5.00'],fp1:'CP_THT_5.00'});
iki('AMP','Ampermetre','A',{});
S.BAT={k:'BAT',ad:'Pil 9 V','ref':'BT',pins:[{n:'1',ad:'+',t:'pas',x:0,y:-2,d:0,dy:-1},{n:'2',ad:'−',t:'pas',x:0,y:2,d:0,dy:1}],kutu:[-1,-1,1,1]};
const guc=(k,nm)=>S[k]={k,ad:nm,ref:'#PWR',guc:nm,pins:[{n:'1',ad:nm,t:'gin',x:0,y:0,d:0}],kutu:[-.7,k=='GND'?0:-1.4,.7,k=='GND'?1.4:0]};
guc('GND','GND');guc('P5','+5V');guc('P3','+3V3');guc('VB','+BATT');
S.FLAG={k:'FLAG',ad:'PWR_FLAG',ref:'#FLG',pins:[{n:'1',ad:'pwr',t:'gout',x:0,y:0,d:0}],kutu:[-.8,-1.6,.8,0]};
S.NC={k:'NC',ad:'Bağlantı yok ×',ref:'#NC',nc:1,pins:[{n:'1',ad:'nc',t:'nc',x:0,y:0,d:0}],kutu:[-.4,-.4,.4,.4]};
ic('NANO','Arduino Nano','U',['1|D1/TX|io','2|D0/RX|io','3|RST|in','4|GND|gin','5|D2|io','6|D3|io','7|D4|io','8|D5|io','9|D6|io','10|D7|io','11|D8|io','12|D9|io','13|D10|io','14|D11|io','15|D12|io'],
 ['30|VIN|pas','29|GND|gin','28|RST|in','27|5V|gout','26|A7|in','25|A6|in','24|A5|io','23|A4|io','22|A3|io','21|A2|io','20|A1|io','19|A0|io','18|AREF|pas','17|3V3|gout','16|D13|io'],4,{fps:['Arduino_Nano'],fp1:'Arduino_Nano'});
ic('HX','HX711 modülü','U',['1|E+|pas','2|E-|pas','3|A-|in','4|A+|in','5|B-|in','6|B+|in'],['7|GND|gin','8|DT|out','9|SCK|in','10|VCC|gin'],3,{fps:['HX711_Modul'],fp1:'HX711_Modul'});
ic('INA','INA226 modülü','U',['8|IN+|in','7|IN-|in','6|VBUS|in'],['1|VCC|gin','2|GND|gin','3|SCL|in','4|SDA|io','5|ALE|pas'],3,{fps:['INA226_Modul'],fp1:'INA226_Modul'});
ic('JB','Batarya ölçüm klemensi','J',[],['1|BAT+|pas','2|BAT-|pas'],2,{fps:['Klemens_2','JST_GH_2'],fp1:'Klemens_2'});
ic('JS','Şönt klemensi','J',[],['1|S+|pas','2|S-|pas'],2,{fps:['Klemens_2','JST_GH_2'],fp1:'Klemens_2'});
ic('JY','Yük hücresi klemensi','J',[],['1|Kırmızı|pas','2|Siyah|pas','3|Yeşil|pas','4|Beyaz|pas'],3,{fps:['Klemens_4'],fp1:'Klemens_4'});
ic('TEL','Pixhawk TELEM2','J',[],['1|5V|gout','2|TX|out','3|RX|in','4|CTS|in','5|RTS|out','6|GND|gin'],3,{fps:['JST_GH_6'],fp1:'JST_GH_6'});
ic('BECJ','BEC girişi (5 V)','J',[],['1|5V|pas','2|GND|pas'],2,{fps:['Klemens_2'],fp1:'Klemens_2'});
ic('FPJ','FPGA kartı başlığı','J',['1|5V|gin','2|GND|gin','3|3V3|gout','4|IO25 (3V3)|io'],['8|IO80 (1V8)|io','7|IO79 (1V8)|io','6|IO27 (3V3)|io','5|IO26 (3V3)|io'],5,{fps:['Baslik_1x8'],fp1:'Baslik_1x8'});
const PI=['3V3|gout','5V|gin','GPIO2 SDA|io','5V|gin','GPIO3 SCL|io','GND|gin','GPIO4 TXD3|io','GPIO14 TXD0|io','GND|gin','GPIO15 RXD0|io','GPIO17|io','GPIO18|io','GPIO27|io','GND|gin','GPIO22|io','GPIO23|io','3V3|gout','GPIO24|io','GPIO10|io','GND|gin','GPIO9 RXD4|io','GPIO25|io','GPIO11|io','GPIO8 TXD4|io','GND|gin','GPIO7|io','ID_SD|io','ID_SC|io','GPIO5 RXD3|io','GND|gin','GPIO6|io','GPIO12 TXD5|io','GPIO13 RXD5|io','GND|gin','GPIO19|io','GPIO16|io','GPIO26|io','GPIO20|io','GND|gin','GPIO21|io'].map((q,i)=>(i+1)+'|'+q);
ic('PI','Raspberry Pi 40 pin','J',PI.filter((q,i)=>i%2==0),PI.filter((q,i)=>i%2),6,{fps:['Pi_2x20'],fp1:'Pi_2x20'});
// uçtan uca şema blokları
ic('bBAT','LiPo 4S','BT',[],['1|+|gout','2|−|pas'],2);
ic('bFUS','Sigorta','F',['1|giriş|pas'],['2|çıkış|pas'],2);
ic('bKIL','Kill switch','S',['1|giriş|pas'],['2|çıkış|pas'],2);
ic('bPDB','Güç dağıtım kartı','U',['1|BAT+|pas','2|GND|gin'],['3|ÇIKIŞ|pas','4|AKIM BİLGİSİ|out'],5);
ic('bESC','ESC','U',['1|V+|gin','2|GND|gin','3|SİNYAL|in'],['4|3 FAZ|pas'],3);
ic('bMOT','Motor','M',['1|3 FAZ|pas'],[],2);
ic('bBEC','BEC 5 V','U',['1|V+|gin','2|GND|gin'],['3|5V|gout'],2);
ic('bPIX','Pixhawk','U',['1|POWER|gin','2|GND|gin','3|GPS|io','4|RC|in','5|AKIM|in'],['6|M1|out','7|M2|out','8|M3|out','9|M4|out','10|TELEM2 TX|out','11|TELEM2 RX|in'],5);
ic('bPI','Raspberry Pi','U',['1|5V|gin','2|GND|gin','3|KAMERA|io'],['4|TXD0|out','5|RXD0|in','6|TXD5|out','7|RXD5|in'],4);
ic('bFPG','FPGA','U',['1|5V|gin','2|GND|gin'],['3|TX|out','4|RX|in'],3);
ic('bKAM','Kamera','U',['1|ŞERİT|io'],[],2);ic('bGPS','GPS + pusula','U',['1|GPS|io'],[],3);ic('bRC','Kumanda alıcısı','U',['1|RC|out'],[],3);
K.S=S;

K.pinXY=(p,q)=>{let x=q.x,y=q.y;for(let i=0;i<(p.r||0);i++)[x,y]=[-y,x];return[p.x+x,p.y+y]};
K.kutu=p=>{let[a,b,c,d]=S[p.k].kutu;for(let i=0;i<(p.r||0);i++)[a,b,c,d]=[-d,a,-b,c];return[p.x+a,p.y+b,p.x+c,p.y+d]};
const ust=(x,y,w)=>w[0]==w[2]?x==w[0]&&y>=Math.min(w[1],w[3])&&y<=Math.max(w[1],w[3]):y==w[1]&&x>=Math.min(w[0],w[2])&&x<=Math.max(w[0],w[2]);
K.ustunde=ust;

// ---------- NETLIST ----------
K.net=sch=>{const par={},f=a=>{while(par[a]!==a)a=par[a]=par[par[a]];return a},u=(a,b)=>{a=f(a);b=f(b);if(a!=b)par[a]=b},nd=k=>{if(!(k in par))par[k]=k;return k};
 const pt=(x,y)=>nd(x+','+y),W=sch.w||[];W.forEach(w=>u(pt(w[0],w[1]),pt(w[2],w[3])));
 const P=[];sch.p.forEach(p=>S[p.k].pins.forEach(q=>{const[x,y]=K.pinXY(p,q);pt(x,y);P.push({p,q,x,y})}));
 (sch.l||[]).forEach(l=>pt(l.x,l.y));
 for(const k of Object.keys(par)){if(k[0]=='@')continue;const[x,y]=k.split(',').map(Number);for(const w of W)if(ust(x,y,w))u(k,w[0]+','+w[1])}
 const adlar={};P.forEach(o=>{if(S[o.p.k].guc){const n='@'+S[o.p.k].guc;nd(n);u(o.x+','+o.y,n)}});
 (sch.l||[]).forEach(l=>{const n='@'+l.t;nd(n);u(l.x+','+l.y,n)});
 for(const k in par)if(k[0]=='@'){const r=f(k);(adlar[r]=adlar[r]||[]).push(k.slice(1))}
 const M=new Map(),N=[];const al=r=>{if(!M.has(r)){M.set(r,N.length);N.push({pins:[],ad:null,adlar:adlar[r]||[]})}return M.get(r)};
 P.forEach(o=>{o.i=al(f(o.x+','+o.y));N[o.i].pins.push(o)});
 N.forEach(n=>{const g=n.pins.find(o=>o.p.k[0]!='#'&&!S[o.p.k].guc&&!S[o.p.k].nc&&o.p.k!='FLAG');const s=n.adlar.slice().sort((a,b)=>(b=='GND')-(a=='GND')||(b[0]=='+')-(a[0]=='+'));n.ad=s[0]||(g?`Net-(${g.p.ref}-${g.q.ad})`:'Net')});
 const by={};P.forEach(o=>by[o.p.id+'.'+o.q.n]=o.i);
 return{N,P,by,at:(x,y)=>{const k=x+','+y;let r=k in par?f(k):null;if(r==null)for(const w of W)if(ust(x,y,w)){r=f(w[0]+','+w[1]);break}return r!=null&&M.has(r)?M.get(r):-1}}};
const ger=p=>!S[p.k].guc&&!S[p.k].nc&&p.k!='FLAG';
K.gercek=ger;

// ---------- ERC ----------
K.erc=(sch,o={})=>{const n=K.net(sch),H=[];const e=(m,x,y,u)=>H.push({m,x,y,u:!!u});
 n.N.forEach(N=>{const g=N.pins.filter(o=>ger(o.p)),nc=N.pins.some(o=>S[o.p.k].nc),ot=N.pins.filter(o=>!S[o.p.k].nc);
  if(g.length&&ot.length==1&&!nc)e(`Pin bağlı değil: ${g[0].p.ref} pin ${g[0].q.n} (${g[0].q.ad})`,g[0].x,g[0].y);
  if(nc&&ot.length>1)e(`"Bağlantı yok" işareti olan pin bir hatta bağlı`,N.pins[0].x,N.pins[0].y);
  if(nc&&!ot.length)e('"Bağlantı yok" işareti hiçbir pinin üstünde değil',N.pins[0].x,N.pins[0].y,1);
  if(!g.length&&!nc)e(`Güç sembolü hiçbir parçaya bağlı değil (${N.ad})`,N.pins[0].x,N.pins[0].y);
  if(ot.length<2)return;
  const go=ot.filter(o=>o.q.t=='gout'),ou=ot.filter(o=>o.q.t=='out'),gi=ot.filter(o=>o.q.t=='gin');
  if(go.length>1)e(`İki güç çıkışı birbirine bağlı (${N.ad}): ${go.map(o=>o.p.ref+' '+o.q.ad).join(' ile ')}`,go[1].x,go[1].y);
  if(ou.length>1)e(`İki çıkış pini birbirine bağlı: ${ou.map(o=>o.p.ref+' '+o.q.ad).join(' ile ')}`,ou[1].x,ou[1].y);
  if(ou.length&&go.length)e(`Çıkış pini güç hattına bağlı: ${ou[0].p.ref} ${ou[0].q.ad}`,ou[0].x,ou[0].y);
  if(gi.length&&!go.length)e(`Güç girişi hiçbir güç çıkışıyla sürülmüyor (${N.ad})`,gi[0].x,gi[0].y);
  if(N.adlar.filter(a=>/^\+|GND/.test(a)).length>1)e(`İki farklı güç adı aynı hatta: ${N.adlar.join(', ')}`,ot[0].x,ot[0].y);});
 const uc={};(sch.w||[]).forEach((w,i)=>[[w[0],w[1]],[w[2],w[3]]].forEach(([x,y])=>{const b=n.P.some(o=>o.x==x&&o.y==y)||(sch.l||[]).some(l=>l.x==x&&l.y==y)||sch.w.some((v,j)=>j!=i&&ust(x,y,v));if(!b)e('Telin ucu boşta',x,y,1)}));
 if(o.fp)sch.p.forEach(p=>{if(S[p.k].fps&&!p.fp)e(`${p.ref} için footprint atanmamış`,p.x,p.y)});
 return H};

// ---------- DC ÇÖZÜCÜ ----------
// src: {a,b,v,r}, res: {a,b,r}
K.coz=(n,src,res,ref)=>{const A=Array.from({length:n},()=>new Float64Array(n+1));for(let i=0;i<n;i++)A[i][i]=1e-9;
 const g=(a,b,c)=>{if(a==b)return;A[a][a]+=c;A[b][b]+=c;A[a][b]-=c;A[b][a]-=c};res.forEach(o=>g(o.a,o.b,1/o.r));
 src.forEach(o=>{g(o.a,o.b,1/o.r);A[o.a][n]+=o.v/o.r;A[o.b][n]-=o.v/o.r});A[ref][ref]+=1e6;
 for(let c=0;c<n;c++){let m=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[m][c]))m=r;[A[c],A[m]]=[A[m],A[c]];for(let r=c+1;r<n;r++){const f=A[r][c]/A[c][c];if(f)for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k]}}
 const x=new Float64Array(n);for(let r=n-1;r>=0;r--){let t=A[r][n];for(let k=r+1;k<n;k++)t-=A[r][k]*x[k];x[r]=t/A[r][r]}return x};
// kaynaklar: BAT 9 V; batarya klemensi vb gerilimi; Nano 5 V
K.sim=(sch,vb)=>{const n=K.net(sch),src=[],res=[],b=(p,q)=>n.by[p.id+'.'+q];let ref=-1;
 sch.p.forEach(p=>{if(p.k=='BAT'){src.push({a:b(p,1),b:b(p,2),v:9,r:.05,p});if(ref<0)ref=b(p,2)}
  if(p.k=='JB'){src.push({a:b(p,1),b:b(p,2),v:vb||0,r:.02,p})}
  if(p.k=='NANO'){src.push({a:b(p,27),b:b(p,4),v:5,r:.2,p});res.push({a:b(p,4),b:b(p,29),r:.001,ic:1});if(ref<0)ref=b(p,4)}
  if(p.k=='R')res.push({a:b(p,1),b:b(p,2),r:+p.v,p});if(p.k=='AMP')res.push({a:b(p,1),b:b(p,2),r:.02,p})});
 if(ref<0)ref=0;if(!n.N.length)return null;const x=K.coz(n.N.length,src,res,ref);
 const V=(p,q)=>x[b(p,q)];
 return{n,x,V,I:p=>{const o=res.find(o=>o.p==p);return(x[o.a]-x[o.b])/o.r},Is:p=>{const o=src.find(o=>o.p==p);return(o.v-(x[o.a]-x[o.b]))/o.r},ref}};

// ---------- FOOTPRINT ----------
const F={};const fp=(k,ad,pads,kutu,o={})=>F[k]={k,ad,pads:pads.map(([n,x,y,d=1.7,sm])=>({n:String(n),x,y,d,sm:!!sm})),kutu,...o};
const sat=(n,p,f=i=>i+1,d,sm)=>Array.from({length:n},(_,i)=>[f(i),(i-(n-1)/2)*p,0,d,sm]);
fp('R_THT_10.16','Direnç, delikli',[[1,-5.08,0,1.6],[2,5.08,0,1.6]],[-6.2,-1.6,6.2,1.6],{g:'R'});
fp('C_THT_5.08','Kondansatör, delikli',[[1,-2.54,0,1.6],[2,2.54,0,1.6]],[-3.7,-1.8,3.7,1.8],{g:'C'});
fp('CP_THT_5.00','Elektrolitik, delikli',[[1,-2.5,0,2],[2,2.5,0,2]],[-5.3,-5.3,5.3,5.3],{g:'CP'});
fp('Klemens_2','Vidalı klemens 5,08',sat(2,5.08,undefined,2.4),[-5.3,-4.5,5.3,4.5],{g:'K'});
fp('Klemens_4','Vidalı klemens 5,08',sat(4,5.08,undefined,2.4),[-10.4,-4.5,10.4,4.5],{g:'K'});
fp('Arduino_Nano','Arduino Nano',[...Array(15)].map((_,i)=>[i+1,-7.62,-17.78+2.54*i,1.7]).concat([...Array(15)].map((_,i)=>[16+i,7.62,17.78-2.54*i,1.7])),[-9.3,-22,9.3,22],{g:'N'});
fp('HX711_Modul','HX711 modülü',[...Array(6)].map((_,i)=>[i+1,-14.5,-6.35+2.54*i]).concat([...Array(4)].map((_,i)=>[7+i,14.5,-3.81+2.54*i])),[-17,-10.5,17,10.5],{g:'M'});
fp('INA226_Modul','INA226 modülü',sat(8,2.54),[-11.2,-1.8,11.2,17],{g:'M'});
fp('JST_GH_6','JST-GH 6',sat(6,1.25,undefined,.7,1),[-5.6,-1.2,5.6,4.4],{g:'J'});
fp('Baslik_1x8','Pin başlığı 1×8',sat(8,2.54),[-10.5,-1.6,10.5,1.6],{g:'B'});
fp('Pi_2x20','Pi başlığı 2×20',[...Array(40)].map((_,i)=>[i+1,-24.13+2.54*(i>>1),i%2?-1.27:1.27]),[-25.8,-2.9,25.8,2.9],{g:'B'});
K.F=F;
const don=(x,y,r)=>{for(let i=0;i<(r||0);i++)[x,y]=[-y,x];return[x,y]};
K.fkutu=(f,q)=>{const[a,b]=don(f.kutu[0],f.kutu[1],q.r),[c,d]=don(f.kutu[2],f.kutu[3],q.r);return[q.x+Math.min(a,c),q.y+Math.min(b,d),q.x+Math.max(a,c),q.y+Math.max(b,d)]};
// şemadan kart parça listesi
K.kartParca=sch=>{const n=K.net(sch);return{n,L:sch.p.filter(p=>ger(p)&&S[p.k].fps).map(p=>({ref:p.ref,k:p.k,id:p.id,f:F[p.fp||S[p.k].fp1],net:q=>n.by[p.id+'.'+q],ad:q=>S[p.k].pins.find(z=>z.n==q).ad}))}};
K.pads=(B,kp)=>{const o=[];kp.L.forEach(c=>{const q=B.pos[c.ref];if(!q)return;c.f.pads.forEach(d=>{const[x,y]=don(d.x,d.y,q.r);o.push({ref:c.ref,no:d.n,ad:c.ad(d.n),x:q.x+x,y:q.y+y,r:d.d/2,sm:d.sm,net:c.net(d.n)})})});return o};
const d2=(px,py,a)=>{const dx=a.x2-a.x1,dy=a.y2-a.y1,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((px-a.x1)*dx+(py-a.y1)*dy)/L)):0;return Math.hypot(px-a.x1-t*dx,py-a.y1-t*dy)};
const cr=(ax,ay,bx,by,cx,cy)=>(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
const ss=(a,b)=>{const s1=cr(a.x1,a.y1,a.x2,a.y2,b.x1,b.y1),s2=cr(a.x1,a.y1,a.x2,a.y2,b.x2,b.y2),s3=cr(b.x1,b.y1,b.x2,b.y2,a.x1,a.y1),s4=cr(b.x1,b.y1,b.x2,b.y2,a.x2,a.y2);if(s1*s2<0&&s3*s4<0)return 0;return Math.min(d2(b.x1,b.y1,a),d2(b.x2,b.y2,a),d2(a.x1,a.y1,b),d2(a.x2,a.y2,b))};
K.segD=d2;
// ortak nesne: {x1,y1,x2,y2,r,kat:[F?,B?],net}
K.nesne=(B,kp)=>{const O=K.pads(B,kp).map(p=>({x1:p.x,y1:p.y,x2:p.x,y2:p.y,r:p.r,F:1,B:!p.sm,net:p.net,pad:p}));
 B.t.forEach((t,i)=>O.push({x1:t[0],y1:t[1],x2:t[2],y2:t[3],r:t[4]/2,F:t[5]=='F',B:t[5]=='B',net:t[6],tr:i}));
 B.v.forEach((v,i)=>O.push({x1:v[0],y1:v[1],x2:v[0],y2:v[1],r:.4,F:1,B:1,net:v[2],via:i}));return O};
const ADM=.3;
K.dokum=(B,O,gnd)=>{const nx=Math.ceil(B.w/ADM),ny=Math.ceil(B.h/ADM),z=new Int32Array(nx*ny).fill(-1),bos=new Uint8Array(nx*ny);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)*ADM,y=(j+.5)*ADM;bos[j*nx+i]=x>.6&&y>.6&&x<B.w-.6&&y<B.h-.6?1:0}
 const sil=(o,m)=>{const R=o.r+m,a=Math.max(0,Math.floor((Math.min(o.x1,o.x2)-R)/ADM)),b=Math.min(nx-1,Math.ceil((Math.max(o.x1,o.x2)+R)/ADM)),c=Math.max(0,Math.floor((Math.min(o.y1,o.y2)-R)/ADM)),d=Math.min(ny-1,Math.ceil((Math.max(o.y1,o.y2)+R)/ADM));for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)if(d2((i+.5)*ADM,(j+.5)*ADM,o)<R)bos[j*nx+i]=0};
 O.forEach(o=>{if(o.B&&o.net!=gnd)sil(o,.35)});(B.d||[]).forEach(h=>sil({x1:h[0],y1:h[1],x2:h[0],y2:h[1],r:1.6},.6));
 let c=0;for(let s=0;s<nx*ny;s++)if(bos[s]&&z[s]<0){const q=[s];z[s]=c;while(q.length){const k=q.pop(),i=k%nx,j=k/nx|0;for(const[a,b]of[[i-1,j],[i+1,j],[i,j-1],[i,j+1]])if(a>=0&&b>=0&&a<nx&&b<ny){const m=b*nx+a;if(bos[m]&&z[m]<0){z[m]=c;q.push(m)}}}c++}
 return{nx,ny,z,c,ADM,at:(x,y)=>{const i=x/ADM|0,j=y/ADM|0;return i>=0&&j>=0&&i<nx&&j<ny?z[j*nx+i]:-1}}};
// ---------- DRC ----------
K.drc=(B,kp,k)=>{const H=[],e=(m,x,y)=>H.push({m,x,y}),O=K.nesne(B,kp),N=kp.n.N,C=.2;
 const yok=kp.L.filter(c=>!B.pos[c.ref]);if(yok.length)e(`Karta yerleştirilmemiş parça: ${yok.map(c=>c.ref).join(', ')}`,B.w/2,B.h/2);
 const box=kp.L.filter(c=>B.pos[c.ref]).map(c=>({c,b:K.fkutu(c.f,B.pos[c.ref])}));
 box.forEach(({c,b},i)=>{if(b[0]<0||b[1]<0||b[2]>B.w||b[3]>B.h)e(`${c.ref} kartın dışına taşıyor`,(b[0]+b[2])/2,(b[1]+b[3])/2);
  for(let j=0;j<i;j++){const a=box[j].b;if(b[0]<a[2]-.01&&a[0]<b[2]-.01&&b[1]<a[3]-.01&&a[1]<b[3]-.01)e(`Parça alanları çakışıyor: ${c.ref} ile ${box[j].c.ref}`,(Math.max(a[0],b[0])+Math.min(a[2],b[2]))/2,(Math.max(a[1],b[1])+Math.min(a[3],b[3]))/2)}
  (B.d||[]).forEach(h=>{const x=Math.max(b[0],Math.min(b[2],h[0])),y=Math.max(b[1],Math.min(b[3],h[1]));if(Math.hypot(x-h[0],y-h[1])<3)e(`${c.ref} vida deliğine çok yakın (vida başı 6 mm)`,h[0],h[1])})});
 const par=O.map((_,i)=>i),f=a=>{while(par[a]!=a)a=par[a]=par[par[a]];return a};
 for(let i=0;i<O.length;i++){const a=O[i];
  if(!a.pad){const m=Math.min(a.x1,a.x2,a.y1,a.y2,B.w-a.x1,B.w-a.x2,B.h-a.y1,B.h-a.y2)-a.r;if(m<.5-1e-6)e(`Bakır kart kenarına çok yakın (${Math.max(0,m).toFixed(2)} mm, en az 0,50)`,a.x1,a.y1);
   (B.d||[]).forEach(h=>{if(d2(h[0],h[1],a)-a.r-1.6<.5)e('Yol vida deliğine çok yakın',h[0],h[1])})}
  if(a.tr!=null){const guc=(k.guc||[]).includes(N[a.net]?.ad),mn=guc?k.gen:.2;if(a.r*2<mn-1e-6)e(`Yol ince: ${N[a.net].ad} hattı ${(a.r*2).toFixed(2)} mm, en az ${guc?'güç sınıfı genişliği':'0,20 mm'}`,(a.x1+a.x2)/2,(a.y1+a.y2)/2)}
  for(let j=i+1;j<O.length;j++){const b=O[j];if(!(a.F&&b.F||a.B&&b.B))continue;if(a.pad&&b.pad&&a.pad.ref==b.pad.ref)continue;const d=ss(a,b)-a.r-b.r;
   if(a.net==b.net){if(d<-.02)par[f(i)]=f(j)}else if(d<0)e(`Kısa devre: ${N[a.net]?.ad} ile ${N[b.net]?.ad}`,(b.x1+b.x2)/2,(b.y1+b.y2)/2);else if(d<C-1e-6)e(`Aralık dar: ${d.toFixed(2)} mm (en az 0,20), ${N[a.net]?.ad} ile ${N[b.net]?.ad}`,(b.x1+b.x2)/2,(b.y1+b.y2)/2)}}
 const g=N.findIndex(n=>n.ad=='GND');let z=null;
 if(B.z&&g>=0){z=K.dokum(B,O,g);const ilk={};O.forEach((o,i)=>{if(o.net==g&&o.B)for(const[x,y]of[[o.x1,o.y1],[o.x2,o.y2]]){const q=z.at(x,y);if(q>=0){if(q in ilk)par[f(i)]=f(ilk[q]);else ilk[q]=i}}})}
 // fare ağı: bağlanmamış padler
 const bag=[];N.forEach((n,ni)=>{const P=O.map((o,i)=>o.pad&&o.net==ni?i:-1).filter(i=>i>=0);if(P.length<2)return;const gr={};P.forEach(i=>(gr[f(i)]=gr[f(i)]||[]).push(i));let G=Object.values(gr);
  while(G.length>1){let m=1e9,s;for(const a of G[0])for(let q=1;q<G.length;q++)for(const b of G[q]){const d=Math.hypot(O[a].x1-O[b].x1,O[a].y1-O[b].y1);if(d<m){m=d;s=[a,b,q]}}bag.push([O[s[0]].x1,O[s[0]].y1,O[s[1]].x1,O[s[1]].y1,ni]);G[0]=G[0].concat(G[s[2]]);G.splice(s[2],1)}});
 bag.forEach(b=>e(`Bağlanmamış: ${N[b[4]].ad}`,b[0],b[1]));
 return{H,bag,z,O}};
K.ipc=(I,dT)=>Math.pow(I/(.048*Math.pow(dT,.44)),1/.725)/1.378*.0254; // mm, 35 µm dış kat

G.K=K;if(typeof module!='undefined')module.exports=K;
})(typeof globalThis!='undefined'?globalThis:this);
