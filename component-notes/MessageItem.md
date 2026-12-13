---
type: component
status: draft
tags:
  - component
  - messages
---

# MessageItem

## Overview

Shared presentation untuk conversation row pada full route dan drawer/popover; list composition berbeda sesuai surface.

## Relationships

- [SwipeableMessageItem](SwipeableMessageItem.md): full-page row interaction.
- [Navbar](Navbar.md): MessageMenu menggunakan MessageList dan MessageItem.

## Implementation

[Source](../src/components/Messages/MessageItem.tsx), [stylesheet](../src/components/Messages/MessageItem.module.css). Compact, regular dan mobile preview serta focus/selection treatment tetap.

## References

[DD-045](../docs/decisions/DD-045-message-item-style-ownership.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
