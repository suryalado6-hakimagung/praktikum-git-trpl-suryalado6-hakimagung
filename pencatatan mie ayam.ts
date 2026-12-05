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
}