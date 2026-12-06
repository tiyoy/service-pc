# Putra Kiray Teknik - Landing Page

Landing page statis untuk **Putra Kiray Teknik**, layanan perbaikan komputer dan elektronik di Cibinong, Kabupaten Bogor.

Tagline: **"Semua Rusak? Kita Benerin!"** — Cek gratis + jemput unit area Cibinong.

## Fitur

- Hero section dengan promo cek gratis & jemput unit.
- Enam kategori layanan: komputer & laptop, HP, printer, elektronik rumah tangga, jaringan kantor, serta CCTV.
- Section keunggulan, pilihan layanan, alur servis, serta update terbaru dari Facebook.
- Desain responsif dengan tema gelap biru safir dan aksen citron.
- Animasi ringan: canvas gelembung, aurora, hover tilt, dan carousel update dengan autoplay yang berhenti serta menampilkan tombol prev/next saat kursor di atas kartu.
- Formulir konsultasi dengan validasi nomor HP opsional yang membuka WhatsApp berisi pesan konsultasi yang sudah terisi.
- Tombol kontak langsung ke WhatsApp dan lokasi Google Maps resmi.

## Struktur Folder

```text
landingpage-service-pc/
├── index.html                  # Halaman utama
├── README.md                   # Dokumentasi proyek
├── css/
│   └── style.css               # Seluruh styling & animasi
├── js/
│   └── script.js               # Interaksi, animasi, dan handler form
└── assets/
    └── img/
        ├── brand/
        │   ├── logo-putra-kiray.png
        │   └── cover-putra-kiray.webp
        ├── layanan/
        │   ├── layanan-hp.jpg
        │   ├── layanan-printer.jpg
        │   ├── layanan-elektronik.jpg
        │   ├── layanan-jaringan.jpg
        │   └── layanan-cctv.jpg
        └── ui/
            ├── cursor-arrow.png
            └── cursor-pointer.png
```

## Teknologi

- HTML5 semantik
- CSS3 (custom properties, grid, flexbox, animasi)
- JavaScript vanilla (tanpa framework/build tool)
- Google Fonts: Inter & Space Grotesk

## Menjalankan Secara Lokal

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
```

Lalu akses `http://localhost:8000`.

## Kustomisasi

- **Warna & tema**: ubah variabel di blok `:root` pada `css/style.css`.
- **Konten & layanan**: edit teks di `index.html`.
- **Kontak**: ganti tautan WhatsApp `https://wa.me/6285692499959` dan URL lokasi Google Maps bila nomor/alamat berubah.
- **Gambar**: ganti file di `assets/img/` dengan nama file yang sama agar tidak perlu mengubah path.

## Catatan

- Proyek ini tidak memiliki backend. Formulir konsultasi membuka WhatsApp dengan pesan konsultasi yang sudah terisi otomatis.
- Aset gambar dan update layanan diambil dari halaman Facebook [Putra Kiray Teknik](https://www.facebook.com/putrakirayteknik).
- Nomor WhatsApp, alamat, dan titik lokasi mengikuti listing Google Maps Putra Kiray Teknik: **+62 856-9249-9959**, Gg. Kodim, Tengah, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16914.

## Performa

- Canvas partikel dibatasi 30fps, memakai sprite cache, dan dimatikan di mobile/reduced-motion.
- Filter blur besar dan `backdrop-filter` pada area luas dihapus.
- Gambar dikompresi, diberi dimensi eksplisit, `loading="lazy"`, dan `decoding="async"`.
- Animasi non-esensial dinonaktifkan pada perangkat mobile dan pengguna `prefers-reduced-motion`.

---

© 2026 Putra Kiray Teknik. Layanan Perbaikan Komputer & Elektronik Cibinong.
