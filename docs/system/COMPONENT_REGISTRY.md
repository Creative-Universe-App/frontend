# COMPONENT REGISTRY

Status: Approved v1.0
Approved: 2026-12-08

Registry mencatat modul komponen yang tersedia di `src/components/`. Gunakan registry untuk menemukan dan menggunakan kembali komponen sebelum membuat komponen baru.

Kategori registry bukan struktur folder wajib.

## 1. Foundation

| Module | Responsibility | Public Components |
|---|---|---|
| [Layout](../../src/components/Layout/) | `Layout` mengomposisi App Frame melalui `variant: "content-only" \| "header-only" \| "header-side"` dan `children: ReactNode` untuk Content Area. Hanya `header-side` menerima `sideNav` opsional untuk konfigurasi dan konten navigasi. State dan koordinasi trigger tetap dimiliki `Layout`; render panel dan interaksi tetap milik AppSideNav. Default: `panel`, `partial`, dan label `App frame navigation`. Lihat [public API, defaults, dan contoh](LAYOUT_GUIDELINES.md#public-api-layout) serta [DD-065](../decisions/DD-065-app-frame-layout-variants.md) dan [DD-068](../decisions/DD-068-content-only-layout.md). AppShell menyediakan fondasi viewport dan background. SharedAppShell mempertahankan satu Navbar di grup Portal dan menerima konfigurasi frame dari halaman, termasuk menyembunyikan Navbar untuk thread Messages di mobile. Di luar grup, AppShell merender Navbar sesuai variant. `ContentArea` menyediakan layout single dan vertical 2:1 dengan gap 8 px, serta satu section pada mobile; Layout mengaktifkannya melalui `contentLayout`. Container variants: `full` (no inline margins), `fluid`, `wide`, `compact`. | Layout, AppShell, ContentArea, ContentAreaLayout (type), ContentAreaProps (type), Container, Grid |

## 2. Shared Components

| Module | Responsibility | Public Components |
|---|---|---|
| [PageHeader](../../src/components/PageHeader/) | Shared page heading with semantic header and h1, default Spectrum typography, consumer-provided title, optional breadcrumb content, subtitle, and language. Optional headingId supports labelled content; className and headingClassName allow consumer-owned layout and an explicit heading style override; children allow content within the header, such as a divider. Optional headingRef, headingTabIndex, headingRowClassName and action preserve the Messages title row and focus behavior. Existing Settings and Notifications defaults are unchanged. | PageHeader, PageHeaderProps (type) |
| [MobileDrawer](../../src/components/MobileDrawer/) | Shared drawer shell and content layout with an optional title, scroll body, and fixed or scrolling footer. ResponsiveDrawer uses that content layout in a React Aria modal drawer on mobile and a Spectrum Popover on desktop for Notifications, Messages, and App Launcher. `ResponsiveDrawer` supports `hideDesktopFooter` for feature-specific opt-out. The drawer supplies mobile backdrop, motion, and safe-area handling. Features own their content and trigger state. | MobileDrawer, ResponsiveDrawer, ViewAllFooter |
| [ListSection](../../src/components/ListSection/) | Shared mobile grouped-list section with title and feature-owned children; uses the Notifications section heading styling. Used by Notifications and Messages drawers. | ListSection |
| [ListItemContainer](../../src/components/ListItemContainer/) | Shared compact row surface and visual interaction states for Notifications and Messages. Typed article and React Aria Button roots, shared padding, focus ring and theme; content layout and business state remain feature-owned. | ListItemContainer |
| [ListItemAvatar](../../src/components/ListItemAvatar/) | Shared compact leading artwork for Notifications and Messages. Typed variants: default (optional application badge) and stack (up to four thumbnails, optional profile and application badges). Owns artwork, badge geometry and image fallbacks; feature owns data and disclosure. | ListItemAvatar |
| [PromptContext](../../src/components/PromptContext/) | Shared role-based prompt context, native completions, and suggestions. Public helpers: getPromptConfig, commands, contextToken, createSuggestionValue, renderCompletions; public types: PromptContext, PromptSuggestion. | PromptSuggestions |
| [AttentionDisclosure](../../src/components/AttentionDisclosure/) | Expand-collapse attention section; optional static presentation via `isCollapsible`. | AttentionDisclosure |
| [ShowcaseCards](../../src/components/ShowcaseCards/) | Reusable showcase cards. | FullImageCard, ApplicationCard, ProfileCard, ScheduleCard, AnnouncementCard, DashboardCard, ModularMetricCard, EditorialMetricCard |
| [Auth](../../src/components/Auth/) | Shared authentication content composition. AuthContent owns the responsive grid, Artwork, Footer, and a children slot for feature-owned content. Artwork uses the shared image template for login, onboarding and playground. Panel owns shared content width, padding and an optional layout wrapper. FormHeader provides the shared logo, heading and description; useAuthViewport supplies responsive form control sizes. SubmitButton shows inline progress immediately and disables submission while busy. | AuthContent, Artwork, Footer, Panel, FormHeader, SubmitButton, useAuthViewport |

## 3. Navigation

**Reference implementation:** [Navbar](../../src/components/Navbar/) adalah rujukan kualitas component architecture, naming, colocation, composition, reusability, dan code readability. Lihat [Component Guidelines: Reference Implementation](COMPONENT_GUIDELINES.md#8-reference-implementation). Gunakan `/playground/navbar` untuk memeriksa implementasi aktual; status reference bukan sertifikasi QA.

| Module | Responsibility | Public Components |
|---|---|---|
| [Navbar](../../src/components/Navbar/) | Global navigation dan utility actions; optional `navigationTrigger` appears before BrandLink and remains consumer-owned; AppLauncher and AccountMenu are private colocated modules. BrandLink, NavbarActions and UtilityActions live directly in Navbar; AppGrid and AppTile compose AppLauncher; AccountContent, AccountIdentity, ThemeSwitch and AccountActions compose AccountMenu. AccountMenu reads the signed-in Portal identity and photo via usePortalProfile and refreshes it after photo changes in Settings. | Navbar |
| [Account](../../src/components/Account/) | AccountView selects Profile or Settings by pathname. Account links and the navbar share navigateWithinAccount. PortalAccountProvider owns the shared in-memory profile and Settings panel cache across Portal pages. AccountData loads missing panels in parallel on Settings entry and accepts a page-owned loading fallback. Profile/ owns the header-only profile composition and private Welcome, Summary, Overview, Details, and ProfileSkeleton. Settings/ owns SettingsFrame (header-side with a single content area), Settings (shared PageHeader and private Profile, Security, Preferences sections with a feature-local SettingsSection and section-specific SettingsSkeleton), PhotoEditor, and PasswordEditor. Private settings.config.ts centralizes section metadata, navigation routes and content selection. ProfilePlayground provides profile component examples. | AccountLayout, Profile, Settings, SettingsFrame, WelcomePreview, SummaryPreview, OverviewPreview, DetailsPreview |
| [EditDialog](../../src/components/EditDialog/) | Reusable controlled edit dialog with a trigger, title, content, cancel and save actions. Supports form submission or a save callback; validation and state remain consumer-owned. | EditDialog, EditDialogProps |
| [InformationTable](../../src/components/InformationTable/) | Reusable responsive information table with optional column groups and visually hidden headers. Compact density uses a wider request column, tighter cells and stacked rows based on available width. Consumers own data and actions. | InformationTable, InformationTableColumn, InformationTableGroup, InformationTableRow |
| [InformationList](../../src/components/InformationList/) | Reusable responsive list of information rows with a label, value, and optional action; supports data items or composed rows and uses list and group semantics. | InformationList, InformationListRow, InformationListItem |
| [SectionHeader](../../src/components/SectionHeader/) | Reusable section title with optional description, action and heading ID. `CompactSection` provides the static Home Workspace region, Spectrum title, optional header action and 8px spacing for feature-owned content. | SectionHeader, SectionHeaderProps, CompactSection |
| [AppSideNav](../../src/components/AppSideNav/) | Native Spectrum SideNavPanel and SideNav; optional `debugGuides` enables inspection overlays; desktop `mode="fixed"` provides a non-expandable 64 px rail and `railVariant="icon-label" \| "icon-only"` supplies the RailItem presentation; default `mode="sidebar"` keeps panel or hamburger state control; shared desktop collapse state and independent mobile open state. Optional `topContent` places content above navigation; `endContent` adds a secondary section to the same scrollable navigation. Desktop and mobile share the panel. Optional `surface` matches the Navbar or uses a distinct background. Desktop supports partial minimize, full hide, width bounds, resizing and drag-to-minimize. `RailItem` composes native Spectrum SideNavItem, SideNavItemContent, SideNavItemLink and Text for fixed rail `icon-only` and `icon-label` presentation variants inside a compact SideNavPanel. Parent SideNav owns selectedRoute; the item supplies id, href, label and optional disabled state. `SideNavSectionDivider` composes a native section heading that becomes a divider in the collapsed sidebar. `ActionItem` uses a native accent Button for sidebar actions; `NavigationItem` uses native SideNavItem for navigation with optional icon, href, hasChildItems, trailing and children. Shared responsive geometry lives in appSideNav.styles.ts and a scoped SidebarItem.module.css adapter for native slots; AppSideNav owns layout and collapse context. Preview only; the Header + Side playground uses RailItem for its three collapsed rail examples. | AppSideNav, AppSideNavTrigger, useAppSideNavState, SideNavSurface (type), RailItem, RailItemProps (type), RailItemVariant (type), ActionItem, ActionItemProps (type), NavigationItem, NavigationItemProps (type), SideNavSectionDivider, SideNavSectionDividerProps (type) |

## 4. Feature Components

| Module | Responsibility | Public Components |
|---|---|---|
| [CreaAI](../../src/components/CreaAI/) | Isolated AI sub-app shell, module navigation and local prototype conversations. | CreaAIPage |
| [Home](../../src/components/Home/) | Role-based Home composition. `HomeWorkspace` assembles role sections, `WorkList` owns work rows and the full-list preview, and `QuickActionsPlayground` owns its five comparison variants. `Upcoming` provides the schedule section reused by ODCS, with an optional leading date and a custom item renderer for feature-specific agenda layouts. Home AttentionPanel exports its row for the ODCS attention list. Public attention data: `allAttentionItems`; role type: `HomeRole`. | Home, AttentionDetail, allAttentionItems, HomeRole, QuickActionsPlayground, Upcoming |
| [Login](../../src/components/Login/) | The `/login` route submits to the Laravel Portal session endpoint. Login passes its private `Form` to `AuthContent` in the `content-only` frame. LoginFormPreview keeps submissions local to the playground. | Login, LoginFormPreview |
| [Onboarding](../../src/components/Onboarding/) | Portal first-login flow and Creative approval status view. The `/onboarding` and `/onboarding/status` routes select the `content-only` frame. Onboarding and OnboardingStatus pass their private Form and Status respectively to AuthContent; Form owns step state, input validation and submission, Status polls approval and signs out the current Portal session before returning to login. OnboardingStatusPreview and OnboardingFormPreview expose local examples for the playground. | Onboarding, OnboardingStatus, OnboardingStatusPreview, OnboardingFormPreview |
| [ODCS](../../src/components/ODCS/) | ODCS product workspace with session-based AppSideNav and Laravel-backed Design views. Private `RequestWizard` routes service selection to separate category and designer steps for Design or account selection for Video & Photo, and `DesignerDetail` displays an illustrative designer workload. Private `ClientOverview/` composes feature-local sections, including illustrative active requests and a draft summary using `clientDrafts.data.ts`. Private `MyRequests/` owns request composition, fixtures, state, filters, collection views, reusable mobile table items, modal quick preview and read-only details. It shares ODCS-local `CollectionPagination` and collection layout styles with `ClientDrafts`, which owns its filters and session-only editor. `ODCSWorkspace` retains editor/detail actions for connected Design views. | ODCSWorkspace (default) |
| [Support](../../src/components/Support/) | `SupportFrame` selects header-side App Frame and single ContentArea for `/support`; private `Support` composes shared PageHeader, local navigation and active section with a feature-local SupportSection. Private Guides, Report and Tickets own their presentation; `useSupport` retains view, draft, validation and local ticket state above the keyed frame. Section labels and fixtures are colocated in support.config.ts. | SupportFrame |
| [Dashboard](../../src/components/Dashboard/) | Role-oriented Management and Admin dashboard previews with shared layout, navigation, and fixture-based filters. | Dashboard |
| [Messages](../../src/components/Messages/) | `MessagesFrame` coordinates routing, selection, provider actions, focus and focused mobile viewport using AppShell (DD-010/DD-065); private `MessagesPage` composes the full split-view workspace. `ConversationList/` owns the conversation filters, list, compose dialog and swipe wrapper; `Thread/` owns conversation header, timeline, composer, reusable image media, attachment card and composition helpers. MessageBubble supports image and file content with optional captions alongside its text and action slots; MessageAttachmentCard supports composer previews and in-bubble file downloads. MessageMenu uses its own preview list; MessageItem and MessagesProvider are shared. ConversationPlayground provides isolated previews for filters, list, message item, actions and compose dialog. ThreadPlayground provides isolated previews of conversation content; the Components Playground also hosts the private MessageBubble preview with contextual actions and touch long press; MessagePlayground provides examples for the swipeable item, message list, empty state and menu. | MessageMenu (default), MessagesFrame, ConversationFiltersPreview, ConversationListPreview, MessageItemPreview, MessageActionsPreview, MessageActionMenuPreview, ComposeDialogPreview, MessageThreadPreview, ConversationHeaderPreview, MessageComposerPreview, MessageAttachmentCardPreview, MessageQuotePreview, MentionTextPreview, SwipeableMessageItemPreview, MessageListPreview, MessageEmptyStatePreview, MessageMenuPreview |
| [Notifications](../../src/components/Notifications/) | `NotificationsFrame` selects the header-only App Frame and single ContentArea for `/notifications`. ContentArea owns the main landmark; private `NotificationsPage` owns the full-width non-landmark wrapper, sticky PageHeader, scroll and content composition; NotificationList and children are shared with the adaptive NotificationMenu. Both surfaces use the same provider. NotificationListPreview and NotificationGroupPreview provide isolated playground previews, alongside NotificationEmptyStatePreview. NotificationPlayground supplies isolated item, actions, project and menu previews. | NotificationMenu (default), NotificationsFrame, NotificationListPreview, NotificationGroupPreview, NotificationEmptyStatePreview, NotificationItemPreview, NotificationActionsPreview, NotificationProjectPreview, NotificationMenuPreview |
| [OperationalAttention](../../src/components/OperationalAttention/) | Operational attention dan queue preview. | OperationalAttention, OperationalQueuePreview |

## 5. Development & Preview

| Module | Responsibility | Public Components |
|---|---|---|
| [TypographyPlayground](../../src/components/TypographyPlayground/) | Official Spectrum 2 font preset inventory, foundation desktop/mobile size reference, standard and compact article comparisons, and computed typography metrics. | TypographyPlayground |
| [ActionMenuPlayground](../../src/components/ActionMenuPlayground/) | Perbandingan native Spectrum dan custom React Aria action menu. | ActionMenuPlayground |
| [PickerPlayground](../../src/components/PickerPlayground/) | Perbandingan native Spectrum, raw React Aria, dan custom React Aria picker. | PickerPlayground |
| [SideNavPlayground](../../src/components/SideNavPlayground/) | Native AppSideNav preview comparing expandable sidebar and desktop fixed rail; reusable action and navigation examples; exclusive desktop trigger selection, partial/full minimized style selector, optional resize and drag-to-minimize preview, standalone hamburger trigger, mobile overlay and theme. | SideNavPlayground |
| [ShowcaseCardPlayground](../../src/components/ShowcaseCardPlayground/) | Showcase card preview dan visual testing. | ShowcaseCardPlayground |

Playground bukan komponen produk. Gunakan `/playground` untuk menemukan preview komponen yang tersedia.

## 6. Public State API

| Module | Provider | Hook |
|---|---|---|
| Messages | MessagesProvider | useMessages (active and archived conversations, markRead, sendMessage (text, optional attachments and reply reference), editMessage, togglePin, setArchived, deleteConversation, createDirectConversation (text and optional attachments), createGroupConversation) |
| Notifications | NotificationsProvider | useNotifications |
| [PrototypeRoleProvider](../../src/providers/PrototypeRoleProvider.tsx) | PrototypeRoleProvider | usePrototypeRole |
| [ThemeProvider](../../src/providers/ThemeProvider.tsx) | ThemeProvider | useTheme (effective color scheme, Auto/Light/Dark preference, legacy binary toggle) |
| [PrototypeAccountProvider](../../src/providers/PrototypeAccountProvider.tsx) | PrototypeAccountProvider | usePrototypeAccount (role-based mock identity, editable values, device sessions, and local password simulation) |

## 7. Ownership & Reusability

- Shared components dapat digunakan lintas feature.
- Feature-specific children tetap berada dalam modul pemiliknya.
- Gunakan `index.ts` sebagai public entry point modul.
- Jangan mengakses private internals modul lain.
- Gunakan source code untuk mengetahui exports, props, types, hooks, dan implementasi aktual.

## 8. Maintenance

Perbarui registry dalam commit yang sama ketika terjadi:

- Penambahan atau penghapusan modul.
- Perubahan nama, lokasi, atau tanggung jawab modul.
- Perubahan public components atau public state API.

Perubahan internal tidak memerlukan pembaruan registry jika tidak mengubah informasi di atas.

Registry mencatat implementasi aktual, bukan rencana komponen. Komponen native Spectrum dan React Aria mengikuti dokumentasi resmi library.

Standar arsitektur mengikuti [COMPONENT_GUIDELINES.md](COMPONENT_GUIDELINES.md).
