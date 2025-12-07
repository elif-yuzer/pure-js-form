const basvuruFormKutusu = document.querySelector("#basvuruForm");
const submitContainer = document.querySelector(".submit-container");

basvuruFormKutusu.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Form gönderildi! Sayfa yenilenmedi. Kontrol bizde! 😎");
});

const InputBox = document.querySelector("#name");

InputBox.addEventListener("input", (e) => {
  const isim = e.target.value; //*required

  const ilkHarf = isim.charAt(0).toUpperCase();
  const geriKalan = isim.slice(1);
  const guncel = ilkHarf + geriKalan;
  e.target.value = guncel;
  console.log(guncel);
});

const SoyisimBox = document.querySelector("#lastname");
SoyisimBox.addEventListener("input", (e) => {
  const lastName = e.target.value;
  const guncel = lastName.replace(/[^a-zA-ZÜüÖöğĞÇçŞş]/g, "");

  e.target.value = guncel;

  console.log(guncel);
});

//*kullanıcı 18 yaasından kucukse basvuru yapamasın
const dogumTarihiKutusu = document.querySelector("#birthdate");

dogumTarihiKutusu.addEventListener("change", (e) => {
  m;
  const tarih = new Date(e.target.value);
  const bugun = new Date();
  const yas = bugun.getFullYear() - tarih.getFullYear();
  console.log(`Hesaplanan Yaş: ${yas}`);
  if (yas < 18) {
    alert("18 yasından kucukler basvuramaz");
    e.target.value = "";
  }
});

const cinsiyetButon = document.querySelectorAll('input[name= "gender"]');
cinsiyetButon.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const secilencinsiyet = e.target.value;
    console.log(`Secilen  cinsiyet ${secilencinsiyet}`);
  });
});

//?Email kısmında uyarı verme olayı
const Email = document.querySelector("#email");
Email.addEventListener("input", (e) => {
  const girilenEmail = e.target.value;
  const Inputkutu = e.target;
  if (girilenEmail.includes("@") && girilenEmail.includes(".")) {
    Inputkutu.style.border = "2px solid green";
    Inputkutu.style.color = "green";
  } else {
    Inputkutu.style.border = "3px solid red";
    Inputkutu.style.color = "red";
  }
});

const TelKutusu = document.querySelector("#tel");
TelKutusu.addEventListener("input", (e) => {
  let girilenTel = e.target.value;
  let temizVeri = girilenTel.replace(/\D/g, "");

  e.target.value = temizVeri;
  console.log(temizVeri);

  //*formatlama
  if (temizVeri.length > 10) {
    temizVeri = temizVeri.slice(0, 10);
    e.target.value = temizVeri;
    console.log(temizVeri);

    //*formatlama (xxx)xxx xx xx hocaya sor
  }
});

const MesajKutusu = document.querySelector("#mesaj");

const Tabela = document.createElement("small");
Tabela.textContent = "Kalan Karakter: 250 ";
Tabela.style.color = "gray";
Tabela.style.display = "block";
MesajKutusu.parentNode.appendChild(Tabela);

MesajKutusu.addEventListener("input", (e) => {
  let MaxSinir = 250;
  const InputKutu = e.target;
  let MevcutUzunuk = e.target.value.length;
  let kalanHak = +MaxSinir - MevcutUzunuk;
  Tabela.textContent = kalanHak;

  Tabela.textContent = `Kalan Karakter: ${kalanHak}`;

  if (kalanHak < 0) {
    InputKutu.style.borderColor = "red";
    Tabela.style.color = "red";
    MesajKutusu = "";
  } else {
    InputKutu.style.borderColor = "black";
    Tabela.style.color = "gray";
  }
});
