# Rancangan view ODCS Design

**Status usulan untuk review.** Irisan pertama mencakup satu brief Design internal dari draft sampai ACC. Gunakan nama kategori, Designer, dan tanggal sintetis untuk membaca wireframe. Rancangan mengembangkan FE-08/FE-09 dan mengikuti pemisahan ACC brief dari persetujuan hasil. [Alur Draft → Submit → ACC](../../../docs/knowledge/odcs-design-draft-submit-acc.md)

## Route produk

Buka `/odcs` dengan sesi Portal yang sudah selesai onboarding. Sidebar memakai layout `header-side` dan role dari sesi Laravel. Ikuti contoh expandable sidebar di `/playground/sidenav`: lebar desktop 208 px saat terbuka, `NavigationItem` bersama dengan ikon Spectrum 2, dan toggle di dalam panel. Hamburger di Navbar tetap khusus mobile untuk membuka drawer. Tautan playground ODCS lama mengarah ke route produk.

Irisan pertama memuat daftar dan detail request Design serta membuat atau menyunting draft Design lewat API Laravel. Client membuka draft dari sidebar. SPV Design membuat draft Design dari **New Request**. Tombol Manager menunggu konfirmasi cakupan. **New Task** menunggu izin dan alur pembuatan task. Menu yang masih dijadwalkan menampilkan statusnya. Submit, ACC dan workflow Video belum terhubung dalam UI ini.

## Peta view dan akses

Setiap item SideNav membuka view di `/odcs` lewat hash yang sesuai. Menu yang belum memiliki integrasi menampilkan pratinjau frontend: tujuan view dan struktur informasi, tanpa data contoh atau aksi yang belum tersedia. Daftar dan editor Design yang sudah terhubung tetap memakai data Laravel.

Untuk role pengguna biasa (Client di ODCS), **Overview** menampilkan Summary Metrics, Need Attention, Active Requests, Upcoming, Request Distribution, Recent Deliveries dan Draft Requests dengan data contoh, bukan data akun. Need Attention menghitung tindakan client yang diperlukan dan dapat tumpang tindih dengan status request; daftar ringkas memakai layout baris yang sama dengan Home, serta menampilkan ikon, nama request, layanan, tindakan yang diperlukan, dan tautan ke detail request contoh di My Requests. Tindakan workflow yang disebutkan belum terhubung. Active Requests memakai tabel ringkas dengan badge status dan indikator tahap contoh untuk Design, Video, dan Photo. Pada layar mobile, card menampilkan informasi yang sama tanpa tabel horizontal. View All di bawah koleksi membuka My Requests. Upcoming memakai komponen bersama Home dengan tanggal, jenis agenda, nama request, layanan, waktu dan keterlibatan, serta chevron menuju detail request. Pada mobile, tanggal berada di baris waktu untuk agenda contoh yang relevan bagi client lintas Design, Video, dan Photo, beserta keterangan keterlibatan client; jadwal aktual belum terhubung. Request Distribution menampilkan distribusi jenis layanan contoh, dengan total di tengah donut dan jumlah per layanan di legenda. Need Attention tetap menjadi indikator tindakan. Recent Deliveries menampilkan koleksi thumbnail placeholder dengan nama request, layanan, tanggal, dan dialog detail hasil contoh; file hasil aktual belum terhubung. Draft Requests merangkum tiga draft contoh terbaru dengan progress bar kelengkapan, waktu pembaruan, tautan editor contoh, dan View All menuju Drafts. **My Requests** memakai data contoh Design, Video, dan Photo untuk tab layanan, filter status, assignee, kategori dan tanggal pengajuan, pencarian judul atau ID, pengurutan, pagination, quick preview, dan detail baca saja. Toolbar My Requests menempatkan pencarian, filter status, popover filter lanjutan, urutan, dan pilihan Table, List, Board, atau Calendar dalam satu baris saat ruang cukup. Pada mobile, pencarian berada di atas satu baris status dan kontrol ikon untuk filter, urutan, serta pilihan view. Filter dan urutan berlaku pada semua tampilan; pagination berlaku pada Table dan List. Board mengelompokkan lifecycle dan Calendar menggunakan target penyerahan. Pada mobile, Board memakai kelompok lifecycle yang dapat dibuka dan Calendar menampilkan kalender bulanan dengan penanda layanan serta request pada tanggal terpilih. Tabel ringkas menampilkan Request, Assignee, Status, Target, dan Actions, dengan stacked row pada layar sempit. List View menampilkan baris ringkas dengan ikon layanan dan status request. Workflow Status memakai StatusLight dan Need Attention tampil sebagai indikator tindakan terpisah. Tanggal pengajuan dan pembaruan tersedia di Quick Preview serta detail. Reset Filters membersihkan pencarian dan filter sambil mempertahankan pengurutan. Pembatalan hanya simulasi dalam sesi; diskusi dan data akun belum terhubung. **Drafts** memakai data contoh untuk tab layanan, pencarian judul, filter kategori, kelengkapan dan tanggal pembuatan, sorting, pagination, serta editor contoh lintas layanan dan konfirmasi hapus. Pada mobile, Drafts memakai toolbar ringkas dengan filter dan sorting, daftar draft dengan indikator kelengkapan, serta pagination ringkas seperti My Requests. Perubahan draft hanya berlaku selama halaman terbuka dan belum memakai editor atau API request terhubung. Sesi dan izin tetap sama.

