---
type: component
status: draft
tags:
  - component
  - account
---

# Profile

## Overview

Komposisi halaman profil akun. Mengelola data akun dan layout antarkomponen.

## Relationships

- [Layout](Layout.md): App Frame `header-only` dengan ContentArea `single`.
- [Welcome](Welcome.md): sapaan dan navigasi utama profil.
- [Summary](Summary.md): identitas dan ringkasan akun.
- [Overview](Overview.md): kontak, akses aplikasi, status dan keanggotaan.

## Implementation

- [Source](../src/components/Account/Profile/Profile.tsx)
- [Styles](../src/components/Account/Profile/Profile.module.css)
- [Route](../src/app/(portal)/account/page.tsx)

[Component Notes](README.md)
