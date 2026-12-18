# Mukti Website – Deployment

Versi ini berasal dari Mukti Website Lokal v2 dan Revisi 1 yang telah disetujui. Untuk presentasi, satu URL HTTPS menampilkan website, menerima permintaan penawaran, dan menyediakan chatbot Gemini.

## Arsitektur

- Frontend: HTML, CSS, JavaScript, foto dan PDF yang dilayani Cloudflare Workers Static Assets.
- Backend: Cloudflare Worker (`backend/worker.js`) dengan API `/api/chat`, `/api/chat/status`, dan `/api/quotes`.
- Database: Cloudflare D1 (SQLite serverless), tabel `quotes` dan `daily_usage`.
- AI: Google Gemini Developer API, model `gemini-3.1-flash-lite`, via REST dari backend.
- Formulir menyimpan nama, email, perusahaan opsional, jenis material, jumlah, lokasi, persetujuan, waktu, bahasa, dan status. Pengunjung memperoleh ID referensi dan pilihan menindaklanjuti melalui WhatsApp. Belum ada notifikasi email otomatis.
- Quote hanya dapat dilihat melalui akun Cloudflare yang memiliki akses D1. Tidak ada API publik daftar quote.

Paket gratis Cloudflare Workers memiliki kuota eksekusi API 100.000/hari dengan aset statis gratis. D1 Free menyediakan 5 juta baris dibaca/hari, 100.000 baris ditulis/hari, dan penyimpanan total 5 GB per akun. Gemini 3.1 Flash-Lite memiliki kuota Free Tier teks. Kuota aktif Gemini dapat berbeda menurut akun dan diperiksa di AI Studio. Aplikasi membatasi percobaan AI menjadi 30/hari UTC dan quote menjadi 100/hari UTC (dapat disesuaikan di `wrangler.jsonc`); jika Gemini kosong, gagal, atau kuota tercapai, chatbot kembali ke FAQ lokal. Gunakan Workers Free dan proyek Gemini Free Tier tanpa mengaktifkan billing jika ingin menghindari biaya layanan. URL `workers.dev` sudah termasuk hosting gratis, tanpa membeli domain.

## 1. Jalankan lokal dulu

Ekstrak ZIP, buka folder yang memuat `package.json` di VS Code, dan gunakan Node.js 22.19+ (Node.js 24 LTS disarankan).

```bash
npm start
```

Buka http://127.0.0.1:4173. Server lokal menyimpan quote ke `.local/mukti.sqlite`, membuat tabel secara otomatis, dan memakai kode backend yang sama dengan deployment. Tidak perlu memasang Wrangler untuk preview ini. Untuk mengaktifkan Gemini lokal, salin `.dev.vars.example` menjadi `.dev.vars` dan isi `GEMINI_API_KEY`. Restart server. Jika key kosong, gunakan FAQ.

Uji otomatis:

```bash
npm test
```

## 2. Buat API key Gemini

1. Buka https://aistudio.google.com/apikey dan masuk dengan akun Google yang digunakan untuk demo.
2. Buat atau pilih proyek Free Tier, buat API key, lalu simpan secara pribadi. Cek kuota aktif di https://aistudio.google.com/rate-limit.
3. Jangan memasukkan key ke file frontend, Git, WhatsApp, atau tangkapan layar presentasi. Key live dimasukkan sebagai secret Worker pada langkah 4.

## 3. Siapkan Cloudflare Workers dan D1

Buat akun gratis melalui https://dash.cloudflare.com, lalu buka terminal di folder proyek.

```bash
npm ci
npx wrangler login
npx wrangler d1 create mukti-quotes
```

Login dilakukan melalui browser. Saat Wrangler menampilkan ID database, salin UUID tersebut. Buka `wrangler.jsonc` dan ganti `database_id` bernilai `00000000-0000-0000-0000-000000000000` dengan ID yang sebenarnya. Pertahankan binding `DB` dan nama database yang dibuat. Jika CLI menawarkan penambahan binding otomatis, pilih manual agar konfigurasi hanya memiliki satu binding DB.

Jalankan migrasi pada database remote yang baru dibuat:

