let durum = {
    asitVar: false, bazVar: false, karbonatVar: false, magnezyumVar: false,
    indikatör: "yok", sicaklik: 25, ph: 7.0, doluluk: 0, isiAcik: false
};

let isiZamanlayici;

function maddeEkle(tur) {
    if (durum.doluluk >= 100 && !tur.includes('fenol') && !tur.includes('metil')) {
        mesajYaz("Beher doldu!"); return;
    }

    const siviElementi = document.getElementById('sivi-katmani');
    if (tur !== 'fenol' && tur !== 'metil') durum.doluluk += 15;
    siviElementi.style.height = durum.doluluk + "%";

    let isiEtkisi = durum.isiAcik ? 1.7 : 1.0;

    switch(tur) {
        case 'asit': durum.asitVar = true; durum.ph = Math.max(1, durum.ph - (2.5 * isiEtkisi)); mesajYaz("Kuvvetli asit eklendi."); break;
        case 'sirke': durum.asitVar = true; durum.ph = Math.max(3, durum.ph - (1 * isiEtkisi)); mesajYaz("Zayıf asit (sirke) eklendi."); break;
        case 'limon': durum.asitVar = true; durum.ph = Math.max(2.2, durum.ph - (1.2 * isiEtkisi)); mesajYaz("Limon suyu eklendi."); break;
        case 'baz': durum.bazVar = true; durum.ph = Math.min(14, durum.ph + (2.5 * isiEtkisi)); mesajYaz("Kuvvetli baz eklendi."); break;
        case 'sabun': durum.bazVar = true; durum.ph = Math.min(10, durum.ph + (0.8 * isiEtkisi)); mesajYaz("Sabunlu su eklendi."); break;
        case 'su': durum.ph = durum.ph > 7 ? durum.ph - 0.5 : (durum.ph < 7 ? durum.ph + 0.5 : 7); mesajYaz("Su ile seyreltildi."); break;
        case 'karbonat': durum.karbonatVar = true; mesajYaz("Karbonat eklendi."); break;
        case 'magnezyum': durum.magnezyumVar = true; mesajYaz("Magnezyum şeridi atıldı."); break;
        case 'fenol': durum.indikatör = "fenol"; mesajYaz("Fenolftalein damlatıldı."); break;
        case 'metil': durum.indikatör = "metil"; mesajYaz("Metil oranj damlatıldı."); break;
    }

    renkGuncelle();
    tepkimeKontrol();
    ekraniGuncelle();
}

function renkGuncelle() {
    const sivi = document.getElementById('sivi-katmani');
    let renk = "rgba(162, 210, 255, 0.4)"; // Varsayılan su rengi

    if (durum.indikatör === "fenol") {
        renk = durum.ph > 8.3 ? "rgba(255, 20, 147, 0.7)" : "rgba(255, 255, 255, 0.5)";
    } else if (durum.indikatör === "metil") {
        if (durum.ph < 4.4) renk = "rgba(255, 0, 0, 0.7)";
        else if (durum.ph > 6.2) renk = "rgba(255, 165, 0, 0.7)";
        else renk = "rgba(255, 255, 0, 0.6)";
    } else {
        if (durum.ph < 7) renk = `rgba(231, 76, 60, ${0.2 + (7-durum.ph)*0.1})`;
        else if (durum.ph > 7) renk = `rgba(52, 152, 219, ${0.2 + (durum.ph-7)*0.1})`;
    }
    sivi.style.backgroundColor = renk;
}

function tepkimeKontrol() {
    const gaz = (durum.asitVar && durum.karbonatVar) || (durum.asitVar && durum.magnezyumVar);
    if (gaz) {
        kabarcikEfekti(true);
        if (durum.magnezyumVar) mesajYaz("🔥 Metal-Asit tepkimesi: Hidrojen gazı çıkıyor!");
    }
    if (durum.asitVar && durum.bazVar) {
        durum.ph = 7.0; durum.asitVar = false; durum.bazVar = false;
        mesajYaz("✨ Nötrleşme gerçekleşti! pH 7.0 oldu.");
    }
}

function isiyiDegistir() {
    const btn = document.getElementById('isiti-buton');
    durum.isiAcik = !durum.isiAcik;
    if (durum.isiAcik) {
        btn.innerText = "Isıtıcıyı Kapat";
        document.getElementById('alev').style.display = "block";
        buharEfekti(true);
        isiZamanlayici = setInterval(() => { if (durum.sicaklik < 100) { durum.sicaklik++; ekraniGuncelle(); } }, 150);
    } else {
        btn.innerText = "Isıtıcıyı Aç";
        document.getElementById('alev').style.display = "none";
        buharEfekti(false);
        clearInterval(isiZamanlayici);
    }
}

function buharEfekti(aktif) {
    const alan = document.getElementById('buhar-alani');
    alan.innerHTML = "";
    if (aktif) {
        for (let i = 0; i < 10; i++) {
            let b = document.createElement('div'); b.className = 'buhar-parcacigi';
            b.style.left = Math.random() * 70 + 15 + "%"; b.style.animationDelay = Math.random() * 2 + "s";
            alan.appendChild(b);
        }
    }
}

function kabarcikEfekti(aktif) {
    const alan = document.getElementById('kabarcik-alani');
    alan.innerHTML = "";
    if (aktif) {
        let miktar = durum.isiAcik ? 40 : 20;
        for (let i = 0; i < miktar; i++) {
            let k = document.createElement('div'); k.className = 'kabarcik';
            k.style.left = Math.random() * 90 + "%"; k.style.width = k.style.height = (Math.random() * 8 + 4) + "px";
            k.style.animationDuration = durum.isiAcik ? "0.6s" : "1.2s";
            alan.appendChild(k);
        }
    }
}

function ekraniGuncelle() {
    document.getElementById('sicaklik-ekran').innerText = durum.sicaklik;
    const phEkran = document.getElementById('ph-ekran');
    phEkran.innerText = durum.ph.toFixed(1);
    phEkran.style.color = durum.ph < 7 ? "red" : (durum.ph > 7 ? "blue" : "green");
}

function mesajYaz(m) { document.getElementById('bilgi-ekrani').innerHTML = `<strong>Sonuç:</strong> ${m}`; }
function laboratuvariTemizle() { location.reload(); }