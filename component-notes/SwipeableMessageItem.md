---
type: component
status: draft
tags:
  - component
  - messages
---

# SwipeableMessageItem

## Overview

Interaction wrapper untuk full-page conversation row, mobile swipe dan desktop action menu.

## Relationships

- [ConversationPanel](ConversationPanel.md): mengoordinasikan single open row.
- [MessageItem](MessageItem.md): shared row rendering.

## Implementation

[Source](../src/components/Messages/ConversationList/SwipeableMessageItem.tsx). Pointer offset merupakan geometri runtime melalui CSS custom property; static surface milik komponen. Pin/archive/delete menggunakan MessageActions.

## References

[DD-014](../docs/decisions/DD-014-messages-conversation-actions.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
