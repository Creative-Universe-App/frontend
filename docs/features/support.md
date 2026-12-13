# Help and support prototype

`/support` provides searchable guide links, a report form, and a local ticket list and detail view. Account Menu opens the route. The report requires a feature, summary and description; steps and one attachment up to 20 MiB are optional.

The flow is a frontend preview: tickets exist only in the open page's memory, and neither reports nor attachments are uploaded or sent. The preview does not implement backend authorization, ticket assignment, live status, private Messages, persistence, or login-support handling. The source view specifications in project-notes are drafts; guide and ticket data are illustrative.

## Route organization

The route renders SupportFrame, which retains the existing header-side Layout, single ContentArea, SideNav configuration and view-keyed remount. ContentArea owns the main landmark. The private Support view uses PageHeader and data-driven local navigation; Guides, Report and Tickets own their respective presentation. The private useSupport hook retains existing state and validation above the keyed Layout, including draft and tickets when switching views. Feature-local styles are named macros, layout constants and component-owned CSS Modules. No backend or navigation behavior changes are intended.

Runtime QA pending: lint, TypeScript, production build, desktop/mobile layout, guide search, report validation and attachment, ticket detail, view switching and draft persistence.

Support memakai SupportSection lokal untuk menyusun SectionHeader dan konten.