Section Overview mengisi lebar area konten. Upcoming dan Request Distribution berdampingan pada desktop dan mobile dengan isi yang menyesuaikan ruang.

Mulai 1024 px, halaman ODCS mengisi tinggi Content Area di bawah Navbar. Pada wizard New Request, tombol navigasi berada di bawah area konten saat isi langkah pendek. Konten yang lebih panjang dapat digulir di Content Area.

Pada `/odcs#odcs-overview`, **New Request** di sidebar membuka `RequestWizard` dengan judul “What do you need?”, subtitle “Select a creative service to get started.”, dan pilihan Design serta Video & Photo menggunakan native Spectrum Card. Setiap card memiliki area preview kosong untuk gambar. Card tersusun vertikal pada mobile dan berdampingan mulai 768 px. Mulai 1024 px, kedua card dipusatkan di antara judul dan tombol Continue dengan lebar gabungan maksimal 60 rem. Pilihan tersimpan selama wizard terbuka dan mengaktifkan tombol Continue. Untuk Design, Continue membuka langkah “Select a Category” dengan 90 kategori contoh lokal, termasuk 75 kategori tambahan untuk menguji gulir dan nama yang terbagi menjadi dua baris. Di bawah 1024 px, kategori dipilih melalui ComboBox yang dapat dicari. Mulai 1024 px, pencarian berada di atas grid card kategori ukuran M di kiri. Grid dapat digulir secara mandiri ketika kategori melebihi tinggi yang tersedia. Card yang belum dipilih memakai garis tepi tanpa bayangan. Card terpilih memakai varian primary dengan outline aktif. Jumlah kolom mengikuti lebar area dengan lebar minimum card 10 rem dan jarak 8 px. Panel detail di kanan mengisi tinggi yang tersedia hingga area navigasi. Memfilter grid mempertahankan pilihan kategori. Klik ulang card aktif atau tekan Spasi saat card aktif mendapat fokus untuk membatalkan pilihan, mengosongkan detail dan menonaktifkan Continue. Card detail menampilkan empty state sebelum pilihan dibuat; setelah kategori dipilih, card menampilkan nama, deskripsi, badge contoh pekerjaan, dan daftar singkat kebutuhan brief. Prioritas, SLA produksi dan jatah revisi tersusun dalam tiga kolom dan ditandai belum tersedia sampai data disepakati dan terhubung. Setelah memilih kategori, Continue membuka langkah terpisah “Select a Designer”. Judul langkah disertai nama kategori terpilih dan pilihan Designer memakai data contoh lokal; card menampilkan identitas terpilih serta data contoh untuk estimasi, workload, antrean, spesialisasi dan ringkasan performa. Panel workload, spesialisasi dan performa tertutup secara default. Kecocokan serta ketersediaan aktual belum terhubung. Pilihan Designer direset ketika kategori berubah. Tombol Back mempertahankan pilihan selama kategorinya sama. Continue pada langkah Designer masih nonaktif; penyimpanan draft baru belum tersedia. Untuk Video & Photo, Continue membuka langkah Akun dengan 14 card pilihan lokal beserta label P1, P2, atau P3. Mulai 1024 px, card akun tersusun dalam tiga kolom di kiri dan satu kolom di kanan disediakan untuk detail akun. Pilihan akun dipertahankan saat kembali ke pilihan layanan selama wizard terbuka. Continue pada langkah Akun masih nonaktif. Editor draft yang sudah ada tetap tersedia. Produksi (Video dan Foto) belum terhubung dan belum memiliki aksi pengajuan; tautan Need Attention hanya membuka detail data contoh.

