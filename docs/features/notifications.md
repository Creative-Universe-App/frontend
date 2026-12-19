# Notifications

Status: Shared notification list baseline approved by owner; full-page visual QA pending.

## Shared notification feed

The Notification Menu is the visual and interaction source of truth for the full notifications page. Both surfaces compose the same NotificationList, NotificationGroup, NotificationItem, NotificationActions and NotificationPreview. The responsive mobile and desktop presentations already established by the menu apply to both surfaces. Typography, row layout, state treatment, thumbnails, group spacing and project expansion must not fork by surface.

List styling is owned by the shared notification-list scope, not by the popover container. Each mounted list owns one responsive breakpoint subscription and passes the compact presentation flag to its groups and items. The preview flag controls scroll constraints, heading semantics and temporary reference fixtures only, not visual item variants. Design reference fixtures remain in the playground. Portal shows notifications from Laravel.

## Full notifications page

The existing `/notifications` route is the destination of View all notifications in the mobile drawer and desktop popover. The route entry renders `NotificationsFrame`, which selects `Layout variant="header-only" contentLayout="single"` ([DD-065](../decisions/DD-065-app-frame-layout-variants.md)). Its private `NotificationsPage` owns the full-width non-landmark wrapper, sticky shared PageHeader, section inset and scroll composition. The PageHeader options preserve the previous heading ID, layout, divider and typography; default Settings rendering is unchanged. Page and shared feed styles are colocated with their owning components; the shared list remains the sole feed implementation. Messages retains its existing AppShell composition. Both retain 100% content width with no outer margins. Notifications uses a div inside the shared ContentArea main landmark instead of nesting the main rendered by Container; Messages retains its existing container. Notifications matches the Messages list header typography, 16px local inline inset, 12px top spacing and sticky header offset. The page applies the shared list flush inline inset configuration inside its locally inset content section. Row and group vertical spacing and menu insets are unchanged. At md and above the workspace owns vertical scrolling within the viewport below the navbar; mobile retains document scrolling. Messages retains its existing split-view and focused mobile thread behavior. The preview retains its bounded scroll region. No enclosing card, page-specific row styles, unread indicator or extra group dividers.

The navbar popover and drawer dynamically load the shared list when opened. They show only unread notifications, without per-item unread styling. Marking an item as read removes it from the preview and updates the navbar badge. The full Notifications page still shows read and unread items. All surfaces use the same NotificationsProvider during the current session.

Reference: [DD-030 Notifications Mobile Drawer](../decisions/DD-030-notifications-mobile-drawer.md). Its menu design remains unchanged; the full page now reuses that design.

## Portal data

The authenticated page and navbar menu share one feed. The page loads older items
by page and the menu refreshes the latest page when opened. The navbar badge
uses the unread count returned by Laravel. Mark as read, Mark as unread, and
Dismiss persist for the signed-in recipient and update both surfaces. While
the feed loads, its header and navigation stay visible.

Portal uses a type-based message and app icon for events returned by Laravel.
Expandable project previews remain available in the design fixtures until live
event responses include safe preview metadata.
