// ===== Pengaturan umum =====
const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. FITUR UTAMA: filter karya berdasarkan jenis =====
const tombolFilter = document.querySelectorAll(".filter-btn");
const daftarKarya = document.querySelectorAll(".project");
const infoHasil = document.getElementById("hasil-filter");
const pesanKosong = document.getElementById("kosong");

function terapkanFilter(jenis) {
  let jumlah = 0;

  daftarKarya.forEach(function (karya) {
    const cocok = jenis === "semua" || karya.dataset.kategori === jenis;
    karya.hidden = !cocok;

    if (cocok) {
      jumlah++;
      // Ulangi animasi muncul setiap kali filter berganti
      karya.classList.remove("pop");
      void karya.offsetWidth;
      karya.classList.add("pop");
    }
  });

  tombolFilter.forEach(function (tombol) {
    tombol.setAttribute("aria-pressed", tombol.dataset.filter === jenis ? "true" : "false");
  });

  infoHasil.textContent = "Menampilkan " + jumlah + " karya";
  pesanKosong.hidden = jumlah !== 0;
}

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    terapkanFilter(tombol.dataset.filter);
  });
});

// ===== 2. Teks yang diketik otomatis di hero =====
const elemenTeks = document.getElementById("typed");
const daftarPeran = [
  "mahasiswa Informatika",
  "penggemar computer vision",
  "pengembang aplikasi Flutter",
  "pembelajar machine learning"
];

function mulaiMengetik() {
  let indeksPeran = 0;
  let indeksHuruf = 0;
  let menghapus = false;

  function langkah() {
    const peran = daftarPeran[indeksPeran];
    indeksHuruf += menghapus ? -1 : 1;
    elemenTeks.textContent = peran.slice(0, indeksHuruf);

    let jeda = menghapus ? 35 : 75;

    if (!menghapus && indeksHuruf === peran.length) {
      menghapus = true;
      jeda = 1600;
    } else if (menghapus && indeksHuruf === 0) {
      menghapus = false;
      indeksPeran = (indeksPeran + 1) % daftarPeran.length;
      jeda = 400;
    }
    setTimeout(langkah, jeda);
  }

  setTimeout(langkah, 2200);
}

if (!kurangiGerak) mulaiMengetik();

// ===== 3. Angka skor deteksi naik dari 0.00 ke 0.99 =====
const elemenSkor = document.getElementById("skor");

function animasiSkor() {
  const target = 0.99;
  const durasi = 1500;
  const mulai = performance.now() + 900;

  function frame(sekarang) {
    const t = Math.min(Math.max((sekarang - mulai) / durasi, 0), 1);
    const halus = 1 - Math.pow(1 - t, 3);
    elemenSkor.textContent = (target * halus).toFixed(2);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (kurangiGerak) {
  elemenSkor.textContent = "0.99";
} else {
  animasiSkor();
}

// ===== 4. Elemen muncul saat di-scroll =====
const elemenReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !kurangiGerak) {
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (entri) {
      if (entri.isIntersecting) {
        entri.target.classList.add("in");
        pengamat.unobserve(entri.target);
      }
    });
  }, { threshold: 0.15 });

  elemenReveal.forEach(function (el) { pengamat.observe(el); });
} else {
  elemenReveal.forEach(function (el) { el.classList.add("in"); });
}

// ===== 5. Progress bar scroll dan bayangan header =====
const progress = document.getElementById("progress");
const header = document.getElementById("header");

function saatScroll() {
  const tinggi = document.documentElement.scrollHeight - window.innerHeight;
  const rasio = tinggi > 0 ? window.scrollY / tinggi : 0;
  progress.style.transform = "scaleX(" + rasio + ")";
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", saatScroll, { passive: true });
saatScroll();

// ===== 6. Tahun otomatis di footer =====
document.getElementById("tahun").textContent = new Date().getFullYear();