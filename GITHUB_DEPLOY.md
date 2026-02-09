# Deploy ke GitHub Pages

## 📋 Langkah-langkah Deploy

### 1️⃣ Dapatkan Google Sheets API Key

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang sudah ada
3. **Aktifkan Google Sheets API**:
   - Klik menu ☰ → **APIs & Services** → **Library**
   - Cari **"Google Sheets API"**
   - Klik **Enable**

4. **Buat API Key**:
   - Klik menu ☰ → **APIs & Services** → **Credentials**
   - Klik **+ CREATE CREDENTIALS** → **API Key**
   - Copy API Key yang dihasilkan
   - Klik **Edit API key** untuk membatasi penggunaan (recommended)

5. **Batasi API Key** (Opsional tapi disarankan):
   - **Application restrictions**: 
     - Pilih **HTTP referrers (web sites)**
     - Tambahkan: `https://[username].github.io/*`
   - **API restrictions**:
     - Pilih **Restrict key**
     - Centang **Google Sheets API**
   - Klik **Save**

### 2️⃣ Konfigurasi Google Sheets

1. Buka Google Sheets Anda
2. Pastikan sheet bernama **"DATA SISWA"** ada
3. Pastikan kolom sesuai urutan:
   - Kolom A: NIS
   - Kolom B: NAMA PESERTA DIDIK
   - Kolom C: ROMBEL
   - Kolom D: L/P

4. **Ubah Sharing Settings**:
   - Klik tombol **Share** di kanan atas
   - Klik **Change to anyone with the link**
   - Pilih **Viewer**
   - Klik **Done**

### 3️⃣ Update API Key di Code

1. Buka file `app.js`
2. Cari baris:
   ```javascript
   const API_KEY = 'YOUR_GOOGLE_API_KEY';
   ```
3. Ganti dengan API Key Anda:
   ```javascript
   const API_KEY = 'AIzaSyAbc123...'; // API Key Anda
   ```
4. Save file

### 4️⃣ Push ke GitHub

1. **Inisialisasi Git** (jika belum):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Data Siswa Website"
   ```

2. **Buat Repository di GitHub**:
   - Buka https://github.com/new
   - Nama repository: `DATASISWA` (atau nama lain)
   - **Jangan** centang "Initialize with README"
   - Klik **Create repository**

3. **Push ke GitHub**:
   ```bash
   git remote add origin https://github.com/[username]/DATASISWA.git
   git branch -M main
   git push -u origin main
   ```

### 5️⃣ Aktifkan GitHub Pages

1. Buka repository di GitHub
2. Klik **Settings** (tab paling kanan)
3. Scroll ke bawah, klik **Pages** di sidebar kiri
4. Di **Source**, pilih:
   - Branch: **main**
   - Folder: **/ (root)**
5. Klik **Save**
6. Tunggu beberapa menit
7. URL website akan muncul: `https://[username].github.io/DATASISWA/`

### 6️⃣ Test Website

1. Buka URL GitHub Pages Anda
2. Pastikan data muncul dengan benar
3. Test fitur search
4. Test filter kelas
5. Test tombol refresh

---

## 🔄 Update Website

Jika ada perubahan:

```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push
```

GitHub Pages akan otomatis update dalam 1-2 menit.

---

## ⚠️ Troubleshooting

### Data tidak muncul?

**Cek Console Browser (F12)**:
- Jika ada error CORS → Pastikan sheet sudah public
- Jika ada error 403 → Cek API Key restrictions
- Jika ada error 404 → Cek Sheet ID dan nama sheet

**Solusi**:
1. Pastikan Google Sheets sudah public (Anyone with link can view)
2. Pastikan API Key sudah benar di `app.js`
3. Pastikan Sheet ID benar
4. Pastikan nama sheet adalah "DATA SISWA" (case-sensitive)

### API Key tidak berfungsi?

1. Pastikan Google Sheets API sudah diaktifkan
2. Cek API restrictions di Google Cloud Console
3. Pastikan HTTP referrer sudah ditambahkan
4. Tunggu beberapa menit setelah membuat API Key

### GitHub Pages tidak update?

1. Clear cache browser (Ctrl+Shift+Delete)
2. Buka dalam incognito/private mode
3. Tunggu 5-10 menit
4. Cek Actions tab di GitHub untuk status deployment

---

## 🔐 Keamanan API Key

### ⚠️ PENTING: Jangan Expose API Key!

Meskipun API Key akan terlihat di source code (karena client-side), Anda bisa membatasinya:

1. **HTTP Referrer Restrictions**:
   - Batasi hanya domain GitHub Pages Anda
   - Contoh: `https://username.github.io/*`

2. **API Restrictions**:
   - Batasi hanya untuk Google Sheets API
   - Jangan aktifkan API lain yang tidak digunakan

3. **Quota Limits**:
   - Google Sheets API memiliki quota gratis
   - Monitor penggunaan di Google Cloud Console

### Alternatif Lebih Aman (Advanced)

Jika ingin lebih aman, gunakan:
- **Backend proxy** (Node.js, Python, dll)
- **Serverless functions** (Vercel, Netlify Functions)
- **Google Apps Script** sebagai API endpoint

---

## 📁 File yang Perlu di-Push

```
DATASISWA/
├── index.html          ✅ Push
├── style.css           ✅ Push
├── app.js              ✅ Push (dengan API Key)
├── README.md           ✅ Push
├── GITHUB_DEPLOY.md    ✅ Push
├── Code.gs             ❌ Tidak perlu (untuk Apps Script)
├── DEPLOY.md           ❌ Tidak perlu (untuk Apps Script)
└── QUICKSTART.md       ❌ Tidak perlu (untuk Apps Script)
```

---

## 🎯 Checklist Deployment

- [ ] Google Sheets API sudah diaktifkan
- [ ] API Key sudah dibuat
- [ ] API Key sudah dibatasi (HTTP referrer + API restrictions)
- [ ] Google Sheets sudah public
- [ ] Sheet name adalah "DATA SISWA"
- [ ] API Key sudah diupdate di `app.js`
- [ ] Repository GitHub sudah dibuat
- [ ] Code sudah di-push ke GitHub
- [ ] GitHub Pages sudah diaktifkan
- [ ] Website sudah bisa diakses
- [ ] Data muncul dengan benar
- [ ] Semua fitur berfungsi (search, filter, refresh)

---

## 🌐 URL Website

Setelah deploy, website Anda akan tersedia di:

```
https://[username].github.io/DATASISWA/
```

Ganti `[username]` dengan username GitHub Anda.

---

**Selamat! Website Data Siswa Anda sudah online di GitHub Pages! 🎉**
