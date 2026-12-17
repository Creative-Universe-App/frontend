---
type: component
status: draft
tags:
  - component
  - account
---

# Settings

## Overview

Komposisi konten pengaturan akun berdasarkan section aktif: Profile, Security, atau Preferences.

## Relationships

- [Layout](Layout.md): App Frame `header-side` dengan ContentArea `single`, dikonfigurasi melalui SettingsFrame.
- [PageHeader](PageHeader.md): judul section aktif.
- [SettingsFrame](SettingsFrame.md): komposisi App Frame dan navigasi section.
- [Profile (Settings)](Settings.Profile.md), [Security](Security.md), dan [Preferences](Preferences.md): konten section.

## Design & behavior

Aktual: konfigurasi section menentukan ID, label, icon, komponen, serta reset state saat role berubah. Judul dan konten aktif mengikuti konfigurasi yang sama dengan navigasi. Layout lokal dideklarasikan pada masing-masing komponen; CSS khusus editor berada pada CSS Module milik editor.

## Implementation

- [Source](../src/components/Account/Settings/Settings.tsx)
- [Frame](../src/components/Account/Settings/SettingsFrame.tsx)
- [Section configuration](../src/components/Account/Settings/settings.config.ts)
- [Route](../src/app/(portal)/account/settings/page.tsx)

[Component Notes](README.md)
