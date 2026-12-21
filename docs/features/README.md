# Feature Documentation

Baca hanya dokumentasi fitur yang relevan dengan tugas. Dokumen fitur melengkapi system standards dan decision records, bukan menggantikannya.

| Feature | Documentation | Related modules |
|---|---|---|
| Prototype navigation | [Application routes and role selection](prototype-navigation.md) | [PrototypeRoleProvider](../../src/providers/PrototypeRoleProvider.tsx), [Navbar](../../src/components/Navbar/) |
| Account | [My Profile and Settings](account.md) | [Account](../../src/components/Account/), [Navbar](../../src/components/Navbar/) |
| Sign in | [Local Portal login](login.md) | [Login](../../src/components/Login/) |
| Onboarding | [First-login setup](onboarding.md) | [Onboarding](../../src/components/Onboarding/) |
| Help and support | [Support prototype](support.md) | [Support](../../src/components/Support/), [AccountMenu](../../src/components/Navbar/AccountMenu/) |
| Management and Admin dashboards | [Dashboard prototypes](dashboards.md) | [Dashboard](../../src/components/Dashboard/), [Home](../../src/components/Home/) |
| Crea AI | [Initial chat workspace](crea-ai.md) | [CreaAI](../../src/components/CreaAI/) |
| Home | [Role-based personalization](home-role-personalization.md) | [Home](../../src/components/Home/), [OperationalAttention](../../src/components/OperationalAttention/) |
| Messages | [Route and workspace organization](messages.md) | [Messages](../../src/components/Messages/) |
| ODCS Design | [Rancangan dan pratinjau brief internal](odcs-design.md#pratinjau-interaktif) | [Alur Draft → Submit → ACC](../../../docs/knowledge/odcs-design-draft-submit-acc.md) |
| Notifications | [Full notifications page](notifications.md) | [Notifications](../../src/components/Notifications/) |
| Mobile performance | [Optimization and validation](mobile-performance.md) | Home, Navbar, Messages, Notifications |
| AppShowcase | [Implementation notes](app-showcase.md) | [AppShowcase](../../src/components/Home/AppShowcase/), [ShowcaseCards](../../src/components/ShowcaseCards/) |

Gunakan [Decision Index](../decisions/README.md) untuk keputusan yang berlaku. Periksa source code untuk implementasi aktual.

Tambahkan dokumentasi fitur jika diperlukan; perbarui indeks ketika dokumen ditambah, dipindahkan, atau dihapus. Jangan menduplikasi source code maupun system standards.
