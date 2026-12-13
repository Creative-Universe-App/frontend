---
type: component
status: draft
tags:
  - component
  - support
---

# Support

## Overview

Private composition view untuk judul, deskripsi, navigasi tiga view, dan konten aktif.

## Relationships

- [SupportFrame](SupportFrame.md): parent dan state owner.
- [PageHeader](PageHeader.md): shared heading dengan description child.
- [Guides](Guides.md): panduan.
- [Report](Report.md): form laporan.
- [Tickets](Tickets.md): list/detail tiket.

## Implementation

[Source](../src/components/Support/Support.tsx), [stylesheet](../src/components/Support/Support.module.css), [config](../src/components/Support/support.config.ts). Navigasi data-driven memakai native Button; layout dan CSS navigation tetap sama.

## References

- [Support feature documentation](../docs/features/support.md)
- [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md)

## Next

- [ ] Validasi runtime, visual dan interaction parity sebelum merge.

[Component Notes](README.md)
