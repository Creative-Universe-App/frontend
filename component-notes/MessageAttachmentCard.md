---
type: component
status: draft
tags:
  - component
  - messages
---

# MessageAttachmentCard

## Overview

Attachment preview, local download dan removal.

## Relationships

- [MessageThread](MessageThread.md): sent attachments.
- [MessageComposer](MessageComposer.md): selected attachments.

## Implementation

[Source](../src/components/Messages/Thread/MessageAttachmentCard.tsx). Object URL lifecycle dan file picker behavior tidak diubah.

## References

[DD-019](../docs/decisions/DD-019-messages-attachment-system.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
