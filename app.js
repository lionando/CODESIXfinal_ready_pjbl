//   konversi ke rupiah 
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(number);
};
  


document.addEventListener('alpine:init', () => {
   Alpine.data('product', () => ({
    
    modalOpen: false,
    selectedItem: null,

    items: [
        {
            id: 1,
            name: 'CODESIX - Fit Black Protocol',
            img: 'new_1.jpeg',
            price: 125000,
            description: 'BLACK PROTOCOL hadir dengan warna hitam premium yang memberikan kesan bold, clean, dan timeless. Menggunakan bahan 100% Cotton Combed 24s dengan gramasi 200 GSM++, kaos ini terasa tebal, jatuh rapi, namun tetap nyaman dipakai sehari-hari. Cutting fitted mengikuti bentuk badan tanpa terasa sempit, dengan tekstur kain yang lembut, adem, dan terasa premium di kulit. Cocok untuk style casual maupun streetwear minimalis.'
        },
        {
            id: 2,
            name: 'CODESIX - Fit White Signal',
            img: 'new_2.jpeg',
            price: 125000,
            description: 'WHITE SIGNAL membawa nuansa putih bersih dengan tampilan minimalis dan modern. Dibuat dari 100% Cotton Combed 24s premium dengan gramasi 200 GSM++, kaos ini nyaman, tidak mudah menerawang, dan tetap adem digunakan. Potongan fitted membuat look lebih rapi dan stylish, cocok dipadukan dengan berbagai outfit harian.'
        },
        {
            id: 3,
            name: 'CODESIX - Fit Beige System',
            img: 'new_3.jpg',
            price: 125000,
            description: 'BEIGE SYSTEM hadir dengan warna cream/beige yang memberi kesan calm, aesthetic, dan elegan. Menggunakan bahan 100% Cotton Combed 24s dengan gramasi 200 GSM++, kaos ini memiliki tekstur lembut, tebal, dan jatuh rapi saat dipakai. Cutting fitted membuat tampilan lebih clean tanpa mengurangi kenyamanan untuk aktivitas sehari-hari.'
        },
        {
            id: 4,
            name: 'CODESIX - Fit Brown Sequence',
            img: 'new_4.jpg',
            price: 125000,
            description: 'BROWN SEQUENCE menawarkan warna coklat earthy dengan nuansa warm dan classy. Dibuat dari bahan 100% Cotton Combed 24s premium dengan gramasi 200 GSM++, kaos ini nyaman, adem, dan terasa premium di kulit. Potongan fitted memberikan tampilan lebih proporsional dan cocok untuk outfit casual maupun vintage modern.'
        }
    ],

    openModalById(id){
        const item = this.items.find(i => i.id === id);

        this.selectedItem = item;
        this.modalOpen = true;

        this.$nextTick(() => {
            feather.replace();
        });
    },

    closeModal(){
        this.modalOpen = false;
    }

}));

        Alpine.store('bag',{
        items: [],
        total: 0,
        quantity: 0,
        discount: 0,
        activeVoucher: '',

        add(newItem) {

            const bagItem = this.items.find(
                (item) => item.id === newItem.id && item.size === newItem.selectedSize
            );

            if(!bagItem) {
                this.items.push({
                    ...newItem,
                    size: newItem.selectedSize,
                    quantity: 1,
                    total: newItem.price
                });

                this.quantity++;
                this.total += newItem.price;

            } else {

                // maksimal 4 pcs per item
                if(bagItem.quantity >= 10){
                    alert('Maksimal pembelian 10 pcs untuk produk yang sama');
                    return;
                }

                this.items = this.items.map((item) => {

                    if(item.id !== newItem.id || item.size !== newItem.selectedSize) {
                        return item;

                    } else {

                        item.quantity++;
                        item.total = item.price * item.quantity;

                        this.quantity++;
                        this.total += item.price;

                        return item;
                    }
                });
            }

            // hitung ulang diskon
            this.applyVoucher(this.activeVoucher);
        },

        remove(id, size) {

            const bagItem = this.items.find(
                (item) => item.id === id && item.size === size
            );

            if (bagItem.quantity > 1) {

                this.items = this.items.map((item) => {

                    if (item.id !== id || item.size !== size) {
                        return item;

                    } else {

                        item.quantity--;
                        item.total = item.price * item.quantity;

                        this.quantity--;
                        this.total -= item.price;

                        return item;
                    }
                });

            } else {

                this.items = this.items.filter(
                    (item) => item.id !== id || item.size !== size
                );

                this.quantity--;
                this.total -= bagItem.price;
            }

            // hitung ulang diskon
            this.applyVoucher(this.activeVoucher);
        },

        applyVoucher(code) {

            this.activeVoucher = code;

            const validVouchers = [
                'TQC626',
                'CDXSPCL',
                'NDG1',
                'DLR1',
                'CDX006'
            ];

            if(validVouchers.includes(code)) {

                // maksimal diskon untuk 4 produk
                const maxDiscountItems = Math.min(this.quantity, 4);

                // harga per item
                const itemPrice = 125000;

                // hitung subtotal yang dapat diskon
                const subtotalDiscount = maxDiscountItems * itemPrice;

                this.discount = subtotalDiscount * 0.05;

            } else {

                this.discount = 0;
            }
        },
    });
});

