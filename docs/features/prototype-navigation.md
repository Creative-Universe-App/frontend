# Prototype navigation

Status: Approved, 2026-12-08. Prototype only.

| Route | Responsibility |
|---|---|
| `/` | Shared role-based Home and initial role selection |
| `/login` | Login interface simulation |
| `/onboarding` and `/onboarding/status` | Prototype profile setup and approval status |
| `/account` | My Profile, read-only identity and account information |
| `/account/settings` | Profile editing, division, security, device sessions, and preferences |
| `/support` | Help guides, issue report, and local ticket preview |
| `/dashboard/management` | Management dashboard preview and Manager / SPV scope selector |
| `/dashboard/admin` | Admin dashboard preview |
| `/crea-ai` | Isolated Crea AI sub-app without Global Navbar (local prototype state) |
| `/messages` | Messages workspace and conversation selection |
| `/notifications` | Notifications |
| `/attention/[id]` | Temporary personal attention detail |
| `/operational-attention/[id]` | Temporary operational queue detail |
| `/explorer` | Development-only intended architecture explorer; current checkpoint renders the existing header-side App Frame with Component and Route navigation items, a Library section using the shared SideNavSectionDivider below Route, a native Spectrum SearchField in the existing topContent slot outside the navigation collection, four empty virtual component folders (Foundation, Shared, Navigation, Features) below SearchField, and a single Content Area showing the shared PageHeader with Components heading and native Explorer / Component breadcrumb and four compact category metric cards (Foundation, Shared, Navigation, Features; zero indexed entries at this checkpoint, not audited repository counts), and an All Components section with an empty native Spectrum TableView (Component and Category columns, no filter) in Component mode (Route content remains empty). Component is the default library; the native navigation links switch views using `/explorer?view=component` and `/explorer?view=route` and reflect selection. Route library contains only `/login` as a navigation item without a detail destination at this checkpoint. Search is input-only and hidden in the collapsed desktop panel; folder items have no destinations yet. No source-driven inventory data, review, or production exposure guard is implemented yet. |
| `/playground` | Development preview index |
| `/playground/navbar` | Global navigation preview |
| `/playground/sidenav` | Expandable sidebar and reusable desktop fixed rail comparison (icon-label and icon-only) with optional color guides |
| `/playground/sidebar-item` | Sidebar item catalog with RailItem, ActionItem, and NavigationItem specimens |
| `/playground/shared-ui-patterns` | Reference inventory of candidate shared UI composition patterns for Main App view finalization; not an implementation or approval of new components |
| `/playground/layout` | Header only layout with an empty content area |
| `/playground/layout/header-side` | Header + Side Navigation layout with configuration controls and dummy navigation |
| `/playground/action-menu` | Action menu preview |
| `/playground/picker` | Picker preview |
| `/playground/showcase-card` | Showcase card preview |
| `/playground/operational-attention` | Operational attention preview |

The role selection dialog uses Spectrum 2 Dialog and RadioGroup. The active role is stored in sessionStorage; if storage is unavailable, in-memory selection remains usable until reload. Account Menu → Switch Role reopens selection and returns to Home after confirmation. Attention detail return actions restore their fixture role.

No authentication, permissions, role-specific data authorization, or production sessions are introduced. The product wireframe proposes login at `/` for guests and Home at `/home` for active accounts. The final product URLs and UI/API states follow [KD-07](https://github.com/Creative-Universe-App/docs/blob/main/OPEN_DECISIONS.md#kd-07--url-produk-dan-kontrak-uiapi). Existing conversation selection remains a view state at `/messages?conversation=...` to preserve the current interaction behavior. Temporary attention routes will be replaced by the owning module destinations when implemented.

Pada mobile (di bawah `md`), global Navbar tetap tampil pada conversation list dan disembunyikan ketika conversation thread aktif. Back action mengembalikan pengguna ke conversation list dan memulihkan Navbar. Pada `md` dan di atasnya, Navbar tetap tampil.

Notifications, Messages, dan App Launcher memakai isi drawer mobile yang sama di desktop. Desktop memakai Spectrum Popover yang ditambatkan ke trigger, dengan tinggi terbatas dan area isi yang dapat discroll. Account Menu menggunakan popover desktop dan drawer mobile. Keduanya menyediakan My Profile dan Settings. [DD-063](../decisions/DD-063-navbar-utility-popovers.md)

Decisions: [DD-009](../decisions/DD-009-prototype-navigation.md), [DD-010](../decisions/DD-010-messages-mobile-navigation.md).

Both previews use the reusable `Layout` component with explicit `header-only` and `header-side` variants. They are colocated under `src/app/playground/layout/`. Existing URLs and focused-context exceptions are unchanged. See [DD-065](../decisions/DD-065-app-frame-layout-variants.md) and the [Layout Guidelines](../system/LAYOUT_GUIDELINES.md).
