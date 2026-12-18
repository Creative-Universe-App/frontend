# Mobile performance

Status: Source-level optimizations through 4f428f7 compiled and passed TypeScript in Vercel Preview. Baseline and optimized entrypoint bundle measurements and shared-chunk source attribution completed. Runtime profiling and regression tests pending.

## Scope

Preserve approved visual design, native Spectrum controls, shared components, navigation and state. No feature removal, virtualization, global design-token changes or dependency upgrades.

## Implemented

- Home: desktop-only conditional mounting and dynamic import of AppShowcase; local artwork uses responsive Next Image delivery. Original assets retained.
- Navbar: defer notification/message lists and mobile account/app-launcher drawer bodies. Keep triggers and accessible overlay shells synchronous; first open may show a loading state.
- Messages: do not mount the hidden thread on mobile list view; retain the list when a thread is open so filter/search and focus restoration survive. Render only the applicable viewport action controls. Stabilize provider actions and context value; avoid state updates when marking already-read items. Memoize list and rows with stable callbacks, compute only the active filter, batch pointer-move updates to one animation frame, and memoize thread grouping and reply lookup.
- Notifications: one breakpoint subscription per list; stable provider actions and memoized rows.
- Home prompt: avoid redundant keyboard-inset writes; approved staged reveal and viewport-follow timing remain unchanged.

## Validation protocol

Compare the baseline 550f2a8 with the optimized commit using production builds on the same device/browser, network and viewport. Record cold-load transferred JS/CSS/image bytes, LCP, CLS, interaction timings and long tasks; use at least three repeated runs and compare medians. On a real mobile device, verify scroll/swipe smoothness, keyboard and prompt following, focus restoration, overlay first-open and dismissal, messages read/archive/delete/send/reply/edit, notification read/dismiss/expand, role selection, theme switch and desktop carousel.

Do not claim measured improvement until traces are available. Target LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at p75 in field data; lab values are not field p75. No automatic performance infrastructure or production promotion introduced.


## Build-artifact measurement

The baseline source is 550f2a8 and the optimized source is 4f428f7. Their package.json, package-lock.json, Next config and Vercel config are identical before measurement instrumentation. Dedicated validation branches add the same Webpack client reporting plugin; it counts distinct emitted JS/CSS files associated with each route entrypoint plus root layout and shared runtime. Gzip and Brotli are computed locally from emitted files, not measured HTTP transfer. Brotli uses quality 5. This is not a browser trace and excludes async chunks not included in these entrypoints, images, fonts, HTML, parsing and execution cost.

