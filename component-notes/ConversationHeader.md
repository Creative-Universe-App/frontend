---
type: component
status: draft
tags:
  - component
  - messages
---

# ConversationHeader

## Overview

Header conversation, bukan PageHeader global. Memiliki back action mobile, identity, menu dan delete confirmation.

## Relationships

- [MessageThread](MessageThread.md): parent.

## Implementation

[Source](../src/components/Messages/Thread/ConversationHeader.tsx). Tinggi, avatar, typography, surface dan draft action behavior tetap.

## References

[DD-016](../docs/decisions/DD-016-messages-conversation-header.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
