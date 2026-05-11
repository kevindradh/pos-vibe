# 📋 Product Requirements Document (PRD)
## Aplikasi Point of Sale (POS) Sederhana — Static React.js

---

**Versi:** 1.0.0
**Tanggal:** 11 Mei 2026
**Status:** Draft
**Dibuat untuk:** AI Agent / Developer

---

## 1. Ringkasan Produk

### 1.1 Latar Belakang
Banyak usaha kecil dan menengah (UMKM) membutuhkan sistem kasir yang ringan, cepat, dan mudah digunakan tanpa ketergantungan pada backend atau database eksternal. Aplikasi POS statis berbasis React.js ini dirancang untuk memenuhi kebutuhan tersebut — berjalan sepenuhnya di browser, tanpa server, tanpa API eksternal.

### 1.2 Tujuan Produk
Membangun aplikasi Point of Sale (POS) sederhana yang:
- Berjalan sepenuhnya di sisi klien (client-side / static)
- Dibangun menggunakan React.js
- Menyimpan data sementara menggunakan `localStorage`
- Dapat digunakan langsung oleh kasir tanpa pelatihan teknis

### 1.3 Target Pengguna
| Peran | Deskripsi |
|-------|-----------|
| **Kasir** | Pengguna utama yang melakukan transaksi penjualan sehari-hari |
| **Pemilik Toko** | Melihat ringkasan penjualan dan mengelola produk |

---

## 2. Ruang Lingkup (Scope)

### ✅ Dalam Scope
- Manajemen produk (CRUD sederhana)
- Keranjang belanja (cart)
- Proses transaksi (checkout)
- Riwayat transaksi
- Ringkasan/laporan penjualan harian
- Data tersimpan di `localStorage`

### ❌ Di Luar Scope
- Autentikasi pengguna / login system
- Integrasi payment gateway
- Sinkronisasi database / backend
- Multi-cabang
- Manajemen stok / inventory kompleks
- Printer struk fisik

---

## 3. Arsitektur Teknis

### 3.1 Tech Stack
| Komponen | Teknologi |
|----------|-----------|
| Framework | React.js (v18+) |
| State Management | React `useState` + `useContext` |
| Routing | React Router v6 |
| Styling | Tailwind CSS |
| Penyimpanan Data | `localStorage` |
| Build Tool | Vite |
| Bahasa | JavaScript (ES6+) |

### 3.2 Struktur Folder
```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   └── Header.jsx
│   ├── product/
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── ProductForm.jsx
│   ├── cart/
│   │   ├── CartItem.jsx
│   │   ├── CartList.jsx
│   │   └── CartSummary.jsx
│   └── transaction/
│       ├── TransactionList.jsx
│       └── TransactionDetail.jsx
├── pages/
│   ├── POSPage.jsx
│   ├── ProductsPage.jsx
│   ├── TransactionsPage.jsx
│   └── DashboardPage.jsx
├── context/
│   ├── CartContext.jsx
│   └── AppContext.jsx
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   ├── formatCurrency.js
│   └── generateId.js
├── data/
│   └── seedProducts.js
└── App.jsx
```

### 3.3 Skema Data (localStorage)

#### Produk (`pos_products`)
```json
[
  {
    "id": "prod_001",
    "name": "Kopi Susu",
    "category": "Minuman",
    "price": 15000,
    "emoji": "☕",
    "stock": 100
  }
]
```

#### Transaksi (`pos_transactions`)
```json
[
  {
    "id": "trx_20260511_001",
    "date": "2026-05-11T08:30:00.000Z",
    "items": [
      {
        "productId": "prod_001",
        "name": "Kopi Susu",
        "price": 15000,
        "qty": 2,
        "subtotal": 30000
      }
    ],
    "subtotal": 30000,
    "discount": 0,
    "tax": 3000,
    "total": 33000,
    "paymentMethod": "cash",
    "amountPaid": 50000,
    "change": 17000
  }
]
```

---

## 4. Fitur & Persyaratan Fungsional

### 4.1 Halaman POS (Kasir) — Halaman Utama

**Deskripsi:** Halaman utama untuk melakukan transaksi penjualan.

**Layout:** Split-panel — kiri: daftar produk, kanan: keranjang belanja.

#### FR-01: Tampilan Produk
- Menampilkan semua produk dalam bentuk grid kartu
- Setiap kartu menampilkan: nama produk, kategori, harga, dan emoji/ikon
- Terdapat search bar untuk mencari produk berdasarkan nama
- Terdapat filter berdasarkan kategori produk

#### FR-02: Keranjang Belanja (Cart)
- Klik produk → otomatis ditambahkan ke keranjang
- Jika produk sudah ada di keranjang → quantity bertambah 1
- Setiap item di keranjang dapat diubah quantity-nya (tombol + dan −)
- Tombol hapus (×) untuk menghapus item dari keranjang
- Tombol "Kosongkan Keranjang" untuk menghapus semua item

