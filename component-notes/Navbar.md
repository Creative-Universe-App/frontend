---
type: component
status: draft
tags:
  - component
  - navigation
---

# Navbar

## Overview

Global navigation dan utility actions. Reference implementation untuk kualitas organisasi komponen.

## Relationships

- [Layout](Layout.md): consumer tidak merakit ulang private children Navbar; header dikomposisi melalui AppShell.
- [NotificationsPage](NotificationsPage.md): berbagi NotificationList dan provider dengan NotificationMenu pada Navbar.
- [MessagesFrame](MessagesFrame.md): Navbar disembunyikan pada focused conversation mobile; MessageMenu berbagi MessageItem dan provider dengan full route.
- [AppSideNav](AppSideNav.md): terkait melalui navigationTrigger yang dikoordinasikan oleh Layout, bukan kepemilikan side panel oleh Navbar.

## Implementation

- [Source module](../src/components/Navbar/)
- [Public entry point](../src/components/Navbar/index.ts)
- [Playground](../src/app/playground/navbar/page.tsx)

## Decisions

- Approved reference: [DD-052](../docs/decisions/DD-052-navbar-component-reference.md).
- Jangan menggunakan reference ini sebagai alasan untuk menyalin semua pengecualian visual dan struktur lokal ke komponen lain.

## References

- [Component Guidelines: Reference Implementation](../docs/system/COMPONENT_GUIDELINES.md#8-reference-implementation)

[Component Notes](README.md)
