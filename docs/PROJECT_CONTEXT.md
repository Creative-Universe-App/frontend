# PROJECT CONTEXT

Status: Approved v1.0
Approved: 2026-12-08

## 1. Project Overview

Creative Universe merupakan portal internal PT Doran Sukses Indonesia yang mengintegrasikan aktivitas, layanan, dan workflow operasional Creative.

Repository `Creative-Universe-App/frontend` bertanggung jawab atas frontend Creative Universe, termasuk perancangan, pengembangan, dan validasi UI/UX. Implementasi saat ini merupakan prototipe frontend fungsional.

Project Owner: Anjas Kurniawan.

## 2. Project Scope

Fokus project:

- UI/UX design.
- Design system.
- Information architecture.
- Component development.
- Layout dan responsive design.
- Interaction design dan accessibility.
- Functional frontend prototype.

Production backend, database, authorization, business logic, dan integrasi production berada di luar scope repository ini.

Mock data dan simulasi diperbolehkan untuk kebutuhan validasi UI/UX.

## 3. Repository Ecosystem

| Repository | Responsibility |
|---|---|
| [docs](https://github.com/Creative-Universe-App/docs) | Arah, keputusan bisnis dan arsitektur lintas repo, rujukan sumber dan bukti rilis. |
| [frontend](https://github.com/Creative-Universe-App/frontend) | Aplikasi Next.js, prototipe UI/UX, design system, tipe konsumen dan dokumentasi teknis frontend. |
| [backend](https://github.com/Creative-Universe-App/backend) | Aplikasi Laravel, kontrak API, otorisasi server, skema dan feature tests. |
| [production](https://github.com/Creative-Universe-App/production) | Input, skrip dan manifest deployment. |

Otoritas dokumen dan rujukan legacy mengikuti [peta migrasi](https://github.com/Creative-Universe-App/docs/blob/main/KNOWLEDGE_MIGRATION_PLAN.md#source-of-truth-per-jenis-klaim) dan pembagian repo pada [Architecture Baseline](https://github.com/Creative-Universe-App/docs/blob/main/ARCHITECTURE_BASELINE.md#1-keputusan-arsitektur-yang-disetujui). Repository pendukung dibaca sesuai akses dan hanya diubah bila tugas mencakup repo tersebut. Untuk kontrak yang berdampak pada frontend, tautkan bukti backend dan state UI pada revisi yang kompatibel.

Pengembangan frontend dan backend berjalan terpisah. Target rilis memakai static export dalam paket Laravel melalui pipeline eksternal. Status verifikasi dan cakupan produksi mengikuti [gerbang rilis](https://github.com/Creative-Universe-App/docs/blob/main/ARCHITECTURE_BASELINE.md#5-blocker-development-integrasi-dan-produksi).

## 4. Technology Architecture

Gunakan Spectrum-first Hybrid Styling Architecture.

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| React & TypeScript | Frontend development |
| Spectrum 2 | Primary design system dan native components |
| Spectrum AI | AI interface components |
| Spectrum Style Macros | Semantic visual styling |
| React Aria | Custom accessible components |
| Tailwind CSS | Layout, composition, dan responsive utilities |
| CSS Modules | Specialized component styling |
| Webpack & Parcel Macros | Build dan Spectrum macro processing |
| Vercel | Prototype deployment |

Pertahankan konfigurasi integrasi Tailwind tanpa Preflight, CSS cascade layers, minimal reset, dan Webpack macro pipeline yang sudah diterapkan.

Fluent UI bukan design system aktif. Pertahankan dependency yang tersedia tanpa menggunakan atau menghapusnya.

Detail konfigurasi dan aturan styling mengikuti dokumentasi terkait serta source code aktual.

### Official References

- [Adobe Spectrum](https://spectrum.adobe.com/)
- [React Spectrum 2](https://react-spectrum.adobe.com/getting-started)
- [React Aria](https://react-aria.adobe.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Next.js](https://nextjs.org/docs)

## 5. Documentation Architecture

Gunakan tiga level konteks:

| Level | Location | Responsibility |
|---|---|---|
| Project | [README.md](../README.md), [AGENTS.md](../AGENTS.md), [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) | Orientasi, scope, ecosystem, dan instruksi kerja. |
| System | [system/](system/) | Standar lintas fitur dan inventaris komponen. |
| Feature | [features/README.md](features/README.md) | Dokumentasi fitur dan implementasi lokal. |

### System Documentation

| Document | Responsibility |
|---|---|
| [DESIGN_PRINCIPLES.md](system/DESIGN_PRINCIPLES.md) | Prinsip perancangan. |
| [DESIGN_SYSTEM.md](system/DESIGN_SYSTEM.md) | Standar visual dan styling. |
| [LAYOUT_GUIDELINES.md](system/LAYOUT_GUIDELINES.md) | Layout dan responsive system. |
| [COMPONENT_GUIDELINES.md](system/COMPONENT_GUIDELINES.md) | Standar pengembangan komponen. |
| [INTERACTION_GUIDELINES.md](system/INTERACTION_GUIDELINES.md) | Standar interaksi. |
| [COMPONENT_REGISTRY.md](system/COMPONENT_REGISTRY.md) | Inventaris komponen. |

[Decision Index](decisions/README.md) mencakup keputusan level System dan Feature. Baca hanya records yang relevan dengan tugas.

Muat konteks Project terlebih dahulu, lalu System dan Feature sesuai kebutuhan. Jangan membaca seluruh folder dokumentasi secara default.

Dokumentasi yang telah disetujui merupakan standar pengembangan. Draft bukan keputusan final. Source code merepresentasikan kondisi implementasi aktual.

Identifikasi konflik antarsumber tanpa mengambil keputusan berdasarkan asumsi.
