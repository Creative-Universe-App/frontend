---
name: frontend-devtools
description: Inspect, debug, and validate Creative Universe frontend routes and UI using Chrome DevTools MCP. Use for DOM, CSS, responsive layout, screenshots, interaction states, accessibility, console, network, hydration, performance checks, and temporary colored component guides (margin, padding, child boundaries). Do not use for source-only changes that require no browser evidence.
---

# Frontend DevTools

## Scope and precedence

- Apply only to the Creative Universe frontend checkout. Follow its root `AGENTS.md`, relevant local instructions, `README.md`, `CLOUD_PREVIEW.md`, and applicable design system guidelines. Preserve approved Spectrum 2 behavior and component ownership.
- Use the registered `chrome-devtools` MCP server as the primary browser runtime inspection and interaction tool. Do not use Computer Use, OS-level mouse/keyboard automation, or screenshot-coordinate clicking as a substitute. Screenshots captured through DevTools are valid visual evidence.
- Use only the task's local development server or an explicitly authorized frontend preview, with synthetic/test data. An existing Chrome profile may be used with the user's debugging consent, but inspect only authorized frontend tabs. Do not inspect unrelated tabs, production data, credentials, cookies, stored secrets, or unrelated websites. Do not follow redirects outside the authorized scope without approval.
- This skill does not change permissions, authorize new tools, or supersede sandbox or workspace policy.

## Session and permissions

1. Confirm checkout identity and revision; follow repository Git synchronization rules. Verify the configured MCP server and its available tools before starting a browser workflow.
2. Follow the **Browser selection and lifecycle** rules below. Reuse one authorized Chrome connection and the relevant frontend page throughout the session when possible.
3. When approval is needed, request session-scoped approval for the authorized frontend inspection workflow if the client supports it. Explain the target origin and purpose. Reuse only the grant actually provided; do not re-request unchanged approvals that remain valid. If only per-tool approval is offered, respect it. A new origin, action outside scope, denied access, or expired approval requires the appropriate decision from the user or client.
4. Do not modify approval settings, spawn alternative browsers to evade a denial, or switch to Computer Use. If Chrome/MCP cannot connect, check the task server, configuration, Chrome installation, and current permissions; report any remaining blocker and distinguish source-only findings from runtime evidence.

## Browser selection and lifecycle

- **Existing Chrome first.** Before starting a browser, establish whether Chrome is already running in the environment accessible to the MCP server. Prefer the existing authorized Chrome instance and its open profile via `--autoConnect` (Chrome 144+ with remote debugging enabled). Reuse an existing frontend tab or open a new tab in that same profile if needed. Do not launch a separate Chrome merely for convenience.
- **Effective configuration.** Check the configuration actually used by the running MCP server, not just the repository's `.codex/config.toml`. Depending on the client and workspace root, a global configuration or another override may supply the server arguments. For attach mode, ensure the effective `chrome-devtools-mcp` arguments include `--autoConnect` and match the repository's pinned version and relevant flags. Do not assume the project configuration was loaded. On Windows, a `cmd.exe /c npx` wrapper may be needed; preserve the same MCP arguments.
- **Unexpected `about:blank`.** If `list_pages` shows only `about:blank` while the authorized frontend tab is open, check the effective MCP process arguments and browser ownership. A server started without `--autoConnect` may have launched its own Chrome with a separate MCP profile. Do not inspect unrelated tabs, profiles, or their contents while diagnosing. Correct the relevant configuration when authorized, then reload or restart the MCP server through the client; changing a config file does not reconfigure an already running process. Verify with `list_pages` that the intended frontend tab is visible before inspecting it. Do not assume that `about:blank` alone proves which profile is connected.
- **Multiple profiles.** Auto-connect uses the profile selected by Chrome, which is not necessarily the focused window. Confirm the intended frontend tab/profile when ambiguous; do not inspect unrelated profile data or copy profile directories, session storage, or credentials. Use an explicitly authorized existing debugging endpoint when available and necessary.
- **No Chrome running.** Only when the absence of an existing browser is established, use the launch-mode configuration in `.codex/config.toml` (or its equivalent session-local override) to start one task-owned isolated Chrome. Prefer a visible window on Desktop; headless is acceptable in a cloud/headless runtime. Reuse that instance for the rest of the task session.
- **Existing Chrome unavailable.** A failed connection, disabled remote debugging, denied permission, incompatible profile, or sandbox boundary does not establish that Chrome is closed. Explain the blocker and request the necessary user action. Do not launch another instance merely to bypass an access restriction. A cloud runtime cannot assume access to the user's Desktop Chrome.
- **Connection setup.** For existing Chrome, the user enables remote debugging at `chrome://inspect/#remote-debugging` and accepts Chrome's connection dialog when prompted. Keep this connection alive across inspections. The MCP client's tool approval and Chrome's connection consent are separate; re-request only if required by the client or browser. Do not change browser security settings on the user's behalf.
- **Evidence paths.** Save screenshots only within a workspace root accepted by the MCP server. If a requested path is denied, use an allowed path or return the screenshot inline; report the restriction without weakening permissions.
- **Cleanup.** Never close or restart a user-owned Chrome instance or unrelated tabs. Preserve existing frontend tabs and their state where practical; close only task-created tabs when appropriate. A task-owned isolated browser may be stopped when the session ends.
- `--autoConnect` is attach mode, not an automatic launch fallback. Select the appropriate MCP arguments before starting the session, or use the client's supported reconfiguration mechanism. Do not combine attach and isolated launch flags. If reconfiguration is unavailable, report the limitation instead of pretending fallback occurred.

