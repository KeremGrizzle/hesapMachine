
const mevcutDeger = document.querySelector(".mevcut-deger");

function ekrandakiSayiyiOku() {
    const sayi = Number(mevcutDeger.textContent);
    return sayi;
}

const gecmis = document.getElementById("gecmis");
const temizleButonu = document.querySelector(".temizle");

temizleButonu.addEventListener("click", function () {
    mevcutDeger.textContent = "0";
    gecmis.textContent = "";

    ilkDeger = null;
    secilenİslem = null;
});

const sayiButonlari = document.querySelectorAll(".sayi");

sayiButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
        if (sonucGosteriliyor && secilenİslem === null) {
            mevcutDeger.textContent = "0";
            gecmis.textContent = "";
        }

        sonucGosteriliyor = false;

        if (mevcutDeger.textContent === "0") {
            mevcutDeger.textContent = buton.textContent;
        } else {
            mevcutDeger.textContent += buton.textContent;
        }
    });
});

const silButonu = document.querySelector(".sil");

silButonu.addEventListener("click", function () {
    if (mevcutDeger.textContent.length > 1) {
        mevcutDeger.textContent = mevcutDeger.textContent.slice(0, -1);
    } else {
        mevcutDeger.textContent = "0";
    }
});

const noktaButonu = document.querySelector(".nokta");

noktaButonu.addEventListener("click", function () {
    if (mevcutDeger.textContent.includes(".") === false) {
        mevcutDeger.textContent += ".";
    }
});

const yuzdeButon = document.querySelector(".yuzde");

yuzdeButon.addEventListener("click", function () {
    mevcutDeger.textContent = ekrandakiSayiyiOku() / 100;
});

let ilkDeger = null;
let secilenİslem = null;
let sonucGosteriliyor = false;

const islemButonlari = document.querySelectorAll(
    ".toplama, .cikarma, .carpma, .bolme"
);

islemButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
        if (secilenİslem !== null) {
            esittirButon.click();
        }

        ilkDeger = ekrandakiSayiyiOku();
        secilenİslem = buton.textContent;

        gecmis.textContent = mevcutDeger.textContent + " " + secilenİslem;
        mevcutDeger.textContent = "0";
    });
});
const esittirButon = document.querySelector(".esittir");

esittirButon.addEventListener("click", function () {
    if (secilenİslem === "+") {
        gecmis.textContent += " " + mevcutDeger.textContent + " =";
        mevcutDeger.textContent = ilkDeger + ekrandakiSayiyiOku();

        ilkDeger = null;
        secilenİslem = null;
    } else if (secilenİslem === "-") {
        gecmis.textContent += " " + mevcutDeger.textContent + " =";
        mevcutDeger.textContent = ilkDeger - ekrandakiSayiyiOku();

        ilkDeger = null;
        secilenİslem = null;
    } else if (secilenİslem === "x") {
        gecmis.textContent += " " + mevcutDeger.textContent + " =";
        mevcutDeger.textContent = ilkDeger * ekrandakiSayiyiOku();

        ilkDeger = null;
        secilenİslem = null;
    } else if (secilenİslem === "/") {
        if (ekrandakiSayiyiOku() === 0) {
            gecmis.textContent = "Sıfıra Bölünemez";
            mevcutDeger.textContent = "0";
        } else {
            gecmis.textContent += " " + mevcutDeger.textContent + " =";
            mevcutDeger.textContent = ilkDeger / ekrandakiSayiyiOku();
        }

        ilkDeger = null;
        secilenİslem = null;
    }

    sonucGosteriliyor = true;
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        temizleButonu.click();
    } else if (event.key === "Backspace") {
        silButonu.click();
    }

    sayiButonlari.forEach(function (buton) {
        if (event.key === buton.textContent) {
            buton.click();
        }
    });

    if (event.key === ".") {
        noktaButonu.click();
    }

    islemButonlari.forEach(function (buton) {
        if (event.key === buton.textContent) {
            buton.click();
        } else if (event.key === "*" && buton.textContent === "x") {
            buton.click();
        }
    });

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        esittirButon.click();
    }

    if (event.key === "%") {
        yuzdeButon.click();
    }
});
const oturumKaydi = sessionStorage.getItem("hesapMakinesiOturum");

if (oturumKaydi !== null) {
    const durum = JSON.parse(oturumKaydi);

    mevcutDeger.textContent = durum.ekran;
    gecmis.textContent = durum.gecmis;
    ilkDeger = durum.ilkDeger;
    secilenİslem = durum.islem;
    sonucGosteriliyor = durum.sonucGosteriliyor;
}

document.addEventListener("click", function () {
    const durum = {
        ekran: mevcutDeger.textContent,
        gecmis: gecmis.textContent,
        ilkDeger: ilkDeger,
        islem: secilenİslem,
        sonucGosteriliyor: sonucGosteriliyor
    };

    sessionStorage.setItem(
        "hesapMakinesiOturum",
        JSON.stringify(durum)
    );
});
esittirButon.addEventListener("click", function(){
    if (gecmis.textContent.endsWith("=")){
        const sonIslem={
            ekran: mevcutDeger.textContent,
            gecmis: gecmis.textContent
        };
        localStorage.setItem(
            "hesapMakinesiSonIslem",
            JSON.stringify(sonIslem)
        );
    }
});

if (oturumKaydi === null) {
    const sonIslemKaydi = localStorage.getItem("hesapMakinesiSonIslem");

    if (sonIslemKaydi !== null) {
        const sonIslem = JSON.parse(sonIslemKaydi);

        mevcutDeger.textContent = sonIslem.ekran;
        gecmis.textContent = sonIslem.gecmis;
        sonucGosteriliyor = true;
    }
}
function yaziyiSigdir(element, baslangicBoyutu) {
    element.style.fontSize = baslangicBoyutu + "px";

    const stil = getComputedStyle(element);
    const icBosluk =
        parseFloat(stil.paddingLeft) + parseFloat(stil.paddingRight);

    const kullanilabilirGenislik = element.clientWidth - icBosluk;

    const olcum = document.createRange();
    olcum.selectNodeContents(element);

    const metinGenisligi = olcum.getBoundingClientRect().width;

    if (kullanilabilirGenislik > 0 && metinGenisligi > kullanilabilirGenislik) {
        const oran = kullanilabilirGenislik / metinGenisligi;

        element.style.fontSize =
            baslangicBoyutu * oran * 0.98 + "px";
    }
}
function ekranYazilariniAyarla() {
    yaziyiSigdir(mevcutDeger, 45);
    yaziyiSigdir(gecmis, 22);
}
document.addEventListener("click", function () {
    ekranYazilariniAyarla();
});

window.addEventListener("resize", function () {
    ekranYazilariniAyarla();
});

ekranYazilariniAyarla();
