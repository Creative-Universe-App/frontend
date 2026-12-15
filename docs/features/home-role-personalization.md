# Home role-based personalization

Status: the Home design baseline was approved in DD-005. The current four-role composition is a prototype under visual review.
Date: 2026-12-08.

## Current temporary review

On desktop, the shared 12-column grid allocates five columns to Greeting and the Crea AI button and seven to the role-specific showcase. Below 1024px, Home displays the role-specific workspace below the Crea AI button. Available sections include Need Attention, actions, work or request lists, Upcoming, and Quick Access. Leadership also has dashboard access and Operational Attention. For QA, Admin sees separate Creative Agent, User, SPV / Manager, and Admin workspace previews at every viewport size. These use the existing prototype data for each role. Admin retains its active role and desktop showcase. The sections stack in a single column, and the showcase stays unmounted. The Crea AI button opens `/crea-ai`. [Home source](../../src/components/Home/Home.tsx) · [DD-005](../decisions/DD-005-role-based-home.md)

Greeting typography uses the native Spectrum heading, body, and detail presets demonstrated in the typography playground. Mobile retains its local spacing and wrapping behavior, while the earlier custom font overrides described in DD-036 are no longer applied.

## Design baseline and earlier workspace behavior

- Maintain one Home implementation with shared Spectrum 2 components, responsive grid, typography, spacing, and interaction conventions.
- Use role-specific configuration for card visibility, card order, default active card, scoped data, and Crea AI context.
- Distinguish presentation configuration from authorization. Actual data access and actions must be permission- and scope-checked independently.
- Do not create separate duplicated Home implementations for each role.
- DD-005 recorded a shared 4:8 desktop grid, with the Creative Agent layout as its starting point. The earlier User 6:6 exploration was retired.

## Role direction

| Role | Goal | Need Attention | Crea AI context | Default showcase card |
| --- | --- | --- | --- | --- |
| User (non-Creative) | Access creative services | Request updates, design review, revision confirmation, missing brief information | Brief preparation, information search, request status | Work Requests / Application |
| Creative Agent | Personal creative production | New assignments, revision, feedback, deadlines | Creative assistance, task context, workflow assistance | Daily Workflow (Editorial) |
| SPV / Manager | Team oversight and decision-making | Approvals, overdue work, escalation, workload exceptions | Team analysis, reporting, resource allocation | Team Workflow (Modular) |
| Admin | Account/access administration | Account approvals, access requests, onboarding, suspension, reactivation | Administrative assistance within permissions | Admin Dashboard |

SPV is scoped to their team; Manager may aggregate authorized teams. Admin access does not automatically grant operational creative permissions.

## Showcase visibility

| Card | User | Creative Agent | SPV/Manager | Admin |
| --- | --- | --- | --- | --- |
| Full Image | Authorized applications/content | Authorized applications/content | Authorized applications/content | Authorized applications/content |
| Application | Authorized applications | Authorized applications | Authorized applications | Authorized applications |
| Profile | Yes | Yes | Yes | Yes |
| Announcement | Relevant audience | Relevant audience | Relevant audience | Relevant audience |
| Schedule | Personal | Personal | Personal/team scope | Personal/administrative scope |
| Daily Workflow (Editorial) | No by default | Yes | Conditional | No by default |
| Team Workflow (Modular) | No | No | Yes | No |
| Leadership Dashboard | No | No | Yes | Conditional |
| Admin Dashboard | No | No | No | Yes |
| Administrative Overview | No | No | No | Yes |

The Workflow variants are reusable, with role-appropriate metrics and data scope. Leadership Dashboard, Admin Dashboard, and Administrative Overview are implemented as prototype showcase entries; production destinations, live data, and authorization remain out of scope.

## New requirement: operational attention

Use a neutral Need Attention list for personal/actionable items across roles. Each linked item has icon, text, and trailing action slots. The user requested a separate operational section for leaders and administrators, inspired by the previous native Spectrum Card variant of Need Attention (commit d04187e500). That variant used a vertical stack of compact S tertiary Cards with title, description, href and 8px spacing.

Section name: Operational Attention. Use actionable cards for operational exception/queue summaries within the active role's authorization, distinct from showcase metrics and individual task notifications. Layout decision: retain the original vertical stack (one card per row), not a 2×2 grid. The initial size S baseline was refined to size M, compact density; see the refinement below. A standalone /playground/operational-attention preview is implemented for Leader and Admin, with native linked cards, title/description and trailing chevron. Queue counts and detail routes are mock previews. Operational Attention is integrated into the Leader and Admin Home previews; final design review is pending.

