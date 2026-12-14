# DD-029: Viewport Scale

Date: 2026-12-09
Status: Superseded by [DD-032: Global Viewport Scale](DD-032-global-viewport-scale.md)
Keyword: `viewport-scale`
Scope: Navbar Notification Menu; Messages mobile navbar preview (DD-031); global Navbar shell and trigger controls
Follow-up: Open for evaluation on other components when explicitly requested.

## Historical record

DD-032 supersedes the local-only component-scale policy below. Existing approved local font-base settings and the compact NotificationActions menu exception remain in effect. The following records the original pilot, not the current system standard.

## Problem

Spectrum 2 uses input capabilities to switch its native scale. At the same viewport width (364px in the owner's DevTools test), touch emulation changed the root component scale from 1 to 1.25 and font base from 14 to 17. This produced inconsistent visual proportions when switching between inspector modes. The goal is stable visual sizing at equal viewport widths, not disabling responsive design or accessibility.

## Decision

Use viewport-based selection of the existing Spectrum 2 scales in an explicitly scoped component container. Keep semantic font presets, rem sizing, theme, native controls and interaction behavior. Do not introduce an independent typography scale.

| Viewport | Component scale | Font base |
|---|---:|---:|
| Below 768px | 1.25 | 17 |
| 768px and above | 1 | 14 |

Reference implementation: [NotificationPopover.css pada snapshot historis](https://github.com/Creative-Universe-App/frontend/blob/455040e73578b5235757a44a79fa935071bdb70a/src/components/Notifications/NotificationPopover.css), selector `.notification-menu-container` (renamed from `.notification-container`; original implementation commit `3f5d0f1`). The local CSS custom properties are `--s2-scale` and `--s2-font-size-base`. The existing Adobe Clean font preference is separate from the scaling fix.

## Keyword Workflow

When the Project Owner uses `viewport-scale` with a component name, read this record, inspect the target source and its existing layout, and use the Notifications implementation as the reference. Apply only to the named component's local scope. Preserve its approved responsive layout, typography hierarchy, semantics, color and interactions. If the keyword is used without a target, treat it as a reference to this follow-up rather than authorization to roll out globally.

Do not set the variables on :root, html, body, the app-wide Provider, or shared global styles. Do not apply to every component automatically. This is a scoped exception to [DD-028](DD-028-native-spectrum-typography.md), not a replacement of that system decision.

## Validation

- Compare the same viewport with touch emulation on and off, measuring the target container's computed variables, font sizes, line heights and element dimensions rather than the root document.
- Check mobile and desktop on either side of the 768px breakpoint, theme consistency, zoom and text resizing, keyboard navigation, focus visibility, and touch targets. Test actual touch devices, including large touch screens: desktop scale may reduce targets relative to native touch scale. Do not sacrifice accessibility to achieve visual parity.
- Inspect nested or portaled overlays independently; they may not inherit local custom properties. Do not extend the scope without explicit authorization.
- For code changes, follow the lint, TypeScript and build checks in AGENTS.md.
- These are Spectrum implementation custom properties; verify their behavior after library upgrades.

## Current Status

Owner confirmed the Notifications menu remains visually stable when inspector input emulation changes. Messages mobile navbar preview (DD-031) and the global Navbar shell and trigger controls are explicitly authorized targets. Global Navbar uses the same breakpoint values in its local .global-navbar class (Navbar.css). Preserve its 56px height, existing icon and avatar dimensions, spacing and native control sizes. Portaled menu surfaces retain their own sizing policies; desktop Messages menu and all other components remain outside the rollout. Full viewport, accessibility, nested-overlay, and build validation has not been independently completed. Navbar verification across input emulation modes and real touch devices remains pending. Broader adoption remains an open follow-up.

## References

- [Native Spectrum Typography](DD-028-native-spectrum-typography.md)
- [Design System](../system/DESIGN_SYSTEM.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Spectrum 2 native scaling source](https://github.com/adobe/react-spectrum/blob/%40react-spectrum/s2%401.9.0/packages/%40react-spectrum/s2/page.css)
