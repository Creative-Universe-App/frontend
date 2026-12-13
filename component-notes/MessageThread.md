---
type: component
status: draft
tags:
  - component
  - messages
---

# MessageThread

## Overview

Private conversation workspace dengan header, timeline, attachment rendering dan composer. Mengelola reply/edit composition serta timeline auto-scroll.

## Relationships

- [MessagesPage](MessagesPage.md): pemilik panel.
- [ConversationHeader](ConversationHeader.md): back, identity dan actions.
- [MessageComposer](MessageComposer.md): draft dan pengiriman.
- [MessageAttachmentCard](MessageAttachmentCard.md): attachment rendering.

## Implementation

[Source](../src/components/Messages/Thread/MessageThread.tsx). Date grouping, sender spacing, native UserMessage dan scroll tetap dipertahankan.

## References

[DD-017](../docs/decisions/DD-017-messages-timeline-spacing.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
