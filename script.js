
let urunler = [
    { id: 1, urunAdi: "Kablosuz Klavye", aciklama: "Bluetooth bağlantılı klavye", fiyat: 850, stokMiktari: 3, kategoriId: 1 },
    { id: 2, urunAdi: "Oyuncu Mouse", aciklama: "RGB ışıklı mouse", fiyat: 450, stokMiktari: 18, kategoriId: 1 },
    { id: 3, urunAdi: "Full HD Monitör", aciklama: "24 inç LED ekran", fiyat: 4200, stokMiktari: 2, kategoriId: 2 },
    { id: 4, urunAdi: "SSD Disk", aciklama: "512 GB SSD depolama", fiyat: 1900, stokMiktari: 12, kategoriId: 3 },
    { id: 5, urunAdi: "Mekanik Klavye", aciklama: "Türkçe Q mekanik klavye", fiyat: 1250, stokMiktari: 5, kategoriId: 1 }
];

const kategoriler = [
    { id: 1, kategoriAdi: "Bilgisayar Aksesuarları" },
    { id: 2, kategoriAdi: "Ekranlar" },
    { id: 3, kategoriAdi: "Depolama Ürünleri" }
];

let duzenlenenUrunId = null;

function urunleriGetir() {
    const tbody = document.querySelector("#urunTablosu tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    urunler.forEach(urun => {
        const durum = urun.stokMiktari <= 5 ? "Kritik Stok" : "Stokta";
        const satir = document.createElement("tr");

        [
            urun.urunAdi,
            urun.aciklama,
            `${urun.fiyat.toLocaleString("tr-TR")} TL`,
            urun.stokMiktari,
            durum
        ].forEach((deger, index) => {
            const hucre = document.createElement("td");
            hucre.textContent = deger;

            if (index === 4) {
                hucre.className = urun.stokMiktari <= 5 ? "critical" : "success";
            }

            satir.appendChild(hucre);
        });

        const islemler = document.createElement("td");

        const duzenle = document.createElement("button");
        duzenle.textContent = "Düzenle";
        duzenle.onclick = () => urunDuzenle(urun.id);

        const sil = document.createElement("button");
        sil.textContent = "Sil";
        sil.className = "cancel-btn";
        sil.onclick = () => urunSil(urun.id);

        islemler.append(duzenle, sil);
        satir.appendChild(islemler);
        tbody.appendChild(satir);
    });

    if (urunler.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Henüz ürün bulunmuyor.</td></tr>';
    }
}

function istatistikleriGetir() {
    document.getElementById("toplamUrun").textContent = urunler.length;
    document.getElementById("toplamKategori").textContent = kategoriler.length;

    const toplamStok = urunler.reduce(
        (toplam, urun) => toplam + Number(urun.stokMiktari), 0
    );

    const kritikStok = urunler.filter(
        urun => urun.stokMiktari <= 5
    ).length;

    document.getElementById("toplamStok").textContent = toplamStok;
    document.getElementById("kritikStok").textContent = kritikStok;
}


function kategorileriGetir() {
    const liste = document.getElementById("kategoriListesi");
    if (!liste) return;

    liste.innerHTML = "";

    kategoriler.forEach(kategori => {
        const sayi = urunler.filter(
            urun => Number(urun.kategoriId) === kategori.id
        ).length;

        const satir = document.createElement("div");
        satir.className = "category";

        const isim = document.createElement("span");
        isim.textContent = "📁 " + kategori.kategoriAdi;

        const adet = document.createElement("strong");
        adet.textContent = sayi + " ürün";

        satir.append(isim, adet);
        liste.appendChild(satir);
    });
}



function kritikUrunleriGetir() {
    const liste = document.getElementById("kritikUrunListesi");
    if (!liste) return;

    const kritikUrunler = urunler.filter(
        urun => urun.stokMiktari <= 5
    );

    liste.innerHTML = "";

    if (kritikUrunler.length === 0) {
        liste.innerHTML = "<p>Kritik stokta ürün bulunmuyor.</p>";
        return;
    }

    kritikUrunler.forEach(urun => {
        const kart = document.createElement("div");
        kart.className = "alert";

        const baslik = document.createElement("strong");
        baslik.textContent = "⚠️ " + urun.urunAdi;

        const detay = document.createElement("span");
        detay.textContent = "Kalan stok: " + urun.stokMiktari + " adet";

        kart.append(baslik, detay);
        liste.appendChild(kart);
    });
}

function sayfayiGuncelle() {
    urunleriGetir();
    istatistikleriGetir();
    kategorileriGetir();
    kritikUrunleriGetir();
}

function urunFormunuGoster() {
    const form = document.getElementById("urunFormu");
    if (form) form.style.display = "block";
}

function urunFormunuGizle() {
    const form = document.getElementById("urunFormu");
    if (form) form.style.display = "none";

    duzenlenenUrunId = null;

    document.getElementById("formBasligi").textContent = "Yeni Ürün Ekle";
    document.getElementById("urunKaydetButonu").textContent = "Kaydet";

    document.getElementById("urunAdi").value = "";
    document.getElementById("aciklama").value = "";
    document.getElementById("fiyat").value = "";
    document.getElementById("stokMiktari").value = "";
    document.getElementById("kategoriId").value = "";
}

function urunEkle() {
    const urunAdi = document.getElementById("urunAdi").value.trim();
    const aciklama = document.getElementById("aciklama").value.trim();
    const fiyat = Number(document.getElementById("fiyat").value);
    const stokMiktari = Number(document.getElementById("stokMiktari").value);
    const kategoriId = Number(document.getElementById("kategoriId").value);

    if (!urunAdi || !aciklama || !kategoriId ||
        document.getElementById("fiyat").value === "" ||
        document.getElementById("stokMiktari").value === "") {
        alert("Lütfen bütün alanları doldurun.");
        return;
    }

    if (fiyat <= 0 || stokMiktari < 0 ||
        !Number.isFinite(fiyat) || !Number.isFinite(stokMiktari)) {
        alert("Fiyat sıfırdan büyük, stok miktarı sıfır veya daha fazla olmalıdır.");
        return;
    }

    if (duzenlenenUrunId !== null) {
        const urun = urunler.find(u => u.id === duzenlenenUrunId);
        if (urun) {
            Object.assign(urun, { urunAdi, aciklama, fiyat, stokMiktari, kategoriId });
        }
    } else {
        urunler.push({
            id: Math.max(0, ...urunler.map(u => u.id)) + 1,
            urunAdi, aciklama, fiyat, stokMiktari, kategoriId
        });
    }

    urunFormunuGizle();
    sayfayiGuncelle();
}

function urunDuzenle(id) {
    const urun = urunler.find(u => u.id === id);
    if (!urun) return;

    duzenlenenUrunId = id;

    document.getElementById("urunAdi").value = urun.urunAdi;
    document.getElementById("aciklama").value = urun.aciklama;
    document.getElementById("fiyat").value = urun.fiyat;
    document.getElementById("stokMiktari").value = urun.stokMiktari;
    document.getElementById("kategoriId").value = urun.kategoriId;

    document.getElementById("formBasligi").textContent = "Ürünü Düzenle";
    document.getElementById("urunKaydetButonu").textContent = "Güncelle";

    urunFormunuGoster();
}

function urunSil(id) {
    const onay = confirm("Bu ürünü ön izlemeden silmek istiyor musunuz?");
    if (!onay) return;

    urunler = urunler.filter(urun => urun.id !== id);
    sayfayiGuncelle();
}

document.addEventListener("DOMContentLoaded", () => {
    urunFormunuGizle();
    sayfayiGuncelle();
});