Visibility rule: Operational Attention is an exception-driven attention feed, not a permanent operational navigation menu. Render a card only for a pending, actionable queue with count greater than zero within the selected role's scope. Hide the entire section when no items require action. The playground includes mixed pending/zero fixtures and an All resolved switch to demonstrate the hidden state. Do not reserve space for absent cards or impose a fixed number of visible cards. Ordering follows the supplied queue order; final urgency rules and real data remain pending.

## Role-specific Home and prototype navigation

- `/` is the single Home route for all four roles: Creative Agent, User, SPV/Manager (Leader), and Admin.
- First access to Home requires a native Spectrum 2 role selection dialog. The selected role is stored in sessionStorage for the current tab; Account Menu → Switch Role reopens the dialog.
- Home retains the existing role-specific configuration and shared composition. User sees Work Requests first; Leader sees Team Workflow first; Admin sees Admin Dashboard first; Creative Agent keeps the baseline workflow.
- Personal attention details live at `/attention/[id]`; operational queue details remain at `/operational-attention/[id]`. Back to Home restores the fixture's originating role, including for direct links. These destinations are temporary until their owning product modules exist.
- Component-only previews live under `/playground`. Login, Messages, and Notifications retain their application routes.

All role fixtures, app allowlists, and dashboard routes are illustrative UI data, not authorization policy or implemented backend features. See [Prototype navigation](prototype-navigation.md).

Operational Attention refinement: native Card size M, compact density (12px native padding), title uses the same regular UI font as Need Attention (ui); description uses the same UI extra-small size (ui-xs). Queue counts are not displayed on cards, but remain in the data for visibility and detail pages. Reserve 2px around the vertical stack for native tertiary Card outlines so they do not clip inside Home's scrollable column; use 12px layout gap to retain approximately 8px visible gap between the 2px outlines. Title and description use 2px micro-spacing.

## Historical attention disclosure

Home section order on all viewports: Greeting, Crea AI, Need Attention, then Operational Attention when available. The order does not change default expansion or role visibility.

Need Attention and Operational Attention use the shared native Spectrum 2 quiet Disclosure (size M, compact density). In Home at viewport widths of 768px and above, Need Attention, Operational Attention, and Crea AI use mutually exclusive expansion; Need Attention opens by default when available. If no personal attention exists, all sections initially remain collapsed. Crea AI uses Spectrum AIButton when collapsed and reveals the section heading and prompt when opened. Home expansion is controlled by `useHomeExpansion`, not persisted in local storage. Standalone uncontrolled AttentionDisclosure can still persist preferences. Collapsed attention sections display the active item or category count. Zero actionable items hide their attention section. Native disclosure keyboard behavior, chevron, focus, and animation are retained.

Below 768px, all available Home sections render without disclosure triggers or the collapsed AIButton. Attention sections have static headings; Crea AI displays its prompt directly without a visible section heading. The mobile prompt does not receive automatic focus. When empty, unfocused, and without a submitted status, it uses the native single input area without the toolbar. Focus or a non-empty draft restores the full prompt with its submit toolbar; a submitted status also retains the full presentation. Home suggestions are displayed above the prompt after its active resize animation completes, with a heading-first staggered reveal (550ms between elements; 450ms reveal duration). The suggestions region expands progressively to the bottom of each revealed element (or wrapped row), instead of reserving the full list height at the beginning; elements slide upward and fade in, and reduced-motion preferences bypass animation. Desktop keeps its disclosure behavior and uses the same staggered suggestions without waiting for a mobile prompt resize. While the mobile editor is focused, its viewport position is followed during prompt and suggestion growth using ResizeObserver and VisualViewport. Local scroll clearance accounts for the virtual keyboard (padding is updated only when its computed value changes), manual scrolling pauses follow, and blur cleans up the listeners and clearance. Existing role and zero-item visibility rules remain unchanged; standalone attention disclosures retain their existing behavior.

Decision reference: [DD-037 Mobile Home Static Sections](../decisions/DD-037-mobile-home-static-sections.md), superseding DD-007.


## Earlier Home workspace redesign

This section records prior design explorations and approved component treatments. Use the current review section above for the composition in this checkout.

