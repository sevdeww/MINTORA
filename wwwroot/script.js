let duzenlenenUrunId = null;
// Ürünleri getir ve tabloya yaz
async function urunleriGetir() {
    try {
        const cevap = await fetch("/api/Urunler");

        if (!cevap.ok) {
            throw new Error("Ürünler alınamadı.");
        }

        const urunler = await cevap.json();

        console.log("Veritabanındaki ürünler:", urunler);

        const tablo = document.querySelector("#urunTablosu tbody");
        tablo.innerHTML = "";

        urunler.forEach(urun => {
            const satir = document.createElement("tr");

 const hucreler = [
    urun.urunAdi,
    urun.aciklama || "-",
    `${urun.fiyat} TL`,
    urun.stokMiktari
];

hucreler.forEach(deger => {
    const hucre = document.createElement("td");
    hucre.textContent = deger;
    satir.appendChild(hucre);
});

const durumHucre = document.createElement("td");
const durum = document.createElement("span");

durum.className = `status ${urun.stokMiktari <= 5 ? "warning" : ""}`;
durum.textContent = urun.stokMiktari <= 5 ? "Kritik" : "Normal";

durumHucre.appendChild(durum);
satir.appendChild(durumHucre);

const islemHucre = document.createElement("td");

const duzenleButonu = document.createElement("button");
duzenleButonu.className = "edit-btn";
duzenleButonu.textContent = "Düzenle";
duzenleButonu.addEventListener("click", () => urunDuzenle(urun.id));

const silButonu = document.createElement("button");
silButonu.className = "delete-btn";
silButonu.textContent = "Sil";
silButonu.addEventListener("click", () => urunSil(urun.id));

islemHucre.append(duzenleButonu, silButonu);
satir.appendChild(islemHucre);

            tablo.appendChild(satir);
        });

    } catch (hata) {
        console.error("Ürün hatası:", hata);
    }
}


// İstatistikleri getir
async function istatistikleriGetir() {
    try {
        const urunCevap = await fetch("/api/Urunler");
        const kategoriCevap = await fetch("/api/Kategoriler");

        if (!urunCevap.ok || !kategoriCevap.ok) {
            throw new Error("Veriler alınamadı.");
        }

        const urunler = await urunCevap.json();
        const kategoriler = await kategoriCevap.json();

        const toplamStok = urunler.reduce(
            (toplam, urun) => toplam + urun.stokMiktari, 0
        );

        const kritikStok = urunler.filter(
            urun => urun.stokMiktari <= 5
        ).length;

        document.getElementById("toplamUrun").textContent = urunler.length;
        document.getElementById("toplamKategori").textContent = kategoriler.length;
        document.getElementById("toplamStok").textContent = toplamStok;
        document.getElementById("kritikStok").textContent = kritikStok;

    } catch (hata) {
        console.error("İstatistik hatası:", hata);
    }
}


// Kategorileri getir
async function kategorileriGetir() {
    try {
        const cevap = await fetch("/api/Kategoriler");

        if (!cevap.ok) {
            throw new Error("Kategoriler alınamadı.");
        }

        const kategoriler = await cevap.json();

        console.log("Kategoriler:", kategoriler);

        const liste = document.getElementById("kategoriListesi");
        liste.innerHTML = "";

        kategoriler.forEach(kategori => {
            const satir = document.createElement("div");
            satir.className = "category";

            const kategoriAdi = document.createElement("span");
kategoriAdi.textContent = kategori.kategoriAdi;

const urunSayisi = document.createElement("strong");
urunSayisi.textContent = kategori.urunler
    ? kategori.urunler.length
    : 0;

satir.append(kategoriAdi, urunSayisi);

            liste.appendChild(satir);
        });

    } catch (hata) {
        console.error("Kategori hatası:", hata);
    }
}


// Fonksiyonları çalıştır
urunleriGetir();
istatistikleriGetir();
kategorileriGetir();

// Kritik stoktaki ürünleri getir
async function kritikUrunleriGetir() {
    try {
        const cevap = await fetch("/api/Urunler/kritik-stok");

        if (!cevap.ok) {
            throw new Error("Kritik stoklar alınamadı.");
        }

        const urunler = await cevap.json();

        const liste = document.getElementById("kritikUrunListesi");
        liste.innerHTML = "";

        if (urunler.length === 0) {
            const mesaj = document.createElement("p");
mesaj.textContent = "Kritik stokta ürün bulunmuyor.";
liste.appendChild(mesaj);
            return;
        }

        urunler.forEach(urun => {
            const uyari = document.createElement("div");
            uyari.className = "alert";

            const urunAdi = document.createElement("strong");
urunAdi.textContent = urun.urunAdi;

const stokBilgisi = document.createTextNode(
    ` Stok miktarı kritik seviyede: ${urun.stokMiktari} adet`
);

uyari.append(urunAdi, stokBilgisi);

            liste.appendChild(uyari);
        });

    } catch (hata) {
        console.error("Kritik stok hatası:", hata);
    }
}

