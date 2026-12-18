# My Profile and Settings

`/account` adalah My Profile dalam mode baca. Aksi Lihat detail akun menuju ringkasan, sedangkan Buka pengaturan menuju `/account/settings`. Ringkasan profil berisi avatar, nama, email, cara pengelolaan kata sandi, username, sumber akun, peran, divisi, dan tautan pengaturan. Di mobile profil berada di atas panel utama; di tablet identitas dan detail profil berdampingan; di desktop profil berada di kanan. My Profile memakai `Layout variant="header-only"` dengan area konten `single`; Settings memakai `header-side` dengan area konten `single` dan navigasi sidebar Profile, Security, dan Preferences. Setiap bagian menggunakan parameter `section` pada URL; tautan `?section=security` tetap didukung. Keduanya dapat dibuka dari Account Menu. Keduanya berada di layout Portal bersama agar navbar dan avatar tetap tampil saat berpindah antara My Profile, Settings, dan route Portal lain. Navigasi Settings memperbarui panel aktif tanpa membuat ulang navbar.

Panel **Ringkasan akun** menampilkan Kontak, Status dan keanggotaan, serta Akses aplikasi. Akses aplikasi menampilkan pintasan prototipe ke Crea AI, Pesan, Notifikasi, dan Beranda, bukan daftar izin per Sub App. Nilai kontak yang kosong ditampilkan sebagai Belum tersedia. Status Aktif ditampilkan untuk sesi Portal yang sudah menyelesaikan onboarding dan diizinkan mengakses profil.

- Profil membaca identitas, kontak, foto, peran dan divisi dari Laravel. Divisi aktif non-Creative untuk anggota Doran diambil dari tabel departemen.
- Avatar di navbar memakai foto Portal yang sama dengan My Profile dan Settings. Navbar memperbarui avatar setelah pengguna menyimpan atau menghapus foto.
- Laravel memvalidasi koreksi nama, perubahan WhatsApp, perpindahan divisi dan foto sesuai peran akun. Foto yang didukung adalah JPEG, PNG, dan WebP hingga 5 MiB. Setelah foto dipilih, pratinjau menampilkan **Change** untuk memilih ulang dan **Save** untuk menyimpan.
- Security menampilkan sesi perangkat dan riwayat login berhasil yang tercatat. Pengguna bisa mengakhiri sesi lain atau keluar dari semua perangkat. Kata sandi Doran dikelola oleh Doran. Perubahan kata sandi Admin lokal mengikuti izin dari Laravel dan meminta login ulang setelah berhasil.
- Preferences membaca dan menyimpan tema Auto, Light, atau Dark melalui Laravel. Bahasa mengikuti nilai yang didukung backend.

Halaman menggunakan cookie sesi yang sama dengan Login. Aksi tulis menyertakan token CSRF. Profil, preferensi, foto dan sesi tersimpan di database. Pratinjau komponen memakai fixture lokal.

