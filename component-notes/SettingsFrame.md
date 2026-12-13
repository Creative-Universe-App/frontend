---
type: component
status: draft
tags:
  - component
  - account
---

# SettingsFrame

## Overview

Konfigurasi App Frame dan navigasi berdasarkan parameter section.

## Relationships

- [Settings](Settings.md): komposisi konten.
- [Layout](Layout.md): fondasi App Frame.
- [AppSideNav](AppSideNav.md): navigasi section.

## Design & behavior

Aktual: navigasi, selectedRoute, dan resolusi parameter `section` menggunakan konfigurasi yang sama dengan Settings. Profile menjadi fallback untuk parameter yang tidak dikenali atau kosong. Utility layout konten dideklarasikan secara lokal pada SettingsFrame.

## Implementation

- [Source](../src/components/Account/Settings/SettingsFrame.tsx)
- [Section configuration](../src/components/Account/Settings/settings.config.ts)

[Component Notes](README.md)
