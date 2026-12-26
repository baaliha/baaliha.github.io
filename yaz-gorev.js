// Yazılım görevleri. tur 'kod': Python + gizli testler, 'term': komut satırı
(function(G){'use strict';
const K=G.K||require('./elek-cekirdek.js');const sec=(r,a)=>a[Math.floor(r()*a.length)];const L=[],g=o=>L.push(o);
const s=r=>Math.floor(r()*1e8);const c=t=>`<pre>${t}</pre>`;
g({id:'y01',d:'P1',ad:'Bozuk programı düzelt',tur:'kod',arac:'Python',uret:r=>({s:s(r),d:sec(r,[2,3,4])}),
 metin:p=>`<p>Bir arkadaşın bu programı yazdı ama çalışmıyor. İçinde <b>birkaç hata</b> var, bazıları hata mesajı bile vermiyor. Bul ve düzelt.</p><p><code>rapor(isim, sureler)</code> şu metni döndürmeli:</p>${c("Merhaba Mavi Ufuk, ben Ada. 3 uçuş, toplam 25 dakika, en uzun 12 dakika.")}<p>${p.d} dakikadan kısa uçuşlar deneme sayılır, hiçbir hesaba katılmaz. Hiç uçuş kalmazsa "ben Ada. Henüz uçuş yok." yazar.</p>`,
 sablon:p=>`def rapor(isim, sureler)
    ucuslar = []
    for i in range(1, len(sureler)):
        if sureler[i] > ${p.d}:
            ucuslar.append(sureler[i])
    toplam = 0
    en_uzun = 0
    for u in ucuslar:
        toplam = u
        if u > en_uzun:
            en_uzun == u
    return "Merhaba Mavi Ufuk, ben " + isim + ". " + len(ucuslar) + " uçuş, toplam " + toplam + " dakika, en uzun " + en_uzun + " dakika."


print(rapor("Ada", [8, 1, 12, 5]))
`,
 test:`
f=F('rapor');d=P['d']
def dg(i,s):
    u=[x for x in s if x>=d];b=f"Merhaba Mavi Ufuk, ben {i}. "
    return b+(f"{len(u)} uçuş, toplam {sum(u)} dakika, en uzun {max(u)} dakika." if u else "Henüz uçuş yok.")
T('Örnek uçuşlarda metin birebir doğru',lambda:f('Ada',[8,1,12,5])==dg('Ada',[8,1,12,5]))
T('İlk ve son uçuş da sayılıyor',lambda:f('Ece',[20,6,7,30])==dg('Ece',[20,6,7,30]))
T('Tam sınırdaki uçuş sayılıyor',lambda:f('Can',[d,d+1])==dg('Can',[d,d+1]))
T('Hiç uçuş yoksa doğru metin',lambda:f('Su',[])==dg('Su',[]) and f('Su',[1])==dg('Su',[1]))
T('20 rastgele listede doğru',lambda:all(f('X',q)==dg('X',q) for q in [[r.randrange(1,25) for _ in range(r.randrange(1,9))] for _ in range(20)]))`});
g({id:'y02',d:'P2',ad:'Sayı tahmin oyunu',tur:'kod',arac:'Python',uret:r=>({s:s(r),n:sec(r,[50,80,100,120]),h:sec(r,[6,7,8])}),
 metin:p=>`<p>Bilgisayar 1 ile <b>${p.n}</b> arasında bir sayı tutar. İki fonksiyon yaz:</p><ul><li><code>ipucu(gizli, tahmin)</code>: tutulan sayı tahminden büyükse <code>"büyük"</code>, küçükse <code>"küçük"</code>, eşitse <code>"doğru"</code> döndürür.</li><li><code>oyna(gizli, tahminler)</code>: listedeki tahminleri sırayla dener ve <code>(kazandı_mı, kullanılan_hak)</code> döndürür.</li></ul><p>Oyuncunun <b>${p.h}</b> hakkı var. 1–${p.n} dışındaki tahminler geçersizdir ve hak yemez. Doğru bulununca ya da hak bitince oyun durur.</p>`,
 sablon:()=>`def ipucu(gizli, tahmin):
    ...


def oyna(gizli, tahminler):
    ...


print(oyna(37, [50, 25, 37]))
`,test:`
n,h=P['n'],P['h']
def dg(g,t):
    k=0
    for x in t:
        if k==h:break
        if 1<=x<=n:
            k+=1
            if x==g:return(True,k)
    return(False,k)
T('ipucu üç durumda da doğru',lambda:[F('ipucu')(30,q) for q in(10,40,30)]==['büyük','küçük','doğru'])
T('Kazanınca duruyor, hakkı doğru sayıyor',lambda:tuple(F('oyna')(37,[50,25,37,12]))==(True,3))
T('Geçersiz tahmin hak yemiyor',lambda:tuple(F('oyna')(9,[0,n+1,-3,9]))==(True,1))
T('Hak bitince doğru tahmin artık sayılmıyor',lambda:tuple(F('oyna')(5,[6]*h+[5]))==(False,h))
T('Boş listede hata vermiyor',lambda:tuple(F('oyna')(5,[]))==(False,0))
T('60 rastgele oyunda doğru',lambda:all(tuple(F('oyna')(a,b))==dg(a,b) for a,b in [(r.randrange(1,n+1),[r.randrange(-3,n+6) for _ in range(r.randrange(0,40))]) for _ in range(60)]))`});
g({id:'y03',d:'P2',ad:'Kutu sözlüğü',tur:'kod',arac:'Python',uret:r=>({s:s(r),sn:sec(r,[4,5,6])}),
 metin:p=>`<p>Kutuların yerini bir sözlükte tut: <code>{"P-102": "A-3"}</code>. Kullanıcı kodu <code>" p-102 "</code> gibi de yazabilir, sözlükte hep büyük harfli ve boşluksuz durmalı.</p><ul><li><code>ekle(kutular, kod, konum)</code>: konumda başka kutu varsa ya da raf numarası 1–${p.sn} dışındaysa <code>False</code> döndürür, hiçbir şeyi değiştirmez. Yoksa ekler, <code>True</code> döndürür. Aynı kod yeni konumla gelirse kutu taşınmış demektir.</li><li><code>bul(kutular, kod)</code>: konumu, yoksa <code>"bulunamadı"</code> döndürür.</li><li><code>raf(kutular, harf)</code>: o harfteki kutuların kodlarını raf numarasına göre sıralı liste olarak döndürür.</li></ul>`,
 sablon:()=>`def ekle(kutular, kod, konum):
    ...


def bul(kutular, kod):
    ...


def raf(kutular, harf):
    ...


k = {}
print(ekle(k, " p-102 ", "a-3"), k)
print(bul(k, "P-102"), bul(k, "K-9"))
`,test:`
e,b,f=F('ekle'),F('bul'),F('raf');m=P['sn']
def t1():
    k={};return e(k,' p-102 ',' a-3 ') is True and k=={'P-102':'A-3'}
def t2():
    k={'P-1':'A-1'};return e(k,'K-2','a-1') is False and k=={'P-1':'A-1'}
def t3():
    k={'P-1':'A-1'};return e(k,'p-1','B-2') is True and k=={'P-1':'B-2'} and e(k,'P-1','B-2') is True
def t4():
    k={};return e(k,'X-1','A-0') is False and e(k,'X-1','A-'+str(m+1)) is False and e(k,'X-1','A-'+str(m)) is True and len(k)==1
T('Kod ve konum düzeltilerek ekleniyor',t1);T('Dolu konuma ikinci kutu konmuyor',t2);T('Aynı kutu taşınabiliyor',t3);T('Raf numarası sınırı doğru',t4)
T('bul, yazım farklarını hoş görüyor',lambda:b({'P-102':'A-3'},'p-102 ')=='A-3' and b({'P-102':'A-3'},'P-10')=='bulunamadı')
T('raf doğru sıralıyor',lambda:list(f({'Z-1':'B-2','K-5':'B-1','A-9':'A-1','C-3':'B-4'},'b'))==['K-5','Z-1','C-3'] and list(f({},'A'))==[])
T('raf ve bul sözlüğü değiştirmiyor',lambda:(lambda k:(f(k,'A'),b(k,'yok'),k=={'P-1':'A-1'})[2])({'P-1':'A-1'}))`});
g({id:'y04',d:'P2',ad:'Git: takımla aynı depoda',tur:'term',arac:'Terminal (Git Bash benzeri)',uret:r=>({k:'P-'+(100+Math.floor(r()*400)),y:sec(r,['A-3','B-2','C-4']),d:sec(r,['gorev-yazilimi','kutu-bulucu','ucus-kodu'])}),
 metin:p=>`<p>Terminali kullanarak kodunu takımın deposuna gönder:</p><ul><li><code>https://github.com/baaliha/${p.d}</code> deposunu klonla.</li><li>İçine <code>kutular.py</code> dosyasını koy. İçinde <b>${p.k}</b> kutusunun <b>${p.y}</b> konumunda olduğu yazsın.</li><li>İşi <b>en az 3 commit</b>'e böl, her mesaj ne yaptığını anlatsın.</li><li>Klasördeki <code>gizli.env</code> hiçbir commit'e girmesin.</li><li>Sonunda her şey GitHub'da olsun, takımın yazdıkları da kaybolmasın.</li></ul><p class="k">Dosya yazmak için: <code>duzenle dosya.py</code>. Komut listesi: <code>yardim</code>.</p>`,
 gercek:'Aynısını takımın gerçek deposunda yap.'});
g({id:'y05',d:'P3',ad:'Terminalde düzen',tur:'term',arac:'Terminal (WSL benzeri)',uret:r=>({u:sec(r,['ucus','deneme','saha']),k:1000+Math.floor(r()*8999),n:3+Math.floor(r()*3)}),
 metin:p=>`<p><code>~/indirilenler</code> klasörü karman çorman. Yalnızca komut satırıyla düzelt:</p><ul><li>Bütün <code>.bin</code> uçuş kayıtlarını <code>~/mavi-ufuk/loglar</code> klasörüne <b>taşı</b>.</li><li><code>arac.param</code> dosyasının bir <b>kopyasını</b> <code>~/mavi-ufuk/ayarlar/yedek.param</code> adıyla koy. Aslı yerinde kalsın.</li><li><code>gecici</code> klasörünü içindekilerle sil.</li><li><code>notlar.txt</code> içinde "failsafe" geçen satırları bul ve <code>~/mavi-ufuk/failsafe.txt</code> dosyasına yaz. Elle kopyalama, komutla yönlendir.</li></ul><p class="k">Bazı dosya adlarında boşluk var. Komut listesi: <code>yardim</code>.</p>`,
 gercek:'WSL kurulumunu yap ve aynı komutları kendi bilgisayarında dene.'});
g({id:'y06',d:'P3',ad:'SITL görev dosyası',tur:'kod',arac:'Python',uret:r=>({s:s(r),b:sec(r,[3,5,8])}),
 metin:p=>`<p>Mission Planner'ın açtığı görev dosyasını Python'la üret: <code>gorev_dosyasi(ev, noktalar, irtifa)</code> metni döndürsün.</p><p>İlk satır <code>QGC WPL 110</code>. Sonra her satırda <b>sekme</b> (<code>\\t</code>) ile ayrılmış 12 sütun:</p>${c('sıra  şimdiki  çerçeve  komut  p1 p2 p3 p4  enlem  boylam  irtifa  devam')}<ul><li>0. satır ev konumu: şimdiki 1, çerçeve 0, komut 16, irtifa evin deniz seviyesine göre yüksekliği.</li><li>1. satır kalkış: komut <b>22</b>, çerçeve <b>3</b>, enlem ve boylam 0, irtifa <code>irtifa</code>.</li><li>Sonra her nokta: komut <b>16</b>, çerçeve 3, p1 = noktada bekleme, <b>${p.b}</b> saniye.</li><li>Son satır eve dönüş: komut <b>20</b>, çerçeve 3, enlem, boylam ve irtifa 0.</li><li>Yazmadığım sayılar 0, "devam" hep 1, 0. satır dışında "şimdiki" 0. Koordinatlarda en az 7 ondalık.</li></ul><p><code>ev</code> = (enlem, boylam, yükseklik), <code>noktalar</code> = [(enlem, boylam), ...].</p>`,
 gercek:'Ürettiğin dosyayı Mission Planner\'da aç ve SITL\'de uçur.',
 sablon:()=>`def gorev_dosyasi(ev, noktalar, irtifa):
    ...


print(gorev_dosyasi((41.0473, 29.0105, 92), [(41.0475, 29.0107), (41.0476, 29.0103)], 10))
`,test:`
f=F('gorev_dosyasi');ev=(41.0473121,29.0105347,92.5);pt=[(41.0473121+r.uniform(-1,1)*1e-3,29.0105347+r.uniform(-1,1)*1e-3) for _ in range(5)]
x=f(ev,pt,12);S=[q for q in x.replace('\\r','').split('\\n') if q.strip()];Q=[[float(a) for a in q.split('\\t')] for q in S[1:]]
T('İlk satır doğru',lambda:S[0].strip()=='QGC WPL 110')
T('Her satırda sekmeyle ayrılmış 12 sayı var',lambda:len(Q)>0 and all(len(q)==12 for q in Q))
T('Satır sayısı ve sıra numaraları doğru',lambda:[q[0] for q in Q]==list(range(8)))
T('Komut ve çerçeve sütunları doğru',lambda:[q[3] for q in Q]==[16,22,16,16,16,16,16,20] and [q[2] for q in Q]==[0]+[3]*7)
T('Ev satırı doğru',lambda:Q[0][1]==1 and abs(Q[0][8]-ev[0])<1e-7 and abs(Q[0][9]-ev[1])<1e-7 and Q[0][10]==92.5 and all(q[1]==0 for q in Q[1:]))
T('Koordinatlar yeterince hassas',lambda:all(abs(q[8]-a)<6e-8 and abs(q[9]-b)<6e-8 for q,(a,b) in zip(Q[2:7],pt)))
T('Bekleme süresi ve irtifa doğru',lambda:all(q[4]==P['b'] and q[10]==12 for q in Q[2:7]) and Q[1][10]==12 and Q[7][8:11]==[0,0,0])
T('Diğer sütunlar 0, devam sütunu 1',lambda:all(q[11]==1 and q[5:8]==[0,0,0] for q in Q) and Q[1][8]==0)`});
const LG=`<p>Hazır gelen <code>ornek</code> değişkeni, metne çevrilmiş bir ArduPilot kaydının satır listesidir:</p>${c('FMT, 141, 21, BAT, Qfffff, TimeUS,Volt,Inst,Curr,CurrTot,RemPct\nBAT, 5123456, 16.42, 0, 14.1, 88.0, 96')}`;
const ORN="N['ornek']=log_uret(P['s']%9973)";
g({id:'y07',d:'P3',ad:'Uçuş kaydını okumak',tur:'kod',arac:'Python',ornek:ORN,uret:r=>({s:s(r)}),
 metin:()=>LG+`<p>Her mesaj türünün sütunları kendi <b>FMT</b> satırında yazar. Sütun sırası yazılım sürümüne göre <b>değişir</b>, ezbere yazılmaz.</p><p><code>oku(satirlar, tur)</code> yaz: o türdeki her satır için <code>{"TimeUS": 5123456.0, "Volt": 16.42, ...}</code> gibi bir sözlük, hepsi sayı (float). Sonuç liste olsun. Tür kayıtta yoksa boş liste.</p>`,
 gercek:'Kendi SITL kaydını pymavlink ile aç, aynı değerleri terminale yazdır.',
 sablon:()=>`def oku(satirlar, tur):
    ...


for s in ornek[:9]:
    print(s)
print(oku(ornek, "BAT")[:2])
`,test:`
f=F('oku')
def dg(S,t):
    k=None;o=[]
    for q in S:
        a=q.split(',')
        if a[0]=='FMT' and a[3].strip()==t:k=[z.strip() for z in a[5:]]
    if not k:return[]
    return [dict(zip(k,[float(z) for z in q.split(',')[1:]])) for q in S if q.split(',')[0]==t]
A=[log_uret(P['s']+i) for i in range(4)]
T('Örnek kayıtta BAT mesajları doğru',lambda:f(A[0],'BAT')==dg(A[0],'BAT'))
T('Sütun sırası değişen kayıtlarda da doğru',lambda:all(f(S,t)==dg(S,t) for S in A for t in('BAT','POS','ATT')))
T('GPS ve VIBE karışmadan okunuyor',lambda:all(f(S,t)==dg(S,t) for S in A for t in('GPS','VIBE')))
T('Değerler float',lambda:all(type(v) is float for v in f(A[1],'POS')[0].values()))
T('Olmayan tür için boş liste',lambda:f(A[0],'CAM')==[])
T('Verilen liste değişmiyor',lambda:(lambda S:(f(S,'BAT'),S==list(A[2]))[1])(list(A[2])))`});
g({id:'y08',d:'P4',ad:'Log aracı v1',tur:'kod',arac:'Python',ornek:ORN,uret:r=>({s:s(r),h:sec(r,[1,1.5,2])}),
 metin:p=>LG+`<p>Kendi log aracını yaz:</p><ul><li><code>ozet(satirlar)</code> bir sözlük döndürür: <code>en_dusuk_gerilim</code>, <code>en_yuksek_irtifa</code>, <code>en_yuksek_titresim</code>, <code>ucus_suresi</code>.</li><li><code>grafikler(satirlar)</code>, <code>ciz(x, y, ad)</code>'ı üç kez çağırır: irtifa, gerilim, titreşim. x, kaydın başından geçen <b>saniye</b>dir.</li></ul><p>Bilmen gerekenler:</p><ul><li><code>BAT</code> iki kaynağı ölçer: <code>Inst</code> 0 ana batarya, 1 BEC. Bize ana batarya gerek.</li><li>İrtifa: <code>POS</code> içindeki <code>RelHomeAlt</code>.</li><li>Titreşim: <code>VIBE</code>'daki <code>VibeX</code>, <code>VibeY</code>, <code>VibeZ</code>'nin o andaki en büyüğü.</li><li>Uçuş süresi: irtifanın ilk ve son kez ${String(p.h).replace('.',',')} m'yi geçtiği anlar arasındaki saniye.</li><li><code>TimeUS</code> mikrosaniyedir. x için sıfır noktası, kayıttaki ilk <code>BAT</code> satırıdır.</li></ul>`,
 gercek:'Aynı aracı pymavlink ve matplotlib ile bilgisayarında kur, kendi SITL uçuşunun üç grafiğini çıkar.',
 sablon:()=>`def ozet(satirlar):
    ...


def grafikler(satirlar):
    ...


print(ozet(ornek))
grafikler(ornek)
`,test:`
def D(S,t):
    k=None
    for q in S:
        a=q.split(',')
        if a[0]=='FMT' and a[3].strip()==t:k=[z.strip() for z in a[5:]]
    return [dict(zip(k,[float(z) for z in q.split(',')[1:]])) for q in S if q.split(',')[0]==t]
def dg(S):
    b=[x for x in D(S,'BAT') if x['Inst']==0];p=D(S,'POS');v=D(S,'VIBE');u=[x['TimeUS'] for x in p if x['RelHomeAlt']>P['h']]
    return dict(en_dusuk_gerilim=min(x['Volt'] for x in b),en_yuksek_irtifa=max(x['RelHomeAlt'] for x in p),en_yuksek_titresim=max(max(x['VibeX'],x['VibeY'],x['VibeZ']) for x in v),ucus_suresi=(u[-1]-u[0])/1e6)
A=[log_uret(P['s']+20+i,sure=45) for i in range(4)];z=F('ozet');q=[(z(S),dg(S)) for S in A]
for k,t in(('en_dusuk_gerilim','En düşük gerilim ana bataryanın'),('en_yuksek_irtifa','En yüksek irtifa doğru'),('en_yuksek_titresim','En yüksek titreşim üç eksene de bakıyor'),('ucus_suresi','Uçuş süresi saniye olarak doğru')):T(t,lambda k=k:all(abs(a[k]-b[k])<(.021 if k=='ucus_suresi' else 1e-3) for a,b in q))
def gr():
    G.clear();F('grafikler')(A[1]);S=A[1];b=[x for x in D(S,'BAT') if x['Inst']==0];t0=b[0]['TimeUS'];p=D(S,'POS')
    if len(G)!=3:return False
    def es(g,X,Y):return len(g[1])==len(X) and all(abs(a-c)<.05 for a,c in zip(g[1],X)) and all(abs(a-c)<.01 for a,c in zip(g[2],Y))
    v=D(S,'VIBE');return es(G[0],[(x['TimeUS']-t0)/1e6 for x in p],[x['RelHomeAlt'] for x in p]) and es(G[1],[(x['TimeUS']-t0)/1e6 for x in b],[x['Volt'] for x in b]) and es(G[2],[(x['TimeUS']-t0)/1e6 for x in v],[max(x['VibeX'],x['VibeY'],x['VibeZ']) for x in v])
T('Üç grafik doğru sırada ve doğru verilerle',gr)`});
g({id:'y09',d:'P5',ad:'Eşikleme: FPGA\'nın referansı',tur:'kod',arac:'Python + numpy',paket:['numpy','opencv-python'],ornek:"N['ornek']=isaret_resmi([(P['s']%250,300,240,150,20,.05)],tohum=3)[0]",
 uret:r=>({s:s(r),k:sec(r,[[77,150,29],[76,150,30],[54,183,19]]),e:sec(r,[0,1])}),
 metin:p=>`<p>FPGA'daki eşikleme devresinin sonucu, senin kodunla <b>piksel piksel</b> karşılaştırılacak. Aynı tam sayı hesabını yap:</p><p class="f">gri = (${p.k[0]}·R + ${p.k[1]}·G + ${p.k[2]}·B) / 256, kesir atılır</p><p><code>esikle(resim, esik)</code>: gri değer eşikten ${p.e?'<b>büyük ya da eşitse</b>':'<b>büyükse</b>'} 255, değilse 0. Sonuç <code>uint8</code> ve iki boyutlu.</p><ul><li>Resim OpenCV düzenindedir: son boyut <b>B, G, R</b>.</li><li>640×480 bir kare 0,4 saniyeden kısa sürmeli.</li><li>Giriş <code>uint8</code>'dir. Bunun hesabına etkisini düşün.</li></ul><p class="k"><code>ornek</code> hazır bir resim, <code>goster(resim)</code> çıktı bölümünde gösterir.</p>`,
 sablon:()=>`import numpy as np


def esikle(resim, esik):
    ...


print(ornek.shape, ornek.dtype)
goster(ornek)
# goster(esikle(ornek, 128))
`,test:`
import numpy as np
f=F('esikle');k=P['k'];n=np.random.default_rng(P['s'])
def dg(a,e):
    q=a.astype(np.int64);y=(k[0]*q[...,2]+k[1]*q[...,1]+k[2]*q[...,0])>>8
    return np.where(y>=e if P['e'] else y>e,255,0).astype(np.uint8)
A=[n.integers(0,256,(60,80,3),dtype=np.uint8) for _ in range(5)]
T('Sonuç iki boyutlu ve uint8',lambda:f(A[0],100).shape==(60,80) and f(A[0],100).dtype==np.uint8)
T('Yalnızca 0 ve 255 var',lambda:set(np.unique(f(A[0],100)).tolist())<={0,255})
T('Parlak pikseller taşmıyor',lambda:f(np.full((4,4,3),250,np.uint8),200).min()==255)
T('Renk sırası doğru',lambda:np.array_equal(f(np.uint8([[[255,0,0],[0,255,0],[0,0,255]]]),60),dg(np.uint8([[[255,0,0],[0,255,0],[0,0,255]]]),60)))
T('Eşiğe tam eşit piksel doğru tarafta',lambda:np.array_equal(f(np.full((2,2,3),90,np.uint8),90),dg(np.full((2,2,3),90,np.uint8),90)))
T('Rastgele resimlerde piksel piksel aynı',lambda:all(np.array_equal(f(a,e),dg(a,e)) for a in A for e in(30,90,128,200)))
def hz():
    b=n.integers(0,256,(480,640,3),dtype=np.uint8);t=time.time();f(b,128);return time.time()-t<.4
T('640×480 kare yeterince hızlı',hz)
T('Giriş resmi değişmiyor',lambda:(lambda b:(f(b,99),np.array_equal(b,A[3]))[1])(A[3].copy()))`});
g({id:'y10',d:'P5',ad:'ArUco işaretini bulmak',tur:'kod',arac:'Python + OpenCV',paket:['numpy','opencv-python'],ornek:"N['ornek']=isaret_resmi([(P['s']%250,180,200,120,25,.1),((P['s']+77)%250,460,280,90,-40,.05)],tohum=5)[0]",
 uret:r=>({s:s(r)}),
 metin:()=>`<p><code>isaretler(resim)</code> yaz. Resimdeki 6×6_250 sözlüğünden ArUco işaretlerini bulsun ve <code>{numara: (x, y)}</code> döndürsün.</p><ul><li>x ve y, işaretin <b>merkezi</b>: dört köşenin ortalaması, en yakın tam sayıya yuvarlanmış, <code>int</code>.</li><li>Hiç işaret yoksa boş sözlük döndürür, hata vermez.</li><li>Resim renkli de gri de gelebilir.</li></ul><p class="k">OpenCV 4.11 yüklü. <code>cv2.aruco</code> belgelerine bak. <code>goster(resim)</code> çıktı bölümünde gösterir.</p>`,
 gercek:'Aynısını bilgisayar kamerasında canlı yap: numarayı ve köşeleri ekrana çiz, 1, 2 ve 3 metreden dene.',
 sablon:()=>`import cv2


def isaretler(resim):
    ...


goster(ornek)
print(isaretler(ornek))
`,test:`
import cv2,numpy as np
f=F('isaretler');W=[]
for i in range(8):
    q=r.sample(range(250),2);W.append(isaret_resmi([(q[0],r.randrange(130,240),r.randrange(130,350),r.randrange(70,130),r.randrange(360),r.uniform(0,.15)),(q[1],r.randrange(420,520),r.randrange(130,350),r.randrange(70,130),r.randrange(360),r.uniform(0,.15))][:1+i%2],tohum=i))
def es(i,c):
    o=f(i);return set(o)==set(c) and all(math.hypot(o[k][0]-c[k][0],o[k][1]-c[k][1])<3.5 for k in c)
T('Tek işaretin numarası ve merkezi doğru',lambda:es(*W[0]));T('İki işaret birlikte bulunuyor',lambda:es(*W[1]));T('Dönük ve eğik işaretlerde de doğru',lambda:all(es(*w) for w in W))
T('Boş resimde boş sözlük',lambda:f(isaret_resmi([])[0])=={})
T('Gri resim de kabul ediliyor',lambda:es(cv2.cvtColor(W[2][0],cv2.COLOR_BGR2GRAY),W[2][1]))
T('Anahtarlar ve değerler Python int',lambda:all(type(k) is int and type(v[0]) is int and type(v[1]) is int for k,v in f(W[1][0]).items()))`});
g({id:'y11',d:'P6',ad:'Karar fonksiyonu',tur:'kod',arac:'Python',uret:r=>({s:s(r),a:sec(r,[400,600,900]),k:sec(r,[2,3])}),
 metin:p=>`<p>İHA'nın "doğru kutunun önünde miyim?" kararını yaz.</p><p><code>karar(beklenen, gorulen)</code>: <code>gorulen</code>, <code>{"kod": 23, "alan": 1500}</code> gibi sözlüklerin listesi. Şu üçünden birini döndürür: <code>"doğru kutu"</code>, <code>"yanlış kutu"</code>, <code>"bulunamadı"</code>.</p><ul><li>Alanı <b>${p.a}</b> pikselden küçük işaretler uzaktadır, yok sayılır. Tam ${p.a} geçerlidir.</li><li>Birden fazla işaret kalırsa en büyüğü önümüzdeki kutudur, karar ona göre verilir.</li></ul><p><code>kesin_karar(beklenen, kareler)</code>: tek kareye güvenmeyiz. <code>kareler</code>, art arda gelen <code>gorulen</code> listeleridir. Aynı karar <b>art arda ${p.k} karede</b> çıkarsa onu döndürür (ilk oluşan kazanır). "bulunamadı" kareleri sayacı sıfırlar ve tek başına sonuç olmaz. Hiç oluşmazsa <code>"bulunamadı"</code>.</p>`,
 gercek:'10–15 test fotoğrafı çek, fonksiyonunu gerçek işaretlerle dene.',
 sablon:()=>`def karar(beklenen, gorulen):
    ...


def kesin_karar(beklenen, kareler):
    ...


print(karar(23, [{"kod": 23, "alan": 1500}, {"kod": 7, "alan": 2100}]))
`,test:`
f,h=F('karar'),F('kesin_karar');m,n=P['a'],P['k'];o=lambda k,a:{'kod':k,'alan':a}
def d(b,g):
    g=[x for x in g if x['alan']>=m]
    return 'bulunamadı' if not g else 'doğru kutu' if max(g,key=lambda x:x['alan'])['kod']==b else 'yanlış kutu'
def e(b,K):
    s=0;z=None
    for g in K:
        q=d(b,g);s=0 if q=='bulunamadı' else s+1 if q==z else 1;z=q
        if s==n:return q
    return 'bulunamadı'
T('Üç temel durum doğru',lambda:[f(5,[o(5,5000)]),f(5,[o(6,5000)]),f(5,[])]==['doğru kutu','yanlış kutu','bulunamadı'])
T('Küçük işaretler yok sayılıyor, sınır doğru',lambda:f(5,[o(5,m-1)])=='bulunamadı' and f(5,[o(5,m)])=='doğru kutu')
T('En büyük işaret kazanıyor, sıra önemli değil',lambda:f(5,[o(6,9000),o(5,2000)])=='yanlış kutu' and f(5,[o(6,2000),o(5,9000)])=='doğru kutu')
T('200 rastgele durumda doğru',lambda:all(f(b,g)==d(b,g) for b,g in[(r.randrange(4),[o(r.randrange(4),r.randrange(m-300,m+900)) for _ in range(r.randrange(4))]) for _ in range(200)]))
D=[o(5,5000)];Y=[o(6,5000)]
T('Tek kare yetmiyor, art arda kare gerekiyor',lambda:h(5,[D]*(n-1))=='bulunamadı' and h(5,[D]*n)=='doğru kutu')
T('Arada boş kare gelirse sayaç sıfırlanıyor',lambda:h(5,[D]*(n-1)+[[]]+[D]*(n-1))=='bulunamadı')
T('İlk kesinleşen karar kazanıyor',lambda:h(5,[Y]*n+[D]*9)=='yanlış kutu')
T('150 rastgele kare dizisinde doğru',lambda:all(h(5,k)==e(5,k) for k in[[r.choice([D,D,Y,[]]) for _ in range(r.randrange(9))] for _ in range(150)]))`});
g({id:'y12',d:'P6',ad:'Toplu test ve CSV',tur:'kod',arac:'Python',ornek:"N['ornek']=[{'dosya':'gunes_1.jpg','sonuc':'doğru kutu','etiket':'doğru kutu'},{'dosya':'uzak, egik.jpg','sonuc':'bulunamadı','etiket':'yanlış kutu'}]",
 uret:r=>({s:s(r),a:sec(r,[';',','])}),
 metin:p=>`<p>Bütün test fotoğraflarının sonucunu dosyaya yazan ve doğruluğu hesaplayan programı yaz.</p><p><code>degerlendir(kayitlar, yol)</code>: her kayıt <code>{"dosya", "sonuc", "etiket"}</code> taşır. <code>etiket</code> senin elle yazdığın doğru cevap.</p><ul><li><code>yol</code>'a UTF-8 bir CSV yazar. Ayırıcı <code>${p.a}</code>. Başlık: <code>dosya${p.a}sonuc${p.a}etiket${p.a}dogru_mu</code>. Son sütun <code>evet</code> ya da <code>hayır</code>.</li><li>Dosya adında ayırıcı geçse bile sütunlar kaymaz.</li><li>Şunu döndürür: <code>{"dogruluk": 86.7, "yanlis_kabul": 1, "hatalar": [...]}</code>. Doğruluk yüzde, bir ondalık. <code>hatalar</code>, yanlış çıkan dosya adları, geliş sırasıyla.</li><li><code>yanlis_kabul</code>: sonucu "doğru kutu" olup etiketi öyle <b>olmayan</b> kayıt sayısı. Bizim için en tehlikeli hata budur.</li><li>Kayıt yoksa doğruluk 0.0.</li></ul>`,
 sablon:()=>`def degerlendir(kayitlar, yol):
    ...


print(degerlendir(ornek, "sonuc.csv"))
print(open("sonuc.csv", encoding="utf-8").read())
`,test:`
import csv,os
f=F('degerlendir');E=['doğru kutu','yanlış kutu','bulunamadı'];Y='/tmp/s.csv'
K=[{'dosya':r.choice(['a','güneş','uzak, eğik','ç;d','tırnak"lı'])+f'_{i}.jpg','sonuc':r.choice(E),'etiket':r.choice(E)} for i in range(15)]
if os.path.exists(Y):os.remove(Y)
q=f(K,Y);d=[k['sonuc']==k['etiket'] for k in K]
T('Doğruluk doğru',lambda:abs(q['dogruluk']-round(100*sum(d)/15,1))<1e-6)
T('Hatalı dosyalar sırasıyla listeleniyor',lambda:list(q['hatalar'])==[k['dosya'] for k,x in zip(K,d) if not x])
T('Yanlış kabul sayısı doğru',lambda:q['yanlis_kabul']==sum(k['sonuc']==E[0]!=k['etiket'] for k in K))
def cs():return list(csv.reader(open(Y,encoding='utf-8',newline=''),delimiter=P['a']))
T('CSV başlığı doğru',lambda:cs()[0]==['dosya','sonuc','etiket','dogru_mu'])
T('Sütunlar kaymıyor, içerik doğru',lambda:[x for x in cs()[1:] if x]==[[k['dosya'],k['sonuc'],k['etiket'],'evet' if x else 'hayır'] for k,x in zip(K,d)])
T('Boş listede çalışıyor',lambda:(lambda z:z['dogruluk']==0 and list(z['hatalar'])==[] and z['yanlis_kabul']==0)(f([],Y)))
T('İkinci çalıştırma dosyayı baştan yazıyor',lambda:(f(K,Y),f(K[:3],Y),len([x for x in cs() if x])==4)[2])`});
g({id:'y13',d:'P7',ad:'Kötü ışıkta da bul',tur:'kod',arac:'Python + OpenCV',paket:['numpy','opencv-python'],ornek:"N['ornek']=[bozuk_resim(P['s']%1000+i)[0] for i in range(4)]",
 uret:r=>({s:s(r)}),
 metin:()=>`<p>Sahadan gelen kareler kötü: kimi karanlık, kimi soluk, kiminde gölge, kiminde gürültü var. Düz tespit çoğunu kaçırıyor.</p><p><code>bul(resim)</code> yaz: resimdeki 6×6_250 işaretinin numarasını (<code>int</code>), bulamazsa <code>None</code> döndürsün.</p><ul><li>24 gizli karede <b>en az 20</b> doğru numara iste.</li><li>Yanlış numara, bulamamaktan kötüdür: <b>hiç yanlış numara</b> olmamalı.</li><li>Kare başına ortalama 0,5 saniyeyi geçme.</li></ul><p class="k"><code>ornek</code> dört kare içerir. Önce ne tür bozukluk olduğunu gözünle anla, sonra düzeltmeyi seç. Birden fazla yöntemi sırayla deneyebilirsin.</p>`,
 gercek:'Kendi çektiğin fotoğraflarda önceki ve sonraki doğruluğu karşılaştır, tabloyu PSR taslağına koy.',
 sablon:()=>`import cv2


def bul(resim):
    ...


for r in ornek:
    goster(r)
    print(bul(r))
`,test:`
f=F('bul');W=[bozuk_resim(P['s']+100+i) for i in range(24)];t=time.time();O=[f(w[0].copy()) for w in W];t=time.time()-t
n=sum(o==w[1] for o,w in zip(O,W));y=sum(o is not None and o!=w[1] for o,w in zip(O,W))
T(f'En az 20 karede doğru numara (şu an {n}/24)',lambda:n>=20)
T(f'Hiç yanlış numara yok (şu an {y})',lambda:y==0)
T('Boş karede None',lambda:f(isaret_resmi([],tohum=9)[0]) is None)
T('Yeterince hızlı',lambda:t/24<.5)
for k,a in(('karanlik','Karanlık'),('soluk','Soluk'),('golge','Gölgeli'),('gurultu','Gürültülü')):
    q=[o==w[1] for o,w in zip(O,W) if w[2]==k]
    if q:T(f'{a} karelerin yarısından fazlası bulunuyor',lambda q=q:sum(q)*2>len(q))`});
g({id:'y14',d:'P7',ad:'Kırık İHA: log hata avı',tur:'kod',arac:'Python',ornek:"N['ornek']=log_uret(P['s']%9973,'gps');N['ornek2']=log_uret(P['s']%9973+1,'motor')",
 uret:r=>({s:s(r),hc:sec(r,[3,4])}),
 metin:p=>LG+`<p>Pilot "İHA garip davrandı" diyor. <code>teshis(satirlar)</code>, kayda bakıp tek kelime döndürsün: <code>"batarya"</code>, <code>"gps"</code>, <code>"titresim"</code>, <code>"motor"</code> ya da <code>"saglam"</code>.</p><ul><li><b>batarya:</b> ana bataryanın (<code>Inst</code> 0) hücre başına gerilimi 3,3 V'un altında. Batarya <b>${p.hc}S</b>.</li><li><b>gps:</b> <code>NSats</code> 6'dan az ya da <code>HDop</code> 2'den büyük.</li><li><b>titresim:</b> VIBE eksenlerinden biri 30'un üstünde.</li><li><b>motor:</b> RCOU'da bir çıkış 1900'ün üstünde, diğer üçü 1500'ün altında.</li></ul><p>Tek bir satırlık sıçrama arıza değildir: durum <b>en az 2 saniye kesintisiz</b> sürmeli. <code>TimeUS</code> mikrosaniyedir.</p><p class="k"><code>ornek</code> GPS arızalı, <code>ornek2</code> motor arızalı bir kayıt.</p>`,
 sablon:()=>`def teshis(satirlar):
    ...


print(teshis(ornek), teshis(ornek2))
`,test:`
f=F('teshis');A=['batarya','gps','titresim','motor',None]
W=[(a or 'saglam',log_uret(P['s']+300+7*i+j,a,hucre=P['hc'],sure=45)) for i in range(4) for j,a in enumerate(A)]
O=[(a,f(S)) for a,S in W]
for a,t in(('batarya','Batarya arızaları bulunuyor'),('gps','GPS arızaları bulunuyor'),('titresim','Titreşim arızaları bulunuyor'),('motor','Motor arızaları bulunuyor'),('saglam','Sağlam uçuşlarda yanlış alarm yok')):T(t,lambda a=a:all(o==b for b,o in O if b==a))`});
g({id:'y15',d:'P7',ad:'FPGA\'dan gelen paketler',tur:'kod',arac:'Python',uret:r=>({s:s(r),b:sec(r,[0xAA,0xA5,0x7E]),x:sec(r,[0,1]),e:sec(r,[0,1])}),ornek:"N['ornek']=bytes([1,2,P['b'],8]+list(b''.join(v.to_bytes(2,'big' if P['e'] else 'little') for v in(120,80,64,60)))+[0,9])",
 metin:p=>`<p>FPGA, işaret adayı bölgeleri UART'tan paketlerle yolluyor. Hatta gürültü de var. <code>coz(veri)</code>, <code>bytes</code> alıp sağlam paketlerin listesini <code>[(x, y, w, h), ...]</code> olarak döndürsün.</p>${c(`0x${p.b.toString(16).toUpperCase()} | uzunluk | veri (uzunluk bayt) | denetim`)}<ul><li>Uzunluk hep 8: x, y, w, h, her biri 16 bit, <b>${p.e?'büyük':'küçük'} uçlu</b> (${p.e?'big':'little'} endian).</li><li>Denetim baytı: uzunluk ve veri baytlarının <b>${p.x?'XOR\'u':'toplamının son 8 biti'}</b>.</li><li>Başlık baytı verinin içinde de geçebilir.</li><li>Denetim tutmazsa ya da uzunluk 8 değilse, o başlıktan <b>bir bayt sonra</b> aramaya devam et. Bozuk paketin içinde sağlam bir paket başlıyor olabilir.</li><li>Sonda yarım kalan paket atılır.</li></ul>`,
 gercek:'Tang Nano 9K\'dan gelen gerçek veriyi pyserial ile oku.',
 sablon:()=>`def coz(veri):
    ...


print(list(ornek))
print(coz(ornek))
`,test:`
f=F('coz');B=P['b']
def pk(v):
    g=b''.join(a.to_bytes(2,'big' if P['e'] else 'little') for a in v);c=8
    for z in g:c=(c^z) if P['x'] else (c+z)&255
    return bytes([B,8])+g+bytes([c])
def dg(d):
    i=0;o=[]
    while i+11<=len(d):
        if d[i]==B and d[i+1]==8:
            q=d[i+2:i+10];c=8
            for z in q:c=(c^z) if P['x'] else (c+z)&255
            if c==d[i+10]:o.append(tuple(int.from_bytes(q[k:k+2],'big' if P['e'] else 'little') for k in(0,2,4,6)));i+=11;continue
        i+=1
    return o
R=lambda:tuple(r.randrange(640) for _ in range(4));n=lambda k:[tuple(q) for q in k]
a,b,c=R(),R(),R()
T('Tek paket çözülüyor',lambda:n(f(pk(a)))==[a])
T('Art arda paketler',lambda:n(f(pk(a)+pk(b)+pk(c)))==[a,b,c])
T('Gürültünün arasından buluyor',lambda:n(f(bytes([3,B,9,0])+pk(a)+bytes([B])+pk(b)+bytes([1,2])))==[a,b])
T('Denetimi bozuk paket atılıyor',lambda:n(f(pk(a)[:-1]+bytes([pk(a)[-1]^1])+pk(b)))==[b])
T('Verinin içindeki başlık baytı şaşırtmıyor',lambda:n(f(pk((B*257,B,B*256,8))+pk(b)))==[(B*257,B,B*256,8),b])
T('Bozuk paketin içinden başlayan sağlam paket kaçmıyor',lambda:n(f(pk(a)[:5]+pk(b)))==dg(pk(a)[:5]+pk(b)))
T('Yarım paket ve boş veri sorun çıkarmıyor',lambda:n(f(pk(a)+pk(b)[:7]))==[a] and list(f(b''))==[])
def rs():
    for _ in range(60):
        d=b''
        for _ in range(8):
            q=bytearray(pk(R()))
            if r.random()<.35:q[r.randrange(11)]=r.choice([B,8,r.randrange(256)])
            d+=bytes(q)+bytes(r.choice([B,8,r.randrange(256)]) for _ in range(r.randrange(4)))
        if n(f(d))!=dg(d):return False
    return True
T('60 gürültülü akışta doğru',rs)`});

// ---------- TERMİNAL ----------
const kl=()=>({t:'d',c:{}}),ds=x=>({t:'f',x}),kop=o=>JSON.parse(JSON.stringify(o));
const Sh=(id,p)=>{const H={fs:kl(),cwd:['home','sen'],env:{},rp:{}};const R=H.fs;R.c.home=kl();const ev=R.c.home.c.sen=kl();
 if(id=='y05'){const i=ev.c.indirilenler=kl();const D=i.c;for(let k=1;k<=p.n;k++)D[k%2?`${p.u}_${k}.bin`:`${p.u} ${k}.bin`]=ds('LOG'+p.k+k);D['arac.param']=ds(`BATT_CAPACITY 2500\nFS_BATT_ENABLE 1\nRTL_ALT ${p.k}\n`);D['notlar.txt']=ds(`Kumanda pili değişecek\nfailsafe gerilimi hücre başına 3,5 V\nPervane yönü kontrol\nkumanda failsafe kodu ${p.k}\nBant al\n`);D['kedi.jpg']=ds('JPG');const g=D.gecici=kl();g.c['eski.tmp']=ds('x');g.c.yedek=kl();g.c.yedek.c['bos.tmp']=ds('');D['log_listesi.txt']=ds('Bu dosya kayıt değil.\n')}
 H.uz={ad:p.d,cm:[{id:'a1f03c2',m:'Depo açıldı',t:{'README.md':`# ${p.d}\n`}},{id:'b72e9d1',m:'Görev iskeleti eklendi',t:{'README.md':`# ${p.d}\n`,'gorev.py':'def kalk(irtifa):\n    pass\n'}}]};return H};
const yolla=(H,s)=>{let q=s.startsWith('~')?['home','sen',...s.slice(1).split('/')]:s.startsWith('/')?s.split('/'):[...H.cwd,...s.split('/')];const o=[];for(const x of q){if(!x||x=='.')continue;if(x=='..')o.pop();else o.push(x)}return o};
const al=(H,y)=>{let n=H.fs;for(const x of y){if(!n||n.t!='d'||!Object.prototype.hasOwnProperty.call(n.c,x))return null;n=n.c[x]}return n};
const gos=y=>{const s='/'+y.join('/');return s=='/home/sen'?'~':s.startsWith('/home/sen/')?'~'+s.slice(9):s};
const parcala=(H,t)=>{const o=[];let b='',q=null,v=0,gl=0;const it=()=>{if(!v)return;if(gl){const i=b.lastIndexOf('/'),kd=i>=0?b.slice(0,i+1):'',ds2=b.slice(i+1),n=al(H,yolla(H,kd||'.'));const re=new RegExp('^'+ds2.split('*').map(x=>x.replace(/[.+?^${}()|[\]\\]/g,'\\$&')).join('.*')+'$');const m=n&&n.t=='d'?Object.keys(n.c).filter(k=>re.test(k)&&(ds2[0]=='.'||k[0]!='.')).sort():[];if(m.length)m.forEach(k=>o.push(kd+k));else o.push(b)}else o.push(b);b='';v=0;gl=0};
 for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==q)q=null;else b+=c;continue}if(c=='"'||c=="'"){q=c;v=1;continue}if(c=='\\'&&i<t.length-1){b+=t[++i];v=1;continue}if(c==' '){it();continue}if(c=='>'){it();if(t[i+1]=='>'){o.push({y:'>>'});i++}else o.push({y:'>'});continue}if(c=='*')gl=1;b+=c;v=1}if(q)throw'tırnak kapanmamış';it();return o};
