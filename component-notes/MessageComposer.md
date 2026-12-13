---
type: component
status: draft
tags:
  - component
  - messages
---

# MessageComposer

## Overview

Private composer yang mengelola draft, attachment picker, mention, reply/edit, keyboard interaction dan textarea auto-resize.

## Relationships

- [MessageThread](MessageThread.md): parent dan pemilik composition state.
- [MessageAttachmentCard](MessageAttachmentCard.md): selected attachments.

## Implementation

[Source](../src/components/Messages/Thread/MessageComposer.tsx), [stylesheet](../src/components/Messages/Thread/MessageComposer.module.css). Static native button override diletakkan pada CSS Module; ukuran textarea tetap diukur runtime.

## References

[DD-018](../docs/decisions/DD-018-messages-composer-foundation.md), [DD-021](../docs/decisions/DD-021-messages-attachment-menu.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
