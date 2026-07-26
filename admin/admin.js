// admin.js - SMAN 1 Sembalun (Data Riil TA 2025/2026)

// 1. Database Riil Siswa (Menggunakan 'let' agar elemen bisa dihapus/ditambah)
let masterSiswa = [
    { "nis": "2080", "nama": "Adila Pawaza", "kelas": "XI.1" },
    { "nis": "2113", "nama": "Afizatul Aini", "kelas": "XI.1" },
    { "nis": "2114", "nama": "Afzal Wadi", "kelas": "XI.1" },
    { "nis": "2081", "nama": "Ahmad Loapan Sopian", "kelas": "XI.1" },
    { "nis": "2115", "nama": "Aria Budiarto", "kelas": "XI.1" },
    { "nis": "2111", "nama": "Ade Apriadi", "kelas": "XI.2" },
    { "nis": "2112", "nama": "Adnia", "kelas": "XI.2" },
    { "nis": "2082", "nama": "Aozia Zipiana", "kelas": "XI.2" },
    { "nis": "2145", "nama": "Atmina Zilafani", "kelas": "XI.2" },
    { "nis": "X1-02", "nama": "Abdul Malik", "kelas": "X.1" },
    { "nis": "3011", "nama": "M. Hamzan Wadi", "kelas": "XII.1" },
    { "nis": "3012", "nama": "Muhammad Al Gifari", "kelas": "XII.2" }
];

// Database Guru
let masterGuru = [
    { "nip": "198204112009011002", "nama": "Drs. H. Maemun, M.Pd.", "mapel": "Bahasa Indonesia" },
    { "nip": "198506152011012003", "nama": "Siti Nurjanah, S.Pd.", "mapel": "Matematika" }
];

// 2. Simulasi Log Absensi Berjalan Hari Ini
let dataAbsensiHarian = [
    { "tanggal": "2026-07-08", "waktu": "07:12 WITA", "nis": "2080", "nama": "Adila Pawaza", "kelas": "XI.1", "status": "Hadir" },
    { "tanggal": "2026-07-08", "waktu": "07:14 WITA", "nis": "2114", "nama": "Afzal Wadi", "kelas": "XI.1", "status": "Hadir" },
    { "tanggal": "2026-07-08", "waktu": "07:15 WITA", "nis": "2111", "nama": "Ade Apriadi", "kelas": "XI.2", "status": "Hadir" },
    { "tanggal": "2026-07-08", "waktu": "07:18 WITA", "nis": "X1-02", "nama": "Abdul Malik", "kelas": "X.1", "status": "Hadir" },
    { "tanggal": "2026-07-08", "waktu": "07:28 WITA", "nis": "2082", "nama": "Aozia Zipiana", "kelas": "XI.2", "status": "Terlambat" },
    { "tanggal": "2026-07-08", "waktu": "07:35 WITA", "nis": "3011", "nama": "M. Hamzan Wadi", "kelas": "XII.1", "status": "Terlambat" }
];

document.addEventListener("DOMContentLoaded", () => {
    renderDashboard();
    renderKelolaSiswa();
    renderKelolaGuru();
    renderMonitoring();
    renderDataAbsensiRekap();
    initQRCodeGenerator();
    initPengaturanProfil(); // Memanggil inisialisasi pengaturan profil
});

function renderDashboard() {
    const tableLogs = document.getElementById("recent-logs");
    if (!tableLogs) return;

    tableLogs.innerHTML = dataAbsensiHarian.slice(-4).map(log => `
        <tr>
            <td class="py-3 fw-semibold text-dark">${log.nama}</td>
            <td class="py-3">${log.kelas}</td>
            <td class="py-3">
                <span class="badge ${log.status === 'Hadir' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'} rounded-pill px-3 py-1">
                    ${log.status}
                </span>
            </td>
            <td class="py-3 text-muted">${log.waktu}</td>
        </tr>
    `).join('');
}

