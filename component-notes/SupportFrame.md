---
type: component
status: draft
tags:
  - component
  - support
---

# SupportFrame

## Overview

Public composition entry point untuk `/support`. Memilih App Frame header-side dengan ContentArea single dan mempertahankan state lokal di atas frame yang di-key berdasarkan view.

## Relationships

- [Layout](Layout.md): shared App Frame, Navbar, AppSideNav dan satu landmark main.
- [Support](Support.md): private view.
- [SettingsFrame](SettingsFrame.md): acuan organisasi route, bukan perubahan behavior.

## Implementation

[Source](../src/components/Support/SupportFrame.tsx), [useSupport](../src/components/Support/useSupport.ts). State query, report draft, file, errors, tickets dan selection tetap hidup saat berpindah view. Konfigurasi SideNav dan key remount sama seperti baseline.

## References

- [Support feature documentation](../docs/features/support.md)
- [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md)

## Next

- [ ] Validasi runtime, visual dan interaction parity sebelum merge.

[Component Notes](README.md)
