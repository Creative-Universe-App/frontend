# Management and Admin dashboard prototypes

`/dashboard/management` provides decision queues, support tickets, Creative members, work records, Sub App activity and Assessment preview areas. The Manager / SPV selector and member search filter illustrative fixtures; the period selector changes the preview selection. `/dashboard/admin` provides account search, Creative approvals, support, activity and operational status areas. Both use the shared `Layout` and responsive side navigation. Home dashboard shortcuts open their respective pages.

All names and counts shown as examples are fixtures. Operational status and work sources without connected data are marked unavailable or not checked. Dashboard access, role scope, filters and links are presentation only: no backend authorization, real account directory, decisions, ticket queue, maintenance action, service check, audit data, or live work metrics are implemented. `/support` is the reporter-facing prototype, not the staff ticket queue. Server-side permissions and source-module checks remain required for production.

Dashboard memakai DashboardSection lokal untuk menyusun SectionHeader dan konten.
