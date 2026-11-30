const labelHighlight = document.getElementById("labelHighlight");
const judulHighlight = document.getElementById("judulHighlight");
const isiHighlight = document.getElementById("isiHighlight");
const btnUbahVisi = document.getElementById("btnUbahVisi");

const pilihTopikAbout = document.getElementById("pilihTopikAbout");
const btnCekTopikAbout = document.getElementById("btnCekTopikAbout");
const hasilTopikAbout = document.getElementById("hasilTopikAbout");

let modeTargetAcara = false;

if (btnUbahVisi && labelHighlight && judulHighlight && isiHighlight) {
    btnUbahVisi.addEventListener("click", function () {
        if (modeTargetAcara) {
            labelHighlight.textContent = "VISI UTAMA";
            judulHighlight.textContent = "Menghubungkan Musisi & Audiens";
            isiHighlight.textContent = "Bukan sekadar pertunjukan musik, tetapi ruang temu ide, skena lokal, dan energi kolektif di Open Air Stage, UIN Mataram pada 15 Desember 2026.";
            btnUbahVisi.textContent = "Ubah Fokus Informasi";
            modeTargetAcara = false;
        } else {
            labelHighlight.textContent = "TARGET PENYELENGGARAAN";
            judulHighlight.textContent = "500+ Audiens & 10 Kolektif Kreatif";
            isiHighlight.textContent = "Menghadirkan kolaborasi unit kegiatan mahasiswa, band independen lokal Mataram, serta lapak zine dan merchandise mandiri.";
            btnUbahVisi.textContent = "Kembali ke Visi Utama";
            modeTargetAcara = true;
        }
    });
}

function tampilkanDetailPilar() {
    const pilihan = pilihTopikAbout.value;
    if (pilihan === "skena") {
        hasilTopikAbout.textContent = "Skena Lokal & Independen: Kurasi terbuka bagi musisi kampus dan band indie Mataram dengan karya orisinal.";
    } else if (pilihan === "atmosfer") {
        hasilTopikAbout.textContent = "Atmosfer Kampus Terbuka: Tata panggung outdoor dengan transisi sesi akustik senja menuju set malam yang energik.";
    } else if (pilihan === "akses") {
        hasilTopikAbout.textContent = "Akses Inklusif Mahasiswa: Tarif per sesi terjangkau (Sore Rp 20.000, Malam Rp 35.000, Full Day Rp 50.000) dengan akses mudah bagi mahasiswa.";
    } else {
        hasilTopikAbout.textContent = "Silakan pilih salah satu pilar festival terlebih dahulu!";
    }
}

if (btnCekTopikAbout && pilihTopikAbout && hasilTopikAbout) {
    btnCekTopikAbout.addEventListener("click", tampilkanDetailPilar);
}

// --- FORMULIR & HASIL BAGIAN ABOUT ---
const STORAGE_KEY_ABOUT = "hasilMasukanAboutSuaraIndependen";

const formAbout = document.getElementById("formAbout");
const pesanErrorAbout = document.getElementById("pesanErrorAbout");

if (formAbout) {
    const namaAboutInput = document.getElementById("namaAbout");
    const kategoriAboutSelect = document.getElementById("kategoriAbout");
    const pesanAboutTextarea = document.getElementById("pesanAbout");

    formAbout.addEventListener("submit", function (event) {
        event.preventDefault();
        pesanErrorAbout.textContent = "";

        const nama = namaAboutInput.value.trim();
        const kategori = kategoriAboutSelect.value.trim();
        const pesan = pesanAboutTextarea.value.trim();

        if (!nama || !kategori || !pesan) {
            pesanErrorAbout.textContent = "Nama, kategori, dan pesan wajib diisi!";
            return;
        }

        localStorage.setItem(STORAGE_KEY_ABOUT, JSON.stringify({
            nama: nama,
            kategori: kategori,
            pesan: pesan
        }));
        window.location.href = "hasil-masukan.html";
    });
}

const hasilAbout = document.getElementById("hasil-about");
if (hasilAbout) {
    let dataAbout = null;
    try {
        const rawAbout = localStorage.getItem(STORAGE_KEY_ABOUT);
        dataAbout = rawAbout ? JSON.parse(rawAbout) : null;
    } catch (e) {
        dataAbout = null;
    }

    hasilAbout.textContent = "";

    if (!dataAbout) {
        const kosongAbout = document.createElement("p");
        kosongAbout.className = "hasil-kosong-teks";
        kosongAbout.textContent = "Belum ada masukan yang dikirim dari halaman About.";
        hasilAbout.appendChild(kosongAbout);
    } else {
        const kartuAbout = document.createElement("article");
        kartuAbout.className = "kartu-hasil";

        const p1 = document.createElement("div");
        p1.className = "poin-item";
        const l1 = document.createElement("span");
        l1.className = "poin-label";
        l1.textContent = "1. Pengirim";
        const v1 = document.createElement("strong");
        v1.textContent = dataAbout.nama;
        p1.append(l1, v1);

        const p2 = document.createElement("div");
        p2.className = "poin-item";
        const l2 = document.createElement("span");
        l2.className = "poin-label";
        l2.textContent = "2. Kategori Masukan";
        const v2 = document.createElement("span");
        v2.className = "badge-info";
        v2.textContent = dataAbout.kategori;
        p2.append(l2, v2);

        const p3 = document.createElement("div");
        p3.className = "poin-item";
        const l3 = document.createElement("span");
        l3.className = "poin-label";
        l3.textContent = "3. Pesan & Harapan";
        const v3 = document.createElement("p");
        v3.className = "isi-hasil";
        v3.textContent = dataAbout.pesan;
        p3.append(l3, v3);

        kartuAbout.append(p1, p2, p3);
        hasilAbout.appendChild(kartuAbout);
    }
}