// form validation 
const checkoutButton = document.querySelector('.checkout-button');
checkoutButton.disabled = true;

const form = document.querySelector('#checkoutForm');

const voucherInput = document.querySelector('#voucher');

voucherInput.addEventListener('keyup', function() {
    Alpine.store('bag').applyVoucher(this.value);
    
    const info = document.querySelector('#voucher-info');

        const validVoucher = [
        'TQC626',
        'CODE6SPCL',
        'DSKNC6',
        'BRSX626',
        'DLR1',
        'NDG1'
    ];

if(validVoucher.includes(this.value)) {
    info.innerHTML = "Voucher berhasil digunakan! Diskon 5%";
    info.style.color = "green";
} else if(this.value.length > 0) {
    info.innerHTML = "Kode voucher tidak valid";
    info.style.color = "red";
} else {
    info.innerHTML = "";
}       
});

form.addEventListener('keyup', function(){

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const phone = document.querySelector('#phone').value.trim();

    // Voucher tidak wajib
    if(name !== '' && email !== '' && phone !== '') {
        checkoutButton.disabled = false;
        checkoutButton.classList.remove('disabled');
    } else {
        checkoutButton.disabled = true;
        checkoutButton.classList.add('disabled');
    }
});

// kirim data ketika tombol checkout diklik
checkoutButton.addEventListener('click', function (e) {
    e.preventDefault();
    const formData = new FormData (form);
    const data = new URLSearchParams(formData);
    const objData = Object.fromEntries(data);
    const massage = formatMassage(objData);
    window.open('https://wa.me/6289608681338?text=' + encodeURIComponent(massage));
});

// format pesan Whatsapp
const formatMassage = (obj) => {
    return `
Data Customer
Nama: ${obj.name}
Email: ${obj.email}
No HP: ${obj.phone}

Data Pesanan:
${JSON.parse(obj.items).map((item) =>
    `${item.name} - Size ${item.size} (${item.quantity} x ${rupiah(item.price)}) = ${rupiah(item.total)}`
).join('\n')}

Voucher: ${obj.voucher ? obj.voucher : '-'}
Diskon: ${rupiah(Alpine.store('bag').discount)}

TOTAL BAYAR: ${rupiah(obj.total - Alpine.store('bag').discount)}

Terima kasih.
`;
};

// validasi kontak 
function sendToWhatsApp() {
    
    const name = document.querySelector('input[placeholder="Nama"]').value.trim();
    const email = document.querySelector('input[placeholder="Email"]').value.trim();
    const phone = document.querySelector('input[placeholder="No HP"]').value.trim();

    if (!name || !email || !phone) {
        alert("Harap isi semua field: Nama, Email, dan No HP sebelum mengirim.");
        return; 
    }

    const nomorWa = "6289608681338";
    const pesan = `Pertanyaan, Kritik dan Saran%0A%0ANama: ${name}%0AEmail: ${email}%0ANo HP: ${phone}%0A%0APesan: `;

    const url = `https://wa.me/${nomorWa}?text=${pesan}`;
    window.open(url, "_blank");
}

