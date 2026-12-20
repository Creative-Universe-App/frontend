# LAYOUT GUIDELINES

Status: Approved v1.0
Approved: 2026-12-08

## 1. Layout System

Gunakan Spectrum 2 sebagai acuan layout dan Tailwind CSS sebagai implementasi layout responsif.

- Gunakan pendekatan mobile-first, adaptive, modular, dan fluid.
- Sesuaikan struktur layout dengan fungsi dan konteks halaman.
- Jangan memaksakan satu layout untuk seluruh aplikasi.

## 2. App Frame

Ikuti Spectrum 2 App Frame.

| Region | Responsibility |
|---|---|
| Navbar | Global navigation dan actions. |
| SideNav | Navigasi aplikasi atau modul, opsional. |
| Content Area | Konten dan aktivitas utama. |
| Contextual Panel | Informasi atau tindakan kontekstual, opsional. |

Navbar memiliki tinggi 56px dan menggunakan lebar penuh. Mulai dari lebar 1400 px, Navbar memakai padding kanan 64 px. Tanpa hamburger, padding kiri 64 px menyamakan posisi logo Crea dengan Navbar yang memakai hamburger SideNav inset. Dengan hamburger, padding kiri 8 px menjaga pusat ikon sejajar dengan pusat rail SideNav inset saat diciutkan.

SideNav dan contextual panel dapat ditampilkan, diperkecil, atau disembunyikan sesuai kebutuhan halaman dan perangkat.

### App Frame layout variants

App Frame memiliki tiga struktur dasar, termasuk focused context tanpa navigasi global. Gunakan satu reusable component `Layout` pada `src/components/Layout/Layout.tsx` sebagai single source of truth. Pemilihan struktur dilakukan secara eksplisit melalui public API, bukan berdasarkan pathname atau route group.

| Variant | Structure |
| --- | --- |
| `content-only` | Content Area (tanpa Navbar dan AppSideNav) |
| `header-only` | Navbar + Content Area |
| `header-side` | Navbar + AppSideNav + Content Area |

### Public API Layout

Impor `Layout` dari `@/components/Layout`. `variant` dan `children: ReactNode` wajib untuk semua varian. `children` mengisi Content Area, bukan panel navigasi. `sideNav` opsional dan hanya diterima oleh `header-side`; TypeScript menolaknya pada `content-only` dan `header-only`.

Konfigurasi `sideNav` diturunkan dari public `AppSideNavProps`. `state` tidak dapat dipasok oleh pemanggil. `stateControl` dan `minimizedStyle` adalah opsi untuk hook yang dikoordinasikan `Layout`, bukan varian App Frame tambahan.

| `sideNav` option | Default | Perilaku |
| --- | --- | --- |
| `label` | `App frame navigation` | Label aksesibel untuk navigasi dan overlay mobile. |
| `children` | Kosong | Konten navigasi native Spectrum 2, terpisah dari `Layout.children`. |
| `selectedRoute` | Tidak diatur | Pemanggil menentukan rute terpilih; `Layout` tidak membacanya dari pathname. |
| `defaultExpandedKeys` | Tidak diatur | Key grup yang terbuka saat mount, bukan state expansion terkontrol. |
| `styles` | Tidak diatur | Style Macro untuk panel desktop; panel mobile memakai style internal. |
| `surface` | `header` | `header` menyamakan warna Navbar (`layer-1` desktop dan mobile). `independent` memberi sidebar latar tersendiri (`layer-2` desktop dan mobile). Warna item tetap native. |
| `stateControl` | `panel` | Pilih tombol pada panel, `hamburger` pada Navbar, atau `none` untuk panel desktop yang selalu terbuka. Mobile memakai hamburger. Saat panel desktop boleh diciutkan, mode `full` memakai hamburger. |
| `minimizedStyle` | `partial` | `partial` mempertahankan panel dalam ukuran ringkas; `full` menyembunyikannya di desktop. |
| `width` | Auto | Lebar awal desktop dalam piksel. Jika dihilangkan, gunakan ukuran native, atau 240 px bila `isResizable` aktif. |
| `minWidth`, `maxWidth` | 160 px, 400 px | Batas lebar desktop. `AppSideNav` menerapkan minimum 160 px dan memastikan maksimum tidak lebih kecil dari minimum. |
| `isResizable` | `false` | Mengaktifkan resize desktop saat panel terbuka dan batas lebar mengizinkannya. |
| `dragToMinimize` | `false` | Dengan resize aktif, melepas drag ke dalam pada atau melewati batas minimum meminimalkan panel. |