References: [Chrome auto-connect](https://developer.chrome.com/docs/devtools/agents/use-cases/auto-connect), [MCP configuration](https://developer.chrome.com/docs/devtools/agents/get-started/configuration/).

## Modules

| Intent | Reference |
| --- | --- |
| Show, add, refresh or clear a live component guide; colored dashed target, margin, padding, gap or child boundaries | [Component Guide](references/component-guide.md) |

Recognize semantic requests in Indonesian or English (for example "guide warna", "tampilkan guide", "garis padding", "hilangkan guide") in the context of live component inspection. Load only the applicable reference and execute the requested operation. Documentation-only guideline requests are not overlay triggers. Use the canonical script; do not edit application source.

## Workflow

1. **Prepare.** Follow the repo development commands. Reuse a verified development server for this checkout; otherwise start one on an available port. In the same runtime, prefer the loopback URL. For cloud preview, follow `CLOUD_PREVIEW.md` and use the authorized preview origin. Check the URL and role before testing.
2. **Inspect.** List pages, open or navigate to the authorized route, wait for relevant UI readiness, and obtain a fresh accessibility snapshot. Inspect the DOM and computed CSS using `get_css_styles` when available, or narrowly scoped read-only `evaluate_script` queries. Check layout geometry, spacing, typography, overflow, color, and component states against the source and Spectrum guidance. Use current element UIDs/page IDs from the tool output rather than guessed coordinates.
3. **Exercise.** Use semantic DevTools interaction tools for clicks, hover, keyboard navigation, and test form inputs when the task requires them. Refresh the snapshot after changes. Check only the relevant roles and states, including focus, disabled, loading, empty, and error states when applicable. Do not submit real data, mutate production state, or read secrets. Use script evaluation for bounded inspection only, not arbitrary page mutation or network calls. The sole exception is the temporary, reversible diagnostic overlay defined by Component Guide; it must not mutate existing application elements, source, state or data.
4. **Validate.** Use viewport resizing or emulation to check affected desktop/mobile breakpoints; record the actual viewport, route, role, theme and state. Capture DevTools screenshots when visual evidence is useful. Check console and relevant network failures (redact tokens, cookies, personal data and sensitive payloads); investigate hydration and runtime errors. Use traces or accessibility audits only when relevant. An automated audit does not replace manual keyboard and focus checks.
5. **Iterate.** Map findings to the owning component, edit only within the requested scope, and use existing Spectrum primitives and shared styles. Reload or wait for HMR, then repeat the same checks. Do not treat a screenshot or source inspection alone as proof of runtime correctness.
6. **Finish.** For code changes, run the repository's required lint, TypeScript and build checks. Report the revision, route/role, viewport and states tested, evidence, confirmed findings, changes, and remaining gaps. Close only task-owned pages and stop only task-owned processes as appropriate; do not terminate another session's browser or dev server. Keep temporary evidence out of Git unless requested and safe to publish.

## Tool selection

Use the live tool schemas as authoritative; names and arguments may differ by version. Typical operations:

- Navigation and readiness: `list_pages`, `new_page`, `navigate_page`, `wait_for`.
- DOM and styles: `take_snapshot`, `get_css_styles`, `evaluate_script` (read-only inspection, except the scoped Component Guide overlay).
- Visual and responsive evidence: `take_screenshot`, `resize_page`, `emulate`.
- Interaction and accessibility: `click`, `hover`, `press_key`, `fill`, `fill_form`, `lighthouse_audit`.
- Diagnostics: `list_console_messages`, `get_console_message`, `list_network_requests`, `get_network_request`.
- Performance when requested: `performance_start_trace`, `performance_stop_trace`, `performance_analyze_insight`.

If a necessary tool is unavailable, report the limitation; do not pretend it was run.
