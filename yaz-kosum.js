// Python çalıştırıcı: öğrencinin kodunu ayrı isim alanında koşar, sonra testleri uygular
(function(G){
G.PYK=String.raw`
import sys,io,json,traceback,random,math,base64,time
def _iz(e,kod):
    if isinstance(e,SyntaxError):
        return f"Satır {e.lineno}: yazım hatası (SyntaxError): {e.msg}\n    {(e.text or '').rstrip()}"
    s=[f for f in traceback.extract_tb(e.__traceback__) if f.filename=='cozum.py']
    y=(kod.split('\n')[s[-1].lineno-1].strip() if s else '')
    return (f"Satır {s[-1].lineno}: " if s else '')+f"{type(e).__name__}: {e}"+(f"\n    {y}" if y else '')
def log_uret(t,ariza=None,karis=True,hucre=4,sure=60):
    r=random.Random(t)
    K={'GPS':['TimeUS','I','Status','NSats','HDop','Lat','Lng','Alt','Spd'],'BAT':['TimeUS','Inst','Volt','Curr','CurrTot','RemPct'],'ATT':['TimeUS','DesRoll','Roll','DesPitch','Pitch','Yaw'],'POS':['TimeUS','Lat','Lng','Alt','RelHomeAlt'],'VIBE':['TimeUS','IMU','VibeX','VibeY','VibeZ','Clip'],'RCOU':['TimeUS','C1','C2','C3','C4']}
    if karis:
        for k in K:
            b=K[k][1:];r.shuffle(b);K[k]=[K[k][0]]+b
    S=['FMT, 128, 89, FMT, BBnNZ, Type,Length,Name,Format,Columns']
    ad=list(K);r.shuffle(ad)
    for i,k in enumerate(ad):S.append(f"FMT, {140+i}, {20+i}, {k}, Q{'f'*(len(K[k])-1)}, {','.join(K[k])}")
    t0=r.randrange(3000000,9000000);h=r.uniform(8,16);kal=r.uniform(5,8);ini=sure-r.uniform(6,9);bas=r.uniform(sure*.35,sure*.5);mo=r.randrange(4);top=0
    v0=hucre*r.uniform(4.12,4.18)
    for n in range(sure*5):
        x=n/5;T=t0+n*200000;u=0 if x<kal else min(1,(x-kal)/6) if x<ini-6 else max(0,(ini-x)/6)
        alt=max(0,h*u+(r.gauss(0,.08) if u>0 else 0));uc=u>0;b=ariza and x>=bas and x<bas+9 and uc
        I=(14+r.gauss(0,.8)) if uc else .6;top+=I/18
        v=v0-hucre*(.32*x/sure)-I*.018+r.gauss(0,.015)
        if ariza=='batarya' and b:v=hucre*r.uniform(3.02,3.2)
        S.append(('BAT',dict(TimeUS=T,Inst=0,Volt=round(v,3),Curr=round(I,2),CurrTot=round(top,1),RemPct=max(0,round(100-top/25))),T))
        S.append(('BAT',dict(TimeUS=T+40,Inst=1,Volt=round(r.uniform(5.02,5.12),3),Curr=1.1,CurrTot=0,RemPct=100),T))
        S.append(('POS',dict(TimeUS=T+80,Lat=41.0473,Lng=29.0105,Alt=round(92+alt,2),RelHomeAlt=round(alt,2)),T))
        vb=[abs(r.gauss(9,3)) if uc else abs(r.gauss(.3,.1)) for _ in range(3)]
        if r.random()<.006 and uc:vb[2]=r.uniform(31,36)
        if ariza=='titresim' and b:vb=[r.uniform(34,58),r.uniform(33,50),r.uniform(38,70)]
        S.append(('VIBE',dict(TimeUS=T+120,IMU=0,VibeX=round(vb[0],2),VibeY=round(vb[1],2),VibeZ=round(vb[2],2),Clip=0),T))
        rl=r.gauss(0,1.5) if uc else 0
        S.append(('ATT',dict(TimeUS=T+140,DesRoll=0,Roll=round(rl,2),DesPitch=0,Pitch=round(r.gauss(0,1.2) if uc else 0,2),Yaw=round(120+r.gauss(0,1),1)),T))
        o=[round(1480+r.gauss(0,25)) if uc else 1100 for _ in range(4)]
        if ariza=='motor' and b:o=[1330+r.randrange(30)]*4;o[mo]=r.randrange(1935,1951)
        S.append(('RCOU',dict(TimeUS=T+160,C1=o[0],C2=o[1],C3=o[2],C4=o[3]),T))
        if n%2==0:
            ns,hd=r.randrange(14,19),round(r.uniform(.6,.9),2)
            if r.random()<.02:ns,hd=ns,2.4
            if ariza=='gps' and b:ns,hd=r.randrange(3,6),round(r.uniform(2.5,6),2)
            S.append(('GPS',dict(TimeUS=T+180,I=0,Status=3,NSats=ns,HDop=hd,Lat=41.0473,Lng=29.0105,Alt=round(92+alt,2),Spd=.3),T))
    return [s if isinstance(s,str) else s[0]+', '+', '.join(str(s[1][k]) for k in K[s[0]]) for s in S]
def isaret_resmi(L,w=640,h=480,zem=185,tohum=0):
    import cv2,numpy as np
    d=cv2.aruco.getPredefinedDictionary(cv2.aruco.DICT_6X6_250);r=np.random.default_rng(tohum)
    im=np.full((h,w,3),zem,np.uint8);im=np.clip(im.astype(np.int16)+r.integers(-6,7,(h,w,1)),0,255).astype(np.uint8);C={}
    for (no,x,y,b,aci,eg) in L:
        m=cv2.aruco.generateImageMarker(d,no,200);m=cv2.copyMakeBorder(m,30,30,30,30,cv2.BORDER_CONSTANT,value=255);k=b*260/200/2;a=math.radians(aci)
        q=[(-k,-k*(1-eg)),(k,-k),(k,k),(-k,k*(1-eg))];q=np.float32([[x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a)] for u,v in q])
        H=cv2.getPerspectiveTransform(np.float32([[0,0],[260,0],[260,260],[0,260]]),q);t=cv2.warpPerspective(m,H,(w,h),flags=cv2.INTER_AREA);ma=cv2.warpPerspective(np.full_like(m,255),H,(w,h))
        im[ma>127]=t[ma>127][:,None];p=cv2.perspectiveTransform(np.float32([[[30,30],[230,30],[230,230],[30,230]]]),H)[0];C[no]=tuple(p.mean(0))
    return im,C
def bozuk_resim(tohum,zor=1):
    import cv2,numpy as np
    r=random.Random(tohum);n=np.random.default_rng(tohum);no=r.randrange(250);tip=r.choice(['karanlik','gurultu','soluk','golge'])
    im,_=isaret_resmi([(no,r.randrange(220,420),r.randrange(180,300),r.randrange(80,130),r.randrange(360),r.uniform(0,.12))],tohum=tohum);f=im.astype(np.float32)
    if tip=='karanlik':f=f*.07+n.normal(0,2.2,f.shape[:2])[...,None]
    if tip=='gurultu':
        f=f*.8+20;m=n.random(f.shape[:2]);f[m<.09]=0;f[m>.91]=255
    if tip=='soluk':f=f*.055+118+n.normal(0,2,f.shape[:2])[...,None]
    if tip=='golge':
        g=np.linspace(.12,1,f.shape[1])[None,:,None];f=f*g+n.normal(0,3.5,f.shape[:2])[...,None]
    return np.clip(f,0,255).astype(np.uint8),no,tip
def _kos(kod,test,par,ornek,pre):
    par=json.loads(par);out=io.StringIO();es=(sys.stdout,sys.stderr);sys.stdout=sys.stderr=out;L=[];hata=None;G=[];R=[]
    import builtins;ei=builtins.input
    def yok(*a):raise RuntimeError("input() burada çalışmaz, değerleri parametre olarak al")
    builtins.input=yok
    def ciz(x,y,ad=''):
        x=[float(a) for a in x];y=[float(a) for a in y]
        if len(x)!=len(y):raise ValueError(f"ciz: x'te {len(x)}, y'de {len(y)} değer var")
        G.append([str(ad),x,y])
    def goster(im):
        import cv2,numpy as np
        im=np.asarray(im);im=im.astype(np.uint8) if im.dtype!=bool else im.astype(np.uint8)*255
        ok,b=cv2.imencode('.png',im);R.append(base64.b64encode(b.tobytes()).decode())
    ns={'__name__':'cozum','ciz':ciz,'goster':goster}
    try:
        if ornek and not test:exec(ornek,{**globals(),'P':par,'N':ns})
        elif pre:exec(pre,{**globals(),'P':par,'N':ns})
        exec(compile(kod,'cozum.py','exec'),ns)
    except BaseException as e:hata=_iz(e,kod)
    if test and hata is None:
        def T(ad,f):
            try:L.append([1 if f() else 0,ad])
            except BaseException as e:L.append([0,ad+'. Hata: '+_iz(e,kod).split('\n')[0][:160]])
        def F(ad):
            if not callable(ns.get(ad)):raise NameError(ad+' fonksiyonu bulunamadı')
            return ns[ad]
        try:exec(test,{**globals(),'N':ns,'P':par,'T':T,'F':F,'G':G,'r':random.Random(par.get('s',1))})
        except BaseException as e:L.append([0,f'Testler çalışırken hata: {type(e).__name__}: {e}'])
    sys.stdout,sys.stderr=es;builtins.input=ei
    return json.dumps({'cikti':out.getvalue()[-6000:],'hata':hata,'L':L,'G':[[a,x[:4000],y[:4000]] for a,x,y in G[:6]],'R':R[:4]})
`;
if(typeof module!='undefined')module.exports=G.PYK;
})(typeof self!='undefined'?self:globalThis);
