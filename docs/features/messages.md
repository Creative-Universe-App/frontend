# Messages

Status: Portal read/write integration implemented. Staging runtime QA follows backend rollout.

## Route organization

`/messages` renders MessagesFrame within Suspense. The frame owns URL selection, provider callbacks, focus restoration and VisualViewport synchronization. It uses the existing AppShell directly as documented in [DD-065](../decisions/DD-065-app-frame-layout-variants.md) and [DD-010](../decisions/DD-010-messages-mobile-navigation.md); the focused mobile thread and desktop split view are not replaced by a generic ContentArea or SideNav.

MessagesPage owns the full Container (one main landmark), the desktop conversation list with a responsive width of 320–380px, and the fluid thread workspace. It also controls responsive visibility and the empty state. ConversationList and Thread private subfolders follow feature ownership. The conversation content uses shared PageHeader, ConversationFilters, ConversationList and ComposeDialog. MessageMenu uses its own preview MessageList; both surfaces share MessageItem and MessagesProvider.

The navbar popover and drawer show up to 15 unread conversations without per-conversation unread styling or dots. Opening a conversation marks it as read and opens it on the Messages page, where the full conversation list remains available.

Static Spectrum declarations are named in owning components, and composer button overrides are colocated in a CSS Module. VisualViewport dimensions, swipe offsets and textarea sizing remain runtime measurements. The Portal route uses the Laravel inbox. Playground examples still use fixture data.

## Portal inbox

The inbox loads active and archived conversations in server activity order.
Search matches the name of a contact in the loaded inbox. The composer fetches
contacts from the server and respects the account restriction on starting a
direct conversation. Opening a thread loads its most recent page, with a button
for earlier history. The read checkpoint advances through the latest loaded
message. Archive and unarchive persist for the signed-in account.

Send accepts text, a single supported file up to 20 MB, or both. A failed send
keeps the draft and the same client send ID for a retry. Received attachments
use the authenticated download endpoint. Project references, media gallery,
groups, pinning, deletion, quoting, and edits are outside the live integration.

## Image messages in the playground

Image attachments render inside the existing message bubble with their intrinsic aspect ratio. Image-only messages overlay the timestamp; messages with a caption retain the text-flow timestamp. Other attachments use reusable file cards inside the same bubble, with a separate timestamp row when there is no caption and text-flow metadata when there is one. File cards identify common document, spreadsheet, audio and video types and offer local download. Local previews use object URLs that are revoked when the image unmounts or changes; attachments remain in-memory prototype data.

## Validation

Staging QA covers starting a direct conversation, history, sending text and a single attachment, downloading, the read checkpoint, and archive/unarchive on desktop and mobile. See [DD-016](../decisions/DD-016-messages-conversation-header.md) and the [Component Notes](../../component-notes/MessagesFrame.md).
