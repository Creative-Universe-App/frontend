# Prototype navigation

Status: Approved, 2026-12-08. Prototype only.

## Fokus development saat ini

Enam halaman Portal yang aktif untuk development dan QA adalah `/`, `/login`, `/onboarding`, `/onboarding/status`, `/account`, dan `/account/settings`. Panel Profile, Security, dan Preferences tetap tersedia di route Settings.

Tunda `/support`, kedua dashboard, `/crea-ai`, `/messages`, `/notifications`, kedua route detail Attention, dan `/explorer`. File halaman tersebut disimpan sebagai `paused-page.tsx` sehingga URL-nya memberi 404, termasuk saat dibuka dari tautan prototipe. Untuk membuka kembali sebuah halaman, kembalikan nama file itu ke `page.tsx` dan perbarui cakupan ini. Playground tetap tersedia untuk QA komponen. Batas ini berlaku pada halaman frontend. Login dan pengaturan akun tetap memakai API Portal yang sama.

## Inventaris route prototipe

| Route | Responsibility |
|---|---|
| `/` | Shared Home based on the signed-in Portal account's role |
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
| `/explorer` | Development-only intended architecture explorer using the existing header-side App Frame. Component and Route modes share PageHeader, metric cards, and fluid-width InventoryTable/ExplorerTable; search remains input-only. The Component sidebar groups short labels by category and ownership, with expandable branches and a link on each indexed component. The desktop sidebar stays open at 320 px. On mobile it opens from the Navbar. Initial source-backed inventory is manually curated in `src/app/explorer/login.data.ts` from frontend revision `4e3a132d24166e3f79e8fbaec026c3ee7e0ee783`: 14 app-owned rendered components in `/login` (2 Foundation, 6 Shared, 0 Navigation, 6 Features); excludes global providers, native controls, hooks as entries, and conditional imports not rendered on this route. Component details reuse ComponentDetail, CompositionTree, and four documentation tables. Trees and tables in detail tabs fit the available panel width and use the page scroll area. Tree indentation adapts to narrower panels, and table columns with longer values can receive a larger share of the width. Existing public preview entries are used where practical; private children use contextual form preview or explicit unavailable state without widening exports. Route `/login` has Composition, Components, and Organization tabs; Organized is a static composition assessment only, not production readiness. References outside the audited route are partial verified examples. TemplateComponent fixture remains separate from metrics. No automatic source extraction, full reverse index, production exposure guard, or runtime validation is implemented. |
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

Home uses the role returned by the Laravel Portal session. Attention detail return actions return to Home for the signed-in account.

The local Portal redirects guests from `/` to `/login`. Home uses prototype data for its role-specific views. The final product URLs and UI/API states follow [KD-07](../../../docs/OPEN_DECISIONS.md#kd-07--url-produk-dan-kontrak-uiapi). Existing conversation selection remains a view state at `/messages?conversation=...` to preserve the current interaction behavior. Temporary attention routes will be replaced by the owning module destinations when implemented.

Pada mobile (di bawah `md`), global Navbar tetap tampil pada conversation list dan disembunyikan ketika conversation thread aktif. Back action mengembalikan pengguna ke conversation list dan memulihkan Navbar. Pada `md` dan di atasnya, Navbar tetap tampil.

Notifications, Messages, dan App Launcher memakai isi drawer mobile yang sama di desktop. Desktop memakai Spectrum Popover yang ditambatkan ke trigger, dengan tinggi terbatas dan area isi yang dapat discroll. Account Menu menggunakan popover desktop dan drawer mobile. Keduanya menyediakan My Profile dan Settings. [DD-063](../decisions/DD-063-navbar-utility-popovers.md)

Decisions: [DD-009](../decisions/DD-009-prototype-navigation.md), [DD-010](../decisions/DD-010-messages-mobile-navigation.md).

Both previews use the reusable `Layout` component with explicit `header-only` and `header-side` variants. They are colocated under `src/app/playground/layout/`. Existing URLs and focused-context exceptions are unchanged. See [DD-065](../decisions/DD-065-app-frame-layout-variants.md) and the [Layout Guidelines](../system/LAYOUT_GUIDELINES.md).

App Launcher menampilkan ODCS dan membuka /odcs pada tab yang sama, di desktop maupun mobile.
