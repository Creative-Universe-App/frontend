# Rancangan view ODCS Design

**Status usulan untuk review.** Irisan pertama mencakup satu brief Design internal dari draft sampai ACC. Gunakan nama kategori, Designer, dan tanggal sintetis untuk membaca wireframe. Rancangan mengembangkan FE-08/FE-09 dan mengikuti pemisahan ACC brief dari persetujuan hasil. [Alur Draft → Submit → ACC](../../../docs/knowledge/odcs-design-draft-submit-acc.md)

## Pratinjau interaktif

Buka `/playground/odcs`. **Client** melihat daftar request Design dan Video di workspace yang sama. Pilihan jenis request ada pada langkah pertama formulir **Buat request**.

**Creative Designer** dapat memeriksa brief Design yang ditugaskan, mengembalikannya ke Client, atau memberi ACC. **Creative Video** melihat brief Video yang ditugaskan dan antrean pra-produksi. Pada request Video, detail menampilkan ACC Client dan Manager untuk versi brief yang sama. Client dapat memberi ACC pada contoh **Video teaser peluncuran**. Contoh **Video profil studio** memperlihatkan brief yang sudah mendapat kedua ACC.

Route review memakai AppShell dan navigasi tab dalam satu workspace. Katalog, estimasi dan akun adalah data sintetis. Perubahan tersimpan dalam memori selama halaman terbuka dan kembali ke contoh semula setelah reload. Jalur API, rute produk, dan diskusi belum diaktifkan pada preview ini.

Sidebar memakai layout `header-side` dan konfigurasi dari [odcs.navigation.ts](../../src/components/ODCS/odcs.navigation.ts). Pilih satu dari tujuh role melalui kontrol pratinjau. Daftar brief, draft dan antrean Design memakai data simulasi yang sudah ada. Menu lain membuka halaman pratinjau sesuai labelnya sampai konten tersedia.

SPV Design memiliki **New Request** khusus Design. **New Task** untuk Designer mengikuti flag izin `canCreateDesignTask`, dengan nilai awal false sampai tersedia sumber izin. Aksinya menampilkan pemberitahuan bahwa form masih dijadwalkan. **New Request** untuk Manager tampil nonaktif sampai cakupannya dikonfirmasi. Kebutuhan **My Tasks** untuk Manager masih terbuka.

## Peta view dan akses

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
