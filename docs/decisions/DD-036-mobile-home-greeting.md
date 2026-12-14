# DD-036: Mobile Home Greeting

Date: 2026-12-09
Status: Approved (owner-directed size change; visual QA pending)
Level: Feature

## Typography update

The owner subsequently requested Home typography follow the native Spectrum tokens shown in the typography playground. The custom mobile font sizes, line heights, weights, and color overrides described below are no longer applied. Mobile greeting spacing and wrapping remain in effect; desktop and mobile now use native Spectrum font presets.

## Decision

Owner requested the Home greeting mobile heading match the 64px Spectrum website reference rather than its current 36px size. Keep the semantic h1, native Spectrum font family, bold weight and theme-aware color. Apply a local 4rem size below 768px (64px at the reference 16px root) with a compact 1.05 line-height as an initial visual choice. The reference screenshot measures a two-line inline strong bounding box, not a computed line-height; verify the resulting greeting in browser. Permit natural wrapping and long-word fallback on narrow screens. Do not alter the global font system or desktop responsive heading presets.

Add descriptive cu-home-greeting custom classes to the existing section, date, time, heading, identity and name, following the local App Launcher naming pilot. Keep Spectrum macro classes and layout utilities. Preserve existing date, identity, clock, section spacing and all other Home sections. No global class naming rollout.

## Computed typography refinement

The owner supplied the reference's actual computed style: 64px font size, 700 font weight, 64px line-height, centered text, black in light mode, inline display, and automatic width and height. Replace the initial 1.05 line-height with 1 and explicitly match the weight, alignment and monochrome color (white in dark mode). Retain the existing Spectrum font family. Keep the semantic h1 as a flex child rather than replacing it with a non-heading strong element; center it with intrinsic auto width and a 100% maximum width, allowing natural wrapping and automatic height. Its computed display remains blockified by flex layout, intentionally differing from the inline strong reference. Date, identity, desktop styling and global typography remain unchanged. Visual verification pending.

## Date typography refinement

Owner requested the mobile date and clock text match the supplied Adobe paragraph typography reference: 16px Adobe Clean Spectrum VF and light text color #717171. Apply 1rem font size, regular weight and 1.5 line-height (24px at the reference root), with #b3b3b3 as the dark counterpart for readability. The line-height and weight are visual implementation choices based on the paragraph reference, not independently measured computed values. Keep date and time content, tabular numerals, existing alignment and section spacing; the reference paragraph's 24px vertical margin belongs to its own layout and is not applied to the compact date row. Preserve the greeting heading, identity, desktop and global typography.

## Identity typography refinement

Owner requested the mobile identity line (name and division/role) use the same paragraph typography as the date and clock: 1rem, weight 400, line-height 1.5, light #717171 and dark #b3b3b3. Share the scoped date and identity rule and let the name inherit the identity typography and color, overriding its desktop-specific emphasis only on mobile. Preserve content, alignment, spacing, heading, desktop, and global typography.

## Greeting spacing

Owner requested 24px spacing to the mobile greeting. Set the greeting section gap to 1.5rem (24px at the 16px root), between date and heading and between heading and identity. Preserve desktop spacing and all typography and external section spacing.

## Greeting spacing refinement

Owner found the 24px gap too wide and requested 12px instead. Set the mobile greeting section gap to 0.75rem (12px at the 16px root) above and below the heading. This supersedes the preceding 24px spacing decision. Preserve desktop, typography, and external section spacing.

## Greeting alignment refinement

Owner requested left alignment of the mobile greeting heading. Align the heading to the start of the existing content column and allow it to stretch to the available width. This supersedes the earlier centered intrinsic-width alignment. Preserve the 12px gap, 64px heading typography, theme colors, date and identity, and desktop layout.

## Validation

Source-level review only. Browser typography, mobile wrapping, light/dark mode, desktop regression, lint, TypeScript and build pending.

## References

- [DD-028: Native Spectrum Typography](DD-028-native-spectrum-typography.md)
- [DD-032: Global Viewport Scale](DD-032-global-viewport-scale.md)
- [DD-035: Mobile App Launcher](DD-035-mobile-app-launcher.md)
