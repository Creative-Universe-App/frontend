# AGENTS

Instruksi kerja untuk seluruh AI Agent yang berkontribusi pada repository Creative Universe Frontend.

## 1. Context Loading

Pada awal tugas, baca [PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) dan [README.md](README.md). Gunakan versi terbaru pada branch yang sedang dikerjakan.

- Gunakan documentation map untuk memuat System standards yang relevan, lalu [Feature Index](docs/features/README.md) jika tugas menyangkut fitur tertentu. Jangan memuat seluruh folder dokumentasi secara default.
- Untuk pekerjaan Spectrum S2, React Aria, design token, atau audit UI, pilih skill dan MCP Adobe sesuai [Adobe AI Tooling](docs/system/DESIGN_SYSTEM.md#9-adobe-ai-tooling). Jangan gunakan hasil lookup sebagai pengganti keputusan project yang sudah disetujui.
- Baca [Component Registry](docs/system/COMPONENT_REGISTRY.md) dan [Component Guidelines](docs/system/COMPONENT_GUIDELINES.md) sebelum membuat atau mengubah modul komponen. Untuk pengembangan atau refactor yang sebanding, pelajari reference implementation yang ditetapkan pada guidelines; jangan menyalin struktur atau pengecualian feature secara mekanis.
- Gunakan [Design Decision Index](docs/decisions/README.md) untuk menemukan decision records yang relevan. Jangan memuat seluruh folder keputusan secara default.
- Jika Project Owner menyebut keyword yang terdaftar pada Keyword Index, baca decision record yang ditautkan sebelum implementasi. Ikuti scope dan statusnya; keyword bukan izin rollout global.
- Periksa source code, public exports, dan konfigurasi aktual sebelum melakukan perubahan.
- Untuk menjalankan atau memperbaiki preview Codex Cloud, baca [panduan preview](CLOUD_PREVIEW.md).
- Akses repository pendukung hanya sesuai otoritas dan batasan yang ditetapkan dalam PROJECT_CONTEXT.md.

## 2. Authority & Scope

- Ikuti instruksi Project Owner dan dokumentasi yang telah disetujui.
- Bedakan draft, keputusan final, dan implementasi aktual. Jangan memperlakukan rancangan sebagai persetujuan implementasi.
- Identifikasi konflik antarsumber. Jangan mengubah keputusan desain atau standar yang telah disetujui tanpa persetujuan Project Owner.
- Kerjakan hanya scope yang diminta. Pertahankan fungsi dan desain yang tidak terdampak.
- Jangan memperluas scope ke production backend, database, authorization, atau business logic.
- Jangan mengarang informasi atau mengklaim akses, implementasi, maupun verifikasi yang tidak tersedia.

## 3. Implementation

- Ikuti Spectrum-first Hybrid Styling Architecture dan guidelines terkait.
- Gunakan native Spectrum 2 terlebih dahulu, Spectrum AI untuk AI interface, dan React Aria untuk custom accessible components sesuai kebutuhan.
- Gunakan kembali komponen yang tersedia. Pertahankan Atomic Design, parent-child ownership, component colocation, semantic naming, dan readable code. Terapkan kualitas penamaan komponen, folder, class, API, dan style ownership sesuai Component Guidelines serta Design System.
- Pertahankan konfigurasi build dan styling yang disetujui. Jangan menambah dependency, mengganti design system, atau melakukan refactor di luar scope tanpa persetujuan.
- Sebelum mengedit, periksa perubahan yang sudah ada. Jangan menimpa atau menghapus pekerjaan pengguna yang tidak berkaitan dengan tugas.

## 4. Documentation Maintenance

- Perbarui Component Registry dalam perubahan yang sama ketika nama, lokasi, tanggung jawab, public components, atau public state API modul berubah, termasuk penambahan dan penghapusan modul.
- Catat keputusan desain signifikan yang disetujui dalam satu decision record per keputusan. Perbarui indeks dalam commit yang sama.
- Pertahankan riwayat keputusan. Tandai keputusan yang digantikan sebagai Superseded dan sinkronkan dokumentasi terkait.
- Perbarui dokumentasi fitur dan indeksnya jika perubahan memengaruhi informasi yang dicatat. Pisahkan konteks Project, System, dan Feature.
- Jangan mencatat draft sebagai keputusan final atau menduplikasi detail source code dan guidelines.

## 5. Validation & Handoff

- Untuk perubahan kode, jalankan lint, TypeScript check, dan production build sesuai commands di README.md serta guidelines terkait.
- Periksa desktop, mobile, accessibility, dan interaction states yang terdampak. Jalankan pengujian khusus fitur jika relevan.
- Laporkan perubahan, hasil validasi, keterbatasan, konflik, dan pemeriksaan yang belum dilakukan secara ringkas.
- Jangan menyatakan pengujian, build, deployment, commit, atau push berhasil tanpa verifikasi.
- Ikuti instruksi pengguna terkait commit, push, dan deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