The initial HTML-based reporter failed because the expected prerendered HTML path was absent. The corrected Webpack report completed for baseline deployment [dpl_7YSe68xVJAyZ1bqqochsuJfSCvdG](https://vercel.com/anjaskurniawan737-7134s-projects/uiux/dpl_7YSe68xVJAyZ1bqqochsuJfSCvdG), validation commit d9a6350. Values below are exact bytes.

| Route | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 1584489 | 464184 | 421502 | 538373 | 66667 | 50778 |
| /messages | 1214485 | 363248 | 327268 | 470288 | 50164 | 35652 |
| /notifications | 1214485 | 363248 | 327266 | 470288 | 50164 | 35652 |
| /crea-ai | 1548653 | 456755 | 414682 | 538801 | 65902 | 50310 |

All emitted client assets: JS 2539592 raw / 730716 gzip bytes; CSS 560049 raw / 72860 gzip bytes. Four largest shared JS chunks contribute 332994 gzip bytes across the four route entrypoints. This identifies a shared-bundle investigation target, not yet a module-level attribution. Preserve the approved Spectrum macro CSS pipeline until a measured, regression-tested alternative exists.

Optimized report: [dpl_CrzsqfTnKfwHAY7sEW5x1wyqcRoS](https://vercel.com/anjaskurniawan737-7134s-projects/uiux/dpl_CrzsqfTnKfwHAY7sEW5x1wyqcRoS), validation commit bcc4e58. Webpack report completed and compilation succeeded. Deployment state at last check: READY. No production deployment promoted. Local clone remains blocked by DNS; browser runtime metrics and standalone lint remain unverified.


### Optimized measurements (4f428f7)

| Route | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 1521205 | 446964 | 405168 | 524320 | 63251 | 47622 |
| /messages | 1214614 | 363980 | 328013 | 470288 | 50815 | 36135 |
| /notifications | 1214614 | 363978 | 328012 | 470288 | 50815 | 36135 |
| /crea-ai | 1548782 | 457489 | 415428 | 538801 | 66553 | 50793 |

Combined JS + CSS gzip deltas: Home -20636 bytes (-3.89%); Messages +1383 (+0.33%); Notifications +1381 (+0.33%); Crea AI +1385 (+0.26%). Total emitted client JS/CSS gzip: 803576 baseline, 808699 optimized (+0.64%). Dynamic chunks and the full emitted asset inventory are not equivalent to actual first-load network requests. The shared four largest JS chunks remain about 334 KB gzip in the optimized entrypoints.

Interpretation: Home entrypoint is measurably smaller; other entrypoints are essentially unchanged and slightly larger. The source-level reductions in mounted components, image requests, gesture updates and repeated renders require browser measurements to quantify. Next priority is module attribution for the largest shared chunks and mobile cold-load/interaction traces; do not modify global Spectrum CSS or add speculative memoization based on these numbers alone.


## Dependency and shared-chunk attribution

Validation source 4f428f7, instrumented commit [3bcf7e3](https://github.com/anjskurniawan/uiux/commit/3bcf7e36fdf404a8acc5a2d59ca5afbbc436e66c), [Vercel preview report](https://vercel.com/anjaskurniawan737-7134s-projects/uiux/dpl_2oP3jdu2bU6TCux7fsUHV9spG8ni). Webpack compilation and the report completed; deployment READY. Instrumentation remains on the validation branch; main build configuration and dependencies are unchanged.

Four largest shared JavaScript chunks present in all four measured route entrypoints:

| Chunk | Emitted gzip bytes | Modules | Main packages by source-module size |
| --- | ---: | ---: | --- |
| 5710-edb81c382c2c5866.js | 112320 | 381 | react-aria, @react-spectrum/s2, react-aria-components, react-stately |
| 6657-8b7cb8f2a806ee2b.js | 89606 | 363 | @react-spectrum/s2, react-aria, react-aria-components, react-stately |
| 9242-53f96b40fd8e4542.js | 67828 | 157 | next, next/compiled/react-server-dom-webpack, next/compiled/react |
| 4bd1b696-986f0bdd13cf65d9.js | 64306 | 1 | next/compiled/react-dom |

Together: 334060 emitted gzip bytes. The first two chunks, dominated by Spectrum and React Aria dependencies, account for 201926 bytes (60.45%); the other two, dominated by the Next.js/React runtime, account for 132134 bytes (39.55%). These are mixed-chunk totals, not individual package transfer sizes.

Webpack module.size("javascript") estimates, with concatenated modules expanded and unique module instances counted within these four chunks:

| Package | Source-module bytes | Module count |
| --- | ---: | ---: |
| react-aria | 970307 | 400 |
| next | 966572 | 158 |
| @react-spectrum/s2 | 827062 | 206 |
| next/compiled/react-dom | 638323 | 4 |
| react-aria-components | 310005 | 74 |
| react-stately | 182616 | 40 |
| next/compiled/react-server-dom-webpack | 67237 | 2 |
| next/compiled/react | 19437 | 4 |
| next/compiled/scheduler | 10375 | 2 |
| @internationalized/string | 6970 | 2 |
| @react-spectrum/ai | 4844 | 3 |
| @internationalized/number | 3490 | 1 |
| next/compiled/process | 2442 | 1 |
| use-sync-external-store | 2201 | 2 |
| @swc/helpers | 1431 | 2 |
| clsx | 388 | 1 |

The source-module sizes precede minification and compression and cannot be added to emitted JS bytes or converted into package-specific network savings. The shared report contains 902 distinct module instances, 4013700 source-module bytes in total. Largest component modules include React Aria FocusScope and usePress, Spectrum Menu, TagGroup, Button, Tabs and Toast, and React Stately ListLayout. Next's client segment-cache and routing modules are also substantial. Do not remove accessibility or native Spectrum behavior to reduce these sizes.

Lockfile inspection: Next 16.5.0, React/React DOM 19.3.1, Spectrum S2 1.9.0, Spectrum AI 0.6.0, React Aria 3.54.0, React Aria Components 1.23.0, React Stately 3.52.0. No multiple resolved versions of the inspected React/Spectrum/Aria/Stately package families were found. Fluent UI is installed but absent from the four shared chunk package attributions; this is not proof of absence from all emitted assets. Retain it as required by project context.

Source audit identified mixed feature barrel exports at Messages/Notifications, root provider imports and static MessageThread/ComposeDialog dependencies as possible splitting boundaries. Static imports alone do not prove unused modules are shipped, and the existing entrypoint report does not capture all asynchronous requests. The AI package contributes only 4844 source-module bytes in the four shared chunks; route-specific AI code is larger in Home and Crea AI, where it supports approved prompt features.

Next: obtain mobile runtime traces before additional refactors. If bundle optimization is pursued, isolate a single candidate at a time on a validation branch (direct state/route imports, then conditional dynamic thread/dialog loading), remeasure, and validate focus, keyboard, swipe, first-open latency, and responsive states. No global CSS change, dependency removal, framework change, or production promotion is authorized by this analysis.

### Navigasi utama Portal

Muat kode Navbar, drawer mobile, dan popover desktop sebagai satu kesatuan, termasuk panel Account, Messages, Notifications, dan App Launcher. Panel tetap dirender ketika dibuka, tetapi tap pertama tidak menunggu dynamic import kode panel. Terapkan pola yang sama pada AppNavbar jika ditambahkan.
