---
type: component
status: draft
tags:
  - component
  - notifications
---

# NotificationsPage

## Overview

Private view untuk full notification feed. Memiliki wrapper full-width non-landmark, sticky heading, content section, dan scroll ownership; mengambil items dan callbacks dari NotificationsProvider.

## Relationships

- [NotificationsFrame](NotificationsFrame.md): parent yang memilih App Frame dan ContentArea single; ContentArea memiliki satu-satunya landmark `<main>` untuk halaman.
- [PageHeader](PageHeader.md): shared semantic heading, dengan sticky layout dan divider milik halaman.
- [Navbar](Navbar.md): NotificationMenu dan halaman menggunakan NotificationList, children, serta provider yang sama; tidak ada fork item atau state.

## Design & behavior

Pertahankan inset 16px, top spacing 12px, sticky offset, desktop workspace scroll dan mobile document scroll. Feed tetap memakai konfigurasi `isPreview={false}`; grouping, empty state, read/unread, dismiss dan project expansion tetap dikelola komponen/provider yang sudah ada.

## Implementation

- [Page source](../src/components/Notifications/NotificationsPage.tsx)
- [Shared list](../src/components/Notifications/NotificationList.tsx)
- [Shared state](../src/components/Notifications/notifications.state.tsx)

Style declarations diletakkan pada named constants atau stylesheet colocated milik komponen. Refactor tidak mengubah nilai style, native control, ataupun public state API. Menggunakan shared PageHeader dengan optional props untuk mempertahankan markup, heading style, sticky positioning, dan aria-labelledby aktual. Default Settings tidak berubah.

## References

- [Notifications feature](../docs/features/notifications.md)
- [DD-046](../docs/decisions/DD-046-notification-item-style-alignment.md)
- [Component Registry](../docs/system/COMPONENT_REGISTRY.md)

## Next

- [ ] Validasi parity visual dan behavior full page maupun shared preview, termasuk keyboard, focus, dan scroll.

[Component Notes](README.md)
