---
type: component
status: draft
tags:
  - component
  - support
---

# Tickets

## Overview

Private section untuk daftar tiket, detail tiket terpilih, serta empty state.

## Relationships

- [Support](Support.md): parent.
- [SupportFrame](SupportFrame.md): local ticket state dan selection.
- [Report](Report.md): menghasilkan tiket contoh.

## Implementation

[Source](../src/components/Support/Tickets.tsx), [stylesheet](../src/components/Support/Tickets.module.css). List/detail menggunakan InformationList; data tetap in-memory, status dan navigasi tidak diubah.

## References

- [Support feature documentation](../docs/features/support.md)
- [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md)

## Next

- [ ] Validasi runtime, visual dan interaction parity sebelum merge.

[Component Notes](README.md)
