---
type: component
status: draft
tags:
  - component
  - messages
---

# ComposeDialog

## Overview

Private dialog untuk direct message dan group creation.

## Relationships

- [ConversationPanel](ConversationPanel.md): membuka dialog dan menerima hasil pemilihan.

## Implementation

[Source](../src/components/Messages/ConversationList/ComposeDialog.tsx). Desktop dan mobile tetap menggunakan presentasi dialog yang sudah ada.

## References

[DD-015](../docs/decisions/DD-015-messages-conversation-creation.md).

## Next

- [ ] Validasi lint, TypeScript, build dan behavior yang terdampak sebelum merge.

[Component Notes](README.md)
