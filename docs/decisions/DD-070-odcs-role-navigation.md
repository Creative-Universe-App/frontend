# DD-070 — SideNav ODCS per role

Level: Feature

Status: Approved

Route `/odcs` memakai layout `header-side` dengan tujuh konfigurasi berdasarkan sesi Portal. Menu dikelompokkan sesuai peran dalam Workspace, Production, Pre-Production, Operations, dan Management. Aksi utama yang tersedia ditempatkan di bagian atas sidebar. Slot End Items dikosongkan.

New Request untuk SPV Design hanya menerima request Design. New Task untuk Creative Designer mengikuti izin. Cakupan New Request dan kebutuhan My Tasks untuk Manager masih menunggu konfirmasi.

[Konfigurasi menu](../../src/components/ODCS/odcs.navigation.ts) · [Route produk](../features/odcs-design.md#route-produk)
