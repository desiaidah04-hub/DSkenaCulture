# KulturSkena Co. - Underground Outerwear & Streetwear Store

Website e-commerce berbasis **Vanilla HTML, CSS, dan JavaScript** yang dirancang khusus untuk memenuhi gaya hidup anak muda penikmat subkultur urban (*skena*). Mengusung desain bertema *dark-industrial* dan estetika *streetwear* modern.

**Live Demo URL:** [https://username-anda.github.io/nama-repo](https://username-anda.github.io/nama-repo)

---

## 1. Business Overview

### Nama Bisnis & Value Proposition
* **Nama Bisnis:** KulturSkena Co.
* **Deskripsi:** Toko sandang independen yang berfokus pada produk luaran (*outerwear*) seperti Work Jacket, Varsity, dan Vintage Parka yang disesuaikan dengan tren anak muda perkotaan penikmat musik, kopi, dan seni visual.
* **Value Proposition:** *"Not Just Apparel, It's A Statement"*. Kami menawarkan jaket dengan material kokoh (*heavy duty*), potongan siluet *oversized* modis, dan detail fungsionalitas tinggi (banyak saku untuk menaruh perlengkapan esensial) dengan harga yang bersaing dibandingkan dengan brand internasional.

### Target Market & Segmentasi Pelanggan
* **Demografi:** Remaja akhir dan dewasa muda (usia 17–30 tahun). Berasal dari kalangan mahasiswa, pekerja industri kreatif, dan musisi/kolektor rilisan fisik.
* **Geografi:** Kawasan urban/perkotaan (Jabodetabek, Bandung, Yogyakarta, Surabaya, dsb.).
* **Psikografi:** Menyukai budaya musik indie, alternatif, punk, gemar pergi ke konser musik (*gigs*), nongkrong di *coffee shop*, serta menyukai estetika *streetwear* kasual dan *thrifting*.

### Analisis Pasar & Kompetitor
* **Pasar:** Pasar pakaian jalanan (*streetwear*) lokal Indonesia berkembang pesat akibat kebanggaan mengenakan produk lokal (*local pride*).
* **Kompetitor Utama:** Brand streetwear lokal mapan seperti *Public Culture*, *Maternal Disaster*, dan *Kamengski*.
* **Keunggulan Kompetitif:** KulturSkena memposisikan diri secara cerifik pada kategori *jaket fungsional* (misalnya kantong muat piringan kaset/piringan hitam kecil) yang dikombinasikan dengan sentuhan visual distorsi subkultur, bukan sekadar cetak grafis biasa.

### Strategi Manajemen Produk & Katalog
* Katalog didesain dalam bentuk sistem *drop rilis* volume berkala guna menciptakan efek kelangkaan (*scarcity*).
* Kategorisasi dibagi secara fungsionalitas dan bahan utama:
  1. **Workwear:** Bermaterialkan kanvas tebal untuk ketahanan jangka panjang.
  2. **Varsity & Bomber:** Mengedepankan struktur pakaian klasik bergaya retro Amerika.
  3. **Parka & Vintage:** Berfokus pada produk luaran tipis/fungsional anti-angin untuk perjalanan motor malam hari.

### Model Bisnis & Revenue Stream
* **Model Bisnis:** Direct-to-Consumer (D2C) melalui platform e-commerce mandiri untuk memotong rantai komisi ritel pihak ketiga.
* **Revenue Stream:** Penjualan utama produk pakaian jadi (*ready-to-wear jackets*) dan *bundling pack* merchandise eksklusif (misal: jaket + zine + stiker bundle).

### Strategi Harga, Promosi, & Diskon
* **Strategi Harga:** Menggunakan *Value-Based Pricing* berkisar antara Rp 350.000 s/d Rp 600.000, memposisikan diri di atas harga pasar ritel murah konvensional namun jauh di bawah harga brand luar negeri.
* **Promosi:** Berfokus penuh pada kampanye media sosial berbasis konten kultur (video dokumentasi *gigs*, rekomendasi band indie, *outfit of the day* di area publik).
* **Diskon:** Tidak ada diskon besar untuk mempertahankan citra eksklusif produk. Strategi potongan harga diganti dengan gratis ongkos kirim minimal belanja dan merchandise gratis saat perilisan drop volume terbaru.

---

## 2. Technical, Payment, & Analytics Plan

### Simulasi Checkout & Payment Gateway
Proses checkout menggunakan simulasi alur integrasi API **Midtrans (Snap)**:
1. Pengguna memasukkan produk ke tas belanja lalu menekan opsi "Lanjut ke Payment".
2. Formulir pengiriman divalidasi oleh skrip JavaScript agar data nama, email, dan alamat terisi lengkap.
3. Saat tombol "Selesaikan Pembayaran" ditekan, sistem memproses payload total harga dan mengirimkan token transaksi simulasi (menampilkan alert dialog simulasi Midtrans).

### Integrasi Analytics & Metrik Utama
Skrip dummy Google Analytics disematkan langsung di dalam tag `<head>` pada file `index.html`. Metrik krusial yang dipantau mencakup:
* **Conversion Rate (Tingkat Konversi):** Jumlah transaksi sukses dibagi jumlah total kunjungan ke website. Tolok ukur keefektifan desain katalog.
* **Bounce Rate (Rasio Pantulan):** Persentase pengunjung yang pergi setelah hanya melihat halaman utama. Berguna mengidentifikasi apakah Hero Banner sudah cukup menarik segmen anak skena.
* **Average Order Value (AOV):** Rata-rata uang yang dihabiskan pelanggan dalam satu kali checkout untuk menentukan strategi pemasaran *up-selling* jaket.

### Rencana SEO, Keamanan, & Pemeliharaan Website
* **SEO:** Menggunakan struktur tag semantik HTML5 (`<nav>`, `<main>`, `<header>`, `<footer>`), pemanfaatan tag judul yang tepat (H1, H2), serta pengoptimalan teks alternatif (`alt`) pada gambar untuk kata kunci penelusuran seperti *"jaket streetwear lokal"* atau *"work jacket kanvas"*.
* **Keamanan:** Implementasi HTTPS melalui server hosting GitHub Pages, sanitasi data input formulir sederhana pada sisi klien, serta perlindungan privasi menggunakan pengolahan status keranjang internal lokal lewat metode `localStorage`.
* **Pemeliharaan:** Pembaruan aset gambar produk secara kompresif berkala agar pemuatan halaman (*loading time*) tetap cepat di jaringan seluler.

---

## 3. Cara Menjalankan Proyek Lokal

1. Lakukan *Clone* terhadap repositori ini:
   ```bash
   git clone [https://github.com/username-anda/nama-repo.git](https://github.com/username-anda/nama-repo.git)