---
type: component
status: draft
tags:
  - component
  - account
---

# AccountSettings

## Overview

Komposisi konten pengaturan akun berdasarkan section aktif: Profile, Security, atau Preferences.

## Relationships

- [Layout](Layout.md): App Frame `header-side` dengan ContentArea `single`, dikonfigurasi melalui AccountSettingsFrame.
- [PageHeader](PageHeader.md): judul section aktif.

## Implementation

- [Source](../src/components/Account/AccountSettings.tsx)
- [Frame](../src/components/Account/AccountSettingsFrame.tsx)
- [Route](../src/app/account/settings/page.tsx)

[Component Notes](README.md)
