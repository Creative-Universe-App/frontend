# DESIGN SYSTEM

Status: Approved v1.4 (mobile font-base trial pending visual QA)
Approved: 2026-12-09

## 1. Design System Authority

Adobe Spectrum 2 merupakan design system utama Creative Universe.

Gunakan Spectrum sebagai acuan visual, design tokens, typography, color, iconography, illustration, component styling, dan interaction states.

Jangan mencampurkan design system lain.

## 2. Visual Foundations

| Foundation | Standard |
|---|---|
| Color | Spectrum semantic colors dan color scheme. |
| Typography | Native Spectrum 2 typography system, type hierarchy, semantic tokens, dan viewport-based mobile font-base trial; native adaptive desktop font-base. |
| Iconography | Native Spectrum 2 icons. |
| Illustration | Spectrum 2 illustration guidelines. |
| Shape | Spectrum sizing dan corner radius tokens. |
| Elevation | Spectrum surface dan elevation guidelines. |
| Attention Hierarchy | Spectrum attention hierarchy. |
| Motion | Spectrum motion guidelines. |

Prioritaskan semantic tokens dibanding hardcoded visual values. Jangan membuat ulang token Spectrum tanpa kebutuhan yang jelas.

### 2.1 Typography

Gunakan typography native Spectrum 2 dan semantic font tokens melalui API resmi Spectrum Style Macros, sesuai fungsi Heading, Title, Body, UI, Detail, dan Code. Pilih variasi ukuran token berdasarkan hierarki, konteks, dan keterbacaan aktual pada mobile maupun desktop.

- Gunakan ukuran native yang lebih compact apabila ukuran default terlalu besar.
- Pertahankan font family, weight, line-height, dan scaling bawaan Spectrum; jangan membuat skala ukuran typography independen, global font-size override, atau custom fixed typography tokens.
- Pertahankan native component sizing, touch target, dan accessibility. Gunakan API resmi untuk penyesuaian yang diperlukan.
- Gunakan `/playground/typography` untuk menguji native typography tokens dan computed metrics pada perangkat aktual.
- Gunakan `heading-xl` sebagai titik awal judul halaman, `heading-sm` untuk judul section, `title` untuk kartu atau panel, `body` untuk bacaan, `body-sm` untuk isi daftar ringkas, `ui` untuk label antarmuka kustom, `detail` untuk metadata, dan `code` untuk kode. Komponen Spectrum mengatur tipografi labelnya sendiri lewat API komponen.
- Mulai dengan preset semantik yang sama untuk desktop dan mobile. Jika perlu menyesuaikan kepadatan, pilih preset Spectrum yang berdekatan dan uji keterbacaan, wrapping, serta zoom. Nilai piksel pada tab Sizes adalah referensi Adobe. Nilai yang dipakai aplikasi dapat dilihat di tab Usage rules dan Presets.
- Bandingkan trial aplikasi dengan base mobile Spectrum 17 lewat switch di playground. Preview ini berlaku pada sampel di bawah 768px.
- Uji font-base global 14 pada viewport di bawah 768px sesuai DD-032. Hapus override font-base mobile yang redundan pada Navbar, Notifications dan Messages preview. Pertahankan native adaptive font-base desktop serta pengecualian lokal desktop dan compact NotificationActions menu. Hasil visual trial belum disetujui.

### 2.2 Component scale

Gunakan [Global Viewport Scale (DD-032)](../decisions/DD-032-global-viewport-scale.md) sebagai standar sistem. Tetapkan `--s2-scale` di `:root` pada `src/app/globals.css`: 1,25 di bawah 768px dan 1 mulai 768px. Jangan menduplikasi deklarasi scale pada komponen. Pertahankan pengecualian compact NotificationActions menu dan [Global Navbar mobile (DD-033)](../decisions/DD-033-compact-mobile-navbar.md) yang menggunakan scale 1. Seluruh MobileDrawer, termasuk App Launcher, mewarisi global viewport scale sesuai [Shared Mobile Drawer (DD-038)](../decisions/DD-038-shared-mobile-drawer.md). Untuk trial mobile, tetapkan `--s2-font-size-base: 14` hanya di media query root di bawah 768px. Desktop tidak diubah.

