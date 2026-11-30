const judulHome = document.getElementById("judulHome");
const deskripsiHome = document.getElementById("deskripsiHome");
const btnUbahHero = document.getElementById("btnUbahHero");
const sesiTiketHome = document.getElementById("sesiTiketHome");
const inputJumlahTiket = document.getElementById("jumlahTiket");
const btnHitungTiket = document.getElementById("btnHitungTiket");
const hasilTiket = document.getElementById("hasilTiket");

const TARIF_SESI_HOME = {
    "Sore (16.00 - 18.30 WITA)": 20000,
    "Malam (19.00 - 23.00 WITA)": 35000,
    "Full Day (Sore s/d Malam)": 50000
};
let infoLokasiAktif = false;

if (btnUbahHero && judulHome && deskripsiHome) {
    btnUbahHero.addEventListener("click", function () {
        if (infoLokasiAktif) {
            judulHome.textContent = "Suara Jujur dari Skena Indie";
            deskripsiHome.textContent = "Rayakan energi musik independen, lintas genre, dan komunitas kreatif dalam satu panggung terbuka yang hangat dan penuh karakter di UIN Mataram.";
            btnUbahHero.textContent = "Tampilkan Info Lokasi & Tanggal";
            infoLokasiAktif = false;
        } else {
            judulHome.textContent = "15 Desember 2026 • Open Air Stage UIN Mataram";
            deskripsiHome.textContent = "Open gate dimulai pukul 15.30 WITA dengan penampilan Langit Sore, Senja di Kota, dan Ruang Tengah.";
            btnUbahHero.textContent = "Kembalikan Teks Utama";
            infoLokasiAktif = true;
        }
    });
}

function hitungTotalTiket() {
    const sesi = sesiTiketHome.value;
    const tarif = TARIF_SESI_HOME[sesi] || 0;
    const jumlah = Number(inputJumlahTiket.value);
    if (isNaN(jumlah) || jumlah <= 0) {
        hasilTiket.textContent = "Masukkan jumlah tiket yang valid (minimal 1)!";
    } else {
        const total = tarif * jumlah;
        hasilTiket.textContent = "Total (" + sesi + " • " + jumlah + " tiket): Rp " + total.toLocaleString("id-ID");
    }
}

if (btnHitungTiket && sesiTiketHome && inputJumlahTiket && hasilTiket) {
    btnHitungTiket.addEventListener("click", hitungTotalTiket);
}

// --- FORM HOME & HASIL HOME ---
const STORAGE_KEY_HOME = "hasilInfoHomeSuaraIndependen";

const ringkasanTopikFormHome = {
    "Jadwal Festival": "Acara berlangsung pada 15 Desember 2026 pukul 16.00 - 23.00 WITA di Open Air Stage, UIN Mataram.",
    "Pengisi Acara": "Menampilkan band indie seperti Senja di Kota (Indie Pop), Ruang Tengah (Alternative Rock), dan Langit Sore (Indie Folk).",
    "Pendaftaran": "Tarif tiket per sesi: Sore Rp 20.000, Malam Rp 35.000, dan Full Day Rp 50.000."
};

const formHome = document.getElementById("formHome");
const pesanErrorHome = document.getElementById("pesanErrorHome");

if (formHome) {
    const namaHomeInput = document.getElementById("namaHome");
    const emailHomeInput = document.getElementById("emailHome");
    const infoHomeSelect = document.getElementById("informasiHome");

    formHome.addEventListener("submit", function (event) {
        event.preventDefault();
        pesanErrorHome.textContent = "";

        const nama = namaHomeInput ? namaHomeInput.value.trim() : "";
        const email = emailHomeInput ? emailHomeInput.value.trim() : "";
        const informasi = infoHomeSelect ? infoHomeSelect.value.trim() : "";

        if (!nama) {
            pesanErrorHome.textContent = "Kolom Nama Pengunjung wajib diisi!";
            if (namaHomeInput) namaHomeInput.focus();
            return;
        }

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            pesanErrorHome.textContent = "Masukkan alamat email yang valid (contoh: nama@email.com)!";
            if (emailHomeInput) emailHomeInput.focus();
            return;
        }

        if (!informasi) {
            pesanErrorHome.textContent = "Silakan pilih Informasi yang Dicari terlebih dahulu!";
            if (infoHomeSelect) infoHomeSelect.focus();
            return;
        }

        localStorage.setItem(STORAGE_KEY_HOME, JSON.stringify({
            namaHome: nama,
            emailHome: email,
            informasiHome: informasi
        }));
        window.location.href = "hasil-info.html";
    });
}

const hasilHome = document.getElementById("hasil-home");
if (hasilHome) {
    let dataHome = null;
    try {
        const rawHome = localStorage.getItem(STORAGE_KEY_HOME);
        dataHome = rawHome ? JSON.parse(rawHome) : null;
    } catch (e) {
        dataHome = null;
    }

    hasilHome.textContent = "";

    if (!dataHome) {
        const kosongHome = document.createElement("p");
        kosongHome.className = "hasil-kosong-teks";
        kosongHome.textContent = "Belum ada data yang dikirim dari formulir pencarian informasi.";
        hasilHome.appendChild(kosongHome);
    } else {
        const namaTampil = dataHome.namaHome || dataHome.nama || "-";
        const emailTampil = dataHome.emailHome || dataHome.email || "-";
        const infoTampil = dataHome.informasiHome || dataHome.informasi || "-";

        const kartuHome = document.createElement("article");
        kartuHome.className = "kartu-hasil";

        const p1 = document.createElement("div");
        p1.className = "poin-item";
        const l1 = document.createElement("span");
        l1.className = "poin-label";
        l1.textContent = "1. Pengunjung";
        const v1 = document.createElement("strong");
        v1.textContent = namaTampil + " (" + emailTampil + ")";
        p1.append(l1, v1);

        const p2 = document.createElement("div");
        p2.className = "poin-item";
        const l2 = document.createElement("span");
        l2.className = "poin-label";
        l2.textContent = "2. Topik Informasi Dipilih";
        const v2 = document.createElement("span");
        v2.className = "badge-info";
        v2.textContent = infoTampil;
        p2.append(l2, v2);

        const p3 = document.createElement("div");
        p3.className = "poin-item";
        const l3 = document.createElement("span");
        l3.className = "poin-label";
        l3.textContent = "3. Ringkasan Informasi";
        const v3 = document.createElement("p");
        v3.className = "isi-hasil";
        v3.textContent = ringkasanTopikFormHome[infoTampil] || "Topik informasi belum terdaftar.";
        p3.append(l3, v3);

        kartuHome.append(p1, p2, p3);
        hasilHome.appendChild(kartuHome);
    }
}
