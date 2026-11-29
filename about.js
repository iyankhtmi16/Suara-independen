document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "hasilMasukanAboutSuaraIndependen";

    const form = document.getElementById("formAbout");
    if (form) {
        const namaInput = form.querySelector("[name='nama']");
        const kategoriSelect = form.querySelector("[name='kategori']");
        const pesanTextarea = form.querySelector("[name='pesan']");

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const nama = namaInput?.value.trim() || "";
            const kategori = kategoriSelect?.value.trim() || "";
            const pesan = pesanTextarea?.value.trim() || "";

            if (!nama) {
                alert("Nama lengkap wajib diisi.");
                namaInput?.focus();
                return;
            }

            if (!kategori) {
                alert("Silakan pilih kategori masukan terlebih dahulu.");
                kategoriSelect?.focus();
                return;
            }

            if (!pesan) {
                alert("Pesan atau harapan wajib diisi.");
                pesanTextarea?.focus();
                return;
            }

            try {
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ nama, kategori, pesan }));
            } catch (err) {
                console.warn("Gagal menyimpan data masukan ke sessionStorage.", err);
            }

            window.location.href = "about(hasil).html";
        });
    }

    const hasilContainer = document.getElementById("hasil-about");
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
            kosong.textContent = "Belum ada masukan yang dikirim dari halaman About.";
            hasilContainer.appendChild(kosong);
            return;
        }

        const kelasKategori = {
            "Konsep & Suasana": "kategori-konsep",
            "Saran Pengisi Acara": "kategori-lineup",
            "Fasilitas & Kenyamanan": "kategori-fasilitas"
        };

        const kartu = document.createElement("article");
        kartu.className = "kartu-hasil-about aktif-tampil";
        if (kelasKategori[data.kategori]) {
            kartu.classList.add(kelasKategori[data.kategori]);
        }

        kartu.innerHTML = `
            <div class="poin-item">
                <span class="poin-label">1. Pengirim</span>
                <strong>${data.nama}</strong>
            </div>
            <div class="poin-item">
                <span class="poin-label">2. Kategori Masukan</span>
                <span class="badge-kategori">${data.kategori}</span>
            </div>
            <div class="poin-item">
                <span class="poin-label">3. Pesan & Harapan</span>
                <p class="isi-pesan-about">${data.pesan}</p>
            </div>
        `;

        hasilContainer.appendChild(kartu);
    }
});