Di development terintegrasi (Laravel lokal atau staging), Next.js membaca sesi Laravel saat menyiapkan `/odcs`. Sesi yang sudah selesai onboarding mendapat seluruh item sesuai role di HTML awal, tanpa menunggu request data Design atau hidrasi. Jika pembacaan awal gagal, frontend memakai petunjuk role tersimpan pada tab atau menunggu verifikasi tanpa menampilkan daftar parsial. Role awal hanya mengatur tampilan; data dan aksi tetap memakai jalur verifikasi Laravel yang ada. Penyajian static export tidak diubah pada tahap ini.

Gateway staging meneruskan path dan query API Design; rewrite loopback bawaan Next.js tidak mencakup `/api/portal/odcs/*`.

| View | Siapa dan cara masuk | Isi dan aksi utama |
|---|---|---|
| Workspace Design | Pengorder dari Home atau navigasi ODCS. Designer membuka pekerjaan yang ditugaskan kepadanya. | Pengorder melihat **Draft** dan **Request saya**, dengan aksi **Buat request**. Designer melihat **Perlu diperiksa** dan **Antrean saya**. Tampilkan judul, kategori, status, target jika tersedia, dan waktu pembaruan. Draft hanya menampilkan data ringkas yang tersedia. |
| Buat atau lanjutkan draft | Pengorder yang berizin dan pemilik draft. | Satu form bertahap untuk kategori dan Designer, brief, lalu target dan review. Sediakan **Simpan draft**, **Kembali**, **Lanjut**, dan **Kirim brief** sesuai langkah. |
| Detail request | Pengorder pemilik dan Designer yang ditugaskan. | Header judul dan status, brief aktif, ringkasan Designer dan target, serta riwayat versi/aksi. Saat menunggu, Designer yang ditugaskan dapat **Kembalikan brief** atau **ACC brief**. Jika dikembalikan, hanya pemilik mendapat **Perbaiki brief**. |
| Ringkasan setelah ACC | Peserta yang memiliki akses detail. Designer juga dapat membukanya dari antrean. | Perbarui detail yang sama ke **Masuk antrean**. Tampilkan versi yang diterima serta target. Aksi **Buka diskusi** tersedia bila percakapan dan navigasi Messages keduanya tersedia serta akun masih berizin. |

