document.addEventListener('DOMContentLoaded', function() {
    const inputTglLahir = document.getElementById('tglLahir');
    const radioTanggungan=document.querySelectorAll('input[name="tanggungan"]');
    const premi = document.getElementById('premi');
    const checkoutButton = document.getElementById('checkout');

    function kalkulasiPremi(){
        if(!inputTglLahir.value){
            premi.textContent='Rp 0';
            return;
        }
        const t = parseInt(document.querySelector('input[name="tanggungan"]:checked').value);

        const tglLahir=new Date(inputTglLahir.value);
        const umurMs=Date.now()-tglLahir.getTime();
        const umurDate = new Date(umurMs);
        const u= Math.abs(umurDate.getUTCFullYear()-1970);
        let m=0;
        
        if(u<= 30){
            m=0.002;
        }else if(u>30 && u<=35){
            m = 0.004;
        }else{
            m=0.01;
        }
        const ttlPremi= m*t;
        premi.textContent=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',minimumFractionDigits:0}).format(ttlPremi);
    }
    // pake event listener untuk memanggil fungsi kalkulasi secara otomatis
    if (inputTglLahir) inputTglLahir.addEventListener('input', kalkulasiPremi);
    if (radioTanggungan) radioTanggungan.forEach(radio => radio.addEventListener('change', kalkulasiPremi));

    // Event listener untuk tombol checkout
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function(event) {
            event.preventDefault();

            const namaProduk = "Asuransi Jiwa Sejahtera"; 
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
