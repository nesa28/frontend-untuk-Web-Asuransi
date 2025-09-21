document.getElementById('tombol').addEventListener('click', function() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Email dan Password harus diisi!');
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Format email tidak valid!');
        return;
    }

    // Ambil data user dari localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
        alert('Akun belum terdaftar!');
        return;
    }

    // Cocokkan email dan password
    if (email !== userData.email || password !== userData.password) {
        alert('Email atau password salah!');
        return;
    }
    alert('Login berhasil!');
});