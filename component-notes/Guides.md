---
type: component
status: draft
tags:
  - component
  - support
---

# Guides

## Overview

Private section untuk pencarian panduan bantuan dan akses pembuatan laporan.

## Relationships

- [Support](Support.md): parent.
- [Report](Report.md): tujuan action Laporkan kendala.

## Implementation

[Source](../src/components/Support/Guides.tsx), [stylesheet](../src/components/Support/Guides.module.css). Query dan callback dimiliki frame; filtering, link, empty state, SettingsSection dan InformationList mempertahankan baseline.

## References

- [Support feature documentation](../docs/features/support.md)
- [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md)

## Next

- [ ] Validasi runtime, visual dan interaction parity sebelum merge.

[Component Notes](README.md)
