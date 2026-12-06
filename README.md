# Praktikum Git dan GitHub TRPL

Proyek TypeScript sederhana untuk latihan version control.

Status proyek: latihan dasar Git.

Latihan dasar Gif lokal selesai.

Catatan: README diperbarui melalui GitHub.

# Laporan Penugasan UAS Dasar Pemrograman

## Identitas Kelompok
- **Kelompok:** 9
- **Program Studi:** Teknologi Rekayasa Perangkat Lunak
- **Kelas:** R1A
- **Anggota Kelompok:** 
- 1.**Tamar Septian Sitompul** - 264140807111008
- 2.**Muhammad Rafa Al Qudsiya** - 264140807111032
- 3.**Surya Christian Admaja Lado** - 264140807111039

## Profil Singkat Mitra
- **Nama Usaha:** Mie Ayam BSS
- **Bidang Usaha:** Warung Mie Ayam
- **Lokasi:** Lowokwaru, Kota Malang (Parkiran depan SD BSS)

## Permasalahan yang Ditemukan
1. **Pencatatan Transaksi Manual:** Perhitungan total pesanan dan kembalian dilakukan secara manual sehingga rawan terjadi kesalahan hitung saat pembeli ramai.
2. **Stok Bahan Baku Tidak Terpantau:** Belum ada pencatatan otomatis untuk sisa takaran mie basah dan ayam bumbu yang tersedia harian.
3. **Belum Ada Rekap Laba Rugi:** Pemasukan harian belum dikalkulasi secara otomatis dengan pengeluaran belanja bahan baku untuk mengetahui keuntungan atau kerugian usaha.

## Solusi yang Dikembangkan Program berbasis CLI menggunakan TypeScript (pencatatan mie ayam.ts) yang mencakup fitur:
- **Pengecekan dan Pembaruan Stok Otomatis:** Memvalidasi kecukupan stok mie basah (gulung) dan ayam bumbu (gram) sebelum menerima pesanan, lalu mengurangi stok secara otomatis saat transaksi berhasil.
- **Pemrosesan Transaksi dan Struk Pembayaran:** Memvalidasi jumlah porsi serta nominal uang pembayaran, menghitung kembalian atau kekurangan, dan menampilkan struk pembayaran.
- **Laporan Penjualan dan Laba Rugi Harian:** Merekap seluruh transaksi berhasil, menghitung selisih antara total pemasukan dan pengeluaran harian untuk menentukan status *UNTUNG/RUGI*, serta menampilkan sisa stok bahan baku.

## Cara Menjalankan Program
1. Pastikan *Node.js* sudah terinstal di perangkat.
2. Buka terminal di folder proyek ini, lalu jalankan perintah:
```bash
npx tsx "pencatatan mie ayam.ts"
```