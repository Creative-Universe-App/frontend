# DD-069: Viewport Breakpoints

Date: 2026-12-20
Status: Approved

## Decision

Project Owner menetapkan lima rentang viewport untuk layout frontend dan QA. Gunakan [Responsive Grid](../system/LAYOUT_GUIDELINES.md#3-responsive-grid) sebagai acuan batas dan aturan pewarisan. Seluruh lebar di bawah `md` menggunakan Base / mobile, termasuk lebar yang dikenali Tailwind sebagai `sm`.

## Rationale

Batas yang sama menjaga konsistensi perubahan tata letak antara desain, kode dan pengujian. Setiap komponen dapat mempertahankan tampilannya di beberapa rentang jika ruang yang tersedia sudah cukup.

## Implementation

Pembaruan ini menetapkan pedoman. Pemakaian `sm:` yang masih ada di Auth, Account dan playground perlu ditinjau saat menyelaraskan implementasi. Aturan skala komponen tetap mengikuti [DD-032](DD-032-global-viewport-scale.md).