## 3. Component Styling

Prioritaskan native React Spectrum 2 components.

- Gunakan variant, size, density, dan state yang tersedia.
- Pertahankan native styling dan accessibility.
- Gunakan API styling resmi Spectrum.
- Gunakan Spectrum AI untuk komponen antarmuka AI yang sesuai.
- Gunakan React Aria dan Spectrum Style Macros apabila native component tidak memenuhi kebutuhan.

Custom components harus tetap konsisten dengan visual language Spectrum 2.

## 4. Theme

Gunakan Spectrum Provider sebagai sumber color scheme.

Pastikan native dan custom components konsisten dalam light dan dark mode.

Jangan membuat color system independen atau mengasumsikan Tailwind dark variant otomatis mengikuti Spectrum Provider.

## 5. Styling Architecture

| Technology | Responsibility |
|---|---|
| Spectrum 2 | Native component styling. |
| Spectrum Style Macros | Semantic visual styling dan design tokens. |
| React Aria | Accessible custom component behavior. |
| Tailwind CSS | Layout, composition, dan responsive utilities. |
| CSS Modules | Specialized local styling. |

Hindari konflik styling antar-layer dan deklarasi properti yang bertabrakan pada elemen yang sama.

### 5.1 CSS Naming & Ownership

- Gunakan CSS Modules untuk styling khusus komponen, dengan semantic keys yang singkat dan kontekstual seperti `root`, `body`, `grid`, `item`, `icon`, `label`, `title`, `details`, atau `signOut`.
- Hindari prefix nama feature berulang pada module-local selectors; gunakan nama file dan module scope sebagai konteks. Gunakan dot notation untuk key yang valid sebagai identifier.
- Jika plain DOM class atau cross-component selector memang diperlukan, gunakan nama semantic yang ringkas, teridentifikasi, dan cukup scoped untuk mencegah collision. Contoh: `navbar-badge`, `app-grid`, `account-action`, dan `notification-menu`.
- Jangan menambah plain class yang tidak memiliki tujuan, atau mempertahankan alias lama tanpa consumer. Pisahkan styling lokal, shared styling, dan hooks lintas komponen. Audit seluruh consumer CSS, JS/TS, dan test sebelum rename.
- Gunakan native Spectrum/React Aria class, state attributes, semantic tokens, dan API sebagaimana mestinya; jangan merename generated class atau membuat state paralel hanya untuk penamaan.
- Pertahankan computed style, specificity, cascade, responsive behavior, dan interaksi ketika melakukan refactor class names. Verifikasi perubahan di browser.

