/* "Şu ana kadar yaptıklarımız" bölümü bu dosyadan okunur.
   YENİ İŞ EKLEMEK İÇİN: bir { ... }, bloğunu kopyala, içini değiştir.
     alan   : Yazılım, Mekanik, Elektronik ya da FPGA
     baslik : ne yaptık
     metin  : 1-2 cümle. Yalnızca gerçekten yapılmış olanı yaz, ölçtüysen sayıyı ver.
     medya  : ana klasöre yüklediğin fotoğraf veya video. Yoksa satırı sil.
              Dosya yüklenmemişse sitede yalnızca yazı görünür, sayfa bozulmaz.
     link   : rapor (PDF), kod ya da video adresi. Yoksa satırı sil.
     linkYazi : linkin üstünde yazacak söz
   En yeni işi en üste koy. */
window.YAPILANLAR = [
  {
    alan: "FPGA",
    baslik: "İlk Verilog devrelerimiz",
    metin: "Bir LED sayacı ve iki butonla LED seçen bir devre yazdık. İkisi de kendi testlerimizden simülasyonda hatasız geçti. Kamera zincirine giden yolun ilk adımı; henüz gerçek kartta denenmedi.",
    medya: "ledsayac.png",
    link: "fpga.html#LedSayac",
    linkYazi: "Devrelerin ne yaptığını görün"
  },
  {
    alan: "Mekanik",
    baslik: "İtki test tezgâhının tasarımı",
    metin: "Motor ve pervanenin gerçekte kaç gram kaldırdığını ölçecek tezgâhı kendimiz modelledik. Motor ve pervane seçimini katalog değerine değil, bu ölçümlere göre yapacağız. Böylece İHA'nın yükü taşıyıp taşıyamayacağını uçmadan önce bileceğiz. Tasarımı yarışma sürerken yayımlamıyoruz."
  },
  {
    alan: "Yazılım",
    baslik: "Simülasyonda kutuya otonom uçuş",
    metin: "Görev programımız ArduPilot simülasyonunda kendi başına kalkıyor, sorulan kutunun konumuna gidiyor ve iniyor. Bir adım cevapsız kalırsa eve dönüş istiyor.",
    medya: "simulasyon.mp4",
    link: "kod.html",
    linkYazi: "Görevin nasıl işlediğini görün"
  },
  {
    alan: "Yazılım",
    baslik: "Görev paneli",
    metin: "Kutuyu seçiyoruz, panel görevi İHA'ya yolluyor. Uçuş boyunca aşamayı, irtifayı ve kalan mesafeyi canlı yazıyor.",
    medya: "panel.png",
    link: "kod.html",
    linkYazi: "Panelin görevdeki yerini görün"
  },
  {
    alan: "Yazılım",
    baslik: "ArUco zorlama testi",
    metin: "Kutu işaretlerini farklı uzaklık ve açılardan çekip programımıza okuttuk. Program üç karardan birini veriyor: bulundu, bulunamadı, yanlış yerde.",
    medya: "aruco.jpg",
    link: "kod.html",
    linkYazi: "Kararın nasıl verildiğini görün"
  }

  /* ÖRNEK. Kullanırken yıldızlı satırları sil, üstteki son } işaretinden sonra virgül koy.
  {
    alan: "Elektronik",
    baslik: "İlk kartımız",
    metin: "Tezgâhın kartını KiCad'de çizdik, DRC hatasız.",
    medya: "kart.png",
    link: "kart-raporu.pdf",
    linkYazi: "Tasarım raporu"
  }
  */
];

/* "Görev yazılımımız" sayfasındaki ölçüm tablosu. Boşken sayfada görünmez.
   Yalnızca gerçekten ölçtüğün sonucu yaz. Örnek satır:
   ["ArUco okuma, 3 metre, düz açı", "10 fotoğrafın 9'u doğru"],  */
window.TESTLER = [
];
