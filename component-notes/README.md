# Component Notes

Status: Draft

Ruang kerja pengetahuan khusus UI components Creative Universe. Gunakan untuk eksplorasi, hubungan antarkomponen, alasan desain, open questions, dan catatan pengembangan.

## Notes

- [Layout](Layout.md)
- [Navbar](Navbar.md)
- [AppSideNav](AppSideNav.md)
- [Login](Login.md)
- [AuthContent](AuthContent.md)
- [Panel (Auth)](Auth.Panel.md)
- [Artwork](Artwork.md)
- [Form (Login)](Login.Form.md)
- [Onboarding](Onboarding.md)
- [Form (Onboarding)](Onboarding.Form.md)
- [OnboardingStatus](OnboardingStatus.md)
- [Status (Onboarding)](Onboarding.Status.md)
- [Footer](Footer.md)
- [Profile](Profile.md)
- [Welcome](Welcome.md)
- [Summary](Summary.md)
- [Overview](Overview.md)
- [Settings](Settings.md)
- [SettingsFrame](SettingsFrame.md)
- [Profile (Settings)](Settings.Profile.md)
- [Security](Security.md)
- [Preferences](Preferences.md)
- [PhotoEditor](PhotoEditor.md)
- [PasswordEditor](PasswordEditor.md)
- [Details](Details.md)
- [PageHeader](PageHeader.md)
- [NotificationsFrame](NotificationsFrame.md)
- [NotificationsPage](NotificationsPage.md)
- [MessagesFrame](MessagesFrame.md)
- [MessagesPage](MessagesPage.md)
- [ConversationPanel](ConversationPanel.md)
- [SwipeableMessageItem](SwipeableMessageItem.md)
- [ComposeDialog](ComposeDialog.md)
- [MessageThread](MessageThread.md)
- [ConversationHeader](ConversationHeader.md)
- [MessageComposer](MessageComposer.md)
- [MessageAttachmentCard](MessageAttachmentCard.md)
- [MessageItem](MessageItem.md)
- [SupportFrame](SupportFrame.md)
- [Support](Support.md)
- [Guides](Guides.md)
- [Report](Report.md)
- [Tickets](Tickets.md)

## How to use

Untuk melanjutkan workflow melalui AI agent atau secara manual, mulai dari [WORKFLOW.md](WORKFLOW.md).

1. Salin [Component.template.md](Component.template.md) menjadi `ComponentName.md`, sesuai nama komponen aktual atau nama usulan yang eksplisit.
2. Simpan seluruh note langsung di folder ini. Jangan buat subfolder atau menduplikasi note.
3. Gunakan relative Markdown links, misalnya `[Layout](Layout.md)`, untuk relasi bermakna. Tambahkan backlink pada note terkait bila relevan.
4. Tambahkan link ke daftar Notes. Gunakan tag metadata untuk klasifikasi, bukan folder.
5. Tandai ide sebagai draft dan rujuk decision record untuk keputusan yang disetujui. Pisahkan kondisi aktual dari usulan. Jangan menganggap status implementasi sebagai kelulusan QA.
6. Gunakan template secara proporsional; hapus bagian yang tidak relevan. Jangan membuat link ke note yang belum ada.

Buka folder ini sebagai vault Obsidian untuk graph antarnote, atau buka melalui GitHub. Link menuju source code dan dokumentasi di luar folder dapat ditelusuri dari GitHub atau jika repository root dibuka sebagai vault. Tidak diperlukan plugin Obsidian atau konfigurasi tambahan di repository.

## Authority

Component Notes bukan sumber keputusan formal atau pengganti [Component Registry](../docs/system/COMPONENT_REGISTRY.md). Ikuti [Component Guidelines](../docs/system/COMPONENT_GUIDELINES.md), [Project Context](../docs/PROJECT_CONTEXT.md), [AGENTS](../AGENTS.md), dan [Decision Index](../docs/decisions/README.md). Source code adalah referensi implementasi aktual. Setelah suatu keputusan disetujui, dokumentasikan di lokasi formal yang sesuai, lalu tautkan dari note. Jangan menyimpan salinan kontrak API, token, atau kode yang mudah berubah.

Repository ini bersifat publik. Jangan masukkan data rahasia perusahaan atau kredensial.