const hsh=s=>(K.hash(s)>>>0).toString(16).padStart(8,'0').slice(0,7);
const repo=H=>{for(let i=H.cwd.length;i>0;i--){const k=H.cwd.slice(0,i).join('/');if(H.rp[k])return[H.rp[k],H.cwd.slice(0,i)]}return[null]};
const agac=(H,kok)=>{const o={},f=(n,p)=>{for(const k in n.c){const x=n.c[k];x.t=='d'?f(x,p+k+'/'):o[p+k]=x.x}};f(al(H,kok),'');return o};
const yaz=(H,y,x)=>{const u=al(H,y.slice(0,-1)),a=y[y.length-1];if(!u||u.t!='d'||!a)throw`${gos(y)}: böyle bir klasör yok`;if(u.c[a]&&u.c[a].t=='d')throw`${a}: bir klasör`;u.c[a]=ds(x)};
const yaza=(H,kok,p,x)=>{const q=p.split('/');let n=al(H,kok);q.slice(0,-1).forEach(k=>n=n.c[k]=n.c[k]||kl());n.c[q[q.length-1]]=ds(x)};
const git=(H,a)=>{const k=a.shift(),fl=a.filter(x=>typeof x=='string');if(!k||k=='help')return'kullanım: git clone | status | add | commit -m "mesaj" | log | pull | push | diff';
 if(k=='clone'){const u=(a[0]||'').replace(/\.git$/,'').replace(/\/$/,'');if(!H.uz.ad||u!='https://github.com/baaliha/'+H.uz.ad)throw`fatal: depo bulunamadı: ${a[0]||''}`;const ad=a[1]||H.uz.ad,y=yolla(H,ad);if(al(H,y))throw`fatal: '${ad}' zaten var`;const u2=al(H,y.slice(0,-1));u2.c[y[y.length-1]]=kl();const c=H.uz.cm[H.uz.cm.length-1];for(const p in c.t)yaza(H,y,p,c.t[p]);yaza(H,y,'gizli.env','TELSIZ_ANAHTARI=9f3a77\n');H.rp[y.join('/')]={cm:kop(H.uz.cm),ix:kop(c.t),uz:H.uz.cm.length};return`Cloning into '${ad}'...\nTamamlandı. ${H.uz.cm.length} commit alındı.`}
 const[r,kok]=repo(H);if(!r)throw'fatal: bir git deposunun içinde değilsin';const W=agac(H,kok),HD=r.cm[r.cm.length-1].t;const on=H.cwd.slice(kok.length).join('/'),gc=p=>(on?on+'/':'')+p;const ig=(W['.gitignore']||'').split('\n').map(x=>x.trim()).filter(Boolean),yok=p=>ig.some(g=>g==p||g==p.split('/').pop()||(g[0]=='*'&&p.endsWith(g.slice(1)))||p.startsWith(g.replace(/\/?$/,'/')));
 if(k=='status'){const s=[],d=[],u=[];for(const p of new Set([...Object.keys(r.ix),...Object.keys(HD)]))if(r.ix[p]!==HD[p])s.push((p in HD?p in r.ix?'değişti:   ':'silindi:   ':'yeni dosya: ')+p);for(const p in r.ix)if(W[p]!==r.ix[p])d.push((p in W?'değişti:   ':'silindi:   ')+p);for(const p in W)if(!(p in r.ix)&&!yok(p))u.push(p);const il=r.cm.length-r.uz;return`main dalındasın\n${il>0?`origin/main'den ${il} commit ileridesin (git push ile gönder)\n`:''}${s.length?'\nCommit\'e girecekler:\n  '+s.join('\n  '):''}${d.length?'\nEklenmemiş değişiklikler:\n  '+d.join('\n  '):''}${u.length?'\nİzlenmeyen dosyalar:\n  '+u.join('\n  '):''}${!s.length&&!d.length&&!u.length?'commit edilecek bir şey yok':''}`}
 if(k=='add'){if(!fl.length)throw'Hiçbir şey belirtilmedi. Örnek: git add dosya.py';for(const x of fl){const hepsi=['.','-A','--all'].includes(x),p=hepsi?'':gc(x.replace(/^\.\//,'').replace(/\/$/,''));const e=Object.keys(W).filter(q=>(hepsi?(x!='.'||!on||q.startsWith(on+'/')):q==p||q.startsWith(p+'/')));if(!hepsi&&!e.length&&!(p in r.ix))throw`fatal: '${x}' hiçbir dosyayla eşleşmedi`;if(!hepsi&&e.length&&e.every(q=>yok(q)))throw`'${x}' .gitignore ile yok sayılıyor`;e.filter(q=>!yok(q)||q in r.ix).forEach(q=>r.ix[q]=W[q]);if(hepsi)for(const q in r.ix)if(!(q in W))delete r.ix[q]}return''}
 if(k=='rm'){const c=fl.includes('--cached');for(const x of fl.filter(x=>x[0]!='-')){const p=gc(x);if(!(p in r.ix))throw`fatal: '${x}' izlenmiyor`;delete r.ix[p];if(!c){const u=al(H,[...kok,...p.split('/').slice(0,-1)]);delete u.c[p.split('/').pop()]}}return''}
 if(k=='commit'){const i=a.findIndex(x=>/^-a?m$/.test(x));if(i<0||!a[i+1])throw'Mesaj gerekli: git commit -m "ne yaptığın"';if(a[i]=='-am')for(const p in r.ix)if(p in W)r.ix[p]=W[p];if(JSON.stringify(Object.entries(r.ix).sort())==JSON.stringify(Object.entries(HD).sort()))throw'commit edilecek bir şey yok (önce git add)';const m=a[i+1],c={id:hsh(m+r.cm.length+JSON.stringify(r.ix)),m,t:kop(r.ix),ben:1};r.cm.push(c);if(!H.uz.yeni){H.uz.yeni=1;const s=H.uz.cm[H.uz.cm.length-1];H.uz.cm.push({id:'c90d4e7',m:'Elif: iniş fonksiyonu eklendi',t:{...s.t,'inis.py':'def in_():\n    pass\n'}})}return`[main ${c.id}] ${m}`}
 if(k=='log')return r.cm.slice().reverse().map(c=>`${c.id} ${c.m}`).join('\n');
 if(k=='diff'){const o=[];for(const p in r.ix)if(W[p]!==r.ix[p])o.push(`--- ${p}\n`+(W[p]==null?'(silindi)':W[p].split('\n').filter(x=>!r.ix[p].split('\n').includes(x)).map(x=>'+ '+x).join('\n')));return o.join('\n')}
 if(k=='pull'||k=='fetch'){const yn=H.uz.cm.slice(r.uz);if(!yn.length)return'Zaten güncel.';if(k=='fetch')return`origin/main'de ${yn.length} yeni commit var`;const be=r.cm.slice(r.uz),s=yn[yn.length-1].t,on2=H.uz.cm[r.uz-1].t;for(const p in s)if(s[p]!==on2[p]){yaza(H,kok,p,s[p]);r.ix[p]=s[p]}r.cm=[...kop(H.uz.cm),...be.map(c=>({...c,t:{...s,...c.t}}))];if(be.length)r.cm.push({id:hsh('birlestir'+be.length),m:"Merge branch 'main'",t:{...r.cm[r.cm.length-1].t,...s,...be[be.length-1].t},bir:1});r.uz=H.uz.cm.length;return`${yn.length} yeni commit alındı: ${yn.map(c=>c.m).join(', ')}${be.length?'\nBirleştirme commit\'i oluşturuldu.':''}`}
 if(k=='push'){if(fl.includes('--force')||fl.includes('-f'))throw'reddedildi: main dalında zorla gönderme kapalı';if(H.uz.cm.length>r.uz)throw"! [rejected] main -> main (fetch first)\nUzak depoda sende olmayan commit var. Önce onu almalısın.";if(r.cm.length==r.uz)return'Everything up-to-date';H.uz.cm=kop(r.cm);const n=r.cm.length-r.uz;r.uz=r.cm.length;return`${n} commit gönderildi: main -> main`}
 throw`git: '${k}' burada desteklenmiyor. Liste: git help`};
const YRD='pwd  cd  ls [-l -a]  mkdir [-p]  touch  cat  head  cp [-r]  mv  rm [-r]  echo  grep  wc -l  git ...\nduzenle dosya   küçük metin editörünü açar\nclear           ekranı temizler\n>  ve  >>       çıktıyı dosyaya yazar / ekler,  *  birden çok dosya,  "tırnak"  boşluklu ad,  cd ..  üst klasör';
const kom=(H,t)=>{const A=parcala(H,t.trim());if(!A.length)return'';let hd=null;const yi=A.findIndex(x=>x.y);if(yi>=0){if(typeof A[yi+1]!='string')throw'yönlendirme için dosya adı gerekli';hd=[A[yi].y,A[yi+1]];A.splice(yi,2)}const c=A.shift(),fl=A.filter(x=>/^-[a-zA-Z]+$/.test(x)).join(''),a=A.filter(x=>!/^-[a-zA-Z]+$/.test(x));let o='';const iste=(x,d)=>{const n=al(H,yolla(H,x));if(!n)throw`${c}: ${x}: böyle bir dosya ya da klasör yok`;if(d&&n.t!=d)throw`${c}: ${x}: ${d=='f'?'bu bir klasör':'bu bir klasör değil'}`;return n};
 const hedef=(x)=>{const y=yolla(H,x),n=al(H,y);return[y,n]};
 if(c=='pwd')o='/'+H.cwd.join('/');else if(c=='cd'){const y=yolla(H,a[0]||'~');if(a.length>1)throw'cd: çok fazla parametre (boşluklu adı tırnağa al)';iste(a[0]||'~','d');H.cwd=y}
 else if(c=='ls'){const y=a.length?a:['.'];o=y.map(x=>{const n=iste(x);if(n.t=='f')return x;const k=Object.keys(n.c).filter(q=>/a/.test(fl)||q[0]!='.').sort();const l=/l/.test(fl)?k.map(q=>n.c[q].t=='d'?`d  ${'-'.padStart(6)}  ${q}/`:`-  ${String(n.c[q].x.length).padStart(6)}  ${q}`).join('\n'):k.map(q=>n.c[q].t=='d'?q+'/':/ /.test(q)?`'${q}'`:q).join('   ');return(y.length>1?x+':\n':'')+l}).join('\n')}
 else if(c=='mkdir'){if(!a.length)throw'mkdir: klasör adı gerekli';a.forEach(x=>{const y=yolla(H,x);let n=H.fs;y.forEach((k,i)=>{const s=i==y.length-1;if(!n.c[k]){if(!s&&!/p/.test(fl))throw`mkdir: '${x}' oluşturulamadı: üst klasör yok (-p dene)`;n.c[k]=kl()}else if(s&&!/p/.test(fl))throw`mkdir: '${x}' zaten var`;n=n.c[k];if(n.t!='d')throw`mkdir: '${x}': yolun üstünde dosya var`})})}
 else if(c=='touch')a.forEach(x=>{if(!al(H,yolla(H,x)))yaz(H,yolla(H,x),'')});else if(c=='cat'||c=='head'){if(!a.length)throw c+': dosya adı gerekli';o=a.map(x=>{const t=iste(x,'f').x;return(c=='head'?t.split('\n').slice(0,10).join('\n'):t).replace(/\n$/,'')}).join('\n')}
 else if(c=='echo')o=A.join(' ');else if(c=='wc')o=a.map(x=>`${iste(x,'f').x.split('\n').length-1} ${x}`).join('\n');
 else if(c=='grep'){if(a.length<2)throw'kullanım: grep "aranan" dosya';o=a.slice(1).map(x=>iste(x,'f').x.split('\n').filter(l=>/i/.test(fl)?l.toLocaleLowerCase('tr').includes(a[0].toLocaleLowerCase('tr')):l.includes(a[0])).map(l=>a.length>2?x+':'+l:l).join('\n')).filter(Boolean).join('\n')}
 else if(c=='rm'){if(!a.length)throw'rm: silinecek şeyi yaz';a.forEach(x=>{const y=yolla(H,x),n=iste(x);if(n.t=='d'&&!/r/i.test(fl))throw`rm: '${x}' silinemedi: bu bir klasör`;if(H.cwd.join('/').startsWith(y.join('/')))throw`rm: '${x}': içinde bulunduğun klasörü silemezsin`;delete al(H,y.slice(0,-1)).c[y[y.length-1]]})}
 else if(c=='cp'||c=='mv'){if(a.length<2)throw`${c}: kaynak ve hedef gerekli`;const h=a.pop(),[hy,hn]=hedef(h);if(a.length>1&&!(hn&&hn.t=='d'))throw`${c}: hedef '${h}' bir klasör değil`;a.forEach(x=>{const y=yolla(H,x),n=iste(x);if(c=='cp'&&n.t=='d'&&!/r/i.test(fl))throw`cp: -r verilmedi, '${x}' klasörü atlandı`;const ad=y[y.length-1];let dy=hn&&hn.t=='d'?[...hy,ad]:hy;if(/\/$/.test(h)&&!hn)throw`${c}: '${h}': böyle bir klasör yok`;const u=al(H,dy.slice(0,-1));if(!u||u.t!='d')throw`${c}: '${h}': böyle bir klasör yok`;if(dy.join('/')==y.join('/'))throw`${c}: kaynak ve hedef aynı`;if(dy.join('/').startsWith(y.join('/')+'/'))throw`${c}: klasör kendi içine taşınamaz`;u.c[dy[dy.length-1]]=kop(n);if(c=='mv')delete al(H,y.slice(0,-1)).c[ad]})}
 else if(c=='git')o=git(H,A);else if(c=='yardim'||c=='help')o=YRD;else throw`${c}: komut bulunamadı (yardim yaz)`;
 if(hd){const y=yolla(H,hd[1]),e=al(H,y);yaz(H,y,(hd[0]=='>>'&&e?e.x:'')+o+(o?'\n':''));return''}return o};
const oyna=(id,p,g)=>{const H=Sh(id,p),C=[];for(const k of g||[]){if(typeof k=='string'){try{C.push([gos(H.cwd),k,kom(H,k)])}catch(e){if(typeof e!='string')throw e;C.push([gos(H.cwd),k,e,1])}}else try{yaz(H,yolla(H,k.d),k.x)}catch(e){}}return{H,C}};
const tden=(id,a,p)=>{const{H}=oyna(id,p,a.g);const x=y=>al(H,yolla(H,y));
 if(id=='y05'){const D=x('~/indirilenler'),Lg=x('~/mavi-ufuk/loglar'),bin=[...Array(p.n)].map((_,i)=>(i+1)%2?`${p.u}_${i+1}.bin`:`${p.u} ${i+1}.bin`),pr=x('~/mavi-ufuk/ayarlar/yedek.param'),fs=x('~/mavi-ufuk/failsafe.txt');const ok=D&&D.t=='d';return[{ok:!!(Lg&&Lg.t=='d'&&bin.every((b,i)=>Lg.c[b]&&Lg.c[b].x=='LOG'+p.k+(i+1))),t:'Bütün uçuş kayıtları loglar klasöründe'},{ok:ok&&!Object.keys(D.c).some(k=>/\.bin$/.test(k))&&!!(Lg&&Object.keys(Lg.c).length==p.n),t:'Kayıtlar taşınmış, fazlası taşınmamış'},{ok:!!(pr&&/RTL_ALT/.test(pr.x)&&ok&&D.c['arac.param']&&D.c['arac.param'].x==pr.x),t:'Ayar dosyasının yedeği var, aslı yerinde'},{ok:ok&&!D.c.gecici,t:'gecici klasörü silinmiş'},{ok:ok&&['notlar.txt','kedi.jpg','log_listesi.txt'].every(k=>D.c[k]),t:'Başka hiçbir dosya kaybolmamış'},{ok:!!(fs&&fs.t=='f'&&fs.x.trim()==`failsafe gerilimi hücre başına 3,5 V\nkumanda failsafe kodu ${p.k}`),t:'failsafe satırları komutla dosyaya yazılmış'}]}
 const U=H.uz.cm,be=U.filter(c=>c.ben),sn=U[U.length-1].t,ku=sn['kutular.py']||'';const ge=Object.values(H.rp)[0];return[{ok:!!ge,t:'Depo klonlanmış'},{ok:ku.includes(p.k)&&ku.includes(p.y),t:'kutular.py doğru bilgiyle GitHub\'da'},{ok:be.length>=3,t:'En az 3 commit GitHub\'da'},{ok:be.length>0&&be.every(c=>c.m.trim().length>=10)&&new Set(be.map(c=>c.m)).size==be.length,t:'Commit mesajları açıklayıcı ve birbirinden farklı'},{ok:!!ge&&!U.some(c=>'gizli.env'in c.t)&&!ge.cm.some(c=>'gizli.env'in c.t),t:'gizli.env hiçbir commit\'te yok'},{ok:be.length>0&&!!sn['inis.py']&&!!sn['gorev.py'],t:'Takım arkadaşının yazdıkları kaybolmamış'}]};
const O={L,ger:{},by:Object.fromEntries(L.map(l=>[l.id,l])),oyna,kom,Sh,yaz:(H,d,x)=>yaz(H,yolla(H,d),x),al:(H,d)=>al(H,yolla(H,d)),gos,param:(id,isim)=>O.by[id].uret(K.rng(K.hash(id+'|'+isim.trim().toLocaleLowerCase('tr')))),
 denet:(id,a,isim)=>{const r={L:tden(id,a,O.param(id,isim))};r.ok=r.L.every(x=>x.ok);return r}};
G.O=O;if(typeof module!='undefined')module.exports=O;
})(typeof self!='undefined'?self:globalThis);
