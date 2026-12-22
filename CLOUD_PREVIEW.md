# Preview Creative Universe di Codex Cloud

Gunakan [setup frontend](README.md#development) dari root Git checkout frontend.
Untuk environment bersama `docs`, `frontend`, dan `backend`, ikuti [checklist pilot
Cloud](../docs/feasibility/CLOUD_ENVIRONMENT.md#checklist-pilot-codex-cloud).
Preview prototype berjalan mandiri dengan data sintetis.

1. Periksa remote, SHA, status Git, dan proses Next dari checkout ini. Gunakan port
   yang kosong, misalnya `3000`, dan mulai server pada `0.0.0.0` bila task akan
   memakai gateway. Gunakan `127.0.0.1` untuk pemeriksaan di browser dalam VM.
2. Jika **HTTP Previews** tersedia, tambahkan port server di pengaturan task,
   pilih **Apply** lalu **Apply to this chat**. Buka link HTTPS privat untuk
   mendapatkan hostname aktual. Gunakan hostname tanpa skema, port, atau path.
3. Restart proses Next milik task dengan hostname tersebut agar `next.config.ts`
   memasukkannya ke `allowedDevOrigins`. Contoh di bawah menggunakan port 3000
   dan hostname ilustrasi.

   ```sh
   CLOUD_PREVIEW_HOSTNAME=preview.example.test npm run dev -- --hostname 0.0.0.0 --port 3000
   ```

   ```powershell
   $env:CLOUD_PREVIEW_HOSTNAME = 'preview.example.test'
   npm run dev -- --hostname 0.0.0.0 --port 3000
   ```

4. Buka link privat dari perangkat target. Pada viewport mobile, pilih role,
   tekan **Continue**, lalu verifikasi Home dan pemuatan aset JavaScript. Periksa
   koneksi WebSocket HMR dan konsol. Jika muncul halaman putih, cocokkan port,
   log server, origin request dan kegagalan pemuatan aset. Saat hostname berubah,
   ulangi langkah restart. Catat apakah pengujian melalui loopback atau gateway.
5. Hapus port dari HTTP Previews dan hentikan server milik task setelah selesai.

Laporan hasil pilot Cloud berada di [Cloud Environment](../docs/feasibility/CLOUD_ENVIRONMENT.md).
[OpenAI HTTP Previews](https://learn.chatgpt.com/docs/environments/cloud-environments#preview-an-app-or-connect-over-ssh) ·
[Next.js allowedDevOrigins](https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins)

## API Laravel staging

Tambahkan `CU_PORTAL_STAGING=1` ke lingkungan proses Next.js atau ke
`.env.development.local`, lalu restart frontend. Dalam mode development,
route handler Next.js meneruskan `/api/portal/*` ke
`https://creative.doran.id/stage/api/portal/*` melalui origin frontend.
Mode staging mengambil prioritas jika `CU_LOCAL_LOGIN_ORIGIN` juga terisi.
Pada proyek `cu-frontend` di Vercel, gateway yang sama aktif ketika
`VERCEL=1` dan `CU_PORTAL_STAGING=1`. Gunakan environment Production dan
Preview untuk konfigurasi staging di Vercel. Proses development lokal tetap
menggunakan pilihan `CU_LOCAL_LOGIN_ORIGIN` atau `CU_PORTAL_STAGING` miliknya.
Request ke `/` tanpa cookie langsung diarahkan ke `/login`. Halaman login
memulai CSRF saat dibuka dan memakai respons yang masih baru saat submit.
Sediakan `CU_STAGING_PORTAL_GATEWAY_TOKEN` sebagai secret proses Next.js
dengan nilai yang sama seperti pada Laravel staging. Route handler
mengirimkannya ke Laravel lewat header `X-CU-Staging-Gateway`.

Untuk mengecek kesiapan login, panggil `GET /api/portal/csrf` melalui
frontend. Endpoint perlu merespons `204` dan mengirim cookie CSRF yang
berlaku pada origin frontend. Gateway mencoba ulang GET CSRF sekali saat
koneksi ke Laravel gagal, dengan batas total 30 detik. Respons `502`
menunjukkan gateway gagal mendapat respons dari Laravel. Respons `503`
menunjukkan token belum tersedia di proses Next.js. Jika Laravel merespons `404`, cek aktivasi
profil staging dan kesesuaian token pada kedua server.

Di tab Network, `Server-Timing` memisahkan `laravel` (pemrosesan di backend)
dan `gateway_upstream` (waktu Next.js menunggu header respons Laravel).
Bandingkan keduanya dengan durasi di browser saat menyelidiki request lambat.
