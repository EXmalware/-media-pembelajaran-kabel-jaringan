# Data Siswa - Quick Start Guide

## 🚀 Cara Cepat Deploy

### 1️⃣ Buka Google Apps Script
- Pergi ke: https://script.google.com
- Klik **"New Project"**

### 2️⃣ Upload 4 File

**File 1: Code.gs**
- Hapus kode default
- Copy isi `Code.gs` → Paste
- Save (Ctrl+S)

**File 2: index (HTML)**
- Klik **+** → Pilih **HTML**
- Nama: `index`
- Copy isi `index.html` → Paste
- Save

**File 3: style.css (HTML)**
- Klik **+** → Pilih **HTML**
- Nama: `style.css`
- Copy isi `style.css` → Paste
- Save

**File 4: app.js (HTML)**
- Klik **+** → Pilih **HTML**
- Nama: `app.js`
- Copy isi `app.js` → Paste
- Save

### 3️⃣ Deploy

1. Klik **Deploy** → **New deployment**
2. Klik ⚙️ → Pilih **Web app**
3. Setting:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Klik **Deploy**
5. **Authorize access** → Pilih akun → **Allow**
6. Copy **Web app URL**

### 4️⃣ Buka Website
- Paste URL di browser
- Website siap digunakan! 🎉

---

## 📋 Checklist

- [ ] Upload Code.gs
- [ ] Upload index.html (nama: index)
- [ ] Upload style.css
- [ ] Upload app.js
- [ ] Deploy sebagai Web App
- [ ] Authorize access
- [ ] Test website

## ⚠️ Penting

- Sheet ID di `Code.gs` sudah benar: `1PuhlOEbzpzb5jb06oJZ27A0Dn5slxisP2JzSvSv1X40`
- Nama sheet harus: `DATA SISWA` (case-sensitive)
- Kolom: NIS, NAMA PESERTA DIDIK, ROMBEL, L/P

## 🔄 Update Website

Jika ada perubahan:
1. Edit file di Apps Script
2. Save
3. **Deploy** → **Manage deployments**
4. Klik ✏️ → **New version**
5. **Deploy**

URL tetap sama, perubahan langsung terlihat!

---

**Butuh bantuan detail?** Lihat [DEPLOY.md](DEPLOY.md)
