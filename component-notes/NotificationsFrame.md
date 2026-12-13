---
type: component
status: draft
tags:
  - component
  - notifications
---

# NotificationsFrame

## Overview

Composition entry point untuk route `/notifications`. Route hanya merender frame; frame memilih variant App Frame tanpa mengelola data atau state notification.

## Relationships

- [Layout](Layout.md): menyediakan App Frame `header-only`, Navbar, dan ContentArea `single` sebagai pemilik landmark main.
- [NotificationsPage](NotificationsPage.md): private content composition untuk full notifications page.

## Implementation

- [Route](../src/app/notifications/page.tsx)
- [Frame source](../src/components/Notifications/NotificationsFrame.tsx)
- [Public entry point](../src/components/Notifications/index.ts)

Mengikuti pemisahan route entry dan feature frame pada [SettingsFrame](SettingsFrame.md). Tidak membutuhkan SideNav, konfigurasi tambahan, atau layout wrapper baru.

## Decisions

- Approved: [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md) tetap menjadi acuan App Frame. Refactor ini tidak mengubah variant atau standar desain.

## Next

- [ ] Validasi lint, TypeScript, production build dan visual/interaction parity desktop/mobile sebelum merge.

[Component Notes](README.md)
