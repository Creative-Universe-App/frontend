# Component Notes Workflow

Gunakan panduan ini ketika diminta membaca, membuat, memperbarui, atau melanjutkan component notes. Berlaku untuk manusia dan AI agent, tanpa ketergantungan pada model atau tool tertentu.

## 1. Load context

- Mulai dari [AGENTS.md](../AGENTS.md) dan [Component Notes Index](README.md) pada branch yang sedang digunakan. Buka bagian Project Context atau README bila dibutuhkan oleh tugas.
- Buka note component yang diminta. Ikuti hanya link yang relevan; jangan memuat seluruh notes atau docs secara default.
- Verifikasi source code, [Component Registry](../docs/system/COMPONENT_REGISTRY.md), guidelines, dan decision records yang relevan sebelum menyatakan fakta implementasi atau keputusan.

## 2. Work within scope

- Satu component, satu note bernama `ComponentName.md`. Gunakan [template](Component.template.md) untuk note baru. Semua note tetap flat dalam folder ini.
- Jika diminta melanjutkan, pahami konteks note, open questions, dan next steps; kerjakan hanya bagian yang diminta. Jika tugas hanya meminta analisis, laporkan tanpa mengedit.
- Jika diminta mencatat atau memperbarui, edit note yang sudah ada. Pertahankan informasi relevan, keputusan, rationale, dan pekerjaan pengguna. Hindari duplikasi dan log percakapan mentah.
- Pisahkan fakta aktual, usulan (Draft), dan keputusan (Approved/Superseded). Keputusan resmi harus dirujuk ke dokumentasi formal; note tidak mengubah status persetujuan.
- Jangan mengubah source code, standar formal, atau scope lain tanpa instruksi. Ikuti AGENTS.md untuk perubahan formal yang memang diminta.

## 3. Maintain links and continuity

- Gunakan relative Markdown links seperti `[Navbar](Navbar.md)`. Hubungkan hanya note yang benar-benar terkait dan tambahkan backlink yang bermakna.
- Perbarui index saat note ditambah, dihapus, atau di-rename. Perbarui link yang terdampak; jangan buat dangling links.
- Perbarui Open questions dan Next sesuai hasil pekerjaan. Tandai pekerjaan selesai hanya jika terverifikasi.
- Catat alasan penting dan batasan secara ringkas; rujuk source daripada menyalin API atau kode.

## 4. Handoff

- Periksa diff, nama file, status keputusan, link, dan scope sebelum selesai.
- Laporkan note yang dibaca/diubah, hasil, unresolved questions, dan next step secara singkat.
- Jika akses atau verifikasi tidak tersedia, sebutkan keterbatasannya. Jangan mengarang, mengeksekusi pekerjaan lain secara otomatis, atau melakukan commit/push/merge/deploy tanpa instruksi atau otorisasi yang berlaku.

## Prompt examples

- `Ikuti component-notes/WORKFLOW.md. Lanjutkan Layout.`
- `Ikuti component-notes/WORKFLOW.md. Catat hasil diskusi ini ke AppSideNav.`
- `Ikuti component-notes/WORKFLOW.md. Buat note MobileDrawer berdasarkan implementasi aktual.`
