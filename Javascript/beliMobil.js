document.addEventListener('DOMContentLoaded', function() {
    const Harga= document.getElementById('harga');
    const Tahun= document.getElementById('tahun');
    const premi= document.getElementById('premi');
    const checkoutButton = document.getElementById('checkout');

    function kalkulasiPremi(){ 
        const hargaValue = parseFloat(Harga.value)||0;
        const tahunValue = parseInt(Tahun.value)||0;
    
        if (hargaValue==0 || tahunValue==0 ||tahunValue.toString().length<4) {
            premi.textContent= "Rp 0";
            return;
        }

        const tahunSekarang = new Date().getFullYear();
        const umurMobil = tahunSekarang - tahunValue;
        let tarifDasar=0;

        if(umurMobil<=3){
            tarifDasar=0.025;
        } else if (umurMobil>3 && umurMobil<=5){
            if( hargaValue<200000000){
                tarifDasar=0.04;
            }
            else{
                tarifDasar = 0.03;
            }
        } else{
            tarifDasar = 0.05;
        }
        const ttlPremi= hargaValue*tarifDasar;

        premi.textContent=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',minimumFractionDigits:0}).format(ttlPremi);
    }
    // pake event listener untuk memanggil fungsi kalkulasi secara otomatis
    if(Harga) Harga.addEventListener('input',kalkulasiPremi);
    if(Tahun) Tahun.addEventListener('input',kalkulasiPremi);

    // Event listener untuk tombol checkout
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function(event) {
            event.preventDefault();

            const namaProduk = "Asuransi Mobil Comprehensive"; 
            const nilaiPremi = premi.textContent;

            if (nilaiPremi === 'Rp 0' || !nilaiPremi) {
                alert('Silakan lengkapi formulir untuk menghitung premi terlebih dahulu.');
                return;
            }

            const urlTujuan = `checkout.html?produk=${encodeURIComponent(namaProduk)}&premi=${encodeURIComponent(nilaiPremi)}`;
            window.location.href = urlTujuan;
        });
    }
});