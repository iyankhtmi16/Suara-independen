const STORAGE_KEY_FORM = "hasilPendaftaranSuaraIndependen";
const MAX_SIZE_BYTES_FORM = 5 * 1024 * 1024; // 5 MB

const formPendaftaran = document.getElementById("formPendaftaran");
const pesanErrorForm = document.getElementById("pesanErrorDaftar");

function bacaFileSebagaiDataUrl(file) {
    return new Promise(function (resolve) {
        if (!file || !file.type || !file.type.startsWith("image/")) {
            resolve("");
            return;
        }
        const reader = new FileReader();
        reader.onload = function () {
            resolve(String(reader.result || ""));
        };
        reader.onerror = function () {
            resolve("");
        };
        reader.readAsDataURL(file);
    });
}

if (formPendaftaran) {
    const namaFormInput = document.getElementById("namaDaftar");
    const kontakFormInput = document.getElementById("kontakDaftar");
    const sesiFormSelect = document.getElementById("sesiDaftar");
    const jumlahTiketInput = document.getElementById("jumlahTiketDaftar");
    const identitasFormInput = document.getElementById("identitasDaftar");
    const catatanFormTextarea = document.getElementById("catatanDaftar");

    formPendaftaran.addEventListener("submit", async function (event) {
        event.preventDefault();
        pesanErrorForm.textContent = "";

        const nama = namaFormInput.value.trim();
        const kontak = kontakFormInput.value.trim();
        const sesi = sesiFormSelect ? sesiFormSelect.value.trim() : "";
        const jumlahRaw = jumlahTiketInput ? Number(jumlahTiketInput.value) : 0;
        const jumlah = Number.isInteger(jumlahRaw) && jumlahRaw > 0 ? jumlahRaw : 0;
        const fileIdentitas = identitasFormInput.files[0] || null;
        const catatan = catatanFormTextarea.value.trim();

        if (!nama || !kontak || !sesi || !catatan) {
            pesanErrorForm.textContent = "Semua kolom bertanda (*) wajib diisi!";
            return;
        }

        if (jumlah <= 0) {
            pesanErrorForm.textContent = "Jumlah tiket minimal 1!";
            jumlahTiketInput.focus();
            return;
        }

        if (!fileIdentitas) {
            pesanErrorForm.textContent = "Silakan lampirkan KTM atau KTP terlebih dahulu!";
            identitasFormInput.focus();
            return;
        }

        if (fileIdentitas.size > MAX_SIZE_BYTES_FORM) {
            pesanErrorForm.textContent = "Ukuran file identitas maksimal 5 MB!";
            identitasFormInput.focus();
            return;
        }

        const infoIdentitas = fileIdentitas.name + " (" + (fileIdentitas.size / 1024).toFixed(1) + " KB)";
        const previewIdentitasUrl = await bacaFileSebagaiDataUrl(fileIdentitas);

        const dataForm = {
            nama: nama,
            kontak: kontak,
            sesi: sesi,
            jumlahTiket: jumlah,
            identitas: infoIdentitas,
            previewUrl: previewIdentitasUrl,
            catatan: catatan
        };

        localStorage.setItem(STORAGE_KEY_FORM, JSON.stringify(dataForm));
        window.location.href = "hasil.html";
    });
}

const hasilFormContainer = document.getElementById("hasil-pendaftaran");

function buatPoinItemForm(labelTeks, isiNode) {
    const div = document.createElement("div");
    div.className = "poin-item";

    const label = document.createElement("span");
    label.className = "poin-label";
    label.textContent = labelTeks;

    div.appendChild(label);
    div.appendChild(isiNode);
    return div;
}

if (hasilFormContainer) {
    let dataFormHasil = null;
    try {
        const rawForm = localStorage.getItem(STORAGE_KEY_FORM);
        dataFormHasil = rawForm ? JSON.parse(rawForm) : null;
    } catch (e) {
        dataFormHasil = null;
    }

    hasilFormContainer.textContent = "";

    if (dataFormHasil === null) {
        const kosongForm = document.createElement("p");
        kosongForm.className = "hasil-kosong-teks";
        kosongForm.textContent = "Belum ada data pendaftaran. Silakan isi formulir terlebih dahulu.";
        hasilFormContainer.appendChild(kosongForm);
    } else {
        const kartuForm = document.createElement("article");
        kartuForm.className = "kartu-hasil";

        const pesertaEl = document.createElement("strong");
        pesertaEl.textContent = dataFormHasil.nama + " (" + dataFormHasil.kontak + ")";
        kartuForm.appendChild(buatPoinItemForm("1. Pendaftar", pesertaEl));

        const badgeEl = document.createElement("span");
        badgeEl.className = "badge-info";
        const jmlTampil = dataFormHasil.jumlahTiket ? dataFormHasil.jumlahTiket + " tiket" : "0 tiket";
        badgeEl.textContent = dataFormHasil.sesi + " • " + jmlTampil;
        kartuForm.appendChild(buatPoinItemForm("2. Sesi & Jumlah Tiket", badgeEl));

        const wadahCatatan = document.createElement("div");
        const pCatatan = document.createElement("p");
        pCatatan.className = "isi-hasil";
        pCatatan.textContent = dataFormHasil.catatan || "-";

        const pLampiran = document.createElement("p");
        pLampiran.className = "isi-hasil";
        pLampiran.style.marginTop = "8px";
        pLampiran.textContent = "Lampiran Identitas: " + (dataFormHasil.identitas || "-");

        wadahCatatan.appendChild(pCatatan);
        wadahCatatan.appendChild(pLampiran);

        if (dataFormHasil.previewUrl) {
            const imgIdentitas = document.createElement("img");
            imgIdentitas.src = dataFormHasil.previewUrl;
            imgIdentitas.alt = "Lampiran Identitas";
            imgIdentitas.className = "preview-identitas-img";
            wadahCatatan.appendChild(imgIdentitas);
        }

        kartuForm.appendChild(buatPoinItemForm("3. Catatan & Lampiran Identitas", wadahCatatan));
        hasilFormContainer.appendChild(kartuForm);
    }
}
