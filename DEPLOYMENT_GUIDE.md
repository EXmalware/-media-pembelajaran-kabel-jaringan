# Panduan Deploy: Apps Script sebagai API + GitHub Pages

## 🎯 Metode Terbaik: Apps Script API + GitHub Pages

**Kelebihan:**
- ✅ **Tidak perlu API Key Google Sheets**
- ✅ **Lebih aman** (data diakses via Apps Script)
- ✅ **Hosting gratis** di GitHub Pages
- ✅ **Update mudah** (tinggal git push)
- ✅ **Unlimited quota** dari Apps Script

---

## 📋 Langkah 1: Deploy Apps Script sebagai API

### 1.1 Buka Google Apps Script
- Pergi ke: https://script.google.com
- Klik **New Project**

### 1.2 Upload Code.gs
1. Hapus kode default yang ada
2. Copy **SEMUA** isi file `Code.gs` dari project Anda
3. Paste ke editor Apps Script
4. Klik **File > Save** atau tekan `Ctrl+S`
5. Beri nama project: **"Data Siswa API"**

### 1.3 Deploy sebagai Web App
1. Klik **Deploy** (pojok kanan atas)
2. Pilih **New deployment**
3. Klik ikon **⚙️** di sebelah "Select type"
4. Pilih **Web app**
5. Isi konfigurasi:
   - **Description**: "Data Siswa API v1"
   - **Execute as**: **Me** (email Anda)
   - **Who has access**: **Anyone** ⚠️ PENTING!
6. Klik **Deploy**
7. Klik **Authorize access**
8. Pilih akun Google Anda
9. Klik **Advanced** → **Go to [Project Name] (unsafe)**
10. Klik **Allow**

### 1.4 Copy URL Deployment
- Setelah deploy berhasil, Anda akan mendapat **Web app URL**
- URL akan berbentuk: `https://script.google.com/macros/s/AKfycby.../exec`
- **COPY URL INI** - Anda akan membutuhkannya di langkah berikutnya

---

## 📋 Langkah 2: Setup GitHub Pages

### 2.1 Update app.js
1. Buka file `app.js` di project Anda
2. Cari baris pertama:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL';
   ```
3. Ganti dengan URL yang Anda copy tadi:
   ```javascript
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```
4. Save file

### 2.2 Push ke GitHub
```bash
# Inisialisasi Git (jika belum)
git init

# Add files
git add index.html app.js style.css README.md .gitignore

# Commit
git commit -m "Initial commit: Data Siswa Website"

# Add remote (ganti [username] dengan username GitHub Anda)
git remote add origin https://github.com/[username]/DATASISWA.git

# Push
git branch -M main
git push -u origin main
```

### 2.3 Aktifkan GitHub Pages
1. Buka repository di GitHub
2. Klik **Settings** (tab paling kanan)
3. Scroll ke bawah, klik **Pages** di sidebar kiri
4. Di **Source**, pilih:
   - Branch: **main**
   - Folder: **/ (root)**
5. Klik **Save**
6. Tunggu 1-2 menit
7. URL website akan muncul: `https://[username].github.io/DATASISWA/`

---

## ✅ Testing

1. **Buka URL GitHub Pages** Anda
2. Website akan loading
3. Data siswa akan muncul dari Google Sheets
4. Test fitur:
   - ✅ Search (cari nama/NIS/kelas)
   - ✅ Filter kelas
   - ✅ Refresh button

---

## 🔄 Update Website

### Update Data di Google Sheets
- Edit langsung di Google Sheets
- Klik tombol **Refresh** di website
- Data akan update otomatis

### Update Code Website
```bash
# Edit file (index.html, app.js, atau style.css)
git add .
git commit -m "Update: deskripsi perubahan"
git push
```
- GitHub Pages akan auto-update dalam 1-2 menit

### Update Apps Script
1. Edit `Code.gs` di Apps Script editor
2. Save
3. **Deploy** → **Manage deployments**
4. Klik ✏️ (edit) di deployment yang aktif
5. **Version**: **New version**
6. **Deploy**
- URL tetap sama, tidak perlu update `app.js`

---

## 📁 File yang Digunakan

```
DATASISWA/
├── Code.gs          # ← Upload ke Apps Script
├── index.html       # ← Push ke GitHub
├── app.js           # ← Push ke GitHub (update URL)
├── style.css        # ← Push ke GitHub
├── .gitignore       # ← Push ke GitHub
└── README.md        # ← Push ke GitHub
```

**File yang TIDAK perlu:**
- ❌ `index-appsscript.html` (tidak dipakai)
- ❌ `app-appsscript.js` (tidak dipakai)
- ❌ `DEPLOY.md` (untuk metode lama)
- ❌ `QUICKSTART.md` (untuk metode lama)

---

## ⚠️ Troubleshooting

### Data tidak muncul?
1. Buka Console browser (F12)
2. Cek error message
3. Pastikan Apps Script URL di `app.js` sudah benar
4. Pastikan Apps Script di-deploy dengan **"Who has access: Anyone"**

### Error CORS?
- Pastikan Apps Script di-deploy sebagai **Web app**
- Pastikan **"Who has access"** diset ke **"Anyone"**

### Error 404 di Apps Script?
- Pastikan URL Apps Script benar
- Pastikan deployment masih aktif
- Coba deploy ulang dengan **New version**

### Data tidak update?
- Klik tombol **Refresh** di website
- Clear cache browser (Ctrl+Shift+Delete)
- Buka dalam incognito mode

---

## 🎉 Selesai!

Website Anda sekarang:
- ✅ Hosted gratis di GitHub Pages
- ✅ Data dari Google Sheets via Apps Script
- ✅ Tidak perlu API Key
- ✅ Aman dan cepat
- ✅ Mudah di-update

**URL Website:** `https://[username].github.io/DATASISWA/`

---

## 📞 Bantuan

Jika ada masalah:
1. Cek console browser (F12) untuk error
2. Pastikan semua langkah sudah diikuti
3. Cek Apps Script execution logs di Apps Script editor

**Selamat! Website Data Siswa Anda sudah online! 🚀**
