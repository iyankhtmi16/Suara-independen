document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "hasilInfoHomeSuaraIndependen";

    const ringkasanTopik = {
        "Jadwal Festival": "Acara berlangsung pada 15 Desember 2026 pukul 16.00 - 23.00 WITA di Open Air Stage, UIN Mataram.",
        "Pengisi Acara": "Menampilkan band indie seperti Senja di Kota (Indie Pop), Ruang Tengah (Alternative Rock), dan Langit Sore (Indie Folk).",
        "Pendaftaran": "Registrasi masuk acara gratis khusus mahasiswa UIN Mataram dengan melampirkan KTM."
    };

    const form = document.getElementById("formHome");
    if (form) {
        const namaInput = form.querySelector("[name='nama']");
        const emailInput = form.querySelector("[name='email']");
        const infoSelect = form.querySelector("[name='informasi']");

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const nama = namaInput?.value.trim() || "";
            const email = emailInput?.value.trim() || "";
            const informasi = infoSelect?.value.trim() || "";

            if (!nama) {
                alert("Kolom Nama Pengunjung wajib diisi.");
                namaInput?.focus();
                return;
            }

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
                alert("Masukkan alamat email yang valid (contoh: nama@email.com).");
                emailInput?.focus();
                return;
            }

            if (!informasi) {
                alert("Silakan pilih Informasi yang Dicari terlebih dahulu.");
                infoSelect?.focus();
                return;
            }

            try {
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ nama, email, informasi }));
            } catch (err) {
                console.warn("Gagal menyimpan data ke sessionStorage.", err);
            }

            window.location.href = "formhasil.html";
        });
    }

    const hasilContainer = document.getElementById("hasil-home");
    if (hasilContainer) {
        let data = null;
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            data = raw ? JSON.parse(raw) : null;
        } catch {
            data = null;
        }

        hasilContainer.innerHTML = "";

        if (!data) {
            const kosong = document.createElement("p");
            kosong.className = "hasil-kosong-teks";
            kosong.textContent = "Belum ada data yang dikirim dari formulir Home.";
            hasilContainer.appendChild(kosong);
            return;
        }

        const isiRingkasan = ringkasanTopik[data.informasi] || "Topik informasi belum terdaftar.";

        const kartu = document.createElement("article");
        kartu.className = "kartu-hasil-home";
        kartu.innerHTML = `
            <div class="poin-item">
                <span class="poin-label">1. Pengunjung</span>
                <strong>${data.nama} (${data.email})</strong>
            </div>
            <div class="poin-item">
                <span class="poin-label">2. Topik Dipilih</span>
                <span class="badge-info">${data.informasi}</span>
 
            </div>
            <div class="poin-item">
                <span class="poin-label">3. Ringkasan Informasi</span>
                <p class="isi-hasil-home">${isiRingkasan}</p>
            </div>
        `;

        hasilContainer.appendChild(kartu);
    }
});
