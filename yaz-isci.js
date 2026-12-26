// Python'u ayrı iş parçacığında çalıştırır; sonsuz döngüde sayfa donmaz
const TABAN=decodeURIComponent(self.location.hash.slice(1));importScripts('yaz-kosum.js',TABAN+'pyodide.js');
let kos;const hazir=(async()=>{self.py=await loadPyodide({indexURL:TABAN});self.py.runPython(PYK);kos=self.py.globals.get('_kos')})();
onmessage=async e=>{const m=e.data;try{await hazir;if(m.paket&&m.paket.length){postMessage({id:m.id,durum:'Kütüphaneler yükleniyor (bir kez, yaklaşık 14 MB)…'});await self.py.loadPackage(m.paket,{messageCallback(){}})}postMessage({id:m.id,basladi:1});postMessage({id:m.id,sonuc:JSON.parse(kos(m.kod,m.test||null,JSON.stringify(m.p),m.ornek||null,m.pre||null))})}catch(x){postMessage({id:m.id,ariza:String(x&&x.message||x)})}};
