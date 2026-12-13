---
type: component
status: draft
tags:
  - component
  - foundation
---

# Layout

## Overview

Fondasi komposisi App Frame. Menyatukan struktur header, side, dan content melalui public API.

## Relationships

- [Navbar](Navbar.md): header yang dikomposisi melalui AppShell.
- [NotificationsFrame](NotificationsFrame.md): consumer variant header-only untuk full notifications page.
- [AppSideNav](AppSideNav.md): navigasi side pada variant header-side; Layout mengoordinasikan state dan trigger.

## Design & behavior

Aktual: `content-only`, `header-only`, dan `header-side`. Seluruh variant menggunakan AppShell yang sama. Content wajib; Navbar dan AppSideNav kondisional sesuai variant. `content-only` tidak merender Navbar atau AppSideNav, mempertahankan viewport dan background AppShell, serta tidak menambah scroll container. Content dapat dikomposisi melalui ContentArea.

## Implementation

- [Layout source](../src/components/Layout/Layout.tsx)
- [Public entry point](../src/components/Layout/index.ts)
- [Layout Guidelines](../docs/system/LAYOUT_GUIDELINES.md)

## Decisions

- Approved reference: [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md).
- Approved: [DD-068](../docs/decisions/DD-068-content-only-layout.md) menambahkan `content-only` ke API Layout tanpa membuat shell terpisah. Scope implementasi hanya penambahan variant; route Login, route lain, dan playground tidak diubah.

## Open questions

- Tidak ada pertanyaan desain terbuka untuk kontrak variant saat ini. Validasi build, TypeScript, lint, dan perilaku desktop/mobile belum dijalankan.

## Next

- [x] Tambahkan `content-only` pada shared Layout dan AppShell.
- [ ] Validasi lint, TypeScript, production build, serta behavior desktop/mobile.
- [ ] Evaluasi penerapan pada Login hanya setelah instruksi Project Owner; tidak termasuk perubahan ini.

[Component Notes](README.md)
