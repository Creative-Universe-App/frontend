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
- [AppSideNav](AppSideNav.md): navigasi side pada variant header-side; Layout mengoordinasikan state dan trigger.
- [Login](Login.md), [Onboarding](Onboarding.md), dan [OnboardingStatus](OnboardingStatus.md): konten route dengan variant `content-only`.

- [Profile](Profile.md): konten route dengan variant `header-only` dan ContentArea `single`.

- [Settings](Settings.md): konten route dengan variant `header-side` dan ContentArea `single`.
- [SupportFrame](SupportFrame.md): consumer variant `header-side` dan ContentArea `single` dengan view-keyed frame dan state lokal di atasnya.
- [NotificationsFrame](NotificationsFrame.md): consumer variant `header-only` dan ContentArea `single` dengan scroll ownership pada full notification page.
- [MessagesFrame](MessagesFrame.md): mempertahankan AppShell shared dan focused mobile frame sesuai DD-010/DD-065; tidak menggunakan ContentArea generik karena split-view dan viewport ownership khusus.

## Design & behavior

Aktual: `content-only`, `header-only`, dan `header-side` menggunakan AppShell yang sama. Content merupakan region utama; Navbar dan AppSideNav mengikuti variant.

## Implementation

- [Layout source](../src/components/Layout/Layout.tsx)
- [Public entry point](../src/components/Layout/index.ts)
- [Layout Guidelines](../docs/system/LAYOUT_GUIDELINES.md)

## Decisions

- Approved reference: [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md).
- Approved: [DD-068](../docs/decisions/DD-068-content-only-layout.md) menambahkan `content-only` ke API Layout tanpa membuat shell terpisah.

## Open questions

- Tidak ada pertanyaan desain terbuka untuk kontrak variant saat ini. Validasi build, TypeScript, lint, dan perilaku desktop/mobile belum dijalankan.

## Next

- [x] Tambahkan `content-only` pada shared Layout dan AppShell.
- [ ] Validasi lint, TypeScript, production build, serta behavior desktop/mobile.
- [x] Terapkan `content-only` pada [/login](../src/app/login/page.tsx), [/onboarding](../src/app/onboarding/page.tsx), dan [/onboarding/status](../src/app/onboarding/status/page.tsx).

[Component Notes](README.md)
