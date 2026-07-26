// ================================
// LOGIN SMAN 1 SEMBALUN
// login.js
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Pilihan Role
    // ==========================

    const roleBoxes = document.querySelectorAll(".role-box");

    roleBoxes.forEach(box => {

        box.addEventListener("click", function () {

            roleBoxes.forEach(item => item.classList.remove("active-role"));

            this.classList.add("active-role");

            const radio = this.querySelector("input");

            if (radio) {
                radio.checked = true;
            }

        });

    });



    // ==========================
    // Login Form
    // ==========================

    const form = document.getElementById("mainLoginForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();

        const password = document.getElementById("password").value.trim();

        const role = document.querySelector("input[name='userRole']:checked").value;


        // ==========================
        // Validasi
        // ==========================

        if (username === "" || password === "") {

            alert("Username dan Password harus diisi!");

            return;

        }


        // ==========================
        // ADMIN
        // Username : admin
        // Password : admin123
        // ==========================

        if (
            role === "admin" &&
            username === "admin" &&
            password === "admin123"
        ) {

            alert("Login Admin Berhasil");

            window.location.href = "admin/index.html";

            return;

        }



        // ==========================
        // GURU
        // Username : guru
        // Password : guru123
        // ==========================

        if (
            role === "guru" &&
            username === "guru" &&
            password === "guru123"
        ) {

            alert("Login Guru Berhasil");

            window.location.href = "guru/index.html";

            return;

        }



        // ==========================
        // SISWA
        // Username : siswa
        // Password : siswa123
        // ==========================

        if (
            role === "siswa" &&
            username === "siswa" &&
            password === "siswa123"
        ) {

            alert("Login Siswa Berhasil");

            window.location.href = "siswa/index.html";

            return;

        }



        // ==========================
        // Login Gagal
        // ==========================

        alert("Username, Password, atau Role salah!");

    });

});