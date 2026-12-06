// Konstanta harga jual per porsi
const HARGA_MIE_AYAM: number = 10000;

// Interface untuk Data Stok Bahan Baku
interface StokBahan {
    namaBahan: string;
    stokAwal: number;
    takaranPerPorsi: number;
    satuan: string;
    sisaStok: number;
}

// Interface untuk Transaksi Pembeli
interface Transaksi {
    idNota: string;
    namaPembeli: string;
    jumlahPorsi: number;
    pembayaran: number;
}

// Data awal stok bahan baku harian Mie Ayam BSS
const daftarBahan: StokBahan[] = [
    { namaBahan: "Mie Basah", stokAwal: 20, takaranPerPorsi: 1, satuan: "gulung", sisaStok: 20 },
    { namaBahan: "Ayam Bumbu", stokAwal: 2000, takaranPerPorsi: 100, satuan: "gram", sisaStok: 2000 }
];

// Data pengeluaran belanja bahan baku hari ini (untuk menghitung untung/rugi)
const pengeluaranHarian: { keterangan: string; biaya: number }[] = [
    { keterangan: "Belanja Mie & Ayam", biaya: 65000 },
    { keterangan: "Bumbu, Sayur & Gas", biaya: 20000 }
];

// Array menyimpan riwayat penjualan yang berhasil
const riwayatTransaksi: { idNota: string; namaPembeli: string; porsi: number; total: number }[] = [];

// Function 1: Mengecek ketersediaan stok bahan sebelum membuat pesanan (Parameter & Return Boolean)
function cekKetersediaanStok(jumlahPorsi: number): boolean {
    for (const bahan of daftarBahan) {
        const kebutuhan = bahan.takaranPerPorsi * jumlahPorsi;
        if (bahan.sisaStok < kebutuhan) {
            return false; // Stok tidak cukup
        }
    }
    return true;
}

// Function 2: Mengurangi stok bahan baku saat transaksi berhasil (Parameter)
function kurangiStokBahan(jumlahPorsi: number): void {
    for (const bahan of daftarBahan) {
        bahan.sisaStok -= bahan.takaranPerPorsi * jumlahPorsi;
    }
}