Tanpa konfigurasi, panel desktop mulai terbuka dan overlay mobile mulai tertutup. Contoh komposisi di playground:

```tsx
import { Layout } from "@/components/Layout";
import {
  SideNavItem,
  SideNavItemContent,
  SideNavItemLink,
  Text,
} from "@react-spectrum/s2/SideNav";

export function HeaderOnlyExample() {
  return <Layout variant="header-only"><main>Overview</main></Layout>;
}

export function HeaderSideExample() {
  return (
    <Layout
      variant="header-side"
      sideNav={{
        label: "Workspace navigation",
        stateControl: "hamburger",
        selectedRoute: "#overview",
        children: (
          <SideNavItem id="overview" href="#overview" textValue="Overview">
            <SideNavItemContent>
              <SideNavItemLink><Text>Overview</Text></SideNavItemLink>
            </SideNavItemContent>
          </SideNavItem>
        ),
      }}
    >
      <main id="overview">Overview</main>
    </Layout>
  );
}
```

`Layout` menerima `contentLayout="single" | "vertical"`, `secondaryContent`, dan `contentGuides` opsional untuk menggunakan `ContentArea`. Tanpa `contentLayout`, children tetap dirender seperti sebelumnya. Vertical menggunakan rasio 2:1 dan gap 8 px pada desktop; mobile hanya menampilkan primary. Content Area tidak memberi padding bawaan; halaman mengatur padding kontennya sendiri. Dalam `content-only` dan `header-only`, Content Area desktop menyentuh tepi tanpa margin kanan atau sudut rounded. `ContentArea` juga dapat digunakan langsung dengan default single.

### Component ownership

- `Layout` mengatur komposisi App Frame, struktur responsif, dan koordinasi state serta trigger. `Navbar` merender trigger yang diterimanya tanpa mengelola state SideNav. `AppSideNav` tetap memiliki rendering panel dan perilaku collapse, drawer, serta resize. Jangan menduplikasi implementasinya.
- Expanded, partial/full minimize, dan mobile overlay adalah state/behavior Side Navigation, bukan layout variant tambahan.
- `header-side` memberi padding desktop 4 px di awal serta 16 px di akhir dan atas-bawah pada expanded. Pada partial collapse, padding samping 4 px, padding atas-bawah 16 px, dan lebar sidebar 64 px. Fixed rail memakai padding 4 px di semua sisi. Panel mobile memakai padding 16 px.
- Pada desktop, partial collapse menggunakan item dan tombol New 56 × 32 px dengan ikon 20 px. Di playground, indikator aktif item biasa berukuran 2 × 24 px dan sejajar dengan tepi area ikon 32 px. Playground juga membandingkan tiga item berlabel dengan state aktif pada ikon.
- Content Area tetap fleksibel melalui `children`. Page dan feature components bertanggung jawab atas konten; Container dan Grid tetap opsional.
- Root layout Next.js `src/app/layout.tsx` tetap menangani document dan shared providers. Route layout boleh digunakan untuk kebutuhan routing atau feature yang independen, bukan sebagai pemilih App Frame variant. Jangan menambah Navbar kedua atau membuat layout component terpisah untuk setiap variant.
- Pertahankan URL, gate role awal Home, dan approved visual/interaction behavior. Verifikasi lifecycle Navbar, state SideNav, scroll ownership, desktop/mobile, dan accessibility saat implementasi. Jangan mengasumsikan Navbar tetap mounted antarhalaman jika Layout ditempatkan pada page.
- Jangan mengaktifkan Side Navigation pada product routes sebelum navigation content disetujui. Pertahankan focused mobile thread dan viewport handling Messages, focused Login dan isolated Crea AI, operational queue preview, dan playground lain di luar scope.

