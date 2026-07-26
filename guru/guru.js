// guru.js - Portal Guru SMAN 1 Sembalun (Data Riil TA 2025/2026)

// 1. Profil Guru yang Sedang Login (Simulasi Sesi dengan Proteksi Pemulihan LocalStorage)
const profilGuru = {
    nip: "198705152010012003",
    nama: localStorage.getItem('guru_nama') || "Sukirman, S.Pd.",
    mapel: "Matematika",
    kelasAmpu: ["XI.1", "XI.2"],
    email: "sukirman@sman1sembalun.sch.id"
};

// 2. Data Siswa Khusus Kelas yang Diampu Guru Ini
const siswaDiampu = [
    { "nis": "2080", "nama": "Adila Pawaza", "kelas": "XI.1" },
    { "nis": "2113", "nama": "Afizatul Aini", "kelas": "XI.1" },
    { "nis": "2114", "nama": "Afzal Wadi", "kelas": "XI.1" },
    { "nis": "2081", "nama": "Ahmad Loapan Sopian", "kelas": "XI.1" },
    { "nis": "2115", "nama": "Aria Budiarto", "kelas": "XI.1" },
    { "nis": "2111", "nama": "Ade Apriadi", "kelas": "XI.2" },
    { "nis": "2112", "nama": "Adnia", "kelas": "XI.2" },
    { "nis": "2082", "nama": "Ahmad Rian Safandi", "kelas": "XI.2" },
    { "nis": "2116", "nama": "Aini Fitriani", "kelas": "XI.2" },
    { "nis": "2117", "nama": "Baiq Melly Sukmawati", "kelas": "XI.2" }
];

// 3. Log Absensi Terkini di Kelas yang Diampu (Hari Ini)
const logAbsensiHariIni = [
    { "tanggal": "2026-07-13", "nis": "2080", "nama": "Adila Pawaza", "kelas": "XI.1", "waktu": "07:05 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-13", "nis": "2113", "nama": "Afizatul Aini", "kelas": "XI.1", "waktu": "07:12 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-13", "nis": "2114", "nama": "Afzal Wadi", "kelas": "XI.1", "waktu": "07:28 WITA", "status": "Terlambat" },
    { "tanggal": "2026-07-13", "nis": "2081", "nama": "Ahmad Loapan Sopian", "kelas": "XI.1", "waktu": "-", "status": "Izin" },
    { "tanggal": "2026-07-13", "nis": "2111", "nama": "Ade Apriadi", "kelas": "XI.2", "waktu": "07:02 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-13", "nis": "2112", "nama": "Adnia", "kelas": "XI.2", "waktu": "07:08 WITA", "status": "Hadir" },
    { "tanggal": "2026-07-13", "nis": "2082", "nama": "Ahmad Rian Safandi", "kelas": "XI.2", "waktu": "-", "status": "Alpa" }
];

// Menjalankan inisialisasi data saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
    isiProfilSidebarGuru();
    renderDashboardGuru();
    renderAbsensiKelasGuru();
    renderKelolaSiswaGuru();
    initProfilForm();
});

// Menjamin pemulihan nama & avatar setelah load penuh halaman
window.addEventListener("load", () => {
    isiProfilSidebarGuru();
});

function isiProfilSidebarGuru() {
    // Membaca modifikasi terbaru dari localStorage atau default
    const namaTerbaru = localStorage.getItem('guru_nama') || profilGuru.nama;
    
    // Sinkronkan ke semua penampung nama guru di sidebar dan teks sapaan header
    document.querySelectorAll(".nama-guru-tampil").forEach(el => el.textContent = namaTerbaru);
    
    // Tampilkan informasi NIP & Mapel di sidebar
    document.querySelectorAll(".info-guru-tampil").forEach(el => {
        el.textContent = "NIP. " + profilGuru.nip;
    });

    // Distribusikan foto profil ke avatar sidebar jika tersedia di localStorage
    const savedAvatar = localStorage.getItem('guru_avatar');
    const avatarSidebar = document.getElementById('avatar-sidebar');
    if (savedAvatar && avatarSidebar) {
        avatarSidebar.src = savedAvatar;
    }
}

function renderDashboardGuru() {
    const totalSiswaEl = document.getElementById("total-siswa-diampu");
    const kelasAmpuEl = document.getElementById("list-kelas-ampu");
    const tableSingkat = document.getElementById("riwayat-singkat-guru");

    if (totalSiswaEl) totalSiswaEl.textContent = siswaDiampu.length + " Siswa";
    if (kelasAmpuEl) kelasAmpuEl.textContent = profilGuru.kelasAmpu.join(" & ");

    if (!tableSingkat) return;
    tableSingkat.innerHTML = logAbsensiHariIni.slice(0, 5).map(log => `
        <tr>
            <td class="py-3 fw-semibold text-dark">${log.nama}</td>
            <td class="py-3">${log.kelas}</td>
            <td class="py-3">${log.waktu}</td>
            <td class="py-3">${badgeStatus(log.status)}</td>
        </tr>
    `).join('');
}

function renderAbsensiKelasGuru() {
    const tabel = document.getElementById("tabel-absensi-kelas");
    if (!tabel) return;

    tabel.innerHTML = logAbsensiHariIni.map(log => `
        <tr>
            <td class="py-3">${log.tanggal}</td>
            <td class="py-3 font-monospace">${log.nis}</td>
            <td class="py-3 fw-semibold text-dark">${log.nama}</td>
            <td class="py-3">${log.kelas}</td>
            <td class="py-3">${log.waktu}</td>
            <td class="py-3">${badgeStatus(log.status)}</td>
        </tr>
    `).join('');
}

function renderKelolaSiswaGuru() {
    const tabel = document.getElementById("tabel-siswa-guru");
    if (!tabel) return;

    tabel.innerHTML = siswaDiampu.map(siswa => `
        <tr>
            <td class="py-3 font-monospace">${siswa.nis}</td>
            <td class="py-3 fw-semibold text-dark">${siswa.nama}</td>
            <td class="py-3">${siswa.kelas}</td>
            <td class="py-3 text-center">
                <button class="btn btn-sm btn-outline-primary rounded-pill px-3"><i class="bi bi-eye me-1"></i> Detail</button>
            </td>
        </tr>
    `).join('');
}

function initProfilForm() {
    const form = document.getElementById("form-ganti-password-guru");
    if (!form) return;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Password berhasil diperbarui (simulasi, belum terhubung ke server).");
        form.reset();
    });
}

function badgeStatus(status) {
    const map = {
        "Hadir": "bg-success-subtle text-success",
        "Terlambat": "bg-warning-subtle text-warning",
        "Izin": "bg-info-subtle text-info",
        "Alpa": "bg-danger-subtle text-danger"
    };
    const cls = map[status] || "bg-secondary-subtle text-secondary";
    return `<span class="badge ${cls} rounded-pill px-3 py-1">${status}</span>`;
}