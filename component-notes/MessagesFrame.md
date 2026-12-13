---
type: component
status: draft
tags:
  - component
  - messages
---

# MessagesFrame

## Overview

Public composition entry point untuk `/messages`. Mengelola selection dari query parameter, routing, shared provider callbacks, focus restoration, responsive breakpoint, dan focused viewport.

## Relationships

- [Layout](Layout.md): menggunakan AppShell shared, sesuai pengecualian Messages pada DD-065.
- [MessagesPage](MessagesPage.md): private split-view composition.
- [Navbar](Navbar.md): tetap mounted, disembunyikan via CSS pada focused mobile thread.

## Implementation

[Source](../src/components/Messages/MessagesFrame.tsx). Frame mempertahankan VisualViewport height dan offsetTop, pinch zoom, listener cleanup, serta konfigurasi Navbar. Tidak menambah Layout variant atau SideNav.

## References

[DD-010](../docs/decisions/DD-010-messages-mobile-navigation.md), [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
