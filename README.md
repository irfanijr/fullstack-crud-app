# Aplikasi Full-Stack CRUD Sederhana

Aplikasi manajemen data sederhana menggunakan React.js di sisi Frontend dan Node.js (Express) di sisi Backend.

## Cara Instalasi & Menjalankan Aplikasi

### 1. Menjalankan Backend
1. Masuk ke direktori backend: `cd backend`
2. Install dependencies: `npm install`
3. Jalankan server: `node server.js`
4. Server akan berjalan di `http://localhost:5000`

### 2. Menjalankan Frontend
1. Buka terminal baru dan masuk ke direktori frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Jalankan aplikasi React: `npm run dev`
4. Buka URL yang muncul di terminal (biasanya `http://localhost:5173`)

## Daftar Endpoint API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/items` | Mengambil semua daftar data |
| `POST` | `/api/items` | Menambahkan data baru (Body JSON: `title`, `description`) |
| `PUT` | `/api/items/:id` | Memperbarui data berdasarkan ID |
| `DELETE` | `/api/items/:id` | Menghapus data berdasarkan ID |