#### FR-03: Ringkasan & Checkout
- Menampilkan: subtotal, diskon (input manual %), pajak (PPN 11%), dan total
- Pilihan metode pembayaran: **Tunai** atau **Non-Tunai (QRIS/Transfer)**
- Jika tunai: input nominal uang diterima → hitung kembalian otomatis
- Tombol **"Proses Transaksi"** — aktif hanya jika keranjang tidak kosong
- Setelah checkout: tampilkan modal struk ringkasan transaksi
- Struk dapat dicetak via `window.print()`

---

### 4.2 Halaman Manajemen Produk

**Deskripsi:** Halaman untuk mengelola daftar produk yang dijual.

#### FR-04: Daftar Produk
- Tabel daftar semua produk: nama, kategori, harga, stok
- Tombol **Tambah Produk** membuka form/modal
- Setiap baris memiliki tombol **Edit** dan **Hapus**
- Konfirmasi sebelum menghapus produk

#### FR-05: Form Produk (Tambah / Edit)
- Field: Nama Produk, Kategori, Harga (Rp), Stok (opsional), Emoji
- Validasi: nama dan harga wajib diisi, harga harus angka positif
- Simpan data ke `localStorage`
- Kategori dapat dipilih dari daftar atau diketik manual

---

### 4.3 Halaman Riwayat Transaksi

**Deskripsi:** Menampilkan semua transaksi yang pernah dilakukan.

#### FR-06: Daftar Transaksi
- Tabel: ID Transaksi, Tanggal & Jam, Jumlah Item, Total, Metode Bayar
- Filter berdasarkan tanggal (hari ini / minggu ini / bulan ini / semua)
- Klik baris → buka modal detail transaksi lengkap

#### FR-07: Detail Transaksi
- Menampilkan detail struk: daftar item, subtotal, diskon, pajak, total, kembalian

---

### 4.4 Halaman Dashboard

**Deskripsi:** Ringkasan statistik penjualan.

#### FR-08: Kartu Statistik
- Total pendapatan hari ini
- Jumlah transaksi hari ini
- Produk terlaris (top 3)
- Rata-rata nilai transaksi

#### FR-09: Grafik Penjualan
- Bar chart sederhana: pendapatan 7 hari terakhir
- Implementasi menggunakan data dari `localStorage` (tanpa library chart eksternal, atau boleh pakai `recharts`)

---

## 5. Persyaratan Non-Fungsional

| ID | Persyaratan | Detail |
|----|-------------|--------|
| NFR-01 | **Performa** | Halaman POS harus responsif, interaksi < 100ms |
| NFR-02 | **Responsif** | Mendukung tampilan desktop (min. 1024px) dan tablet (768px) |
| NFR-03 | **Persistensi** | Semua data tersimpan di `localStorage` dan tidak hilang saat refresh |
| NFR-04 | **Usability** | Kasir dapat menyelesaikan transaksi dalam maksimal 5 klik |
| NFR-05 | **Kemandirian** | Aplikasi berjalan tanpa koneksi internet setelah pertama kali dimuat |
| NFR-06 | **Validasi** | Semua form memiliki validasi input sisi klien |

---

## 6. Desain UI/UX

### 6.1 Panduan Visual
Panduan desain dan visual ada pada file`design.md`

### 6.2 Navigasi
Sidebar kiri dengan menu:
1. 🏪 **Kasir** (POS) — default/halaman pertama
2. 📦 **Produk**
3. 🧾 **Transaksi**
4. 📊 **Dashboard**

### 6.3 Komponen UI Kunci
- **ProductCard:** Kartu klik-untuk-tambah dengan efek hover
- **CartItem:** Baris item dengan kontrol quantity inline
- **Modal Struk:** Overlay setelah transaksi berhasil
- **Toast Notifikasi:** Feedback singkat saat aksi berhasil/gagal

---

## 7. Data Awal (Seed Data)

Aplikasi harus memuat produk contoh saat pertama kali dijalankan (jika `localStorage` kosong):

```javascript
const seedProducts = [
  { id: "p1", name: "Kopi Hitam",     category: "Minuman", price: 10000, emoji: "☕", stock: 50 },
  { id: "p2", name: "Kopi Susu",      category: "Minuman", price: 15000, emoji: "🥛", stock: 50 },
  { id: "p3", name: "Teh Manis",      category: "Minuman", price: 8000,  emoji: "🍵", stock: 50 },
  { id: "p4", name: "Air Mineral",    category: "Minuman", price: 5000,  emoji: "💧", stock: 100 },
  { id: "p5", name: "Nasi Goreng",    category: "Makanan", price: 25000, emoji: "🍳", stock: 30 },
  { id: "p6", name: "Mie Goreng",     category: "Makanan", price: 20000, emoji: "🍜", stock: 30 },
  { id: "p7", name: "Roti Bakar",     category: "Snack",   price: 12000, emoji: "🍞", stock: 40 },
  { id: "p8", name: "Kentang Goreng", category: "Snack",   price: 18000, emoji: "🍟", stock: 40 },
];
```