function renderKelolaSiswa() {
    const tableSiswa = document.getElementById("tabel-siswa");
    if (!tableSiswa) return;

    tableSiswa.innerHTML = masterSiswa.map((siswa, index) => `
        <tr>
            <td class="py-3 font-monospace">${siswa.nis}</td>
            <td class="py-3 fw-semibold text-dark">${siswa.nama}</td>
            <td class="py-3">${siswa.kelas}</td>
            <td class="py-3 text-center">
                <button class="btn btn-sm btn-link text-primary me-2 p-0 fw-semibold text-decoration-none" onclick="bukaModalEditSiswa(${index})">
                    <i class="bi bi-pencil me-1"></i> Edit
                </button>
                <button class="btn btn-sm btn-link text-danger p-0 fw-semibold text-decoration-none" onclick="hapusSiswa(${index})">
                    <i class="bi bi-trash me-1"></i> Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

function bukaModalEditSiswa(index) {
    const siswa = masterSiswa[index];
    document.getElementById("edit-index-siswa").value = index;
    document.getElementById("edit-nis").value = siswa.nis;
    document.getElementById("edit-nama").value = siswa.nama;
    document.getElementById("edit-kelas").value = siswa.kelas;
    
    const modal = new bootstrap.Modal(document.getElementById('modalEditSiswa'));
    modal.show();
}

const formEditSiswa = document.getElementById("form-edit-siswa");
if(formEditSiswa) {
    formEditSiswa.addEventListener("submit", function(e) {
        e.preventDefault();
        const index = document.getElementById("edit-index-siswa").value;
        masterSiswa[index].nis = document.getElementById("edit-nis").value.trim();
        masterSiswa[index].nama = document.getElementById("edit-nama").value.trim();
        masterSiswa[index].kelas = document.getElementById("edit-kelas").value.trim();
        renderKelolaSiswa();
        bootstrap.Modal.getInstance(document.getElementById('modalEditSiswa')).hide();
    });
}

function hapusSiswa(index) {
    if (confirm(`Apakah Anda yakin ingin menghapus siswa "${masterSiswa[index].nama}"?`)) {
        masterSiswa.splice(index, 1);
        renderKelolaSiswa();
    }
}

function renderKelolaGuru() {
    const tableGuru = document.getElementById("tabel-guru");
    if (!tableGuru) return;

    tableGuru.innerHTML = masterGuru.map((guru, index) => `
        <tr>
            <td class="py-3 font-monospace text-muted">${guru.nip}</td>
            <td class="py-3 fw-semibold text-dark">${guru.nama}</td>
            <td class="py-3">${guru.mapel}</td>
            <td class="py-3 text-center">
                <button class="btn btn-sm btn-link text-primary me-2 p-0 fw-semibold text-decoration-none" onclick="bukaModalEditGuru(${index})">
                    <i class="bi bi-pencil me-1"></i> Edit
                </button>
                <button class="btn btn-sm btn-link text-danger p-0 fw-semibold text-decoration-none" onclick="hapusGuru(${index})">
                    <i class="bi bi-trash me-1"></i> Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

function bukaModalEditGuru(index) {
    const guru = masterGuru[index];
    document.getElementById("edit-index-guru").value = index;
    document.getElementById("edit-nip").value = guru.nip;
    document.getElementById("edit-nama-guru").value = guru.nama;
    document.getElementById("edit-mapel").value = guru.mapel;
    
    const modal = new bootstrap.Modal(document.getElementById('modalEditGuru'));
    modal.show();
}

const formEditGuru = document.getElementById("form-edit-guru");
if(formEditGuru) {
    formEditGuru.addEventListener("submit", function(e) {
        e.preventDefault();
        const index = document.getElementById("edit-index-guru").value;
        masterGuru[index].nip = document.getElementById("edit-nip").value.trim();
        masterGuru[index].nama = document.getElementById("edit-nama-guru").value.trim();
        masterGuru[index].mapel = document.getElementById("edit-mapel").value.trim();
        renderKelolaGuru();
        bootstrap.Modal.getInstance(document.getElementById('modalEditGuru')).hide();
    });
}

function hapusGuru(index) {
    if (confirm(`Apakah Anda yakin ingin menghapus guru "${masterGuru[index].nama}"?`)) {
        masterGuru.splice(index, 1);
        renderKelolaGuru();
    }
}

function renderDataAbsensiRekap() {
    const tableRekap = document.getElementById("tabel-absensi-rekap");
    if (!tableRekap) return;

    tableRekap.innerHTML = dataAbsensiHarian.map(log => `
        <tr>
            <td class="py-3">${log.tanggal}</td>
            <td class="font-monospace">${log.nis}</td>
            <td class="fw-semibold text-dark">${log.nama}</td>
            <td>${log.kelas}</td>
            <td>${log.waktu}</td>
            <td>
                <span class="badge ${log.status === 'Hadir' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'} rounded-pill px-3 py-1">
                    ${log.status}
                </span>
            </td>
        </tr>
    `).join('');
}

function renderMonitoring() {
    const tabelMonitoring = document.getElementById("tabel-monitoring");
    if (!tabelMonitoring) return;

    tabelMonitoring.innerHTML = dataAbsensiHarian.map(log => `
        <tr>
            <td class="py-3 text-muted font-monospace"><i class="bi bi-clock me-1"></i>${log.waktu}</td>
            <td class="py-3">${log.nis}</td>
            <td class="py-3 fw-semibold text-dark">${log.nama}</td>
            <td class="py-3">${log.kelas}</td>
            <td class="py-3">
                <span class="badge ${log.status === 'Hadir' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'} rounded-pill px-3 py-1">
                    ${log.status}
                </span>
            </td>
        </tr>
    `).join('');
}

function initQRCodeGenerator() {
    const btnGenerate = document.getElementById("btn-generate");
    const qrContainer = document.getElementById("qrcode");
    const qrStatus = document.getElementById("qr-status");

    if (!btnGenerate || !qrContainer) return;

    btnGenerate.addEventListener("click", () => {
        qrContainer.innerHTML = "";
        const tokenAbsen = "SMAN1SEMBALUN_" + new Date().getTime(); 
        
        new QRCode(qrContainer, {
            text: tokenAbsen,
            width: 200,
            height: 200,
            colorDark : "#212529",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });

        qrStatus.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i> QR Code Aktif: <strong class="font-monospace">${tokenAbsen}</strong>`;
        qrStatus.className = "small text-success fw-semibold mt-3 mb-0";
    });
}

function initPengaturanProfil() {
    // 1. Ambil data dari localStorage
    const savedNama = localStorage.getItem("admin_nama") || "Administrator";
    const savedFoto = localStorage.getItem("admin_foto") || "https://via.placeholder.com/150";
    const savedEmail = localStorage.getItem("admin_email") || "admin@sman1sembalun.sch.id";

    // 2. Deklarasikan elemen Sidebar (PENTING: Harus ada di setiap halaman)
    const sidebarNama = document.getElementById("sidebar-nama-admin");
    const sidebarAvatar = document.getElementById("sidebar-avatar");
    const sidebarEmail = document.getElementById("sidebar-email-admin");

    // 3. Terapkan data ke Sidebar saat halaman dimuat
    if (sidebarNama) sidebarNama.innerText = savedNama;
    if (sidebarAvatar) sidebarAvatar.src = savedFoto;
    if (sidebarEmail) sidebarEmail.innerText = savedEmail;

    // 4. Deklarasikan elemen Form
    const formProfil = document.getElementById("form-pengaturan");
    const previewAvatar = document.getElementById("preview-avatar");
    const inputNama = document.getElementById("input-nama");
    const inputFoto = document.getElementById("input-foto");
    const inputEmail = document.getElementById("input-email");

    if (formProfil) {
        inputNama.value = savedNama;
        inputEmail.value = savedEmail;
        if (previewAvatar) previewAvatar.src = savedFoto;

        // Handler perubahan foto
        inputFoto.addEventListener("change", function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = new Image();
                    img.src = e.target.result;
                    img.onload = function() {
                        const canvas = document.createElement("canvas");
                        const ctx = canvas.getContext("2d");
                        const MAX_SIZE = 150;
                        let width = img.width;
                        let height = img.height;

                        if (width > height) {
                            height *= MAX_SIZE / width;
                            width = MAX_SIZE;
                        } else {
                            width *= MAX_SIZE / height;
                            height = MAX_SIZE;
                        }
                        
                        canvas.width = width;
                        canvas.height = height;
                        ctx.drawImage(img, 0, 0, width, height);
                        
                        const dataURL = canvas.toDataURL("image/jpeg", 0.7);
                        if (previewAvatar) previewAvatar.src = dataURL;
                    };
                };
                reader.readAsDataURL(file);
            }
        });

        // Handler Submit
        formProfil.addEventListener("submit", function(e) {
            e.preventDefault();
            const namaBaru = inputNama.value.trim();
            const emailBaru = inputEmail.value.trim();
            const fotoBaruSrc = previewAvatar ? previewAvatar.src : savedFoto;

            try {
                localStorage.setItem("admin_nama", namaBaru);
                localStorage.setItem("admin_email", emailBaru);
                localStorage.setItem("admin_foto", fotoBaruSrc);

                // Update UI Sidebar
                if (sidebarNama) sidebarNama.innerText = namaBaru;
                if (sidebarEmail) sidebarEmail.innerText = emailBaru;
                if (sidebarAvatar) sidebarAvatar.src = fotoBaruSrc;

                alert("Profil berhasil disimpan!");
            } catch (err) {
                alert("Gagal menyimpan: Kapasitas penyimpanan penuh.");
                console.error(err);
            }
        });
    }
}