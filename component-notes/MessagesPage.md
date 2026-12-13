---
type: component
status: draft
tags:
  - component
  - messages
---

# MessagesPage

## Overview

Private view yang mengatur full-width workspace dan dua panel, tanpa mengelola routing atau data.

## Relationships

- [MessagesFrame](MessagesFrame.md): mengirim slot list dan thread serta focus refs.
- [ConversationPanel](ConversationPanel.md): panel conversation list.
- [MessageThread](MessageThread.md): panel conversation thread.

## Implementation

[Source](../src/components/Messages/MessagesPage.tsx). Container full menghasilkan satu main; desktop mempertahankan list 320px dan thread fluid, mobile menampilkan salah satu panel. Scroll ownership dan empty state tetap lokal.

## References

[DD-016](../docs/decisions/DD-016-messages-conversation-header.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