---

## 8. Alur Pengguna (User Flow)

### Alur Transaksi Utama
```
[Buka Aplikasi]
      ↓
[Halaman POS — Tampil Grid Produk & Keranjang Kosong]
      ↓
[Kasir klik produk → Masuk Keranjang]
      ↓
[Atur quantity jika perlu]
      ↓
[Isi diskon (opsional) → Pilih metode bayar]
      ↓
[Jika tunai → Input nominal uang → Hitung kembalian]
      ↓
[Klik "Proses Transaksi"]
      ↓
[Modal Struk muncul → Konfirmasi / Cetak]
      ↓
[Keranjang dikosongkan → Siap transaksi berikutnya]
```

---

## 9. Kriteria Penerimaan (Acceptance Criteria)

| ID | Fitur | Kriteria |
|----|-------|----------|
| AC-01 | Tambah ke keranjang | Klik produk → muncul di keranjang dengan qty 1 |
| AC-02 | Update qty | Klik + / − → qty berubah, total otomatis terupdate |
| AC-03 | Checkout tunai | Input nominal > total → kembalian tampil benar |
| AC-04 | Simpan transaksi | Setelah checkout → data muncul di halaman Riwayat |
| AC-05 | Persistensi data | Refresh halaman → produk & transaksi tidak hilang |
| AC-06 | CRUD Produk | Tambah, edit, hapus produk berhasil dan tersimpan |
| AC-07 | Filter produk | Search / filter kategori memfilter tampilan produk |
| AC-08 | Dashboard stats | Statistik hari ini akurat berdasarkan data transaksi |
| AC-09 | Validasi form | Form produk dengan field kosong tidak bisa disubmit |
| AC-10 | Seed data | Pertama kali buka app, produk contoh sudah tersedia |

---

## 10. Panduan Implementasi untuk AI Agent

### Urutan Pengerjaan yang Direkomendasikan

```
Tahap 1 — Setup & Fondasi
  ├── Inisialisasi project dengan Vite + React
  ├── Install & konfigurasi Tailwind CSS
  ├── Buat struktur folder sesuai Section 3.2
  └── Buat hook useLocalStorage.js dan utility functions

Tahap 2 — Context & State
  ├── Buat AppContext (produk, transaksi)
  └── Buat CartContext (item keranjang, total)

Tahap 3 — Komponen Dasar
  ├── Layout: Sidebar + Header
  ├── ProductCard & ProductGrid
  └── CartItem & CartList

Tahap 4 — Halaman POS (Prioritas Utama)
  ├── Tampilan produk + search + filter kategori
  ├── Keranjang + kontrol quantity
  ├── Kalkulasi total, diskon, pajak
  └── Checkout + Modal Struk

Tahap 5 — Halaman Manajemen Produk
  ├── Tabel daftar produk
  └── Form tambah/edit produk (modal)

Tahap 6 — Halaman Riwayat Transaksi
  ├── Tabel transaksi + filter tanggal
  └── Modal detail transaksi

Tahap 7 — Dashboard
  ├── Kartu statistik
  └── Grafik 7 hari terakhir

Tahap 8 — Polish
  ├── Seed data saat localStorage kosong
  ├── Toast notifikasi
  ├── Responsif tablet
  └── Fungsi cetak struk
```

### Catatan Penting untuk AI Agent
1. **Jangan gunakan backend** — semua data di `localStorage`
2. **Semua ID** dibuat dengan `Date.now()` atau `crypto.randomUUID()`
3. **Format Rupiah** selalu gunakan `toLocaleString('id-ID')` dengan prefix `Rp`
4. **Pajak default** 11% (PPN Indonesia), bisa dinonaktifkan
5. **Keranjang tidak perlu persisten** — reset setiap kali halaman POS dibuka ulang
6. **Gunakan `React.memo`** pada ProductCard untuk performa render

---

## 11. Referensi Format Mata Uang

```javascript
// utils/formatCurrency.js
export const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};
// Output: "Rp 15.000"
```

---

*Dokumen ini merupakan spesifikasi lengkap untuk membangun aplikasi POS sederhana statis. AI Agent diharapkan mengikuti urutan implementasi dan memenuhi seluruh acceptance criteria sebelum dianggap selesai.*