document.addEventListener('DOMContentLoaded', function() {
    const inputTglLahir = document.getElementById('tglLahir');
    const radioMerokok=document.querySelectorAll('input[name="merokok"]');
    const radioHipertensi=document.querySelectorAll('input[name="hipertensi"]');
    const radioDiabetes=document.querySelectorAll('input[name="diabetes"]');
    const premi = document.getElementById('premi');
    const checkoutButton = document.getElementById('checkout');

    function kalkulasiPremi(){
        const tglLahir=new Date(inputTglLahir.value);

        if(!inputTglLahir.value){
            premi.textContent='Rp 0';
            return;
        }
        const k1 = parseInt(document.querySelector('input[name="merokok"]:checked').value);
        const k2 = parseInt(document.querySelector('input[name="hipertensi"]:checked').value);
        const k3 = parseInt(document.querySelector('input[name="diabetes"]:checked').value);
    
        const P = 2000000;
        const umurMs=Date.now()-tglLahir.getTime();
        const umurDate = new Date(umurMs);
        const u= Math.abs(umurDate.getUTCFullYear()-1970);
        let m=0;
        
        if(u<= 20){
            m=0.1;
        }else if(u>20 && u<=35){
            m = 0.2;
        }else if(u>35 && u<=50){
            m=0.25;
        }else{
            m=0.4;
        }
        const ttlPremi= P+(m*P)+(k1*0.5*P)+(k2*0.4*P)+(k3*0.5*P);
        premi.textContent=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',minimumFractionDigits:0}).format(ttlPremi);
    
    }
    // pake event listener untuk memanggil fungsi kalkulasi secara otomatis
    if (inputTglLahir) inputTglLahir.addEventListener('input',kalkulasiPremi);
    if(radioMerokok) radioMerokok.forEach(radio=>radio.addEventListener('change',kalkulasiPremi));
    if(radioHipertensi) radioHipertensi.forEach(radio=>radio.addEventListener('change',kalkulasiPremi));
    if(radioDiabetes) radioDiabetes.forEach(radio=>radio.addEventListener('change',kalkulasiPremi));

    // Event listener untuk tombol checkout
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function(event) {
            event.preventDefault();

            const namaProduk = "Asuransi Kesehatan Platinum"; 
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
