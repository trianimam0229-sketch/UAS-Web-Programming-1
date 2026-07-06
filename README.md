# Cara Menjalankan / Melihat Project

Project ini terdiri dari 2 bagian:

1. Frontend statis: `UASWebProgramming.html`, `uasstylecss300426.css`, dan `uasscript.js`
2. Backend API: `server.js` yang terhubung ke MySQL

Karena ada backend Node.js, XAMPP dipakai untuk menyalakan MySQL dan, kalau perlu, Apache. Jadi project ini tidak bisa dijalankan hanya dengan XAMPP saja.

## Prasyarat

- XAMPP
- Node.js
- Browser modern seperti Chrome atau Edge

## Flowchart Membuka Project

```mermaid
flowchart TD
	A[Mulai] --> B[Import database.sql ke phpMyAdmin]
	B --> C[Start Apache di XAMPP]
	C --> D[Start MySQL di XAMPP]
	D --> E[Jalankan node server.js]
	E --> F{Backend aktif di localhost:3000?}
	F -->|Ya| G[Buka UTSWebProgramming.html di browser]
	F -->|Tidak| E
	G --> H[Frontend memanggil API dan data tampil]
	H --> I[Selesai]
```

## Langkah Menjalankan

### 1. Import database

- Buka `phpMyAdmin` dari XAMPP
- Jalankan file `database.sql`
- Pastikan database bernama `db_trian_cms` berhasil dibuat

Tabel yang dipakai adalah `articles`.

### 2. Jalankan MySQL dan Apache

- Buka XAMPP Control Panel
- Start `Apache`
- Start `MySQL`

Apache dipakai jika kamu ingin membuka file project lewat `http://localhost/...`.

### 3. Jalankan backend Node.js

File `server.js` akan menjalankan API di `http://localhost:3000`.

Di folder project, buka terminal lalu jalankan:

```bash
npm install
node server.js
```

Kalau backend aktif, akan muncul pesan seperti `Server berjalan di http://localhost:3000`.

### 4. Buka frontend di browser

Ada dua cara:

- Lewat Apache XAMPP: pindahkan folder project ke `htdocs`, lalu buka `http://localhost/nama-folder-project/UTSWebProgramming.html`
- Langsung dari file: klik dua kali `UTSWebProgramming.html`

Namun untuk fitur CRUD artikel, backend `server.js` harus tetap berjalan.

## Alur Kerja Project

- Frontend mengambil data artikel dari `http://localhost:3000/api/articles`
- Data artikel disimpan ke MySQL database `db_trian_cms`
- Gambar artikel disimpan ke folder `uploads`
- Halaman utama menampilkan profil, peta, notifikasi, dan daftar artikel

## Catatan Penting

- Pastikan port `3000` tidak dipakai aplikasi lain
- Jika gambar profil tidak tampil, cek path gambar pada file HTML karena ada path absolut di dalamnya
- Jika file project dibuka dari perangkat lain, path lokal seperti `D:/...` perlu diganti dengan path yang sesuai

## Ringkasnya

1. Import `database.sql` ke MySQL
2. Jalankan Apache dan MySQL dari XAMPP
3. Jalankan `server.js` dengan Node.js
4. Buka `UTSWebProgramming.html` di browser
