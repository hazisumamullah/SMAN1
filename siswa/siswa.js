// siswa.js - Portal Siswa SMAN 1 Sembalun (Data Riil TA 2025/2026)

// 1. Profil Siswa yang Sedang Login (Simulasi Sesi dengan Proteksi Pemulihan LocalStorage)
const profilSiswa = {
    nis: "X1-02",
    nama: localStorage.getItem('siswa_nama') || "Abdul Malik", 
    kelas: "X.1",
    email: "abdulmalik.x1@sman1sembalun.sch.id"
};

// 2. Riwayat Absensi Pribadi Siswa Ini
let riwayatAbsensiSiswa = [
    { "tanggal": "2026-07-01", "waktu": "07:10 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-02", "waktu": "07:13 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-03", "waktu": "07:22 WITA", "status": "Terlambat" },
    { "tanggal": "2026-07-06", "waktu": "07:08 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-07", "waktu": "-", "status": "Izin" },
    { "tanggal": "2026-07-08", "waktu": "07:18 WITA", "status": "Hadir" }
];

// Menjalankan inisialisasi data saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
    isiProfilSidebarSiswa();
    renderDashboardSiswa();
    renderRiwayatSiswa();
    initScanQR();
});

// Menjamin data permanen dipulihkan setelah window load penuh (Mencegah bug overwrite)
window.addEventListener("load", () => {
    isiProfilSidebarSiswa();
});

function isiProfilSidebarSiswa() {
    // Membaca ulang modifikasi terbaru dari localStorage 
    const namaTerbaru = localStorage.getItem('siswa_nama') || profilSiswa.nama;
    
    // Terapkan ke semua class penampung nama
    document.querySelectorAll(".nama-siswa-tampil").forEach(el => el.textContent = namaTerbaru);
    
    // Terapkan info kelas lengkap
    document.querySelectorAll(".kelas-siswa-tampil").forEach(el => {
        el.textContent = "NIS " + profilSiswa.nis + " - Kelas " + profilSiswa.kelas;
    });

    // Terapkan info kelas ringkas khusus halaman profil jika elemen tersedia
    const kelasSimple = document.querySelector(".kelas-siswa-tampil-simple");
    if (kelasSimple) {
        kelasSimple.textContent = "Kelas " + profilSiswa.kelas;
    }

    // Ambil data foto dari localStorage dan distribusikan ke avatar sidebar
    const savedAvatar = localStorage.getItem('siswa_avatar');
    const avatarSidebar = document.getElementById('avatar-sidebar');
    if (savedAvatar && avatarSidebar) {
        avatarSidebar.src = savedAvatar;
    }
}

function renderDashboardSiswa() {
    const statusHariIni = document.getElementById("status-hari-ini");
    const persentaseEl = document.getElementById("persentase-kehadiran");
    const tableRiwayat = document.getElementById("riwayat-singkat");

    const todayStr = new Date().toISOString().slice(0, 10);
    const absenHariIni = riwayatAbsensiSiswa.find(a => a.tanggal === todayStr);

    if (statusHariIni) {
        if (absenHariIni) {
            statusHariIni.innerHTML = badgeStatusSiswa(absenHariIni.status) + ` <span class="text-muted small ms-2">${absenHariIni.waktu}</span>`;
        } else {
            statusHariIni.innerHTML = `<span class="badge bg-secondary-subtle text-secondary rounded-pill px-3 py-1">Belum Absen</span>`;
        }
    }

    if (persentaseEl) {
        const totalHadir = riwayatAbsensiSiswa.filter(a => a.status === "Hadir" || a.status === "Terlambat").length;
        const persen = riwayatAbsensiSiswa.length ? Math.round((totalHadir / riwayatAbsensiSiswa.length) * 100) : 0;
        persentaseEl.textContent = persen + "%";
    }

    if (!tableRiwayat) return;
    tableRiwayat.innerHTML = riwayatAbsensiSiswa.slice(-5).reverse().map(log => `
        <tr>
            <td class="py-3">${log.tanggal}</td>
            <td class="py-3">${log.waktu}</td>
            <td class="py-3">${badgeStatusSiswa(log.status)}</td>
        </tr>
    `).join('');
}

function renderRiwayatSiswa() {
    const tabel = document.getElementById("tabel-riwayat-siswa");
    if (!tabel) return;
    tabel.innerHTML = riwayatAbsensiSiswa.slice().reverse().map(log => `
        <tr>
            <td class="py-3">${log.tanggal}</td>
            <td class="py-3">${log.waktu}</td>
            <td class="py-3">${badgeStatusSiswa(log.status)}</td>
        </tr>
    `).join('');
}

function badgeStatusSiswa(status) {
    const map = {
        "Hadir": "bg-success-subtle text-success",
        "Terlambat": "bg-warning-subtle text-warning",
        "Izin": "bg-info-subtle text-info",
        "Alpa": "bg-danger-subtle text-danger"
    };
    const cls = map[status] || "bg-secondary-subtle text-secondary";
    return `<span class="badge ${cls} rounded-pill px-3 py-1">${status}</span>`;
}

// ==========================
// Scan QR untuk Absen
// ==========================
function initScanQR() {
    const readerEl = document.getElementById("qr-reader");
    const btnMulai = document.getElementById("btn-mulai-scan");
    const hasilEl = document.getElementById("hasil-scan");
    if (!readerEl || typeof Html5Qrcode === "undefined") return;

    let html5QrCode;
    let sedangScan = false;

    btnMulai.addEventListener("click", () => {
        if (sedangScan) return;
        sedangScan = true;
        btnMulai.disabled = true;
        btnMulai.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> Membuka Kamera...`;

        html5QrCode = new Html5Qrcode("qr-reader");
        html5QrCode.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: { width: 220, height: 220 } },
            (decodedText) => {
                html5QrCode.stop().then(() => {
                    prosesHasilScan(decodedText);
                });
            },
            () => { /* frame tanpa QR terdeteksi, abaikan */ }
        ).catch((err) => {
            hasilEl.innerHTML = `<div class="alert alert-danger mb-0 small"><i class="bi bi-exclamation-triangle me-2"></i>Tidak dapat mengakses kamera: ${err}</div>`;
            resetTombolScan();
        });
    });

    function prosesHasilScan(token) {
        const valid = typeof token === "string" && token.startsWith("SMAN1SEMBALUN_");
        if (valid) {
            const now = new Date();
            const waktu = now.toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }) + " WITA";
            const tanggal = now.toISOString().slice(0, 10);

            const sudahAbsen = riwayatAbsensiSiswa.some(a => a.tanggal === tanggal);
            if (!sudahAbsen) {
                riwayatAbsensiSiswa.push({ tanggal, waktu, status: "Hadir" });
            }

            hasilEl.innerHTML = `
                <div class="alert alert-success mb-0">
                    <i class="bi bi-check-circle-fill me-2"></i>
                    Absen berhasil dicatat pada ${waktu}.
                </div>`;
            renderDashboardSiswa();
            renderRiwayatSiswa();
        } else {
            hasilEl.innerHTML = `
                <div class="alert alert-danger mb-0">
                    <i class="bi bi-x-circle-fill me-2"></i>
                    QR Code tidak valid atau bukan token absensi sekolah.
                </div>`;
        }
        resetTombolScan();
    }

    function resetTombolScan() {
        sedangScan = false;
        btnMulai.disabled = false;
        btnMulai.innerHTML = `<i class="bi bi-camera-fill me-2"></i>Mulai Scan QR`;
    }
}