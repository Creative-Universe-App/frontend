# Component Guide

A live temporary diagnostic overlay, not an application feature. Never edit application source, CSS, React state, existing DOM attributes or data to draw a guide. Only the canonical script's namespaced overlay may be mutated.

## Activation

Interpret intent in context, not just keywords. Requests such as "tampilkan guide Active Work", "beri guide warna", "garis dashed", "tandai padding/margin", "highlight child component", "tambahkan guide", "refresh guide", or "hilangkan guide" route here automatically. Documentation-only design guidelines do not activate the overlay.

| Intent | Action |
| --- | --- |
| Show / pindahkan guide | show; replace targets |
| Tambahkan guide | add; preserve other targets |
| Refresh guide | refresh |
| Hilangkan / clear guide | clear; remove all guide-owned runtime state |

Default show/add displays all five categories, direct children only, without labels or measurements. For a request for one category, disable the other two explicitly. Enable measurements only when requested. Repeated add to the same target replaces its options.

## Visual standard

| Category | Color | Geometry |
| --- | --- | --- |
| Target | Red #EF4444 | Target rendered border-box outline |
| Margin | Orange #F59E0B | Outer computed margin edge on nonzero sides |
| Padding | Green #22C55E | Inner padding/content edge on nonzero sides |
| Child component | Blue #3B82F6 | Rendered child border-box outline |
| Gap | Purple #A855F7 | Space between adjacent direct flex items when rendered separation matches computed gap |

All lines: dashed, 1 CSS px, 4 px dash / 3 px space, transparent fill, fixed colors across themes. Zero margin/padding sides are omitted. Do not substitute gap or border for margin or padding. Gap guides support non-wrapping flex containers only; grid, wrapping, transformed containers and ambiguous separation are reported and omitted. Gap is drawn only between visible adjacent direct DOM children whose cross-axis boxes overlap and whose separation matches computed gap within 1 CSS px; distributed alignment, auto margins and overlap can prevent a guide. Computed margins are not proof of actual inter-element separation, including collapsing, auto and negative margins. Padding uses client box metrics, which may round fractional pixels and exclude scrollbars. Fragmented, inline, transformed or zoomed targets skip margin/padding instead of implying false precision. Child outlines are axis-aligned rendered rectangles, not transformed contours.

## Target resolution

1. Follow parent browser connection and permission rules; reuse authorized frontend tab, route, role and profile. Clear the previous authorized page before switching if its guide is no longer needed.
2. Resolve the requested target from current snapshot and, when needed, source ownership and bounded DOM inspection. Use a current UID or verified unique selector. Never guess or select a whole route instead of the requested component. Disambiguate multiple matches before drawing.
3. Identify direct React child components from source and rendered DOM where practical; map each actual root using scoped selectors or UIDs. A child component can have multiple roots. Do not blindly include nested nodes. If uncertain, omit explicit mapping and report that blue outlines represent direct DOM children, not verified React components. For a verified target with no rendered child roots, pass an empty childSelectors array. Do not use private React internals or add source annotations to find selectors.
4. Read the entire [canonical browser function](../scripts/component-guide.js). Use Chrome DevTools MCP evaluate_script with its live schema. Do not recreate the overlay with ad hoc snippets, launch another browser, or use Computer Use.
5. Verify active/visible target counts, line/rectangle counts, child mapping mode and warnings. Capture a DevTools screenshot when useful. Leave the guide visible for review. Report target and mapping limitations; zero count can mean zero spacing or no visible children.

## Calling convention

The script is a single function declaration, no imports. Read it as text and embed the exact declaration in a self-contained function expression passed to evaluate_script. Serialize the request as JSON. Do not use eval, fetch, script tags, file URLs, or import into the app. Use the live schema for function input and element UID args.

Wrapper shape (replace the comment with the entire canonical declaration):

~~~js
(...elements) => {
  /* exact function componentGuide(request, ...elements) declaration */
  return componentGuide({
    action: "show",
    selector: "#verified-target",
    options: { margin: true, padding: true, children: true, gap: true, target: true, labels: false, measurements: false }
  }, ...elements);
}
~~~

For UID targets, pass the target UID as first MCP args entry and omit selector unless it also uniquely matches the same element. Optional subsequent UIDs are mapped child roots. Alternatively pass childSelectors as an array of unique selectors scoped to the target; do not combine both approaches. A verified selector allows target re-resolution after HMR. UID-only targets cannot be automatically reidentified after replacement.

For refresh or clear use the same wrapper and declaration, call componentGuide({action: "refresh"}) or componentGuide({action: "clear"}) without args. No active guide is a valid no-op. The action-based API is not an application global called ComponentGuide.

## Lifecycle and safety

- One fixed overlay host per document, closed shadow root, maximum z-index, inert, aria-hidden and pointer-events none. Only overlay host/content/styles are mutated.
- Geometry updates at most ten times per second during animation frames, including scroll, resize and HMR. Top-layer dialogs, nested frames, visual viewport zoom and unusual geometry may limit fidelity. Scope v1 to the selected top-level document. Limits: 12 targets and 80 child roots per target.
- Show replaces, add accumulates, refresh recomputes, clear removes host and cancels the frame loop. Full reload destroys it; same-document URL changes clear it. HMR re-resolves detached targets only when a previously verified selector uniquely matches; otherwise rerun show. Do not reload just to draw a guide.
- Keep visible until user clears, changes target or lifecycle removes it. Clear before unrelated accessibility, performance or baseline visual measurements; the guide adds diagnostic rendering work. Never leave a guide on production or unrelated pages.
- Respect existing permissions. If evaluate_script is unavailable or denied, report blocker; no other automation or app-source fallback.

## Desktop smoke test

Use active Chrome frontend tab, preferably Home as Admin. Record starting Git status without reverting changes. Show on a verified component with visible children and nonzero margin/padding. Verify colors, dashed lines, unchanged target dimensions and click/focus behavior. Scroll/resize, show a different target, add a second target, repeat add, refresh and clear. Verify overlay host is absent after clear and guide disappears after reload. Test zero spacing and flex/grid gap; no fabricated spacing lines. Confirm ending Git status matches starting status. Report tests not executed.
