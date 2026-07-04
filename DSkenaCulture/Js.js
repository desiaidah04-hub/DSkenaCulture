// DATABASE PRODUK SKENA (10 Item)
const products = [
    { id: 1, name: "Ironclad Work Jacket", category: "workwear", price: 420000, img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=400", desc: "Workwear canvas heavy-duty dengan pudar washed natural. Cocok dipadukan dengan celana cargo longgar." },
    { id: 2, name: "Overdrive Green Varsity", category: "varsity", price: 550000, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400", desc: "Varsity jacket dengan bahan wool premium dan sleeve faux-leather. Aksen bordir chenille khas band post-punk." },
    { id: 3, name: "Post-Punk Vintage Parka", category: "parka", price: 480000, img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=400", desc: "Parka militer washed dengan tambahan patch sablon manual di bagian punggung." },
    { id: 4, name: "Core Worker Jacket Black", category: "workwear", price: 399000, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400", desc: "Jaket mekanik klasik warna hitam pekat dengan resleting YKK besi industrial." },
    { id: 5, name: "Distortion Bomber Jacket", category: "varsity", price: 460000, img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=400", desc: "Flight jacket bomber MA-1 dengan siluet oversized yang tebal, tahan angin malam kota." },
    { id: 6, name: "Vinyl Hunter Field Jacket", category: "parka", price: 520000, img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400", desc: "M-65 Jaket dengan saku ekstra besar di bagian depan, muat untuk menyimpan zine atau rilisan fisik kaset." },
    { id: 7, name: "Anarcho Corduroy Jacket", category: "workwear", price: 410000, img: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=400", desc: "Bahan korduroi serat besar berwarna cokelat tua. Memberikan impresi retro-indie pop yang kental." },
    { id: 8, name: "Shoegaze Oversized Windbreaker", category: "parka", price: 380000, img: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=400", desc: "Bahan parasut semi-waterproof dengan warna blok kontras era 90-an. Nyaman dipakai saat gig outdoor hujan gerimis." },
    { id: 9, name: "Concrete City Coach Jacket", category: "varsity", price: 350000, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=400", desc: "Coach jacket minimalis kancing snap metal dengan sablon grafis tipografi minimalis di dada kiri." },
    { id: 10, name: "Rebel Leather Biker Jacket", category: "varsity", price: 890000, img: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=400", desc: "Jaket kulit sintetis tebal berstruktur kokoh untuk impresi rocker skena sejati." }
];

// STATE MANAJEMEN KERANJANG
let cart = JSON.parse(localStorage.getItem('skena_cart')) || [];

// INISIALISASI APLIKASI
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
    updateCartUI();

    // Event Listener Filter & Cari
    document.getElementById("search-input").addEventListener("input", filterAction);
    document.getElementById("category-filter").addEventListener("change", filterAction);
});

// DISPLAY PRODUK KE GRID
function renderProducts(data) {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";

    if(data.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-secondary)">Artikel tidak ditemukan...</p>`;
        return;
    }

    data.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img class="product-img" src="${p.img}" alt="${p.name}" onclick="openProductDetail(${p.id})">
            <div class="product-info">
                <div class="product-category">${p.category}</div>
                <h3 class="product-title">${p.name}</h3>
                <div class="product-price">Rp ${p.price.toLocaleString('id-ID')}</div>
                <button class="btn-primary" style="padding: 0.5rem 1rem; font-size:0.8rem;" onclick="addToCart(${p.id})">Sikat Item</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// FILTER & PENCARIAN LOGIC
function filterAction() {
    const searchVal = document.getElementById("search-input").value.toLowerCase();
    const categoryVal = document.getElementById("category-filter").value;

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchVal);
        const matchCategory = categoryVal === "all" || p.category === categoryVal;
        return matchSearch && matchCategory;
    });

    renderProducts(filtered);
}

// MODAL CONTROLLER
function toggleCartModal() {
    const modal = document.getElementById("cart-modal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
}

function toggleDetailModal() {
    const modal = document.getElementById("detail-modal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
}

function openProductDetail(id) {
    const p = products.find(prod => prod.id === id);
    const body = document.getElementById("detail-modal-body");
    body.innerHTML = `
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:2rem; align-items:center;">
            <img src="${p.img}" alt="${p.name}" style="width:100%; height:400px; object-fit:cover; border:1px solid var(--border)">
            <div>
                <span style="color:var(--accent); font-weight:bold; text-transform:uppercase;">${p.category}</span>
                <h2 style="font-size:2rem; margin: 0.5rem 0 1rem 0;">${p.name}</h2>
                <p style="color:var(--text-secondary); margin-bottom:1.5rem; line-height:1.6">${p.desc}</p>
                <div style="font-size:1.5rem; font-weight:bold; margin-bottom:1.5rem;">Rp ${p.price.toLocaleString('id-ID')}</div>
                <button class="btn-primary" onclick="addToCart(${p.id}); toggleDetailModal();">Masukkan Keranjang</button>
            </div>
        </div>
    `;
    toggleDetailModal();
}

// MANAGEMENT KERANJANG BELANJA (LOCALSTORAGE)
function addToCart(id) {
    const p = products.find(prod => prod.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...p, quantity: 1 });
    }
    saveAndRefreshCart();
}

function updateQuantity(id, qty) {
    const item = cart.find(i => i.id === id);
    if(item) {
        item.quantity = parseInt(qty) || 1;
        if(item.quantity <= 0) item.quantity = 1;
    }
    saveAndRefreshCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveAndRefreshCart();
}

function saveAndRefreshCart() {
    localStorage.setItem('skena_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    // Hitung counter icon navbar
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalCount;

    // Render list keranjang di modal
    const container = document.getElementById("cart-items-container");
    container.innerHTML = "";

    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        const itemRow = document.createElement("div");
        itemRow.className = "cart-item";
        itemRow.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p style="color:var(--accent)">Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <div class="cart-item-qty">
                <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
            </div>
        `;
        container.appendChild(itemRow);
    });

    document.getElementById("cart-total").innerText = `Rp ${totalPrice.toLocaleString('id-ID')}`;
}

// SIMULASI CHECKOUT & FORM VALIDATION
function handleCheckout(e) {
    e.preventDefault();
    if(cart.length === 0) {
        alert("Keranjang belanja kosong! Silakan pilih jaket andalanmu terlebih dahulu.");
        return;
    }

    const name = document.getElementById("name").value;
    const paymentMethod = document.getElementById("payment").value;
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    alert(`[SIMULASI MIDTRANS GATEWAY]
-----------------------------------------
Token Pembayaran Berhasil Dibuat!
Pelanggan: ${name}
Total Tagihan: Rp ${totalPrice.toLocaleString('id-ID')}
Metode: ${paymentMethod.toUpperCase()}

Status: Menunggu Pembayaran (Simulasi Sukses). Terimakasih telah mendukung pergerakan skena lokal!`);
    
    // Clear State setelah bayar
    cart = [];
    saveAndRefreshCart();
    document.getElementById("checkout-form").reset();
}