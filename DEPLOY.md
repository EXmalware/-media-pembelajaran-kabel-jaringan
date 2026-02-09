# Panduan Deploy Google Apps Script

## 📋 Langkah-langkah Deploy

### 1. Buka Google Apps Script

1. Buka browser dan pergi ke https://script.google.com
2. Klik **"New Project"** atau **"Proyek Baru"**

### 2. Upload File Code.gs

1. Di editor Apps Script, hapus kode default yang ada
2. Buka file `Code.gs` dari folder project Anda
3. Copy semua isi file `Code.gs` dan paste ke editor Apps Script
4. Klik **File > Save** atau tekan `Ctrl+S`
5. Beri nama project, misalnya: **"Data Siswa Web App"**

### 3. Upload File index.html

1. Di sidebar kiri, klik ikon **"+"** di sebelah **Files**
2. Pilih **"HTML"**
3. Beri nama file: **index** (tanpa .html)
4. Hapus kode default yang ada
5. Buka file `index.html` dari folder project Anda
6. Copy semua isi file `index.html` dan paste ke editor
7. Klik **File > Save** atau tekan `Ctrl+S`

### 4. Upload File style.css

1. Di sidebar kiri, klik ikon **"+"** di sebelah **Files**
2. Pilih **"HTML"**
3. Beri nama file: **style.css**
4. Hapus kode default yang ada
5. Buka file `style.css` dari folder project Anda
6. Copy semua isi file `style.css` dan paste ke editor
7. Klik **File > Save** atau tekan `Ctrl+S`

### 5. Upload File app.js

1. Di sidebar kiri, klik ikon **"+"** di sebelah **Files**
2. Pilih **"HTML"**
3. Beri nama file: **app.js**
4. Hapus kode default yang ada
5. Buka file `app.js` dari folder project Anda
6. Copy semua isi file `app.js` dan paste ke editor
7. Klik **File > Save** atau tekan `Ctrl+S`

### 6. Update index.html untuk Include CSS dan JS

Di Apps Script editor, buka file `index.html` dan tambahkan kode berikut:

**Setelah tag `<link>` untuk Google Fonts, tambahkan:**
```html
<style><?!= HtmlService.createHtmlOutputFromFile('style.css').getContent(); ?></style>
```

**Sebelum tag penutup `</body>`, ganti:**
```html
<script src="app.js"></script>
```

**Dengan:**
```html
<script><?!= HtmlService.createHtmlOutputFromFile('app.js').getContent(); ?></script>
```

### 7. Deploy sebagai Web App

1. Klik tombol **"Deploy"** di pojok kanan atas
2. Pilih **"New deployment"** atau **"Deployment baru"**
3. Klik ikon **gear/roda gigi** di sebelah "Select type"
4. Pilih **"Web app"**
5. Isi konfigurasi:
   - **Description**: "Data Siswa v1.0" (atau versi lainnya)
   - **Execute as**: **Me** (email Anda)
   - **Who has access**: **Anyone** (Siapa saja)
6. Klik **"Deploy"**
7. Klik **"Authorize access"** untuk memberikan izin
8. Pilih akun Google Anda
9. Klik **"Advanced"** > **"Go to [Project Name] (unsafe)"**
10. Klik **"Allow"**

### 8. Dapatkan URL Web App

1. Setelah deploy berhasil, Anda akan mendapatkan **Web app URL**
2. Copy URL tersebut
3. Buka URL di browser baru untuk mengakses website

### 9. Testing

1. Buka URL web app di browser
2. Pastikan data siswa muncul dengan benar
3. Test fitur pencarian
4. Test filter kelas
5. Test tombol refresh

## 🔄 Update Deployment (Jika Ada Perubahan)

Jika Anda melakukan perubahan pada kode:

1. Edit file yang ingin diubah di Apps Script editor
2. Klik **File > Save**
3. Klik **"Deploy"** > **"Manage deployments"**
4. Klik ikon **pensil** di deployment yang aktif
5. Ubah **Version** menjadi **"New version"**
6. Tambahkan deskripsi perubahan
7. Klik **"Deploy"**

**PENTING**: URL web app akan tetap sama, tapi perubahan akan langsung terlihat.

## ⚠️ Troubleshooting

### Data tidak muncul?
- Pastikan Sheet ID di `Code.gs` sudah benar
- Pastikan nama sheet adalah "DATA SISWA" (case-sensitive)
- Pastikan Anda sudah authorize access saat deploy

### Error "Authorization required"?
- Klik link yang muncul untuk authorize
- Pilih akun Google Anda
- Klik "Allow" untuk memberikan izin

### Perubahan tidak terlihat?
- Pastikan Anda sudah deploy dengan "New version"
- Clear cache browser (Ctrl+Shift+Delete)
- Buka URL dalam incognito/private mode

### Loading terus-menerus?
- Buka Console browser (F12)
- Lihat error message
- Pastikan semua file sudah di-upload dengan benar

## 📱 Share URL

Setelah deploy berhasil, Anda bisa share URL web app ke:
- Guru
- Siswa
- Orang tua
- Siapa saja yang membutuhkan akses data siswa

URL akan berbentuk seperti:
```
https://script.google.com/macros/s/[DEPLOYMENT_ID]/exec
```

## 🔒 Keamanan

- Web app ini **read-only** (hanya baca data)
- Tidak ada fitur edit/delete data
- Data diambil langsung dari Google Sheets
- Akses bisa dibatasi dengan mengubah "Who has access" saat deploy

---

**Selamat! Website Data Siswa Anda sudah online! 🎉**
