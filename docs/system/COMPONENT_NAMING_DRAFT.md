# Component Naming Draft

**Status: Draft | Usulan untuk review**

Baseline audit: [`222d0f5`](https://github.com/anjskurniawan/creative-universe-frontend/commit/222d0f57ff66b8339cae404f3c506f7324a9ce60) pada branch `main`.

Dokumen ini mencatat tabel inventaris dan usulan penamaan komponen yang telah dibahas bersama Project Owner. Kolom **Nama Terbaru** adalah nama usulan, bukan kondisi implementasi aktual. Nama yang dicetak tebal menandai usulan perubahan; nama lainnya dipertahankan. Total: 173 entri tabel, 57 usulan perubahan nama. Jumlah entri bukan jumlah file TSX atau seluruh deklarasi React.

Acuan: [Component Guidelines](COMPONENT_GUIDELINES.md#4-naming-convention), [Component Registry](COMPONENT_REGISTRY.md), [source components](../../src/components/), dan route `/account/settings` sebagai referensi Route Organization. Ownership merupakan konteks komposisi dari tabel audit, bukan instruksi pemindahan folder.

## 1. Foundation

| No. | Nama Saat Ini | Nama Terbaru | Module |
|---:|---|---|---|
| 1 | `Layout` | `Layout` | Layout |
| 2 | `AppShell` | `AppShell` | Layout |
| 3 | `ContentArea` | `ContentArea` | Layout |
| 4 | `Container` | `Container` | Layout |
| 5 | `Grid` | `Grid` | Layout |

## 2. Shared UI Components

| No. | Nama Saat Ini | Nama Terbaru | Module |
|---:|---|---|---|
| 1 | `PageHeader` | `PageHeader` | PageHeader |
| 2 | `SectionHeader` | `SectionHeader` | SectionHeader |
| 3 | `MobileDrawer` | `MobileDrawer` | MobileDrawer |
| 4 | `ResponsiveDrawer` | `ResponsiveDrawer` | MobileDrawer |
| 5 | `ViewAllFooter` | `ViewAllFooter` | MobileDrawer |
| 6 | `ListSection` | `ListSection` | ListSection |
| 7 | `ListItemContainer` | `ListItemContainer` | ListItemContainer |
| 8 | `ListItemAvatar` | `ListItemAvatar` | ListItemAvatar |
| 9 | `InformationList` | `InformationList` | InformationList |
| 10 | `InformationListRow` | `InformationListRow` | InformationList |
| 11 | `InformationTable` | `InformationTable` | InformationTable |
| 12 | `EditDialog` | `EditDialog` | EditDialog |
| 13 | `AttentionDisclosure` | `AttentionDisclosure` | AttentionDisclosure |
| 14 | `PromptSuggestions` | `PromptSuggestions` | PromptContext |

## 3. Navbar

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `Navbar` | `Navbar` | Root |
| 2 | `BrandLink` | `BrandLink` | Navbar |
| 3 | `NavbarActions` | **`Actions`** | Navbar |
| 4 | `UtilityActions` | `UtilityActions` | Navbar |
| 5 | `AppLauncher` | `AppLauncher` | Navbar |
| 6 | `AppGrid` | `AppGrid` | AppLauncher |
| 7 | `AppTile` | `AppTile` | AppLauncher |
| 8 | `LauncherFooter` | **`Footer`** | AppLauncher |
| 9 | `AccountMenu` | `AccountMenu` | Navbar |
| 10 | `AccountContent` | **`Content`** | AccountMenu |
| 11 | `AccountIdentity` | **`Identity`** | AccountMenu |
| 12 | `AccountActions` | **`Actions`** | AccountMenu |
| 13 | `AccountActionItem` | **`ActionItem`** | AccountMenu |
| 14 | `ThemeSwitch` | `ThemeSwitch` | AccountMenu |

## 4. AppSideNav

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `AppSideNav` | `AppSideNav` | Root |
| 2 | `AppSideNavTrigger` | `AppSideNavTrigger` | AppSideNav |
| 3 | `NavigationItem` | `NavigationItem` | AppSideNav |
| 4 | `ActionItem` | `ActionItem` | AppSideNav |
| 5 | `RailItem` | `RailItem` | AppSideNav |
| 6 | `SideNavSectionDivider` | **`SectionDivider`** | AppSideNav |
| 7 | `SideNavOverlay` | **`Overlay`** | AppSideNav |
| 8 | `ResizeHandle` | `ResizeHandle` | AppSideNav |

`AppSideNavTrigger` tetap menggunakan qualifier karena digunakan melalui public API.

## 5. Showcase Cards

| No. | Nama Saat Ini | Nama Terbaru | Module |
|---:|---|---|---|
| 1 | `FullImageCard` | `FullImageCard` | ShowcaseCards |
| 2 | `ApplicationCard` | `ApplicationCard` | ShowcaseCards |
| 3 | `AnnouncementCard` | `AnnouncementCard` | ShowcaseCards |
| 4 | `DashboardCard` | `DashboardCard` | ShowcaseCards |
| 5 | `ProfileCard` | `ProfileCard` | ShowcaseCards |
| 6 | `ScheduleCard` | `ScheduleCard` | ShowcaseCards |
| 7 | `ModularMetricCard` | `ModularMetricCard` | WorkflowCard |
| 8 | `EditorialMetricCard` | `EditorialMetricCard` | WorkflowCard |

## 6. Authentication

| No. | Nama Saat Ini | Nama Terbaru | Module |
|---:|---|---|---|
| 1 | `AuthContent` | `AuthContent` | Auth |
| 2 | `Artwork` | `Artwork` | Auth |
| 3 | `Panel` | `Panel` | Auth |
| 4 | `Footer` | `Footer` | Auth |
| 5 | `InformationDialog` | `InformationDialog` | Auth |
| 6 | `Login` | `Login` | Login |
| 7 | `Form` | `Form` | Login |
| 8 | `LoginHeader` | **`Header`** | Login |
| 9 | `UsernameStep` | `UsernameStep` | Login |
| 10 | `PasswordStep` | `PasswordStep` | Login |
| 11 | `LoginSupport` | `LoginSupport` | Login |
| 12 | `SupportForm` | **`Form`** | LoginSupport |
| 13 | `Onboarding` | `Onboarding` | Onboarding |
| 14 | `Form` | `Form` | Onboarding |
| 15 | `OnboardingStatus` | `OnboardingStatus` | Onboarding |
| 16 | `Status` | `Status` | Onboarding |

## 7. Account

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `AccountLayout` | **`ProfileContent`** | Account |
| 2 | `Profile` | `Profile` | Account |
| 3 | `Welcome` | `Welcome` | Profile |
| 4 | `Summary` | `Summary` | Profile |
| 5 | `Overview` | `Overview` | Profile |
| 6 | `Details` | `Details` | Profile |
| 7 | `SettingsFrame` | `SettingsFrame` | Account |
| 8 | `Settings` | `Settings` | SettingsFrame |
| 9 | `SettingsSection` | **`Section`** | Settings |
| 10 | `Profile` | `Profile` | Settings |
| 11 | `Security` | `Security` | Settings |
| 12 | `Preferences` | `Preferences` | Settings |
| 13 | `PhotoEditor` | `PhotoEditor` | Settings |
| 14 | `PasswordEditor` | `PasswordEditor` | Settings |

`Profile` pada halaman akun dan `Profile` pada Settings merupakan dua komponen berbeda dengan ownership masing-masing.

## 8. Home

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `Home` | `Home` | Root |
| 2 | `Greeting` | `Greeting` | Home |
| 3 | `AttentionPanel` | `AttentionPanel` | Home |
| 4 | `AttentionList` | **`List`** | AttentionPanel |
| 5 | `AttentionDetail` | `AttentionDetail` | AttentionPanel |
| 6 | `AppShowcase` | `AppShowcase` | Home |
| 7 | `ShowcaseItemCard` | **`ShowcaseItem`** | AppShowcase |
| 8 | `AnimatedCardCarousel` | **`Carousel`** | AppShowcase |
| 9 | `CarouselAnnouncement` | **`Announcement`** | Carousel |
| 10 | `CarouselItem` | **`Item`** | Carousel |
| 11 | `CarouselNavigation` | **`Navigation`** | Carousel |
| 12 | `CarouselStage` | **`Stage`** | Carousel |
| 13 | `CreaAI` | **`CreaAISection`** | Home |
| 14 | `CreaPrompt` | **`PromptComposer`** | CreaAI |
| 15 | `HomePromptSuggestions` | **`PromptSuggestions`** | CreaAI |
| 16 | `DashboardAccess` | `DashboardAccess` | Home |
| 17 | `WorkspaceActions` | `WorkspaceActions` | Home |
| 18 | `WorkspaceActionList` | `WorkspaceActionList` | WorkspaceActions |
| 19 | `WorkspaceList` | `WorkspaceList` | Home |
| 20 | `WorkspacePreview` | **`WorkspaceDialog`** | Home |

## 9. Operational Attention

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `OperationalAttention` | `OperationalAttention` | Root |
| 2 | `OperationalAttentionCard` | **`QueueCard`** | OperationalAttention |
| 3 | `OperationalQueuePreview` | **`QueueDetail`** | OperationalAttention |

## 10. Notifications

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `NotificationsFrame` | `NotificationsFrame` | Notifications |
| 2 | `NotificationsPage` | **`Notifications`** | Notifications |
| 3 | `NotificationMenu` | `NotificationMenu` | Notifications |
| 4 | `NotificationHeader` | **`MenuHeader`** | Notifications |
| 5 | `NotificationFooter` | **`MenuFooter`** | Notifications |
| 6 | `NotificationList` | `NotificationList` | Notifications |
| 7 | `NotificationGroup` | `NotificationGroup` | Notifications |
| 8 | `NotificationItem` | `NotificationItem` | Notifications |
| 9 | `NotificationActions` | `NotificationActions` | Notifications |
| 10 | `NotificationPreview` | **`ProjectPreview`** | Notifications |
| 11 | `NotificationEmptyState` | **`EmptyState`** | Notifications |

## 11. Messages

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `MessagesFrame` | `MessagesFrame` | Root |
| 2 | `MessagesPage` | **`Messages`** | MessagesFrame |
| 3 | `MessageMenu` | **`ConversationMenu`** | Messages |
| 4 | `MessageHeader` | **`MenuHeader`** | Messages |
| 5 | `MessageFooter` | **`MenuFooter`** | Messages |
| 6 | `MessageList` | **`ConversationPreviewList`** | Messages |
| 7 | `MessageItem` | **`ConversationItem`** | Messages |
| 8 | `MessageActions` | **`ConversationActions`** | Messages |
| 9 | `MessageEmptyState` | **`EmptyState`** | Messages |
| 10 | `ConversationList` | `ConversationList` | ConversationList |
| 11 | `ConversationFilters` | **`Filters`** | ConversationList |
| 12 | `ComposeDialog` | `ComposeDialog` | ConversationList |
| 13 | `SwipeableMessageItem` | **`SwipeableItem`** | ConversationList |
| 14 | `MessageThread` | **`ConversationThread`** | Thread |
| 15 | `ConversationHeader` | `ConversationHeader` | Thread |
| 16 | `MessageComposer` | `MessageComposer` | Thread |
| 17 | `MessageAttachmentCard` | **`AttachmentCard`** | Thread |
| 18 | `MessageQuote` | `MessageQuote` | Thread |
| 19 | `MentionText` | `MentionText` | Thread |

Terminologi `Conversation` digunakan untuk percakapan secara keseluruhan dan `Message` untuk konten pesan individual.

## 12. Crea AI

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `CreaAIPage` | **`CreaAI`** | Root |
| 2 | `CreaAISections` | **`Sections`** | CreaAI |
| 3 | `ChatHistory` | **`ConversationHistory`** | CreaAI |
| 4 | `ChatThread` | **`ConversationThread`** | CreaAI |
| 5 | `ChatComposer` | **`MessageComposer`** | CreaAI |
| 6 | `ChatActions` | **`ConversationActions`** | CreaAI |
| 7 | `AttachmentLightbox` | `AttachmentLightbox` | CreaAI |

Modul isolated sub-app `/crea-ai`, bukan Crea AI section pada Home.

## 13. Dashboard

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `Dashboard` | `Dashboard` | Root |
| 2 | `DashboardSection` | **`Section`** | Dashboard |
| 3 | `Metric` | `Metric` | Dashboard |
| 4 | `Rows` | **`RecordList`** | Dashboard |
| 5 | `Unavailable` | **`UnavailableState`** | Dashboard |
| 6 | `FileIcon` | **`TaskIcon`** | Dashboard |

`Metric`, `Rows`, `Unavailable`, dan `FileIcon` didefinisikan secara lokal di dalam `Dashboard.tsx` pada baseline audit.

## 14. Support

| No. | Nama Saat Ini | Nama Terbaru | Ownership |
|---:|---|---|---|
| 1 | `SupportFrame` | `SupportFrame` | Root |
| 2 | `Support` | `Support` | SupportFrame |
| 3 | `SupportSection` | **`Section`** | Support |
| 4 | `Guides` | `Guides` | Support |
| 5 | `Report` | `Report` | Support |
| 6 | `Tickets` | `Tickets` | Support |

## 15. Playground & Development

| No. | Nama Saat Ini | Nama Terbaru | Module |
|---:|---|---|---|
| 1 | `TypographyPlayground` | `TypographyPlayground` | TypographyPlayground |
| 2 | `ActionMenuPlayground` | `ActionMenuPlayground` | ActionMenuPlayground |
| 3 | `PickerPlayground` | `PickerPlayground` | PickerPlayground |
| 4 | `SideNavPlayground` | `SideNavPlayground` | SideNavPlayground |
| 5 | `ShowcaseCardPlayground` | `ShowcaseCardPlayground` | ShowcaseCardPlayground |
| 6 | `QuickActionsPlayground` | `QuickActionsPlayground` | Home |
| 7 | `ProfilePlayground` | `ProfilePlayground` | Account |
| 8 | `LoginFormPreview` | **`FormPreview`** | Login |
| 9 | `FormPreview` | `FormPreview` | Onboarding |
| 10 | `StatusPreview` | `StatusPreview` | Onboarding |
| 11 | `ConversationPlayground` | `ConversationPlayground` | Messages |
| 12 | `ThreadPlayground` | `ThreadPlayground` | Messages |
| 13 | `MessagePlayground` | `MessagePlayground` | Messages |
| 14 | `NotificationPlayground` | `NotificationPlayground` | Notifications |
| 15 | `NotificationEmptyStatePreview` | **`EmptyStatePreview`** | Notifications |
| 16 | `NotificationGroupPreview` | **`GroupPreview`** | Notifications |
| 17 | `NotificationListPreview` | **`ListPreview`** | Notifications |

Beberapa file playground menyediakan lebih dari satu preview component. Tabel ini mempertahankan daftar file dari audit sebelumnya.

## 16. Context & State Providers

| No. | Nama Saat Ini | Nama Terbaru | Responsibility |
|---:|---|---|---|
| 1 | `ThemeProvider` | `ThemeProvider` | Theme |
| 2 | `PrototypeAccountProvider` | `PrototypeAccountProvider` | Account |
| 3 | `PrototypeRoleProvider` | `PrototypeRoleProvider` | Role |
| 4 | `NotificationsProvider` | `NotificationsProvider` | Notifications |
| 5 | `MessagesProvider` | `MessagesProvider` | Messages |

Prefix `Prototype` dipertahankan karena menjelaskan batasan state yang belum terintegrasi dengan backend.

## Prinsip penamaan yang diusulkan

| Aspek | Standar usulan |
|---|---|
| Public component | Eksplisit dan tidak ambigu |
| Private component | Singkat dan kontekstual |
| Root feature | Nama feature |
| Route frame | `FeatureFrame` |
| Route view | `Feature` |
| Layout foundation | `Layout` |
| Development component | `Playground` atau `Preview` |
| Component file | PascalCase |
| Supporting file | camelCase |
| Redundant prefix | Dihilangkan jika ownership sudah jelas |

Contoh contextual naming:

```text
Navbar/
├── Navbar.tsx
├── Actions.tsx
└── AccountMenu/
    ├── AccountMenu.tsx
    ├── Content.tsx
    ├── Identity.tsx
    ├── Actions.tsx
    ├── ActionItem.tsx
    └── ThemeSwitch.tsx
```

Nama identik di folder berbeda dapat diterima selama ownership jelas dan public API tidak ambigu.

## Batasan dan review

- Dokumen ini hanya mencatat usulan, tidak mengubah source code, public API, atau standar yang sudah disetujui.
- Tidak mencakup perubahan hierarki, penggabungan komponen, atau pembuatan Frame yang belum tersedia.
- Sebelum implementasi, periksa ulang source aktual, tanggung jawab komponen, import/export, naming collision, props, stylesheet, Component Notes, dan Component Registry.
- Jangan melakukan mass rename atau memperlakukan tabel ini sebagai keputusan final tanpa persetujuan Project Owner.
- Setelah disetujui, sinkronkan dokumentasi formal dan implementasi secara terpisah.