Rujukan organisasi aktual: [Navbar](COMPONENT_GUIDELINES.md#8-reference-implementation). Contoh lokal bukan izin untuk rollout global atau menggantikan native Spectrum styling.

## 6. Tailwind CSS Integration

Pertahankan konfigurasi pada `src/app/globals.css`:

```css
@layer theme, base, _, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
```

- Jangan mengaktifkan Tailwind Preflight.
- Pertahankan minimal reset pada layer `base`.
- Pertahankan default Tailwind theme kecuali perubahan disetujui.
- Jangan menggunakan Tailwind untuk menggantikan native Spectrum styling.
- Hindari global overrides dan duplikasi design tokens, kecuali kebijakan viewport scale dan trial font-base mobile dalam DD-032.
- Pertahankan konfigurasi PostCSS, Webpack, dan Parcel Macros yang mendukung integrasi Spectrum.
- Validasi kompatibilitas sebelum mengubah konfigurasi styling.

Konfigurasi aktual mengikuti source code.

## 7. Customization Boundaries

Custom styling diperbolehkan untuk kebutuhan yang tidak dipenuhi oleh Spectrum.

Gunakan styling lokal dan pertahankan visual language, accessibility, serta konsistensi theme.

Jangan mengubah global styling atau internal styling native components untuk menyelesaikan kebutuhan lokal.

## 8. Official References

- [Spectrum Foundations](https://spectrum.adobe.com/foundations)
- [Design Tokens](https://spectrum.adobe.com/foundations/design-data/design-tokens)
- [React Spectrum 2](https://react-spectrum.adobe.com/)
- [Spectrum Styling](https://react-spectrum.adobe.com/styling)
- [Spectrum Style Macro](https://react-spectrum.adobe.com/style-macro)
- [React Aria](https://react-aria.adobe.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 9. Adobe AI Tooling

Mulai dari Component Registry, Component Guidelines, dan tipe dari dependency
yang dipasang lewat lockfile. Gunakan tooling Adobe sesuai tugas.

| Kebutuhan | Resource |
| --- | --- |
| Audit konfigurasi, penggunaan komponen, styling, aksesibilitas dan tes Spectrum | Skill resmi Adobe [`spectrum-audit`](../../.agents/skills/spectrum-audit/SKILL.md). Skill memandu pemeriksaan dan laporan ketika audit diminta. |
| API/props, contoh React Spectrum S2 dan React Aria, Style Macros, ikon, ilustrasi | MCP resmi Adobe `react-spectrum-s2` atau [dokumentasi React Spectrum](https://react-spectrum.adobe.com/llms.txt). Cocokkan hasil dengan dependency yang terpasang. |
| Token dan skema lintas platform | [Spectrum Design Data](https://spectrum.adobe.com/support/ai-resource-guide). Evaluasi `design-data` dan `@adobe/design-data-mcp` bila pekerjaan berulang membutuhkan dataset lintas platform yang belum tercakup oleh referensi saat ini. |

### Setup dan cara pakai

- Buka sesi baru dari root frontend. Codex menemukan `spectrum-audit` melalui
  `.agents/skills/`. Salinan skill dan referensinya berasal dari [indeks resmi Adobe](https://react-spectrum.adobe.com/.well-known/skills/index.json)
  pada Fase 06 dan memuat lisensi upstream. Untuk pembaruan, tinjau salinan baru
  beserta dependensi referensinya dan commit revisinya bersama. Skill authoring
  `react-spectrum-s2` mencakup pustaka referensi yang juga dapat dibuka lewat
  lookup MCP/dokumentasi. Skill migrasi relevan jika ada migrasi Spectrum v3.
- Tinjau [`.codex/config.toml`](../../.codex/config.toml) sebelum memberi trust pada
  checkout frontend. Codex dengan project config tepercaya menjalankan stdio
  Adobe dari `npx` dengan Node/npm baseline repo. Versi server `1.2.1` dipin.
  Resolusi dependency transitif MCP mengikuti registry pada unduhan awal.
  MCP ini menyediakan lookup baca publik dan tidak membutuhkan credential.
- Di Codex, buka katalog MCP sesi dan jalankan `get_s2_page` untuk `Button`.
  `codex mcp get react-spectrum-s2` membantu memeriksa registrasi CLI. Jika
  tool belum muncul, periksa root, trust, `npx` di PATH, izin cache dan akses
  `registry.npmjs.org`, lalu mulai sesi baru. Untuk klien tanpa MCP proyek, gunakan
  dokumentasi resmi. Keputusan project tetap mengikuti standar Creative Universe.

[Adobe Working with AI](https://react-spectrum.adobe.com/ai) ·
[Codex skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) ·
[Codex MCP](https://learn.chatgpt.com/docs/extend/mcp#configure-with-configtoml)

Layout dan responsive standards mengikuti [LAYOUT_GUIDELINES.md](LAYOUT_GUIDELINES.md).
