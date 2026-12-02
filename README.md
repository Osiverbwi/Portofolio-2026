# Website Portofolio Profesional — HALIMIK

Website portofolio statis berbasis **Astro, TypeScript, Tailwind CSS, Lucide Icons, dan validasi data Zod** dengan arah desain editorial **BLUE//SHIFT**. Seluruh informasi pribadi, pengalaman kerja, proyek, sertifikasi, dan arsip karya tersimpan terpisah di dalam folder `src/data/*.json` sehingga dapat diperbarui tanpa mengubah komponen Astro.

---

## Struktur Folder Final

```text
├── public/
│   ├── images/
│   │   ├── profile/
│   │   │   └── profile-halimik.jpg   # Foto profil utama pada Hero
│   │   ├── research/                 # Aset visual riset / eksplorasi
│   │   └── projects/                 # Aset visual proyek unggulan
│   ├── documents/
│   │   └── CV-PUBLIC.pdf             # File CV publik untuk tombol "Unduh CV"
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Education.astro
│   │   ├── Research.astro
│   │   ├── Publications.astro
│   │   ├── Projects.astro
│   │   ├── Awards.astro
│   │   └── Contact.astro
│   ├── layouts/
│   │   └── MainLayout.astro
│   ├── data/                         # 10 file JSON konten editabel
│   │   ├── profile.json
│   │   ├── experience.json
│   │   ├── education.json
│   │   ├── expertise.json
│   │   ├── publications.json
│   │   ├── research.json
│   │   ├── projects.json
│   │   ├── community-service.json
│   │   ├── awards.json
│   │   └── teaching.json
│   ├── schemas/
│   │   └── content-schema.ts         # Skema validasi Zod terpusat
│   ├── lib/
│   │   └── content.ts                # Loader data & pembentuk 6 folder Arsip Digital
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── private/
│   └── CV-MASTER.pdf                 # Arsip CV asli (tidak diterbitkan ke web publik)
├── README.md
├── package.json
└── astro.config.mjs
```

---

## Panduan Mengubah Konten Melalui File JSON

> **Tips Aman:** Saat mengedit file `.json`, pastikan tanda kutip ganda (`"..."`) dan koma antar blok tetap terjaga. Jangan menaruh koma setelah item terakhir di dalam tanda `}` atau `]`.

### 1. Mengedit Identitas, Ringkasan, Keahlian & Tautan (`src/data/profile.json`)
Buka `src/data/profile.json` untuk memperbarui:
- `fullName`, `shortTitle`, dan `shortStatement` (tampil di Hero).
- `biography` (daftar paragraf di **About.astro**).
- `skillClusters` (5 modul keahlian interaktif beserta daftar `tools`).
- `contact` (`email`, `phone`, `location`) dan `links` (`linkedin`, `dribbble`, `portfolioSlides`, `portfolioDrive`).
- Buka `src/data/expertise.json` untuk mengedit 5 daftar kepakaran horizontal, 4 tahapan proses, serta afiliasi terverifikasi.

### 2. Menambah atau Mengubah Pengalaman Kerja (`src/data/experience.json`)
Setiap posisi kerja berisi `id`, `role`, `organization`, `startDate`, `endDate`, `location`, serta daftar `divisions` (`title` dan array `items`).

### 3. Menambah Proyek atau Studi Kasus (`src/data/projects.json`)
Tambahkan objek baru ke dalam array `src/data/projects.json`. Atur `"featured": true` agar tampil di bagian **Proyek & Karya Unggulan**. Semua proyek otomatis muncul di folder Arsip Digital yang sesuai.

### 4. Menambah Eksplorasi atau Riset (`src/data/research.json`)
Tambahkan objek berisi `id`, `title`, `yearStart`, `yearEnd`, `category`, `role`, `description`, `outcomes`, `relatedLinks`, dan `featured`.

### 5. Menambah Pendidikan atau Sertifikat Baru (`src/data/education.json`)
Tambahkan riwayat pendidikan ke array `education` atau sertifikat baru ke array `certifications` beserta `credentialId`, `issuedDate`, `competencies`, dan tautan berkas PDF pada `certificateUrl`.

### 6. Menambah Penghargaan (`src/data/awards.json`)
Tambahkan objek `{ "id", "title", "issuer", "year", "category", "description" }` ke dalam array `awards.json`.

### 7. Menambah Publikasi, Pengabdian, atau Pengajaran (Opsional)
File `publications.json`, `community-service.json`, dan `teaching.json` sudah divalidasi dengan `content-schema.ts`. Bila suatu saat diisi, konten akan otomatis tampil setelah *rebuild*.

---

## Mengganti Foto Profil & CV Publik

1. **Mengganti Foto Profil:**
   Simpan foto baru ke `public/images/profile/profile-halimik.jpg` **atau** simpan dengan nama lain di `public/images/profile/` lalu perbarui `"profilePhoto"` di `src/data/profile.json`.
2. **Mengganti Berkas CV Publik:**
   Simpan berkas PDF CV terbaru ke `public/documents/CV-PUBLIC.pdf`. Biarkan arsip sumber internal tetap berada di `private/CV-MASTER.pdf`.

---

## Menjalankan & Membuild Website Secara Lokal

Pastikan **Node.js** (versi 18 atau lebih baru) sudah terpasang.

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan Astro (akses di http://localhost:3000)
npm run dev

# 3. Validasi TypeScript
npm run lint

# 4. Build situs statis produksi (menghasilkan folder dist/)
npm run build
```

---

## Panduan GitHub & Deployment ke Vercel

1. **Unggah ke GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Inisialisasi portofolio Astro Halimik"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. **Deploy ke Vercel:**
   - Masuk ke [vercel.com](https://vercel.com), klik **Add New Project**, dan pilih repositori Anda.
   - Vercel otomatis mengenali **Astro** (`astro build`, Output Directory: `dist`).
   - Klik **Deploy**. Setiap pembaruan file JSON yang di-push ke GitHub akan otomatis memperbarui website.
