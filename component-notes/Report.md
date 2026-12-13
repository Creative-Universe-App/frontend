---
type: component
status: draft
tags:
  - component
  - support
---

# Report

## Overview

Private form laporan dengan validasi fitur, ringkasan, deskripsi serta attachment opsional.

## Relationships

- [Support](Support.md): parent.
- [SupportFrame](SupportFrame.md): state draft, validation dan submit.
- [Tickets](Tickets.md): tujuan setelah submit berhasil.

## Implementation

[Source](../src/components/Support/Report.tsx), [stylesheet](../src/components/Support/Report.module.css). Native inputs dan error rendering tetap; batas lampiran 20 MiB. Laporan dan file tidak dikirim ke backend.

## References

- [Support feature documentation](../docs/features/support.md)
- [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md)

## Next

- [ ] Validasi runtime, visual dan interaction parity sebelum merge.

[Component Notes](README.md)