SPV memakai aksi pemeriksaan jika ia Designer yang ditugaskan. Pengawasan Manajer/SPV menggunakan jalur baca terpisah. Jangan tampilkan kontrol ACC berdasarkan nama role saja. Izin aksi dan objek tetap mengikuti respons server dan KD-04. [Aktor dan izin](../../../docs/knowledge/odcs-design-draft-submit-acc.md#aktor-dan-izin) · [Keputusan otorisasi](../../../docs/OPEN_DECISIONS.md#kd-04--matriks-otorisasi-dan-hierarki)

Masuk melalui **Request Design** dari Home menuju form baru atau melalui workspace menuju daftar. Draft tersimpan kembali ke langkah terakhir. Klik baris request membuka detail yang dapat ditautkan ulang. URL detail mengikuti usulan rute FE-09, dengan bentuk akhir diputuskan bersama KD-07 agar tautan langsung, Back, dan ekspor statis tetap dapat ditangani. [Usulan rute](../../../docs/knowledge/odcs-design-draft-submit-acc.md#alur-state-ui-dan-api-development) · [KD-07](../../../docs/OPEN_DECISIONS.md#kd-07--url-produk-dan-kontrak-uiapi)

## Wireframe desktop

```text
WORKSPACE PENGORDER                         WORKSPACE DESIGNER
ODCS Design                [Buat request]   ODCS Design
[Draft] [Request saya]                      [Perlu diperiksa] [Antrean saya]
Filter status pada Request saya             Brief                            Target
Brief           Status          Target     Materi kampanye   Menunggu review  24 Des
Materi kampanye Menunggu review 24 Des      [Buka brief]
[Buka request]

BUAT REQUEST                                DETAIL UNTUK DESIGNER
ODCS Design / Buat request                  ODCS Design / Materi kampanye
1 Kategori → 2 Brief → 3 Target & review    Materi kampanye     Menunggu pemeriksaan
                                            Versi brief 2
Judul atau isian langkah aktif              [Brief aktif] [Riwayat]
                                            Tujuan, ketentuan, referensi  │ Ringkasan
                                            Alasan sebelumnya jika ada   │ Pengorder
                                            dan versi yang sedang dibaca │ Designer
                                                                         │ Target terbaru
[Simpan draft] [Kembali] [Lanjut/Kirim]      [Kembalikan brief]            [ACC brief]
```

### Form draft dan review

1. **Kategori dan Designer.** Tampilkan kategori internal dan Designer yang dipilih. Saat kategori berubah, tampilkan bila Designer perlu diperiksa atau dipilih ulang. Jika kandidat kosong atau kategori belum terkonfigurasi, jelaskan kendalanya pada langkah ini. Data pilihan awal berupa fixture rancangan sampai sumber katalog dan kandidat disepakati.
2. **Brief.** Minta judul, uraian pekerjaan dalam satu kolom brief, dan tautan referensi HTTP(S) opsional. Petunjuk di kolom brief membantu Pengorder menyebut tujuan, keluaran yang dibutuhkan, dan konteks. Pengorder dapat menyimpan draft belum lengkap. Tampilkan status **Tersimpan** setelah server mengonfirmasi.
3. **Target dan review.** Tampilkan pilihan target **Otomatis** atau **Tanggal manual**. Labeli tanggal dari estimasi sebagai **Estimasi paling awal**. Untuk manual, tampilkan tanggal pilihan dan hasil pemeriksaan kelayakan. Ringkasan kategori, Designer, brief, dan referensi memakai isian yang akan dikirim. **Kirim brief** menjadi satu aksi utama, dengan indikator proses dan tombol nonaktif selama pengiriman.

Untuk konflik revisi, pertahankan isian yang sedang diedit dan sediakan **Muat versi terbaru** dengan peringatan sebelum mengganti isian. Untuk respons tidak pasti setelah kirim, beri aksi **Coba lagi** pada draft yang sama. Jangan tampilkan konfirmasi berhasil sebelum respons server memberi ID request. [Draft dan submit](../../../docs/list/10-odcs-design.md) · [Rute Design](../../../backend/routes/portal/odcs/design.php)

### Detail, koreksi, dan ACC

| State | Tampilan | Aksi yang tersedia |
|---|---|---|
| Menunggu pemeriksaan | Brief aktif, versi, target saat ini, dan identitas peserta. Tab **Riwayat** menampilkan versi dan aksi yang tersedia. | Designer yang ditugaskan memilih **Kembalikan brief** atau **ACC brief**. Pengorder melihat bahwa brief sedang diperiksa. |
| Perlu diperbaiki | Alasan pengembalian tampil di atas brief. Riwayat tetap memperlihatkan versi lama. | Pemilik memperbaiki judul, brief, tautan, dan tanggal bila mode manual. Setelah berhasil, request yang sama kembali ke status menunggu dengan versi baru. |
| Konflik versi atau target | Tampilkan pesan dekat aksi. Versi usang meminta pemuatan ulang brief. Target tidak layak menampilkan estimasi terbaru bila tersedia. | Keputusan menunggu sampai versi terkini atau target layak tersedia. Pertahankan data yang sedang dibaca jika pembaruan gagal. |
| Masuk antrean | Status, versi diterima, dan target tampil di ringkasan. Bagian Riwayat mencatat ACC. | Kembali ke daftar atau buka diskusi bila tersedia. Setelah ACC, tombol pemeriksaan hilang. Timer kerja mengikuti irisan eksekusi. |

**Kembalikan brief** membuka dialog dengan alasan wajib. **ACC brief** membuka konfirmasi ringkas yang menyebut versi dan target. Tampilkan **Masuk antrean** hanya setelah server mengonfirmasi ACC. Jika akses detail dicabut atau objek tidak tersedia, hilangkan isi detail dan beri jalan kembali ke daftar. [Koreksi, ACC, dan versi](../../../docs/knowledge/odcs-design-draft-submit-acc.md#alur-state-ui-dan-api-development)

## Wireframe mobile dan komponen

```text
WORKSPACE                FORM                   DETAIL
≡  ODCS Design           ‹  Buat request         ‹  Materi kampanye
[Buat request]           2 dari 3 · Brief       Menunggu pemeriksaan
[Draft] [Request saya]   Judul                  Versi 2 · Target 24 Des
Materi kampanye          [                  ]   [Brief aktif] [Riwayat]
Menunggu review          Uraian brief           Isi brief
Target 24 Des            [                  ]   Referensi
[Buka request]           [Tambah tautan]        [Kembalikan brief]
                         [Simpan draft]         [ACC brief]
                         [Lanjut]
```

- **Base** memakai satu kolom dan drawer untuk navigasi modul. Daftar memakai baris bertumpuk. Ringkasan target berada di atas isi detail. Tindakan ditempatkan setelah isi dengan safe area agar form dapat digulir saat keyboard terbuka.
- **md** mempertahankan alur satu kolom dan menambah ruang baca. Daftar beralih ke tabel jika judul, status, dan target tetap terbaca. Pada **lg**, **xl**, dan **2xl**, detail dapat memakai dua kolom untuk brief dan ringkasan dengan lebar teks yang nyaman. Form tetap satu kolom agar urutan baca dan fokus konsisten.
- Gunakan AppShell Portal, `Layout`, `PageHeader`, dan navigasi bersama. Gunakan komponen Spectrum 2 untuk input, pilihan tanggal, tombol, status, dan dialog. Skeleton mengikuti judul serta struktur konten. Status dibaca lewat teks dan tidak bergantung pada warna. Pada error dialog, fokus menuju pesan atau field pertama yang perlu diperbaiki, lalu kembali ke pemicu saat dialog ditutup. [Layout dan breakpoint](../system/LAYOUT_GUIDELINES.md#3-responsive-grid) · [Component Registry](../system/COMPONENT_REGISTRY.md)

## Batas rancangan awal

- Cakupan view mencakup DSG-001–012 dan DSG-016 beserta pemilihan Designer dan kelayakan tanggal yang diperlukan untuk submit atau ACC. Kebijakan katalog, assignment otomatis, kalender resmi, dan batas perubahan target mengikuti KD-13.
- Draft menampilkan referensi tautan. Unggahan, retensi, dan akses file mengikuti KD-10. Timer, review hasil, serah terima, proyek khusus, serta ODCS Video dan Foto mengikuti irisan berikutnya.
- Rancangan menggunakan data sintetis. Status implementasi, izin staging, dan QA tetap mengikuti checklist modul. [Checklist dan izin staging](../../../docs/list/10-odcs-design.md) · [Keputusan KD](../../../docs/OPEN_DECISIONS.md#keputusan-modul)
