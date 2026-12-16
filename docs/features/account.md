# My Profile and Settings

`/account` adalah My Profile dalam mode baca. Aksi Lihat detail akun menuju ringkasan, sedangkan Buka pengaturan menuju `/account/settings`. Ringkasan profil berisi avatar, nama, email, cara pengelolaan kata sandi, username, sumber akun, peran, divisi, dan tautan pengaturan. Di mobile profil berada di atas panel utama; di tablet identitas dan detail profil berdampingan; di desktop profil berada di kanan. My Profile memakai `Layout variant="header-only"` dengan area konten `single`; Settings memakai `header-side` dengan area konten `single` dan navigasi sidebar Profile, Security, dan Preferences. Setiap bagian menggunakan parameter `section` pada URL; tautan `?section=security` tetap didukung. Keduanya dapat dibuka dari Account Menu.

Panel **Ringkasan akun** menampilkan Kontak, Status dan keanggotaan, serta Akses aplikasi. Akses aplikasi menampilkan pintasan prototipe ke Crea AI, Pesan, Notifikasi, dan Beranda, bukan daftar izin per Sub App. Nilai kontak yang kosong ditampilkan sebagai Belum tersedia. Status akun memakai kondisi fixture yang didukung prototipe; status onboarding tidak ditampilkan pada ringkasan.

- User non-Creative dapat melakukan koreksi ringan pada nama dan memilih divisi non-Creative aktif dari katalog mock. Creative Agent dan Leader dapat memperbarui WhatsApp. Username dan email Doran mengikuti sumber.
- Semua fixture mewakili akun aktif yang sudah menyelesaikan onboarding. Foto JPEG, PNG, dan WebP hingga 5 MiB dapat dipratinjau, disimpan, atau dihapus. Penghapusan memulihkan avatar inisial.
- Sesi perangkat lain dapat diakhiri satu per satu. Keluar dari semua perangkat mengosongkan daftar sesi akun simulasi dan membuka Login. Perubahan kata sandi hanya tersedia untuk fixture Admin lokal dan menyisakan sesi saat ini.
- Preferensi tema Auto, Terang, dan Gelap digunakan oleh Spectrum Provider serta Theme Switch pada Navbar. Tema awal adalah Terang sebelum pengguna menyimpan preferensi. Bahasa pengaturan akun adalah bahasa Inggris.

Perubahan profil, foto, sesi, dan kata sandi berlaku dalam memori selama aplikasi terbuka. Preferensi tema tersimpan di browser dan mengikuti perangkat ketika Auto dipilih. Login dan keamanan menggunakan simulasi frontend; data riwayat dan katalog menggunakan fixture. Ambang koreksi nama merupakan aturan prototipe sementara.

Acuan produk: [View Pengaturan Akun](https://github.com/anjskurniawan/project-notes/blob/45a4c75e7d2504975b339b231a325783196f50b0/Creative%20Universe/Tampilan/Main%20App/Pengaturan%20Akun/View%20Pengaturan%20Akun.md).

Account Settings memakai SettingsSection lokal untuk menyusun SectionHeader dan konten.
