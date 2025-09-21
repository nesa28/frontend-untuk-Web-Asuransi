document.getElementById('tombol').addEventListener('click', function() {
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('kataSandi').value.trim();
    const confpassword = document.getElementById('confkataSandi').value.trim();
    
    const nohp = document.getElementById('nohp').value.trim();  
    

    if (!email || !password || !confpassword || !nama || !nohp) {
        alert('Semua kolom harus diisi!');
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Format email tidak valid!');
        return;
    }

    if (password.length < 8) {
        alert('Kata sandi minimal 8 karakter!');
        return;
    }

    if (password !== confpassword) {
        alert('Kata sandi dan konfirmasi kata sandi tidak sesuai!');
        return;
    }                               
    if (nama.length < 3 || nama.length > 32) {
        alert('Nama lengkap terdiri dari 3 hingga 32 karakter!');
        return;
    }
    if (!/^08\d{8,13}$/.test(nohp)) {
        alert('Nomor handphone harus diawali 08 dan terdiri dari 10 hingga 15 digit angka!');
        return;
    }

    // Simpan data ke localStorage
    const userData = {
        email,
        password, 
        nama,
        nohp
    };
    localStorage.setItem('user', JSON.stringify(userData));

    alert('Pendaftaran berhasil!');
});