kritikUrunleriGetir();
// Ürün formunu göster
function urunFormunuGoster() {
    document.getElementById("urunFormu").style.display = "block";
}

// Ürün formunu gizle
function urunFormunuGizle() {
    document.getElementById("urunFormu").style.display = "none";

    duzenlenenUrunId = null;

    document.getElementById("urunAdi").value = "";
    document.getElementById("aciklama").value = "";
    document.getElementById("fiyat").value = "";
    document.getElementById("stokMiktari").value = "";
    document.getElementById("kategoriId").value = "";

    document.getElementById("formBasligi").textContent = "Yeni Ürün Ekle";
    document.getElementById("urunKaydetButonu").textContent = "Kaydet";
}
// Yeni ürünü veritabanına kaydet
// Ürün ekle veya güncelle
async function urunEkle() {
    const yeniUrun = {
        urunAdi: document.getElementById("urunAdi").value,
        aciklama: document.getElementById("aciklama").value,
        fiyat: Number(document.getElementById("fiyat").value),
        stokMiktari: Number(document.getElementById("stokMiktari").value),
        kategoriId: Number(document.getElementById("kategoriId").value)
    };

    const guncellemeMi = duzenlenenUrunId !== null;
    if (
    !yeniUrun.urunAdi.trim() ||
    !document.getElementById("fiyat").value ||
    !document.getElementById("stokMiktari").value ||
    !document.getElementById("kategoriId").value
) {
    alert("Lütfen tüm zorunlu alanları doldurun.");
    return;
}

if (yeniUrun.fiyat <= 0 || yeniUrun.stokMiktari < 0) {
    alert("Fiyat sıfırdan büyük, stok miktarı ise sıfır veya daha büyük olmalıdır.");
    return;
}

    try {
        const cevap = await fetch(
            guncellemeMi
                ? `/api/Urunler/${duzenlenenUrunId}`
                : "/api/Urunler",
            {
                method: guncellemeMi ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(yeniUrun)
            }
        );

        if (!cevap.ok) {
            throw new Error("İşlem gerçekleştirilemedi.");
        }

        alert(guncellemeMi
            ? "Ürün başarıyla güncellendi!"
            : "Ürün başarıyla eklendi!");

        duzenlenenUrunId = null;

        urunFormunuGizle();

        document.getElementById("urunAdi").value = "";
        document.getElementById("aciklama").value = "";
        document.getElementById("fiyat").value = "";
        document.getElementById("stokMiktari").value = "";
        document.getElementById("kategoriId").value = "";

        document.getElementById("formBasligi").textContent = "Yeni Ürün Ekle";
        document.getElementById("urunKaydetButonu").textContent = "Kaydet";

        urunleriGetir();
        istatistikleriGetir();
        kategorileriGetir();
        kritikUrunleriGetir();

    } catch (hata) {
        alert("Hata: " + hata.message);
        console.error(hata);
    }
}
// Ürünü veritabanından sil
async function urunSil(id) {

    const onay = confirm("Bu ürünü silmek istediğinize emin misiniz?");

    if (!onay) {
        return;
    }

    try {
        const cevap = await fetch(`/api/Urunler/${id}`, {
            method: "DELETE"
        });

        if (!cevap.ok) {
            throw new Error("Ürün silinemedi.");
        }

        alert("Ürün başarıyla silindi.");

        urunleriGetir();
        istatistikleriGetir();
        kategorileriGetir();
        kritikUrunleriGetir();

    } catch (hata) {
        alert("Hata: " + hata.message);
        console.error(hata);
    }
}
// Ürün düzenleme formunu aç
async function urunDuzenle(id) {
    try {
        const cevap = await fetch("/api/Urunler");
        const urunler = await cevap.json();

        const urun = urunler.find(u => u.id === id);

        if (!urun) {
            alert("Ürün bulunamadı.");
            return;
        }

        duzenlenenUrunId = id;

        document.getElementById("urunAdi").value = urun.urunAdi;
        document.getElementById("aciklama").value = urun.aciklama || "";
        document.getElementById("fiyat").value = urun.fiyat;
        document.getElementById("stokMiktari").value = urun.stokMiktari;
        document.getElementById("kategoriId").value = urun.kategoriId;

        document.getElementById("formBasligi").textContent = "Ürün Düzenle";
        document.getElementById("urunKaydetButonu").textContent = "Güncelle";

        urunFormunuGoster();

    } catch (hata) {
        alert("Hata: " + hata.message);
    }
}

