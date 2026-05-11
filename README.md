# Dominoes SPA

Single page application untuk menampilkan dan memanipulasi data kartu domino berdasarkan dataset yang sudah disediakan.

Referensi template awal:
`https://codesandbox.io/s/dominoes-student-template-92gg8y`

## Tujuan Project

Membangun aplikasi React satu halaman yang dapat:

- Menampilkan seluruh kartu domino dari data yang tersedia
- Menghitung jumlah kartu double
- Mengurutkan kartu secara ascending dan descending
- Menghapus kartu duplikat
- Membalik urutan angka pada setiap kartu
- Menghapus kartu berdasarkan total angka tertentu
- Mereset data kembali ke kondisi awal

## Fitur Utama

### 1. Show All Domino Cards

Aplikasi harus menampilkan seluruh kartu domino dari data yang diberikan.

Contoh tampilan data:

```text
[1,2] [1,1] [4,1] [3,3] [6,1]
```

### 2. Show How Many Double Numbers Appear

Kartu double adalah kartu dengan dua angka yang sama, misalnya `[1,1]` atau `[3,3]`.

Contoh:

```text
[1,2] [1,1] [4,1] [3,3] [6,1] -> 2
[5,1] [3,2] [2,3] [3,1] [5,1] -> 0
```

### 3. Sort Data (Ascending & Descending)

User dapat mengurutkan kartu domino secara naik (`asc`) atau turun (`desc`).

Aturan sorting:

- Urutkan berdasarkan total angka pada tiap kartu
- Jika total sama, prioritaskan angka yang lebih kecil untuk `asc`
- Jika total sama, prioritaskan angka yang lebih besar untuk `desc`

Contoh:

```text
Source     : [3,4] [1,2] [1,6]
Asc Order  : [1,2] [1,6] [3,4]
Desc Order : [3,4] [1,6] [1,2]
```

### 4. Remove Duplicate

User dapat menghapus kartu yang memiliki kombinasi angka dan total yang sama.

Contoh:

```text
[1,2] [1,2] [2,1] [1,3] -> [1,3]
```

Catatan:

- `[1,2]` dan `[2,1]` dianggap duplikat karena kombinasi angkanya sama

### 5. Flip the Cards

User dapat membalik seluruh kartu dengan menukar posisi angka kiri dan kanan.

Contoh:

```text
[1,2] [1,2] [2,1] [1,3] -> [2,1] [2,1] [1,2] [3,1]
```

### 6. Remove Cards with Certain Total Number

User dapat menghapus semua kartu yang memiliki jumlah angka tertentu.

Contoh:

```text
[1,2] [2,2] [2,1] [1,3] -> remove 4 -> [1,2] [2,1]
```

### 7. Reset Data

User dapat mengembalikan data ke dataset default setelah melakukan manipulasi apa pun.

## Acceptance Notes

Implementasi dianggap sesuai bila:

- Semua kartu tampil dari dataset default
- Jumlah kartu double dihitung dengan benar
- Sorting `asc` dan `desc` mengikuti aturan total dan prioritas angka
- Duplicate removal memperlakukan `[a,b]` dan `[b,a]` sebagai kombinasi yang sama
- Flip bekerja untuk seluruh kartu
- Filter remove by total hanya menghapus kartu dengan jumlah yang dipilih
- Reset mengembalikan seluruh state ke data awal

## Menjalankan Project

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