```bash
npm run db:remote
```

Jika ditanya konfirmasi, lanjutkan. Untuk menggunakan emulator D1 di laptop, jalankan `npm run db:local` kemudian `npm run dev`; database emulasi Wrangler berbeda dari SQLite `npm start`.

## 4. Deploy dan aktifkan Gemini

```bash
npm run deploy
npx wrangler secret put GEMINI_API_KEY
```

Masukkan key dari AI Studio pada prompt secret, bukan sebagai argumen command. Deploy awal mengunggah aset dan Worker; perintah secret mengaktifkan Gemini. Jika diminta membuat subdomain workers.dev, ikuti petunjuk akun Cloudflare. Buka URL HTTPS yang dicetak oleh Wrangler (contoh format `https://mukti-website.<subdomain-akun>.workers.dev`). Jika nama Worker sudah digunakan untuk aplikasi lain, ubah `name` di konfigurasi sebelum deploy. Pada redeploy, jalankan kembali `npm run deploy`; secret telah tersimpan di Cloudflare.

## 5. Skenario presentasi

1. Akses URL dari laptop dan ponsel. Pastikan logo dan 20 aset mitra, navigasi, ID/EN, seluruh aset serta PDF tetap tampil.
2. Klik Mukti Care. Ajukan pertanyaan di luar template FAQ, misalnya "Kapan Mukti berdiri dan kegiatan CSR apa yang dilakukan pada 2015–2017?" Jawaban yang berhasil berasal dari Gemini berlabel Mukti Care · Gemini. Label "Gemini siap" berarti key sudah dikonfigurasi; bukan bukti bahwa panggilan provider berhasil.
3. Klik Request a quote. Gunakan data dummy seperti Demo Customer, demo@example.com, Demo Company, Kabel, 20 kg, Bekasi, centang persetujuan, lalu kirim. Catat referensi sukses dan cek row pada database D1.
4. Lihat Cloudflare Dashboard > Storage & databases > D1 > mukti-quotes > Console dan jalankan query ini (hanya di akun yang berwenang):

   ```sql
   SELECT id, created_at, name, email, company, material, quantity, pickup_location, status
   FROM quotes ORDER BY created_at DESC LIMIT 20;
   ```

   Alternatif terminal:
   ```bash
   npx wrangler d1 execute DB --remote --command "SELECT id, created_at, company, material, quantity, status FROM quotes ORDER BY created_at DESC LIMIT 20"
   ```

5. Coba submit ulang setelah gangguan jaringan; ID yang sama mencegah duplikasi pada form yang sama. Jika kuota AI habis, chatbot tetap dapat menjawab lewat FAQ.

## Pemeliharaan dan data

Ini konfigurasi demo perusahaan. Quote dan alamat email disimpan pada D1, tidak dimasukkan dalam prompt Gemini. Input chatbot berupa pertanyaan umum dan pengetahuan website publik; teks percakapan dikirim ke API Gemini Free Tier. Google dapat menggunakan data layanan gratis untuk peningkatan produk. UI meminta pengunjung tidak memasukkan data pribadi/rahasia; backend juga menangani pola email/nomor telepon yang terdeteksi secara lokal. Penyaringan tersebut tidak menjamin pengenalan semua data sensitif. Gunakan data fiktif selama demo. Sebelum penggunaan operasional perusahaan, tentukan kebijakan privasi, masa penyimpanan, akses petugas, mitigasi spam lebih lanjut dan pilihan layanan AI sesuai ketentuan perusahaan.

Editor UI menggunakan VS Code: `frontend/style.css` (tampilan), `frontend/app.js` (beranda, navigasi dan fitur formulir), `frontend/pages.js` (konten), `frontend/knowledge.js` (FAQ/lokasi). Untuk mengubah model, ganti variabel `GEMINI_MODEL` di `wrangler.jsonc` sesuai Free Tier yang aktif.

## Rujukan resmi

- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/d1/reference/migrations/
- https://ai.google.dev/gemini-api/docs/pricing
- https://ai.google.dev/gemini-api/docs/rate-limits
- https://ai.google.dev/gemini-api/terms