Acuan produk: [View Pengaturan Akun](https://github.com/anjskurniawan/project-notes/blob/45a4c75e7d2504975b339b231a325783196f50b0/Creative%20Universe/Tampilan/Main%20App/Pengaturan%20Akun/View%20Pengaturan%20Akun.md).

Account Settings memakai SettingsSection lokal untuk menyusun SectionHeader dan konten.

## Skeleton Account Settings

Judul panel tetap tampil saat data dimuat. [SettingsSkeleton](../../src/components/Account/Settings/SettingsSkeleton.tsx) mengikuti panel yang dipilih. Profile menampilkan placeholder foto, informasi pribadi, dan divisi. Security menampilkan placeholder password, sesi aktif, dan riwayat masuk. Preferences menampilkan placeholder tema dan bahasa. Skeleton memakai layout baris dan tabel yang sama, termasuk susunan vertikal pada layar kecil. Batang teks memakai ukuran seragam untuk deskripsi dan beberapa ukuran pendek untuk nilai. Pembaca layar mendapat satu status loading dan placeholder tidak menerima fokus.

Settings memakai ulang profil dan data panel yang sudah dimuat selama halaman Settings masih terbuka. Skeleton tampil saat panel pertama kali membutuhkan data. Setelah penyimpanan, hanya profil atau panel yang terdampak yang dimuat ulang. Data tersimpan di memori halaman dan dimuat kembali jika pengguna membuka ulang Settings.

Untuk QA mobile, perlambat respons API di Chrome dan buka tiap panel pada lebar 320–430 px. Periksa bahwa judul tetap di posisi yang sama dan halaman tidak bergulir horizontal. Kembali ke panel yang sudah dibuka dan pastikan konten langsung tampil tanpa permintaan ulang. Simpan satu perubahan dan periksa nilai terbaru setelah berpindah panel.

## Skeleton My Profile

[`AccountData`](../../src/components/Account/AccountData.tsx) meminta data profil dan merender [`ProfileSkeleton`](../../src/components/Account/Profile/ProfileSkeleton.tsx) sebagai fallback khusus `/account`. Skeleton Spectrum 2 tampil di area konten sampai data tersedia. Pembaca layar mendapat status “Memuat profil” dan placeholder visual tidak bisa menerima fokus. Jika permintaan gagal, area konten menampilkan pesan kesalahan dan tombol **Try again**.

- **Banner dan tombol.** Banner gradient langsung tampil. Teks sambutan dan nama profil baru muncul sesudah data siap. Kedua tombol menggunakan placeholder sebesar tombol aslinya dan berjajar jika ruang cukup, termasuk pada viewport mobile 390 px.
- **Ringkasan akun.** Kontak, Akses aplikasi, dan Status dan keanggotaan masing-masing memakai satu batang panjang dan tiga batang pendek yang sama panjang. Layout panel yang sama menyediakan ruang saat pemuatan dan saat konten tampil. Nilai yang pecah menjadi beberapa baris dapat menambah tinggi panel setelah data tampil.
- **Navbar.** Navbar My Profile ada pada HTML awal agar kemunculannya tidak mendorong konten ke bawah. Tombol Account mempertahankan area 32 × 32 px saat skeleton avatar Spectrum 2 berganti ke foto. Navbar menyimpan avatar yang sudah dimuat selama navigasi sisi klien di Portal.

Untuk QA, muat ulang `/account` dengan jaringan diperlambat di Chrome DevTools, lalu bandingkan ukuran tombol, posisi navbar, dan tinggi Ringkasan akun sebelum dan sesudah data tampil. Uji di desktop dan viewport sentuh 390 × 844 px. Setelah foto siap, buka Settings dan kembali ke My Profile untuk memeriksa apakah avatar tetap tampil selama navigasi.

## Temuan QA: navbar dimuat ulang saat navigasi

Saat membuka My Profile, navbar sempat menampilkan avatar bawaan sebelum foto profil muncul. Pemeriksaan kode menemukan dua pemicu. Setiap halaman membuat `Layout` sendiri sehingga navigasi dapat membuat ulang `AppShell` dan `Navbar`. Efek avatar juga bergantung pada `pathname`, sehingga perubahan URL memicu ulang `GET /api/portal/account`. Konten profil mengambil endpoint yang sama untuk kebutuhannya sendiri.

### Cara mengatasi

1. Pasang navbar bersama di layout route Portal. Layout route Account memilih variant untuk kedua halaman. Page My Profile dan Settings memasok konten melalui `children`. Pertahankan instance layout yang sama saat sidebar atau bagian Settings berubah. Gunakan ulang komponen App Frame dan aturan kepemilikannya. [Layout Guidelines](../system/LAYOUT_GUIDELINES.md#component-ownership)
2. Pertahankan `header-only` untuk My Profile dan `header-side` untuk Settings. Pilihan `section` tetap mengatur panel Settings. Tutup drawer navigasi mobile saat pilihan berpindah.
3. Pertahankan avatar sepanjang navigasi dalam Portal. Cakupan verifikasi sesi bersama tetap berlaku untuk `/account` dan turunannya. Muat avatar saat navbar terpasang dan segarkan saat foto disimpan atau dihapus. Pertahankan hasil verifikasi sesi dan role di memori selama navigasi dalam Account, lalu periksa ulang saat masuk kembali dari area lain. Konten My Profile dan Settings tetap mengambil data yang diperlukan tiap panel. Laravel tetap memeriksa sesi dan izin pada setiap permintaan profil. [Layout route Account](../../src/app/(portal)/account/layout.tsx) · [Account Menu](../../src/components/Navbar/AccountMenu/AccountMenu.tsx) · [Provider sesi](../../src/providers/PrototypeRoleProvider.tsx)

Navbar berlaku selama navigasi sisi klien dalam grup Portal, termasuk saat masuk dari Home. Memuat ulang dokumen atau keluar dari grup Portal memulai instance baru saat kembali. Permintaan awal untuk avatar dan konten profil masih dapat berjalan terpisah.

### Verifikasi

- Buka `/account`, masuk ke `/account/settings`, pindah antara Profile, Security, dan Preferences, lalu kembali melalui navigasi aplikasi. Periksa di Chrome bahwa avatar tetap tampil, hanya ada satu navbar, panel terpilih sesuai URL, dan drawer mobile menutup setelah pemilihan.
- Di Network, periksa `GET /api/portal/session` dan pemicu setiap `GET /api/portal/account`. Navigasi di dalam Account tidak seharusnya memicu verifikasi sesi tambahan atau request avatar dari Account Menu. Permintaan profil dari panel baru wajar. Simpan atau hapus foto dengan akun QA, lalu pastikan avatar navbar ikut berubah. Logout dan buka Account kembali untuk memeriksa akses tanpa sesi.
- Chrome headless dengan respons API sintetis memverifikasi bahwa elemen navbar yang sama bertahan dari My Profile ke Settings dan Security, dan sidebar Settings tetap tersedia. Build produksi dan pemeriksaan HTTP `200` untuk URL Account lulus. Pembaruan setelah simpan atau hapus foto masih perlu diuji di Chrome dengan akun QA.