Follow product intent and access decisions through the [Main App knowledge note](https://github.com/Creative-Universe-App/docs/blob/main/knowledge/main-app.md).

- Trial desktop 7:5 personal workspace and compact horizontal AppShowcase (5:7 card ratio, existing interaction retained).
- Internal six-column grid. Sections span six by default; at a 600px workspace container width, related attention/upcoming panels can occupy three columns. The document owns vertical scrolling. Below 1024px, the showcase stays unmounted.
- Creative Agent: Active Work, Need Attention, Upcoming and Shortcuts. Upcoming is a non-interactive schedule list with source and available schedule details. Shortcuts combines work actions and access links as compact icons that open their existing previews. User: Quick Actions, My Requests, Need Attention, Upcoming and Quick Access. Leader/Admin: dashboard access, operational queues, individual actions, quick actions and access; Leader also gets Upcoming.
- Trial independent desktop disclosures with attention and operational queues initially expanded; Crea AI remains initially collapsed. Mobile retains static sections and prompt viewport behavior.
- Current prototype has four selectable Home roles. Creative uses Designer example fixtures; Leader uses shared Design-safe scope. Actual SPV/Manager and production specialist content remains dependent on expanded role fixtures and permission contracts.
- New workspace rows/actions open clearly labelled preview dialogs until the owning modules exist. No new business state, production permissions, or destination routes are implemented. All examples are mock data. Dashboard details remain outside Home.
- The Home showcase uses product module names (ODCS Design, ODCS Video & Photo, Creative Space, Retail Store, Form), with existing illustrative artwork and role-default summary cards. Module visibility is a mock preview, not an authorization policy. Existing attention-detail routes remain stable; onboarding and support queue fixtures are added. Final content catalog, artwork, exact priority, spacing, and card sizing require review.

### Earlier shared Home frame review

The review frame restores AppShowcase in the five-column desktop region on a Spectrum layer-1 surface. Layer 1 distinguishes the showcase from the base workspace in both color schemes. The workspace occupies seven columns. The document owns vertical scrolling, and the showcase stays in view within its region as space allows. Review starts with User, followed by the other prototype roles using the same frame and role-specific default cards. Below 1024px, Home continues to omit the carousel while its small-screen presentation is under review.

### User Quick Actions review

The Project Owner approved the Quick Actions presentation. Below 1024px, Home User uses a native quiet Spectrum ActionButtonGroup. At desktop widths, three equal-width tiles use Spectrum layer-1 surfaces with an icon at the upper start and a label at the lower start. React Aria Toolbar and Button provide keyboard navigation and full-surface activation. The short labels are Design, Video, and Photo. Each button retains its complete accessible name and opens the corresponding prototype dialog.

The five variants remain available at `/playground/quick-actions`, including Centered Tiles. The playground and Home share the same actions and preview dialog. The tile and list alternatives use React Aria Button for full-surface activation and keyboard focus.

The approved request layout pairs Quick Actions with My Requests below Greeting. The two request sections sit side by side when the workspace is at least 640px wide, with at least 352px for Quick Actions and a 24px gutter. Below that width, My Requests follows Quick Actions in one column. My Requests shows up to three compact rows with title, source module, and status. If more requests are available, View all requests opens the full fixture list in a dialog. On desktop, each Quick Actions tile includes one short description of the work. When the panels sit side by side, the tiles can grow from 112px up to 132px. The compact toolbar retains icon and label only. AppShowcase remains in the right-hand region on desktop. The other prototype roles retain their regular workspace sections.

### User request shortcuts

Create a request uses three equal-width interactive cards in one row, including on mobile. Each card shows a Spectrum icon, title, and supporting text and opens the existing request preview.

### User Need Attention review

Need Attention occupies its own full-width row below Quick Actions and My Requests inside the left workspace. The review uses a neutral list with action-first labels and the related request name as context. Existing linked detail pages and the desktop disclosure remain in use. Hide the section when there are no actionable items.

Home User shows at most four actionable items. Higher priority comes first. At the same priority, the earliest scheduled action appears first, followed by unscheduled items. The prototype uses fixture metadata for this ordering.

### User Upcoming review

Upcoming and Quick Access share a review row below Need Attention. They sit side by side when the workspace is at least 640px wide and stack at narrower widths. The two columns align with Quick Actions and My Requests above, with both lists using their full column when paired. Upcoming uses the available width on mobile and is capped at 352px when stacked on medium or larger viewports. Three fixture rows show scheduled work across three days, with the request and module at the start and the time and day aligned at the end. Scheduled rows omit the chevron, and selecting one opens its preview dialog. Quick Access stacks Help & Support and My tickets as two descriptive rows using the same row height as Upcoming. Request history is represented by View all requests in My Requests. When there are no upcoming items, Quick Access uses the row on its own.

### Crea AI entry point

For all four Home roles, the Spectrum AIButton sits directly below Greeting on desktop and mobile. It opens the dedicated `/crea-ai` route for prompts and suggestions. This replaces the earlier inline Home prompt and disclosure.
