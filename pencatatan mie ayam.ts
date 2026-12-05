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