// Function 3: Menghitung total harga pesanan (Parameter & Return Number)
function hitungTotalHarga(jumlahPorsi: number): number {
    return HARGA_MIE_AYAM * jumlahPorsi;
}// Function 4: Memproses pesanan & mencetak struk pembayaran
function prosesTransaksi(trx: Transaksi): void {
    console.log("========================================");
    console.log("        STRUK PEMBAYARAN MIE AYAM BSS   ");
    console.log("========================================");
    console.log("No. Nota     :", trx.idNota);
    console.log("Nama Pembeli :", trx.namaPembeli);

    // Validasi 1: Jumlah porsi tidak valid
    if (trx.jumlahPorsi <= 0) {
        console.log("Status       : GAGAL (Jumlah porsi minimal 1)");
        console.log("========================================\n");
        return;
    }

    // Validasi 2: Cek sisa stok bahan baku
    if (!cekKetersediaanStok(trx.jumlahPorsi)) {
        console.log("Pesanan      :", trx.jumlahPorsi, "porsi");
        console.log("Status       : GAGAL (Stok bahan baku tidak mencukupi)");
        console.log("========================================\n");
        return;
    }

    const totalHarga = hitungTotalHarga(trx.jumlahPorsi);

    console.log("Menu         : Mie Ayam BSS");
    console.log("Harga/Porsi  : Rp" + HARGA_MIE_AYAM);
    console.log("Jumlah Porsi :", trx.jumlahPorsi);
    console.log("----------------------------------------");
    console.log("Total Harga  : Rp" + totalHarga);
    console.log("Pembayaran   : Rp" + trx.pembayaran);

    // Validasi 3: Cek nominal pembayaran
    if (trx.pembayaran >= totalHarga) {
        const kembalian = trx.pembayaran - totalHarga;
        console.log("Kembalian    : Rp" + kembalian);
        console.log("Status       : Pembayaran Berhasil");

        // Update stok bahan & simpan riwayat transaksi
        kurangiStokBahan(trx.jumlahPorsi);
        riwayatTransaksi.push({
            idNota: trx.idNota,
            namaPembeli: trx.namaPembeli,
            porsi: trx.jumlahPorsi,
            total: totalHarga
        });
    } else {
        const kekurangan = totalHarga - trx.pembayaran;
        console.log("Kekurangan   : Rp" + kekurangan);
        console.log("Status       : GAGAL (Uang Tidak Cukup)");
    }

    console.log("========================================\n");
}
// Function 5: Menampilkan Laporan Penjualan, Untung/Rugi, & Sisa Stok Bahan
function tampilkanLaporanHarian(): void {
    let totalPorsi = 0;
    let totalPendapatan = 0;
    let totalPengeluaran = 0;

    console.log("****************************************");
    console.log("   LAPORAN PENJUALAN & LABA RUGI BSS    ");
    console.log("****************************************");

    // 1. Rekap Pemasukan
    for (const item of riwayatTransaksi) {
        console.log(`${item.idNota} | ${item.namaPembeli} (${item.porsi} porsi) : Rp${item.total}`);
        totalPorsi += item.porsi;
        totalPendapatan += item.total;
    }

    // 2. Rekap Pengeluaran
    for (const keluar of pengeluaranHarian) {
        totalPengeluaran += keluar.biaya;
    }

    const labaRugi = totalPendapatan - totalPengeluaran;

    console.log("----------------------------------------");
    console.log("Total Porsi Terjual  :", totalPorsi, "porsi");
    console.log("Total Pemasukan      : Rp" + totalPendapatan);
    console.log("Total Pengeluaran    : Rp" + totalPengeluaran);
    console.log("----------------------------------------");

    if (labaRugi >= 0) {
        console.log("Status Usaha         : UNTUNG Rp" + labaRugi);
    } else {
        console.log("Status Usaha         : RUGI Rp" + Math.abs(labaRugi));
    }

    // 3. Ringkasan Sisa Stok Bahan Baku
    console.log("\n--- RINGKASAN SISA STOK BAHAN BAKU ---");
    for (const bahan of daftarBahan) {
        console.log(
            `- ${bahan.namaBahan}: Sisa ${bahan.sisaStok} ${bahan.satuan} (dari stok awal ${bahan.stokAwal} ${bahan.satuan})`
        );
    }
    console.log("****************************************");
}
// ==========================================
// SKENARIO PENGUJIAN (TEST CASES)
// ==========================================
const daftarPesanan: Transaksi[] = [
    // Test Case 1: Normal (Pembayaran cukup, stok berkurang)
    { idNota: "BSS-01", namaPembeli: "Tamar", jumlahPorsi: 5, pembayaran: 50000 },
    // Test Case 2: Normal (Ada kembalian)
    { idNota: "BSS-02", namaPembeli: "Al Quds", jumlahPorsi: 6, pembayaran: 100000 },
    // Test Case 3: Kondisi Khusus (Uang pembayaran kurang)
    { idNota: "BSS-03", namaPembeli: "Surya", jumlahPorsi: 2, pembayaran: 15000 },
    // Test Case 4: Kondisi Batas (Stok bahan tidak mencukupi, sisa stok tinggal 9 porsi)
    { idNota: "BSS-04", namaPembeli: "Alex", jumlahPorsi: 12, pembayaran: 150000 },
    // Test Case 5: Kondisi Khusus (Jumlah porsi tidak valid / <= 0)
    {
    idNota: "BSS-05",
    namaPembeli: "Rina",
    jumlahPorsi: 0,
    pembayaran: 20000
}
];

for (const pesanan of daftarPesanan) {
    prosesTransaksi(pesanan);
}

tampilkanLaporanHarian();