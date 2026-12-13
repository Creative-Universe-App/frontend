---
type: component
status: draft
tags:
  - component
  - shared
---

# PageHeader

## Overview

Shared heading halaman. Memusatkan semantic heading dan typography judul.

## Relationships

- [Settings](Settings.md): consumer default.
- [Support](Support.md): consumer default dengan description child dan styling lokal.
- [ConversationPanel](ConversationPanel.md): heading yang focusable, compose action dan search dengan susunan header yang tetap.
- [NotificationsPage](NotificationsPage.md): consumer dengan sticky header, heading ID, style override yang mempertahankan baseline, dan divider.

## Implementation

- [Source](../src/components/PageHeader/PageHeader.tsx)
- [Public entry point](../src/components/PageHeader/index.ts)

Aktual: optional headingId, className, headingClassName dan children mendukung komposisi notification tanpa mengubah default Settings. Layout, divider dan style khusus route tetap consumer-owned. Optional headingRef, headingTabIndex, headingRowClassName dan action mendukung Messages tanpa menambah wrapper pada consumer default.

## Next

- [x] Gunakan pada ConversationPanel dengan action dan focus contract.
- [ ] Validasi visual dan focus pada consumer terdampak.

[Component Notes](README.md)
