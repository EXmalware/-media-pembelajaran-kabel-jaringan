# Data Siswa - Sistem Informasi Sekolah

Website modern untuk menampilkan data siswa dari Google Sheets dengan fitur pencarian dan filter berdasarkan kelas.

## 🎯 Fitur

- ✨ **UI/UX Modern** dengan dark theme dan glassmorphism
- 🔍 **Pencarian Real-time** berdasarkan Nama, NIS, atau Kelas
- 🎓 **Filter Kelas** untuk menampilkan siswa per rombel
- 📊 **Statistik Real-time** total siswa dan data yang ditampilkan
- 🎨 **Animasi Smooth** untuk loading dan transisi
- 📱 **Responsive Design** untuk semua ukuran layar
- 🔄 **Refresh Data** untuk memperbarui data dari Google Sheets

## 🚀 Cara Setup

### Metode: GitHub Pages (Recommended untuk Hosting)

Website ini bisa di-hosting gratis di GitHub Pages dan menggunakan Google Sheets API untuk mengakses data.

**Langkah Singkat:**
1. Dapatkan Google Sheets API Key
2. Update API Key di `app.js`
3. Push ke GitHub repository
4. Aktifkan GitHub Pages
5. Website online!

**Panduan Lengkap:** Lihat file [GITHUB_DEPLOY.md](GITHUB_DEPLOY.md) untuk instruksi detail step-by-step.

### Konfigurasi Google Sheets

1. Pastikan Google Sheets Anda memiliki sheet bernama **"DATA SISWA"**
2. Pastikan sheet memiliki kolom dengan urutan:
   - NIS
   - NAMA PESERTA DIDIK
   - ROMBEL
   - L/P
3. Ubah sharing settings menjadi **"Anyone with the link can view"**
4. Sheet ID sudah benar di `app.js`: `1PuhlOEbzpzb5jb06oJZ27A0Dn5slxisP2JzSvSv1X40`

## 📁 Struktur File

```
DATASISWA/
├── index.html          # Halaman utama
├── style.css           # Styling dengan animasi
├── app.js              # Logic dan Google Sheets API integration
├── .gitignore          # Git ignore file
├── README.md           # Dokumentasi
└── GITHUB_DEPLOY.md    # Panduan deploy ke GitHub Pages
```

**File untuk Apps Script (opsional):**
- `Code.gs` - Backend Google Apps Script
- `DEPLOY.md` - Panduan deploy Apps Script
- `QUICKSTART.md` - Quick start Apps Script

## 🎨 Fitur UI/UX

### Animasi
- ✅ Loading screen dengan spinner
- ✅ Fade in/slide animations untuk setiap elemen
- ✅ Hover effects pada cards dan table rows
- ✅ Smooth transitions untuk semua interaksi
- ✅ Floating animation pada logo
- ✅ Number counter animation untuk statistik

### Design Elements
- 🌙 Dark theme dengan gradient colors
- 💎 Glassmorphism effects
- 🎨 Modern color palette (Purple, Pink, Teal)
- 📐 Consistent spacing dan typography
- 🔤 Inter font family untuk readability
- 🖼️ Logo sekolah dengan floating animation

## 🔧 Troubleshooting

### Data tidak muncul?
1. Buka Console browser (F12) dan cek error
2. Pastikan API Key sudah benar di `app.js`
3. Pastikan Google Sheets API sudah diaktifkan di Google Cloud Console
4. Pastikan Google Sheets sudah public (Anyone with link can view)
5. Pastikan nama sheet adalah "DATA SISWA" (case-sensitive)

### Error 403 Forbidden?
- Cek API Key restrictions di Google Cloud Console
- Pastikan HTTP referrer sudah ditambahkan untuk domain GitHub Pages Anda
- Pastikan Google Sheets API sudah diaktifkan

### Error 404 Not Found?
- Cek Sheet ID di `app.js` sudah benar
- Pastikan nama sheet "DATA SISWA" ada di Google Sheets

### Website tidak update?
- Clear cache browser (Ctrl+Shift+Delete)
- Buka dalam incognito/private mode
- Tunggu beberapa menit setelah push ke GitHub

## 📝 Catatan

- Website ini hanya untuk **menampilkan data** (read-only)
- Data diambil langsung dari Google Sheets via API
- Tidak ada data yang disimpan di browser
- Gunakan tombol Refresh untuk update data terbaru
- Website bisa di-host gratis di GitHub Pages

## 🔐 Keamanan

- Website bersifat read-only (tidak bisa edit data)
- API Key sebaiknya dibatasi dengan HTTP referrer restrictions
- Batasi API Key hanya untuk Google Sheets API
- Monitor quota usage di Google Cloud Console
- Jangan share API Key di tempat lain

## 📱 Browser Support

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 📄 License

Free to use for educational purposes.

---

**Dibuat dengan ❤️ menggunakan HTML5, CSS3, dan Vanilla JavaScript**
