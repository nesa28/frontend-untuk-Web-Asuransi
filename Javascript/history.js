document.addEventListener('DOMContentLoaded', function() {
    const daftarTransaksiDiv = document.getElementById('daftarTransaksi');
    
    // Ambil data dari Local Storage
    const transaksiJSON = localStorage.getItem('riwayatTransaksi');
    
    if (transaksiJSON) {
        const riwayatTransaksi = JSON.parse(transaksiJSON);

         // Periksa apakah array tidak kosong
        if (riwayatTransaksi && Array.isArray(riwayatTransaksi) && riwayatTransaksi.length > 0) {
            // Loop melalui setiap transaksi dan buat elemen HTML
            riwayatTransaksi.forEach(transaksi => {
                const transaksiElement = document.createElement('div');
                transaksiElement.classList.add('transaksi-item');
                transaksiElement.innerHTML = `
                    <h3>${transaksi.produk}</h3>
                    <p>Jenis: ${transaksi.jenis}</p>
                    <p>Tanggal Pembelian: ${transaksi.tanggal}</p>
                    <p>Harga: ${transaksi.harga}</p>
                    <p>Status: <span class="${transaksi.status.toLowerCase()}">${transaksi.status}</span></p>
                `;
                daftarTransaksiDiv.appendChild(transaksiElement);
            });
        } else {
            // Tampilkan pesan jika array kosong
            daftarTransaksiDiv.textContent = 'Belum ada riwayat pembelian.';
        }
    } else {
        // Tampilkan pesan jika tidak ada data di Local Storage
        daftarTransaksiDiv.textContent = 'Belum ada riwayat pembelian.';
    }
});