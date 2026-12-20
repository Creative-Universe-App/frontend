# My Profile and Settings

`/account` adalah My Profile dalam mode baca. Aksi Lihat detail akun menuju ringkasan, sedangkan Buka pengaturan menuju `/account/settings`. Ringkasan profil berisi avatar, nama, email, cara pengelolaan kata sandi, username, sumber akun, peran, divisi, dan tautan pengaturan. Di mobile profil berada di atas panel utama; di tablet identitas dan detail profil berdampingan; di desktop profil berada di kanan. My Profile memakai `Layout variant="header-only"` dengan area konten `single`; Settings memakai `header-side` dengan area konten `single` dan navigasi sidebar Profile, Security, dan Preferences. Setiap bagian menggunakan parameter `section` pada URL; tautan `?section=security` tetap didukung. Keduanya dapat dibuka dari Account Menu. Keduanya berada di layout Portal bersama agar navbar dan avatar tetap tampil saat berpindah antara My Profile, Settings, dan route Portal lain. Navigasi Settings memperbarui panel aktif tanpa membuat ulang navbar. Di desktop, sidebar Settings mempertahankan transisi lebar CSS tanpa snapshot View Transition agar logo tetap bisa membuka Home saat sidebar dibuka kembali.

Panel **Ringkasan akun** menampilkan Kontak, Status dan keanggotaan, serta Akses aplikasi. Akses aplikasi menampilkan pintasan prototipe ke Crea AI, Pesan, Notifikasi, dan Beranda, bukan daftar izin per Sub App. Nilai kontak yang kosong ditampilkan sebagai Belum tersedia. Status Aktif ditampilkan untuk sesi Portal yang sudah menyelesaikan onboarding dan diizinkan mengakses profil.

- Profil membaca identitas, kontak, foto, peran dan divisi dari Laravel. Divisi aktif non-Creative untuk anggota Doran diambil dari tabel departemen.
- Avatar di navbar memakai foto Portal yang sama dengan My Profile dan Settings. Navbar memperbarui avatar setelah pengguna menyimpan atau menghapus foto.
- Laravel memvalidasi koreksi nama, perubahan WhatsApp, perpindahan divisi dan foto sesuai peran akun. Foto yang didukung adalah JPEG, PNG, dan WebP hingga 5 MiB. Setelah foto dipilih, pratinjau menampilkan **Change** untuk memilih ulang dan **Save** untuk menyimpan.
- Security menampilkan sesi perangkat dan riwayat login berhasil yang tercatat. Pengguna bisa mengakhiri sesi lain atau keluar dari semua perangkat. Kata sandi Doran dikelola oleh Doran. Perubahan kata sandi Admin lokal mengikuti izin dari Laravel dan meminta login ulang setelah berhasil.
- Preferences membaca dan menyimpan tema Auto, Light, atau Dark melalui Laravel. Membuka panel mempertahankan tema yang sedang dipakai. Pilihan di panel diterapkan setelah disimpan. Bahasa mengikuti nilai yang didukung backend.

Halaman menggunakan cookie sesi yang sama dengan Login. Aksi tulis menyertakan token CSRF. Profil, preferensi, foto dan sesi tersimpan di database. Pratinjau komponen memakai fixture lokal.

