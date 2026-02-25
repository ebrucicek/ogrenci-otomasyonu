
let students = [
  { ad: "Selin", soyad: "Teker", yas: 22, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/11.jpg" },
  { ad: "Ahmet", soyad: "Gürcü", yas: 20, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/12.jpg" },
  { ad: "Hilal", soyad: "Başboğan", yas: 21, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/13.jpg" },
  { ad: "Kaan", soyad: "Çakır", yas: 23, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/14.jpg" },
  { ad: "Selma", soyad: "Çetin", yas: 20, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/15.jpg" },
  { ad: "Tuncay", soyad: "Sevmez", yas: 19, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/16.jpg" },
  { ad: "Ayşe", soyad: "Demir", yas: 22, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/17.jpg" },
  { ad: "Emre", soyad: "Yılmaz", yas: 24, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/18.jpg" },
  { ad: "Zeynep", soyad: "Kara", yas: 21, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/19.jpg" },
  { ad: "Murat", soyad: "Akın", yas: 20, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/20.jpg" },
  { ad: "Elif", soyad: "Aydın", yas: 23, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/21.jpg" },
  { ad: "Ali", soyad: "Kılıç", yas: 22, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/22.jpg" },
  { ad: "Derya", soyad: "Öztürk", yas: 19, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/23.jpg" },
  { ad: "Burak", soyad: "Polat", yas: 21, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/24.jpg" },
  { ad: "Ceren", soyad: "Şahin", yas: 20, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/25.jpg" },
  { ad: "Hakan", soyad: "Demirtaş", yas: 23, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/26.jpg" },
  { ad: "Merve", soyad: "Kaya", yas: 22, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/27.jpg" },
  { ad: "Onur", soyad: "Güneş", yas: 21, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/28.jpg" },
  { ad: "Selin", soyad: "Yalçın", yas: 24, cinsiyet: "Kadın", resim: "https://randomuser.me/api/portraits/women/29.jpg" },
  { ad: "Deniz", soyad: "Arslan", yas: 20, cinsiyet: "Erkek", resim: "https://randomuser.me/api/portraits/men/30.jpg" }
];

if (!localStorage.students) { localStorage.students = JSON.stringify(students); }

let studentsStorage = JSON.parse(localStorage.students);

function basHarfleriBuyukYap(yazi) {
  return yazi
    .toLowerCase()
    .split(" ")
    .map(kelime => kelime.charAt(0).toUpperCase() + kelime.slice(1))
    .join(" ");

}

function ogrenciBilgisiGoster(liste = studentsStorage) {
  let ogrenciListesi = "";

  liste.forEach((ogrenci, index) => {
    ogrenciListesi += `
  <div class="ogrenci-kart-item">
  <img src="${ogrenci.resim}" alt="${ogrenci.ad}">
  <table>
    <tr><th>AD:</th><td>${ogrenci.ad}</td></tr>
    <tr><th>SOYAD:</th><td>${ogrenci.soyad}</td></tr>
    <tr><th>YAŞ:</th><td>${ogrenci.yas}</td></tr>
    <tr><th>CİNSİYET:</th><td>${ogrenci.cinsiyet}</td></tr>
  </table>
  <div class="buton-grup">
    <button class="btn-style sil-btn" data-index="${index}">Sil</button>
    <button class="btn-style duzenle-btn" data-index="${index}">Düzenle</button>
  </div>
</div>
  `;
  });

  let ogrenciler = document.getElementById("ogrenciler");
  ogrenciler.innerHTML = ogrenciListesi;
}
ogrenciBilgisiGoster();


const ekleBtn = document.getElementById("ekleBtn");


ekleBtn.addEventListener("click", ogrenciEkle);
const silBtn = document.getElementById("silBtn");


function ogrenciEkle() {

  let yeniAd = basHarfleriBuyukYap(prompt(`İsim:`));
  let yeniSoyad = basHarfleriBuyukYap(prompt(`Soyad:`));
  let yeniYas = parseInt(prompt(`Yaş:`));
  let yeniCinsiyet = basHarfleriBuyukYap(prompt(`Cinsiyet:`));

  if (yeniAd, yeniSoyad, yeniYas, yeniCinsiyet === null || yeniAd, yeniSoyad, yeniYas, yeniCinsiyet === "") {
    return;
  }

  let randomNumber = Math.floor(Math.random() * 100);
  let genderFolder = yeniCinsiyet.toLowerCase() === "erkek" ? "men" : "women";

  studentsStorage.unshift({
    resim: `https://randomuser.me/api/portraits/${genderFolder}/${randomNumber}.jpg`,
    ad: yeniAd,
    soyad: yeniSoyad,
    yas: yeniYas,
    cinsiyet: yeniCinsiyet,
  });

  localStorage.students = JSON.stringify(studentsStorage);

  ogrenciBilgisiGoster();
}


ogrenciler.addEventListener("click", function (e) {

  if (e.target.classList.contains("sil-btn")) {

    let onay = confirm("Bu öğrenciyi silmek istiyor musunuz?");

    if (onay) {

      let index = e.target.getAttribute("data-index");
      studentsStorage.splice(index, 1);
      localStorage.students = JSON.stringify(studentsStorage);
      // Alternatif yöntemler:

      // e.target.parentElement.remove();
      // e.target.parentNode.remove();
      // e.target.closest(".ogrenci-kart").remove();

      ogrenciBilgisiGoster();
    }
  }
});


ogrenciler.addEventListener("click", function (e) {

  if (e.target.classList.contains("duzenle-btn")) {

    let duzenlenmisAd = basHarfleriBuyukYap(prompt("Düzenlemek istediğiniz ismi girin:"));
    let duzenlenmisSoyad = basHarfleriBuyukYap(prompt("Düzenlemek istediğiniz soyadı girin:"));
    let duzenlenmisYas = parseInt(prompt("Düzenlemek istediğiniz yaşı girin:"));
    let duzenlenmisCinsiyet = basHarfleriBuyukYap(prompt("Düzenlemek istediğiniz cinsiyeti girin:"));

    let index = e.target.getAttribute("data-index");
    studentsStorage[index].ad = duzenlenmisAd;
    studentsStorage[index].soyad = duzenlenmisSoyad;
    studentsStorage[index].yas = duzenlenmisYas;
    studentsStorage[index].cinsiyet = duzenlenmisCinsiyet;

    localStorage.students = JSON.stringify(studentsStorage);
    ogrenciBilgisiGoster();

  }
});

const aramaInput = document.getElementById("aramaInput");

function arananIsmıGoster(isim) {

  if (!isim.trim()) {
    ogrenciBilgisiGoster();
    return;
  }

  let filtreliListe = studentsStorage.filter((ogrenci) =>
    ogrenci.ad.toLowerCase().indexOf(isim.toLowerCase()) !== -1
  );

  if (filtreliListe.length === 0) {
    alert("Aradığınız isim bulunamadı!");
  } else {
    ogrenciBilgisiGoster(filtreliListe);
  }

}

const araBtn = document.getElementById("araBtn");

araBtn.addEventListener("click", function (e) {
  e.preventDefault();
  console.log("çalıştı");

  let isim = aramaInput.value;
  arananIsmıGoster(isim);

})

const sifirlaBtn = document.getElementById("sifirlaBtn");

sifirlaBtn.addEventListener("click", function (e) {
  e.preventDefault();
  aramaInput.value = "";
  ogrenciBilgisiGoster();

})