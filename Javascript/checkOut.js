window.addEventListener('DOMContentLoaded', function() {
    // objek untuk membaca parameter dari URL saat ini
    const params = new URLSearchParams(window.location.search);
    // Ambil nilai dari parameter 'produk' dan 'premi'
    const namaProduk = params.get('produk');
    const nilaiPremi = params.get('premi');

    // Menentukan jenis asuransi berdasarkan nama produk
    let jenisAsuransi = 'Asuransi Umum'; // Default
    if (namaProduk.includes('Jiwa')) {
        jenisAsuransi = 'Asuransi Jiwa';
    } else if (namaProduk.includes('Kesehatan')) {
        jenisAsuransi = 'Asuransi Kesehatan';
    } else if (namaProduk.includes('Mobil')) {
        jenisAsuransi = 'Asuransi Mobil';
    }

    // Pilih elemen HTML tempat data akan ditampilkan
    const elemenProduk = document.getElementById('infoProduk');
    const elemenPremi = document.getElementById('infoPremi');

    if (namaProduk) {
        elemenProduk.textContent = namaProduk;
    } else {
        elemenProduk.textContent = 'Produk tidak terpilih';
    }

    if (nilaiPremi) {
        elemenPremi.textContent = nilaiPremi;
    } else {
        elemenPremi.textContent = 'Rp 0';
    }

    const pembayaranBtn = document.querySelector('a[href="histori.html"] button');

    if (pembayaranBtn) {
        pembayaranBtn.addEventListener('click', function(event) {

            // Asumsikan pembayaran berhasil
            const statusPembayaran = "Lunas";
            const tanggalPembelian = new Date().toLocaleDateString('id-ID');

            // Buat objek transaksi baru
            const transaksiBaru = {
                produk: namaProduk,
                jenis: jenisAsuransi,
                harga: nilaiPremi,
                tanggal: tanggalPembelian,
                status: statusPembayaran
            };

            // Ambil data transaksi yang sudah ada dari Local Storage
            const transaksiJSON = localStorage.getItem('riwayatTransaksi');
            let riwayatTransaksi = [];
            if (transaksiJSON) {
                riwayatTransaksi = JSON.parse(transaksiJSON);
            }

            // Tambahkan transaksi baru ke riwayat
            riwayatTransaksi.push(transaksiBaru);

            // Simpan kembali data yang diperbarui ke Local Storage
            localStorage.setItem('riwayatTransaksi', JSON.stringify(riwayatTransaksi));
        });
    }

});