# Preview Creative Universe di Codex Cloud

Panduan ini berlaku untuk workspace Codex Cloud dan preview pribadi. Periksa konfigurasi environment pada setiap sesi karena port dan hostname dapat berubah.

1. Temukan root checkout frontend dengan `git rev-parse --show-toplevel`. Periksa `git remote -v` dan `git status --short`. Jalankan langkah berikut dari root checkout tersebut.
2. Periksa status environment dan portal HTTP yang aktif melalui `cloud_environment.environment_status`. Catat port dan hostname dari URL portal yang sesuai. Pada environment yang dipakai saat panduan ini dibuat, port-nya adalah `200`. Jangan menganggap hostname atau port tersebut tetap berlaku untuk environment lain.
3. Periksa proses Next.js dan listener pada port tersebut. Gunakan server development untuk checkout ini. Jika server sudah berjalan dengan port dan `CLOUD_PREVIEW_HOSTNAME` yang benar, gunakan kembali. Jika perlu menjalankan ulang, hentikan hanya server aplikasi yang relevan.
4. Jalankan perintah berikut dari root repository, dengan mengganti nilai contoh sesuai portal aktif. Hostname tidak menyertakan `https://`, port, atau path.

   ```bash
   CLOUD_PREVIEW_HOSTNAME=<hostname-preview-aktif> npm run dev -- --hostname 0.0.0.0 --port <port-preview-aktif>
   ```

   Misalnya, jika portal aktif menggunakan port `200` dan hostname `example--200--preview.chatgpt.site`:

   ```bash
   CLOUD_PREVIEW_HOSTNAME=example--200--preview.chatgpt.site npm run dev -- --hostname 0.0.0.0 --port 200
   ```

5. Pastikan `next.config.ts` meneruskan `CLOUD_PREVIEW_HOSTNAME` ke `allowedDevOrigins`. Jika tidak ada, periksa versi checkout dan konfigurasi sebelum memperbaikinya. Konfigurasi tersebut diperlukan agar Next.js mengizinkan resource development dan Fast Refresh dari hostname preview.
6. Verifikasi di browser dengan ukuran layar mobile. Pastikan pemilih role tampil, pilih role dan tekan **Continue**, lalu pastikan Home terbuka. Periksa konsol dan koneksi WebSocket untuk memastikan Fast Refresh tersambung, misalnya melalui pesan `[HMR] connected`. HTTP 200 saja tidak cukup. Jika pengujian menggunakan hostname yang diarahkan ke localhost atau gateway tidak dapat diakses, jelaskan batasannya dan jangan menyatakan akses dari HP telah terverifikasi.
7. Bagikan URL HTTP preview yang dikembalikan status environment, termasuk route yang diminta. Jika muncul halaman putih, periksa error browser, log server, kegagalan memuat JavaScript, dan pesan `Blocked cross-origin request` sebelum menyimpulkan penyebabnya.

Preview ini menggunakan mode development, bukan production build. Pastikan server tetap berjalan selama preview digunakan. Hostname untuk `allowedDevOrigins` bersifat konfigurasi proses dan perlu disetel kembali saat server dijalankan ulang.