**Status implementasi:** Grup route [Portal](../../src/app/(portal)/layout.tsx) memakai satu navbar untuk Home, Account, Attention, kedua Dashboard, Explorer, Messages, Notifications, dan Support. Frame fitur tetap menentukan variant, sidebar dan scroll. Saat Messages membuka percakapan pada mobile, navbar disembunyikan melalui CSS dan tetap terpasang. Login, Onboarding, dan Status Onboarding memakai `content-only`. Playground memakai frame tersendiri sesuai kebutuhan demonstrasi. Lihat [temuan Account](../features/account.md#temuan-qa-navbar-dimuat-ulang-saat-navigasi) dan [DD-065](../decisions/DD-065-app-frame-layout-variants.md).

`content-only` dan `header-only` tidak menambah scroll container; halaman atau fitur tetap memiliki scroll sesuai kebutuhannya. `header-side` membatasi frame ke tinggi viewport dan memberi Content Area scroll independen dari Navbar dan SideNav. Di grup Portal, frame halaman memasok konfigurasi ke AppShell bersama setelah hidrasi. Navbar mempertahankan instance selama navigasi sisi klien di dalam grup. Frame di luar grup mengelola navbarnya sendiri bila digunakan.

### Konfigurasi awal frame Portal

Daftarkan variant awal di [konfigurasi frame Portal](../../src/app/(portal)/frameConfig.ts) jika fitur perlu menampilkan navbar atau hamburger langsung pada HTML awal. Gunakan `header-only` untuk navbar saja atau `header-side` dengan konfigurasi kontrol SideNav. `SharedAppShell` membaca konfigurasi frame tersebut tanpa memeriksa URL. `Layout` fitur memakai deklarasi yang sama, lalu menambahkan isi navigasi dan pilihan aktif. Pada `header-side`, trigger dan panel memakai state SideNav yang sama. Data yang diminta panel tetap dimuat terpisah.

### Verifikasi navbar bersama

- Navigasikan melalui tautan aplikasi dan periksa bahwa elemen `nav[aria-label="Global navigation"]` tetap sama ketika berpindah antarhalaman Portal. Periksa Network untuk membedakan request avatar dari request profil milik konten. Muat ulang dokumen membuat instance baru, dan navbar Portal muncul setelah hidrasi.
- Pada mobile, buka thread dari daftar Messages. Navbar harus tersembunyi selama thread aktif dan tampil kembali saat kembali ke daftar. Di Settings, sidebar dan panel aktif harus mengikuti parameter `section`.
- Pada implementasi awal Portal, Chrome headless dengan respons API sintetis memverifikasi identitas navbar pada Notifications → Messages → thread mobile dan My Profile → Settings → Security. Alur pertama menghasilkan satu request profil untuk avatar. Build produksi dan smoke test HTTP pada 14 URL lulus. Hasil tersebut berlaku untuk alur yang diuji.

## 3. Responsive Grid

Gunakan lima breakpoint berikut untuk seluruh halaman dan komponen frontend sesuai [DD-069](../decisions/DD-069-viewport-breakpoints.md). Rentang mengikuti lebar viewport dalam piksel CSS.

| Breakpoint | Lebar viewport | Columns | Margin | Gutter |
|---|---|---:|---:|---:|
| Base / mobile | `width < 768px` | 4 | 16px | 16px |
| `md` | `768px ≤ width < 1024px` | 8 | 24px | 16px |
| `lg` | `1024px ≤ width < 1280px` | 12 | 24px | 24px |
| `xl` | `1280px ≤ width < 1536px` | 12 | 32px | 24px |
| `2xl` | `width ≥ 1536px` | 12 | 32px | 24px |

Gunakan class tanpa prefix untuk Base. Override `md:`, `lg:`, `xl:` dan `2xl:` berlaku sejak batas bawah masing-masing dan diwariskan ke ukuran yang lebih lebar sampai ditimpa. Jangan gunakan `sm:` untuk perubahan layout pada 640px. Lebar tersebut masih termasuk Base.

Untuk QA, periksa kelima rentang dan transisi pada 767/768, 1023/1024, 1279/1280 dan 1535/1536px. Pastikan CSS dan logika tampilan menggunakan batas yang sama.

- Gunakan fluid columns berdasarkan lebar content area.
- Container mengatur margin; Grid mengatur columns dan gutter.
- Grid bersifat opsional dan tidak membatasi App Frame.
- Gunakan column span sesuai kebutuhan konten.

## 4. Container System

| Variant | Maximum Width |
|---|---:|
| Fluid | 100% |
| Wide | 1440px |
| Standard | 1200px |
| Compact | 768px |
| Narrow | 480px |
| Full | 100%, tanpa margin |

Container selain Full menggunakan margin responsif. Maximum width bukan fixed width.

## 5. Spacing System

Adobe Spectrum Spacing merupakan otoritas untuk seluruh spacing UI. Ikuti prinsip relational, proportional, dan perceptual: jarak menyampaikan hubungan, pengelompokan, hierarki, dan struktur, bukan sekadar konsistensi angka.

### Layout spacing

Gunakan global spacing tokens Spectrum untuk jarak antar komponen, section, pattern, dan region.

| Token | Value (px) |
|---|---:|
| `spacing-25` | 1 |
| `spacing-50` | 2 |
| `spacing-75` | 4 |
| `spacing-85` | 6 |
| `spacing-100` | 8 |
| `spacing-200` | 12 |
| `spacing-300` | 16 |
| `spacing-350` | 20 |
| `spacing-400` | 24 |
| `spacing-500` | 32 |
| `spacing-600` | 40 |
| `spacing-700` | 48 |
| `spacing-750` | 56 |
| `spacing-800` | 64 |
| `spacing-900` | 80 |
| `spacing-1000` | 96 |

- Pilih token berdasarkan hubungan aktual antar elemen: lebih kecil untuk hubungan erat, lebih besar untuk kelompok yang independen.
- Pertahankan proximity yang konsisten di dalam kelompok dan bedakan jarak antar kelompok.
- Jangan memaksakan fixed 4px/8px grid, atau satu nilai tetap untuk setiap jenis section.
- Gunakan Tailwind CSS utilities yang ekuivalen dengan nilai token untuk layout, sesuai styling architecture yang berlaku. Jangan mendefinisikan ulang global tokens Spectrum.

### Component spacing

- Pertahankan spacing bawaan native Spectrum 2, termasuk padding, gap, size, dan density.
- Untuk custom components, gunakan semantic spacing tokens dan structural templates Spectrum yang relevan (base, group, list, container) sesuai API yang tersedia.
- Bedakan spacing internal komponen dari spacing eksternal antar komponen; parent mengatur layout spacing.
- Gunakan density variant native jika tersedia dan diperlukan; jangan mengubah internal spacing native melalui override.
- Jangan memakai global layout scale sebagai pengganti semantic component spacing.

Gunakan [Spectrum Layout Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/layout-spacing) dan [Spectrum Component Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing) untuk menentukan nilai dan penerapannya. Verifikasi visual hierarchy pada viewport yang terdampak sebelum menyelesaikan perubahan.

## 6. Layout Patterns

| Pattern | Application |
|---|---|
| Single Section | Detail, informasi, dan form. |
| Multi Section | Dashboard dan overview. |
| Split View | Messages dan master-detail. |
| Navigation Content | Settings dan modular workspace. |
| Full Viewport | Editor, canvas, dan immersive workspace. |

Pattern dipilih berdasarkan kebutuhan halaman, bukan sebagai template wajib.

## 7. Layout Components

| Component | Responsibility |
|---|---|
| Layout | Application frame composition dan explicit variant API. |
| Container | Content width dan margin. |
| Grid | Responsive columns dan gutter. |
| GridItem | Responsive column span. |
| Stack | Vertical composition. |
| Inline | Horizontal composition. |

Gunakan komponen yang tersedia. Implementasikan komponen tambahan hanya apabila dibutuhkan.

## 8. Implementation Rules

- Gunakan Tailwind CSS untuk layout, spacing, sizing, alignment, positioning, dan responsive utilities.
- Gunakan Spectrum Style Macros untuk styling berbasis Spectrum tokens.
- Gunakan CSS Modules untuk container queries dan kebutuhan khusus.
- Tentukan scroll ownership secara eksplisit.
- Hindari horizontal overflow yang tidak disengaja.
- Pertahankan akses terhadap navigasi dan tindakan utama pada seluruh viewport.
- Hindari abstraction dan nested containers yang tidak diperlukan.

## 9. Figma Viewports

Gunakan reference frame berikut:

`390px, 768px, 1024px, 1280px, 1440px, 1536px, 1920px`

Gunakan stretch columns sesuai responsive grid. Reference frame bukan batas ukuran viewport yang didukung.

## 10. Official References

- [Spectrum App Frame](https://spectrum.adobe.com/foundations/app-frame/overview)
- [Spectrum Content Area](https://spectrum.adobe.com/foundations/app-frame/content-area-browsing-context)
- [Spectrum Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [Spectrum Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/overview)
- [Spectrum Layout Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/layout-spacing)
- [Spectrum Component Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing)
- [Spectrum Containers](https://spectrum.adobe.com/foundations/layout-and-structure/containers)
- [Tailwind CSS](https://tailwindcss.com/docs)

Styling boundaries mengikuti [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
