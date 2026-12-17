# DD-065: App Frame Layout Variants

Date: 2026-12-11
Status: Approved
Implementation: Implemented
Extended by: [DD-068: Content Only Layout](DD-068-content-only-layout.md) (2026-12-13). The two original variants below remain valid; DD-068 adds a third variant without changing their behavior.

## Decision

Treat App Frame as one reusable design-system component, `Layout`, with a single source of implementation at `src/components/Layout/Layout.tsx`. Select the structure explicitly through its typed public `variant` prop, not by pathname, route-group membership, or a separate layout component per variant.

The two original variants are:

| Variant | Structure |
| --- | --- |
| `header-only` | Navbar + Content Area |
| `header-side` | Navbar + AppSideNav + Content Area |

The original base API is `variant: "header-only" | "header-side"` and `children: ReactNode`. Pages or their composition entry points explicitly select the variant and provide flexible content through children. Both variants reuse the existing Navbar and, where applicable, AppSideNav. Layout owns App Frame composition and coordination of Side Navigation state and trigger; AppSideNav retains its own interaction behavior. Expanded, minimized (partial/full), and mobile overlay are Side Navigation behavior, not additional layout variants.

Keep the native Next.js root `src/app/layout.tsx` responsible for the document and shared providers. Route layouts may still serve independent routing or feature needs, but must not be the mechanism for selecting App Frame variants or duplicate the shared frame implementation.

Preserve existing route URLs, initial Home role selection, approved responsive and accessible behavior, and the existing focused Messages, Login, Crea AI and other out-of-scope contexts. Do not introduce Side Navigation to product routes whose navigation content has not been approved. Preserve a single Navbar per frame. During implementation, verify Navbar lifecycle, Side Navigation state, scroll ownership, and desktop/mobile behavior; do not assume persistence is guaranteed by a page-level wrapper.

## Rationale

A small explicit component API makes App Frame usage predictable, reusable, and independent of route organization. Content remains flexible, and the shared Navbar and AppSideNav remain reusable without duplication or unnecessary abstraction.

## Implementation status

`Layout` is exported from `src/components/Layout/`. Home, My Profile (`/account`), Notifications, personal Attention detail, and `/playground/layout` explicitly use `header-only`. Account Settings (`/account/settings`), Support, Management and Admin dashboards, and `/playground/layout/header-side` use `header-side`. The colocated previews show an empty Header Only frame and an interactive Header + Side frame. The former App Frame route groups are removed.

Only `header-side` accepts the optional `sideNav` prop. Its configuration and navigation content are derived from `AppSideNavProps`, with `state` excluded. `Layout.children` remains the Content Area in both original variants; `sideNav.children` is the separate navigation slot. `Layout` coordinates the state and trigger, `AppSideNav` implements the panel and its interactions, and `Navbar` renders the provided trigger without owning Side Navigation state. See the [public API, defaults, and examples](../system/LAYOUT_GUIDELINES.md#public-api-layout).

Product pages with a global Navbar now share an AppShell within the Portal route group. The page frame still defines its variant and sidebar behavior. Playground frames keep their own Navbar when used. Shared state remains in the root providers. Header only preserves document or feature-owned scrolling; Header + Side bounds the frame to the viewport and scrolls the Content Area independently. Messages and the dedicated SideNav playground keep their existing shell behavior.

## Supersedes

- [DD-064: App Frame Route Layouts](DD-064-app-frame-route-layouts.md)

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Component Registry](../system/COMPONENT_REGISTRY.md)
- [DD-026](DD-026-crea-ai-isolated-sub-app.md)
- [DD-057](DD-057-navbar-navigation-trigger.md)
- [DD-058](DD-058-app-side-nav-mobile-overlay.md)
