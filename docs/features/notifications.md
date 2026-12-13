# Notifications

Status: Shared notification list baseline approved by owner; full-page visual QA pending.

## Shared notification feed

The Notification Menu is the visual and interaction source of truth for the full notifications page. Both surfaces compose the same NotificationList, NotificationGroup, NotificationItem, NotificationActions and NotificationPreview. The responsive mobile and desktop presentations already established by the menu apply to both surfaces. Typography, row layout, state treatment, thumbnails, group spacing and project expansion must not fork by surface.

List styling is owned by the shared notification-list scope, not by the popover container. Each mounted list owns one responsive breakpoint subscription and passes the compact presentation flag to its groups and items. The preview flag controls scroll constraints, heading semantics and temporary reference fixtures only, not visual item variants. The temporary mobile Adobe comparison fixtures remain limited to menu previews; the full page retains original CU fixture content.

## Full notifications page

The existing `/notifications` route is the destination of View all notifications in the mobile drawer and desktop popover. The route entry renders `NotificationsFrame`, which selects `Layout variant="header-only" contentLayout="single"` ([DD-065](../decisions/DD-065-app-frame-layout-variants.md)). Its private `NotificationsPage` owns the full-width non-landmark wrapper, sticky shared PageHeader, section inset and scroll composition. The PageHeader options preserve the previous heading ID, layout, divider and typography; default Settings rendering is unchanged. Page and shared feed styles are colocated with their owning components; the shared list remains the sole feed implementation. Messages retains its existing AppShell composition. Both retain 100% content width with no outer margins. Notifications uses a div inside the shared ContentArea main landmark instead of nesting the main rendered by Container; Messages retains its existing container. Notifications matches the Messages list header typography, 16px local inline inset, 12px top spacing and sticky header offset. The page applies the shared list flush inline inset configuration inside its locally inset content section. Row and group vertical spacing and menu insets are unchanged. At md and above the workspace owns vertical scrolling within the viewport below the navbar; mobile retains document scrolling. Messages retains its existing split-view and focused mobile thread behavior. The preview retains its bounded scroll region. No enclosing card, page-specific row styles, unread indicator or extra group dividers.

The navbar preview dynamically loads the shared list when opened. Notification rows are memoized with stable provider callbacks, so read/dismiss updates need not rerender unchanged rows. All surfaces consume the same NotificationsProvider; read/unread and dismiss actions synchronize with the navbar badge during the current session. No new filters, settings, backend or persistence.

Reference: [DD-030 Notifications Mobile Drawer](../decisions/DD-030-notifications-mobile-drawer.md). Its menu design remains unchanged; the full page now reuses that design.
