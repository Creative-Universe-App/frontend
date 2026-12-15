# AGENTS

Repo frontend memiliki UI/UX Next.js, navigasi, design system, komponen dan tipe konsumen. Ikuti [Project Context](docs/PROJECT_CONTEXT.md#2-project-scope) untuk batas produk dan repo. Persona, mock data dan state prototipe adalah bukti presentasi. Backend memiliki otorisasi server, kontrak API dan database.

## Mulai dari lingkup tugas

Temukan root dengan `git rev-parse --show-toplevel` dan ikuti [Git Synchronization](https://github.com/Creative-Universe-App/docs/blob/main/GOVERNANCE.md#git-synchronization). Periksa `AGENTS.md` yang berlaku pada path yang disentuh. Gunakan source, public exports dan konfigurasi aktual pada branch kerja, lalu buka konteks yang relevan. Jika sumber lintas repo tidak tersedia, catat rujukan serta bagian yang tertahan dan lanjutkan perubahan lokal yang independen.

| Tugas | Pintu masuk |
|---|---|
| Komponen atau modul bersama | Baca bagian yang relevan di [Component Registry](docs/system/COMPONENT_REGISTRY.md) dan [Component Guidelines](docs/system/COMPONENT_GUIDELINES.md) sebelum mengubah modul. Ikuti reference implementation di guidelines untuk perubahan yang sebanding. |
| Fitur, rute atau state UI | [Feature Index](docs/features/README.md), lalu dokumen fitur, rute dan modul pemilik. Buka [peta standar sistem](docs/PROJECT_CONTEXT.md#system-documentation) untuk aturan yang terkait. |
| Keputusan desain atau keyword Project Owner | [Design Decision Index dan Keyword Index](docs/decisions/README.md), lalu record yang cocok. Ikuti scope dan status record sebelum mengimplementasikan keyword. |
| Catatan kerja komponen | [Component Notes Workflow](component-notes/WORKFLOW.md) dan note yang terkait. |
| Build atau preview | [Perintah development](README.md#development) dan [panduan preview](CLOUD_PREVIEW.md) sesuai kebutuhan. |
| Audit Spectrum atau lookup API Adobe | [Adobe AI Tooling](docs/system/DESIGN_SYSTEM.md#9-adobe-ai-tooling), setelah Registry dan Guidelines yang relevan. |
| Perilaku bisnis, otorisasi, atau kontrak UI/API | [Alur produk](https://github.com/Creative-Universe-App/docs/blob/main/README.md#alur-produk), lalu satu note atau keputusan yang berlaku dan [pintu masuk API backend](https://github.com/Creative-Universe-App/backend/blob/main/README.md#pintu-masuk-api-dan-tes) untuk semantik konsumen. |

Ikuti Spectrum-first Hybrid Styling Architecture. Utamakan native Spectrum 2, Spectrum AI untuk UI AI, dan React Aria untuk komponen custom yang aksesibel. Gunakan kembali komponen dan ikuti pedoman Atomic Design, parent-child ownership, colocation, semantik nama, dan kepemilikan styling. Pertahankan konfigurasi build/styling yang sudah disetujui. Perubahan standar desain yang disetujui dan penambahan dependency memerlukan persetujuan Project Owner. Untuk lookup Adobe, gunakan referensi resmi atau resource yang sudah tersedia sesuai [panduan tooling](docs/system/DESIGN_SYSTEM.md#9-adobe-ai-tooling).

## Browser inspection

Gunakan [frontend-devtools](.agents/skills/frontend-devtools/SKILL.md) untuk inspeksi browser, debugging UI, dan validasi runtime melalui Chrome DevTools MCP, bukan Computer Use. Prioritaskan Chrome dan profile yang sudah aktif; gunakan Chrome baru hanya jika tidak ada instance yang berjalan. Gunakan kembali izin sesi yang masih berlaku sesuai kebijakan client dan Chrome. Untuk permintaan guide warna, garis dashed, margin, padding, child boundary, atau menghapus guide visual pada komponen yang sedang diinspeksi, jalankan modul [Component Guide](.agents/skills/frontend-devtools/references/component-guide.md) melalui MCP. Jangan mengubah source atau CSS aplikasi.

## Sebelum serah terima

- Untuk perubahan kode, jalankan lint, TypeScript check, dan production build sesuai [README](README.md#development). Periksa desktop, mobile, aksesibilitas, dan interaction states yang terdampak serta tes khusus fitur yang relevan.
- Perbarui Component Registry bersama perubahan nama, lokasi, tanggung jawab, public exports atau public state API, termasuk penambahan dan penghapusan modul. Perbarui dokumen fitur dan note yang terdampak serta indeks terkait saat navigasi berubah. Catat setiap keputusan desain signifikan yang disetujui dalam decision record beserta indeksnya. Tandai record lama sebagai Superseded dan tautkan penggantinya.
- Ikuti [Definition of Done](https://github.com/Creative-Universe-App/docs/blob/main/GOVERNANCE.md#definition-of-done) dan [koordinasi lintas repo](https://github.com/Creative-Universe-App/docs/blob/main/GOVERNANCE.md#koordinasi-dan-git). Saat payload, error atau profil API berubah, cocokkan tipe, pemetaan state dan validasi konsumen dengan kontrak pada revisi pasangan. Catat bukti validasi, path dokumen yang diperbarui atau alasan konkret bila dampak nihil, serta pemeriksaan atau keputusan yang masih tertahan.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
