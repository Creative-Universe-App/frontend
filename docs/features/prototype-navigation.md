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
| `/explorer` | Development-only intended architecture explorer using the existing header-side App Frame. Component and Route links switch modes via `?view=component` (default) and `?view=route`; shared Library divider and input-only SearchField remain. Component library has four empty virtual folders (Foundation, Shared, Navigation, Features); Route library has `/login` only. Both overviews reuse PageHeader, native Breadcrumbs, MetricCards and InventoryTable with mode-specific labels and data, without filters. Component inventory is empty; Route inventory contains `/login` with Not reviewed status (not an audit result). Metric counts derive from the current local entries, not repository totals. A separate TemplateComponent fixture links to `?view=component&item=template` and renders the reusable ComponentDetail layout (Component / Template breadcrumb, TemplateComponent heading, description, empty Preview, five native documentation tabs, with Composition showing a reusable native Spectrum TreeView populated by illustrative TemplateComponent nodes; Public API, Dependencies, Used by, and Used in Routes use a single configurable ExplorerTable with illustrative fixture data and mode-specific columns; the overview InventoryTable also delegates to ExplorerTable. Tables use fluid width bounded by ContentArea, fractional columns with no fixed minimum, and wrapping text instead of forcing page-level horizontal overflow (mobile behavior pending runtime validation)). The fixture is excluded from inventory and metric counts. Actual library entries have no detail destinations yet. No source-driven inventory, review workflow, or production exposure guard is implemented yet. |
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
