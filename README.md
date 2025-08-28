# Ecommerce API

Sebuah RESTful API untuk aplikasi ecommerce yang dibangun dengan Node.js, Express.js, dan MongoDB. API ini menyediakan fitur autentikasi pengguna dan manajemen produk.

## 🚀 Fitur

- **Autentikasi Pengguna**
  - Registrasi pengguna baru
  - Login dengan JWT (JSON Web Token)
  - Middleware proteksi untuk endpoint yang membutuhkan autentikasi

- **Manajemen Produk**
  - Membuat produk baru (hanya untuk pengguna terautentikasi)
  - Mendapatkan daftar semua produk (publik)
  - Validasi data produk

- **Keamanan**
  - Password di-hash menggunakan bcryptjs
  - JWT untuk autentikasi
  - Validasi input yang ketat

## 🛠️ Teknologi yang Digunakan

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB dengan Mongoose ODM
- **Autentikasi**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

## 📦 Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   Buat file `.env` di root directory dan tambahkan:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Jalankan aplikasi**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📋 API Endpoints

### Autentikasi

#### POST `/api/auth/register`
Mendaftarkan pengguna baru.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "email": "user@example.com",
  "token": "jwt_token"
}
```

#### POST `/api/auth/login`
Login pengguna dan mendapatkan token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "email": "user@example.com",
  "token": "jwt_token"
}
```

### Produk

#### GET `/api/products`
Mendapatkan semua produk (publik).

**Response:**
```json
[
  {
    "_id": "product_id",
    "name": "Product Name",
    "price": 100,
    "user": "user_id",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### POST `/api/products`
Membuat produk baru (memerlukan autentikasi).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "Product Name",
  "price": 100
}
```

**Response:**
```json
{
  "_id": "product_id",
  "name": "Product Name",
  "price": 100,
  "user": "user_id",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🔧 Struktur Project

```
ecommerce-api/
├── models/
│   ├── userModel.js      # Schema dan model User
│   └── productModel.js   # Schema dan model Product
├── routes/
│   ├── authRoutes.js     # Rute untuk autentikasi
│   └── productRoutes.js  # Rute untuk produk
├── middleware/
│   └── authMiddleware.js # Middleware untuk proteksi route
├── app.js               # Aplikasi utama
├── package.json         # Dependencies dan scripts
├── .gitignore          # File yang diabaikan oleh Git
└── README.md           # Dokumentasi ini
```

## 🧪 Testing

Untuk menjalankan aplikasi dalam mode development:
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🔒 Keamanan

- Password disimpan dalam bentuk hash menggunakan bcryptjs
- Token JWT memiliki masa berlaku 1 hari
- Validasi input yang ketat untuk mencegah serangan
- Middleware proteksi untuk endpoint yang sensitif

## 🤝 Kontribusi

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Proyek ini menggunakan lisensi ISC. Lihat file `LICENSE` untuk detail lebih lanjut.

## 📞 Support

Jika Anda memiliki pertanyaan atau masalah, silakan buka issue di repository ini.

---

**Catatan**: Pastikan untuk mengatur environment variables dengan benar sebelum menjalankan aplikasi.
