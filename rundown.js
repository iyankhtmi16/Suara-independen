const buttons = document.querySelectorAll(".filter-btn[data-sesi]");
const cards = document.querySelectorAll(".schedule-card");
const statusFilter = document.getElementById("statusFilter");
const judulRundown = document.getElementById("judulRundown");
const btnUbahJudul = document.getElementById("btnUbahJudul");

let modeOpenGate = false;

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const sesi = btn.dataset.sesi;
        let jumlahTampil = 0;

        buttons.forEach(function (b) {
            b.classList.remove("aktif");
        });
        btn.classList.add("aktif");

        cards.forEach(function (card) {
            if (sesi === "Semua" || card.dataset.sesi === sesi) {
                card.style.display = "block";
                jumlahTampil++;
            } else {
                card.style.display = "none";
            }
        });

        if (sesi === "Semua") {
            statusFilter.textContent = "Menampilkan semua jadwal penampilan (" + jumlahTampil + " sesi).";
            perbaruiRingkasanArray("Semua");
        } else {
            statusFilter.textContent = "Menampilkan jadwal sesi " + sesi + " (" + jumlahTampil + " sesi).";
            perbaruiRingkasanArray(sesi);
        }
    });
});

if (btnUbahJudul && judulRundown) {
    btnUbahJudul.addEventListener("click", function () {
        if (modeOpenGate) {
            judulRundown.textContent = "Rundown Open Air Stage";
            btnUbahJudul.textContent = "Tampilkan Info Open Gate";
            modeOpenGate = false;
        } else {
            judulRundown.textContent = "Open Gate 15.30 WITA • UIN Mataram";
            btnUbahJudul.textContent = "Kembalikan Judul Rundown";
            modeOpenGate = true;
        }
    });
}

const ringkasanArrayRundown = document.getElementById("ringkasanArrayRundown");
const daftarPenampil = ["Kolektif Kampus & Soloist Indie", "Indie Folk", "Indie Pop", "Alternative Rock"];

function perbaruiRingkasanArray(sesiTerpilih) {
    if (!ringkasanArrayRundown) return;
    const daftarSesuai = [];
    cards.forEach(function (card, idx) {
        if (sesiTerpilih === "Semua" || card.dataset.sesi === sesiTerpilih) {
            daftarSesuai.push(daftarPenampil[idx] || card.querySelector("h3").textContent);
        }
    });
    ringkasanArrayRundown.textContent = "Lineup aktif (" + daftarSesuai.length + "): " + daftarSesuai.join(" • ");
}

perbaruiRingkasanArray("Semua");
