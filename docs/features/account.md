# My Profile and Settings

`/account` adalah My Profile dalam mode baca. Aksi Lihat detail akun menuju ringkasan, sedangkan Buka pengaturan menuju `/account/settings`. Ringkasan profil berisi avatar, nama, email, cara pengelolaan kata sandi, username, sumber akun, peran, divisi, dan tautan pengaturan. Di mobile profil berada di atas panel utama; di tablet identitas dan detail profil berdampingan; di desktop profil berada di kanan. My Profile memakai `Layout variant="header-only"` dengan area konten `single`; Settings memakai `header-side` dengan area konten `single` dan navigasi sidebar Profile, Security, dan Preferences. Setiap bagian menggunakan parameter `section` pada URL; tautan `?section=security` tetap didukung. Keduanya dapat dibuka dari Account Menu. Keduanya berbagi satu layout route agar navbar dan avatar tetap tampil saat berpindah antara My Profile dan Settings. Navigasi Settings memperbarui panel aktif tanpa membuat ulang navbar.

Panel **Ringkasan akun** menampilkan Kontak, Status dan keanggotaan, serta Akses aplikasi. Akses aplikasi menampilkan pintasan prototipe ke Crea AI, Pesan, Notifikasi, dan Beranda, bukan daftar izin per Sub App. Nilai kontak yang kosong ditampilkan sebagai Belum tersedia. Status Aktif ditampilkan untuk sesi Portal yang sudah menyelesaikan onboarding dan diizinkan mengakses profil.

- Profil membaca identitas, kontak, foto, peran dan divisi dari Laravel. Divisi aktif non-Creative untuk anggota Doran diambil dari tabel departemen.
- Avatar di navbar memakai foto Portal yang sama dengan My Profile dan Settings. Navbar memperbarui avatar setelah pengguna menyimpan atau menghapus foto.
- Laravel memvalidasi koreksi nama, perubahan WhatsApp, perpindahan divisi dan foto sesuai peran akun. Foto yang didukung adalah JPEG, PNG, dan WebP hingga 5 MiB. Setelah foto dipilih, pratinjau menampilkan **Change** untuk memilih ulang dan **Save** untuk menyimpan.
- Security menampilkan sesi perangkat dan riwayat login berhasil yang tercatat. Pengguna bisa mengakhiri sesi lain atau keluar dari semua perangkat. Kata sandi Doran dikelola oleh Doran. Perubahan kata sandi Admin lokal mengikuti izin dari Laravel dan meminta login ulang setelah berhasil.
- Preferences membaca dan menyimpan tema Auto, Light, atau Dark melalui Laravel. Bahasa mengikuti nilai yang didukung backend.

Halaman menggunakan cookie sesi yang sama dengan Login. Aksi tulis menyertakan token CSRF. Profil, preferensi, foto dan sesi tersimpan di database. Pratinjau komponen memakai fixture lokal.

Acuan produk: [View Pengaturan Akun](https://github.com/anjskurniawan/project-notes/blob/45a4c75e7d2504975b339b231a325783196f50b0/Creative%20Universe/Tampilan/Main%20App/Pengaturan%20Akun/View%20Pengaturan%20Akun.md).

Account Settings memakai SettingsSection lokal untuk menyusun SectionHeader dan konten.
