---
type: component
status: draft
tags:
  - component
  - messages
---

# ConversationPanel

## Overview

Panel list pada full route: sticky PageHeader, compose, search, filters, ordering, swipe coordination dan delete confirmation.

## Relationships

- [MessagesPage](MessagesPage.md): pemilik panel layout.
- [PageHeader](PageHeader.md): judul, focus ref, compose action, dan search.
- [SwipeableMessageItem](SwipeableMessageItem.md): row interaction.
- [ComposeDialog](ComposeDialog.md): pembuatan conversation.

## Implementation

Nama ConversationPanel merujuk draft. Implementasi aktif berada di [ConversationList](../src/components/Messages/ConversationList/ConversationList.tsx). Filter metadata tetap lokal; tidak perlu config terpisah. Drawer memakai MessageList sendiri, dengan shared MessageItem dan MessagesProvider.

## References

[DD-014](../docs/decisions/DD-014-messages-conversation-actions.md), [DD-015](../docs/decisions/DD-015-messages-conversation-creation.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
