# Messages

Status: Existing design decisions approved; route organization refactor implemented, runtime QA pending.

## Route organization

`/messages` renders MessagesFrame within Suspense. The frame owns URL selection, provider callbacks, focus restoration and VisualViewport synchronization. It uses the existing AppShell directly as documented in [DD-065](../decisions/DD-065-app-frame-layout-variants.md) and [DD-010](../decisions/DD-010-messages-mobile-navigation.md); the focused mobile thread and desktop split view are not replaced by a generic ContentArea or SideNav.

MessagesPage owns the full Container (one main landmark), 320px desktop conversation list and fluid thread workspace, and the responsive visibility and empty state. ConversationList and Thread private subfolders follow feature ownership. The conversation content uses shared PageHeader, ConversationFilters, ConversationList and ComposeDialog; the header DOM and search/filter order are retained. MessageMenu uses its own preview MessageList; both surfaces share MessageItem and MessagesProvider.

Static Spectrum declarations are named in owning components, and composer button overrides are colocated in a CSS Module. VisualViewport dimensions, swipe offsets and textarea sizing remain runtime measurements. No state contract, feature behavior, route URLs or dependency changes are intended.

## Validation

Pending: lint, TypeScript, production build, desktop split-view and mobile keyboard/viewport, swipe, focus restoration, compose, attachments, reply/edit, archive and deletion. See [DD-016](../decisions/DD-016-messages-conversation-header.md) and the [Component Notes](../../component-notes/MessagesFrame.md).