Acuan produk: [View Pengaturan Akun](https://github.com/anjskurniawan/project-notes/blob/45a4c75e7d2504975b339b231a325783196f50b0/Creative%20Universe/Tampilan/Main%20App/Pengaturan%20Akun/View%20Pengaturan%20Akun.md).

Account Settings memakai SettingsSection lokal untuk menyusun SectionHeader dan konten.
Semua tab Settings memiliki padding bawah 32 px pada desktop dan mobile, ditambah safe area perangkat bila ada. Padding yang sama berlaku saat data dimuat.

## Skeleton Account Settings

Judul, deskripsi umum, label, dan tombol tetap terlihat saat data dimuat. [SettingsSkeleton](../../src/components/Account/Settings/SettingsSkeleton.tsx) membatasi skeleton pada foto dan nilai profil, divisi, data sesi aktif, riwayat masuk, serta tema. Tombol tampil nonaktif selama panel menunggu data. Pembaca layar mendapat satu status loading.

### Cache selama navigasi Portal

[Layout Portal](../../src/app/(portal)/layout.tsx) memasang [PortalAccountProvider](../../src/components/Account/AccountData.tsx). Home, My Profile, dan Settings berbagi hasil verifikasi sesi dan satu profil untuk navbar serta konten akun. Cache hanya hidup di memori tab. Keluar dari grup Portal, logout, atau memuat ulang dokumen mengakhiri cache. Laravel tetap memeriksa akses setiap permintaan.

- My Profile dan Profile memakai profil yang tersedia. Profile juga membutuhkan katalog divisi untuk anggota Doran. Saat Settings dibuka, aplikasi memuat perangkat, riwayat, preferensi, dan katalog yang diperlukan secara paralel jika belum tersedia. Permintaan baca yang masih berlangsung dibagikan oleh provider Portal, termasuk saat komponen Settings dipasang ulang. Memilih panel tidak memulai ulang permintaan. Jika permintaan gagal, panel terkait menampilkan Try again untuk memulai permintaan baru. Skeleton hanya tampil jika data yang dibutuhkan belum ada.
- Setiap panel yang berhasil dimuat tetap tersedia setelah pengguna mengunjungi Home atau My Profile. Simpan profil atau foto memperbarui profil bersama. Perubahan perangkat atau preferensi memuat ulang panel terkait. Perubahan dari perangkat lain pada data panel bisa baru terlihat setelah halaman dimuat ulang.
- Saat tab kembali terlihat, aplikasi memeriksa sesi dan profil di latar belakang. Pergantian ID atau peran memicu muat ulang. Respons sesi kedaluwarsa mengarahkan pengguna ke login.
- Kedua URL akun memuat [AccountView](../../src/app/(portal)/account/AccountView.tsx) yang sama. [Layout Account](../../src/app/(portal)/account/layout.tsx) dan Account Menu memakai [navigasi lokal](../../src/components/Account/accountNavigation.ts) untuk My Profile, Settings, dan pilihan panel. History API memperbarui URL, lalu `usePathname` dan `useSearchParams` memilih tampilan tanpa menunggu respons halaman Next.js. URL langsung dan navigasi dari Home tetap memakai Next.js.

Untuk QA mobile, perlambat respons API di Chrome dan buka tiap panel pada lebar 320–430 px. Periksa bahwa judul tetap di posisi yang sama dan halaman tidak bergulir horizontal. Kembali ke panel yang sudah dibuka dan pastikan konten langsung tampil tanpa permintaan ulang. Simpan satu perubahan dan periksa nilai terbaru setelah berpindah panel.

## Skeleton My Profile

[`AccountData`](../../src/components/Account/AccountData.tsx) meminta data profil dan merender [`ProfileSkeleton`](../../src/components/Account/Profile/ProfileSkeleton.tsx) sebagai fallback khusus `/account`. Skeleton Spectrum 2 hanya tampil pada avatar dan nilai yang menunggu data. Judul, label, dan tautan tampil sejak awal. Pembaca layar mendapat status “Memuat profil” dan placeholder visual tidak bisa menerima fokus. Jika permintaan gagal, area konten menampilkan pesan kesalahan dan tombol **Try again**.

- **Banner dan tombol.** Banner gradient langsung tampil. Teks sambutan dan nama profil baru muncul sesudah data siap. Kedua tombol menggunakan placeholder sebesar tombol aslinya dan berjajar jika ruang cukup, termasuk pada viewport mobile 390 px.
- **Ringkasan akun.** Kontak, Akses aplikasi, dan Status dan keanggotaan masing-masing memakai satu batang panjang dan tiga batang pendek yang sama panjang. Layout panel yang sama menyediakan ruang saat pemuatan dan saat konten tampil. Nilai yang pecah menjadi beberapa baris dapat menambah tinggi panel setelah data tampil.
- **Navbar.** Navbar My Profile ada pada HTML awal agar kemunculannya tidak mendorong konten ke bawah. Tombol Account mempertahankan area 32 × 32 px saat skeleton avatar Spectrum 2 berganti ke foto. Navbar menyimpan avatar yang sudah dimuat selama navigasi sisi klien di Portal.

Untuk QA, muat ulang `/account` dengan jaringan diperlambat di Chrome DevTools, lalu bandingkan ukuran tombol, posisi navbar, dan tinggi Ringkasan akun sebelum dan sesudah data tampil. Uji di desktop dan viewport sentuh 390 × 844 px. Setelah foto siap, buka Settings dan kembali ke My Profile untuk memeriksa apakah avatar tetap tampil selama navigasi.

## Temuan QA: navbar dimuat ulang saat navigasi

Saat membuka My Profile, navbar sempat menampilkan avatar bawaan sebelum foto profil muncul. Pemeriksaan kode menemukan dua pemicu. Setiap halaman membuat `Layout` sendiri sehingga navigasi dapat membuat ulang `AppShell` dan `Navbar`. Efek avatar juga bergantung pada `pathname`, sehingga perubahan URL memicu ulang `GET /api/portal/account`. Konten profil mengambil endpoint yang sama untuk kebutuhannya sendiri.

### Cara mengatasi

1. Pasang navbar bersama di layout route Portal. Layout route Account memilih variant untuk kedua halaman. Page My Profile dan Settings memasok konten melalui `children`. Pertahankan instance layout yang sama saat sidebar atau bagian Settings berubah. Gunakan ulang komponen App Frame dan aturan kepemilikannya. [Layout Guidelines](../system/LAYOUT_GUIDELINES.md#component-ownership)
2. Pertahankan `header-only` untuk My Profile dan `header-side` untuk Settings. Pilihan `section` tetap mengatur panel Settings. Tutup drawer navigasi mobile saat pilihan berpindah.
3. [Account Menu](../../src/components/Navbar/AccountMenu/AccountMenu.tsx) membaca identitas dan avatar dari profil bersama. [Provider sesi](../../src/providers/PrototypeRoleProvider.tsx) memakai cakupan yang sama untuk Home dan Account.

### Verifikasi

- Dari My Profile, buka Settings lewat Buka pengaturan, Edit profil, lalu menu akun dalam pengujian terpisah. Kembali melalui My profile di navbar. Periksa judul tab, URL, tombol Kembali dan Maju, serta Network. Perpindahan ini tidak memerlukan respons halaman `_rsc`. Di bawah 768 px, CSS menyembunyikan sidebar desktop sejak render awal. Saat reload, pastikan drawer hanya muncul setelah tombol menu ditekan.
- Buka Settings, kunjungi ketiga panel, lalu gunakan Kembali dan Maju. Pastikan judul, pilihan sidebar, dan URL cocok, drawer menutup, serta perubahan panel tidak meminta `_rsc`.
- Dari Settings, buka Home, My Profile, lalu Settings. Selama tab aktif, periksa bahwa tidak ada tambahan GET sesi atau profil, skeleton, atau indikator pemeriksaan sesi. Ulangi dengan panel Security dan Preferences yang sudah dimuat.
- Uji respons gagal dan tombol Try again. Simpan perubahan profil, periksa nama atau avatar di navbar, lalu kembali ke panel. Uji juga sesi kedaluwarsa saat tab kembali aktif dan pastikan data lama tidak tampil setelah login baru.

Kode drawer Account dimuat bersama navbar agar tap pertama tidak perlu menunggu unduhan JavaScript terpisah. Drawer dirender saat dibuka dan menggunakan profil Portal yang sudah tersedia.

Saat berpindah dari Home ke Account Settings, navbar tetap terlihat selama sesi Portal sudah terverifikasi. Navbar melakukan prefetch route Settings, dan batas Suspense memakai skeleton Settings yang sudah ada saat konten belum siap. Uji Chrome Cloud 390 × 844 dengan akun development memverifikasi bahwa navbar yang sama dan area konten tetap terlihat pada frame yang diamati.

Saat reload langsung My Profile atau Settings, navbar sudah ada di HTML awal sehingga skeleton menempati area di bawahnya sejak render pertama.

Pada pembukaan langsung atau reload `/account`, skrip `beforeInteractive` di root layout Next.js memulai request profil dan sesi dari origin yang sama sebelum hidrasi. Pembukaan langsung `/account/settings` juga memulai request sesi sebelum hidrasi, sementara profil dan data panel dimuat oleh Settings. Provider memakai respons awal sekali dalam dokumen yang sama dan mengirim request biasa jika respons awal belum disiapkan. Request verifikasi sesi memiliki batas waktu empat detik. Pada satu uji Chrome Cloud 390 × 844, request profil mulai sekitar 0,6 detik setelah reload, dibanding sekitar 2,1 detik pada pengamatan sebelumnya. Reload menghasilkan satu request profil dan satu request sesi.

Hamburger Settings dirender bersama navbar pada HTML awal. Setelah hidrasi, drawer SideNav dapat dibuka dari state navigasi lokal saat request profil dan sesi masih berjalan. Chrome Cloud 390 × 844 memverifikasi alur ini dengan kedua respons API ditahan.
