"use client";

import type { ReactNode } from "react";
import { Container } from "@/components/Layout";
import { Disclosure, DisclosureTitle, DisclosurePanel } from "@react-spectrum/s2/Disclosure";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import SettingsSection from "@/components/Account/Settings/SettingsSection";
import SupportSection from "@/components/Support/SupportSection";
import DashboardSection from "@/components/Dashboard/DashboardSection";
import { WelcomePreview, SummaryPreview, OverviewPreview, DetailsPreview } from "@/components/Account";
import { Artwork, Footer } from "@/components/Auth";
import { LoginFormPreview } from "@/components/Login";
import { OnboardingStatusPreview, OnboardingFormPreview } from "@/components/Onboarding";
import { ConversationFiltersPreview, ConversationListPreview, ComposeDialogPreview, MessageItemPreview, MessageActionsPreview, MessageActionMenuPreview } from "@/components/Messages";
import { MessageThreadPreview, ConversationHeaderPreview, MessageComposerPreview, MessageAttachmentCardPreview, MessageQuotePreview, MentionTextPreview } from "@/components/Messages";
import MessageBubble from "@/components/Messages/Thread/MessageBubble";
import MessageImage from "@/components/Messages/Thread/MessageImage";
import MessageAttachmentCard from "@/components/Messages/Thread/MessageAttachmentCard";
import { SwipeableMessageItemPreview, MessageListPreview, MessageEmptyStatePreview, MessageMenuPreview } from "@/components/Messages";
import { NotificationListPreview, NotificationGroupPreview, NotificationEmptyStatePreview, NotificationItemPreview, NotificationActionsPreview, NotificationProjectPreview, NotificationMenuPreview } from "@/components/Notifications";
import { Breadcrumbs, Breadcrumb } from "@react-spectrum/s2/Breadcrumbs";
import ComponentPreview from "./ComponentPreview";
import { InformationListPreview, InformationTablePreview, EditDialogPreview } from "./InformationPreviews";

const props = [
  ["title", "string", "Judul halaman. Wajib diisi."],
  ["breadcrumb", "ReactNode", "Navigasi breadcrumb opsional di atas judul."],
  ["subtitle", "string", "Keterangan opsional di bawah judul."],
  ["lang", "string", "Bahasa judul."],
  ["headingId", "string", "ID untuk menghubungkan judul dengan konten."],
  ["className", "string", "Class untuk elemen header."],
  ["headingClassName", "string", "Class untuk judul."],
  ["children", "ReactNode", "Konten tambahan di dalam header."],
  ["headingRef", "Ref<HTMLHeadingElement>", "Ref untuk elemen judul."],
  ["headingTabIndex", "number", "Tab index untuk judul."],
  ["headingRowClassName", "string", "Class untuk baris judul dan action."],
  ["action", "ReactNode", "Action di samping judul."],
] as const;

const notificationListProps = [
  ["items", "Notification[]", "Daftar notifikasi yang ditampilkan."],
  ["isPreview", "boolean", "Menggunakan tampilan preview dengan area scroll terbatas. Default true."],
  ["onToggleRead", "(id: string) => void", "Mengubah status baca notifikasi."],
  ["onDismiss", "(id: string) => void", "Menghapus notifikasi dari daftar."],
] as const;

const notificationGroupProps = [
  ["title", "string", "Judul kelompok notifikasi."],
  ["items", "Notification[]", "Notifikasi dalam kelompok."],
  ["isPreview", "boolean", "Menggunakan tampilan preview."],
  ["isCompact", "boolean", "Menggunakan tampilan ringkas."],
  ["onToggleRead", "(id: string) => void", "Mengubah status baca."],
  ["onDismiss", "(id: string) => void", "Menghapus notifikasi."],
] as const;

const notificationItemProps = [
  ["item", "Notification", "Data notifikasi."], ["useReferenceAssets", "boolean", "Menggunakan aset referensi saat tersedia."],
  ["isCompact", "boolean", "Menggunakan tampilan ringkas."], ["onToggleRead", "(id: string) => void", "Mengubah status baca."], ["onDismiss", "(id: string) => void", "Menghapus notifikasi."],
] as const;
const notificationActionsProps = [
  ["isRead", "boolean", "Status baca."], ["size", '"S" | "M"', "Ukuran tombol, default M."],
  ["isCompact", "boolean", "Menggunakan menu ringkas, default false."], ["name", "string", "Nama untuk label aksesibilitas."],
  ["onToggleRead", "() => void", "Mengubah status baca."], ["onDismiss", "() => void", "Menghapus notifikasi."],
] as const;
const notificationPreviewProps = [
  ["project", "ProjectPreview", "Data proyek."], ["id", "string", "ID konten, opsional."],
  ["isCompact", "boolean", "Menggunakan tampilan ringkas, default false."], ["referenceImages", "string[]", "Gambar referensi opsional untuk tampilan ringkas."],
  ["referenceTitle", "string", "Judul referensi opsional untuk tampilan ringkas."], ["hidden", "boolean", "Menyembunyikan tampilan ringkas, default false."],
] as const;
const notificationMenuProps = [["onPress", "() => void", "Callback opsional saat menu dibuka."]] as const;

const conversationFiltersProps = [
  ["query", "string", "Nilai pencarian."], ["onQueryChange", "(value: string) => void", "Menangani perubahan pencarian."],
  ["selectedFilter", "string", "Filter aktif."], ["onFilterChange", "(value: string) => void", "Menangani perubahan filter."],
  ["header", "ReactNode", "Header opsional yang tampil di atas pencarian dan tab."], ["children", "ReactNode", "Konten filter aktif, opsional."],
  ["searchSize", '"M" | "L"', "Ukuran kolom pencarian. Default M."],
  ["tabAction", "ReactNode", "Aksi opsional di sebelah kiri daftar tab."],
] as const;
const conversationListProps = [
  ["items", "Conversation[]", "Daftar percakapan."], ["activeId", "string", "ID pilihan, opsional."],
  ["isDesktop", "boolean", "Perilaku desktop."], ["openSwipeId", "string | null", "Baris swipe yang terbuka."],
  ["onOpenChange", "(id: string, open: boolean) => void", "Mengubah status swipe."], ["onOpen", "(id: string) => void", "Membuka percakapan."],
  ["onAction", "(action: ConversationAction, item: Conversation) => void", "Menangani aksi percakapan."], ["emptyMessage", "string", "Pesan ketika daftar kosong."],
] as const;
const messageItemProps = [
  ["item", "Conversation", "Data percakapan."],
  ["onOpen", "() => void", "Menangani pembukaan percakapan."],
  ["isSelected", "boolean", "Status pilihan, default false."],
  ["showPin", "boolean", "Menampilkan pin jika percakapan dipin, default false."],
  ["showInteractionFeedback", "boolean", "Menampilkan feedback interaksi, default true."],
  ["density", '"regular" | "compact"', "Kepadatan tampilan, default regular."],
  ["isMobilePreview", "boolean", "Menggunakan tampilan preview mobile, default false."],
] as const;
const messageActionsProps = [
  ["item", "Conversation", "Data percakapan dan status pin atau arsip."],
  ["onAction", "(action: ConversationAction) => void", "Menangani aksi yang dipilih."],
] as const;
const composeDialogProps = [
  ["mode", '"message" | "group"', "Jenis dialog."], ["isDesktop", "boolean", "Menentukan tampilan dialog."],
  ["onDismiss", "() => void", "Menutup dialog."], ["onChoosePerson", "(person: MessagePerson) => void", "Memilih penerima."],
  ["onCreateGroup", "(name: string, memberIds: string[]) => void", "Membuat grup."],
] as const;

const messageThreadProps = [
  ["conversation", "Conversation", "Data percakapan."], ["headingRef", "Ref<HTMLHeadingElement>", "Ref judul percakapan."],
  ["onBack", "() => void", "Kembali ke daftar."], ["onSend", "(text: string, attachments?: MessageAttachment[], replyToId?: string) => void", "Mengirim pesan."],
  ["onEdit", "(messageId: string, text: string) => void", "Mengubah pesan."], ["onAction", "(action: ConversationAction, item: Conversation) => void", "Menjalankan aksi percakapan."],
  ["isDraft", "boolean", "Status percakapan baru."],
] as const;
const conversationHeaderProps = [
  ["conversation", "Conversation", "Data percakapan."], ["headingRef", "Ref<HTMLHeadingElement>", "Ref judul."],
  ["onBack", "() => void", "Kembali ke daftar."], ["onAction", "(action: ConversationAction, item: Conversation) => void", "Menjalankan aksi."], ["isDraft", "boolean", "Status percakapan baru."],
] as const;
const composerProps = [
  ["name", "string", "Nama percakapan."], ["onSend", "(text: string, attachments?: MessageAttachment[], replyToId?: string) => void", "Mengirim pesan."],
  ["composition", "MessageComposition | null", "Pesan yang dibalas atau diedit."], ["mentionPeople", "MessagePerson[]", "Daftar orang untuk mention."],
  ["onCancelComposition", "() => void", "Membatalkan balasan atau edit."], ["onEditText", "(text: string) => void", "Mengubah teks edit."], ["onSaveEdit", "(id: string, text: string) => void", "Menyimpan edit."],
] as const;
const attachmentProps = [["attachment", "MessageAttachment", "Lampiran yang ditampilkan."], ["onRemove", "() => void", "Menghapus lampiran, opsional."]] as const;
const quoteProps = [["message", "ThreadMessage", "Pesan yang dikutip."]] as const;
const mentionProps = [["text", "string", "Teks pesan."], ["people", "MessagePerson[]", "Orang yang dikenali sebagai mention."]] as const;

const swipeableMessageItemProps = [
  ["item", "Conversation", "Data percakapan."], ["isSelected", "boolean", "Status pilihan."],
  ["isDesktop", "boolean", "Perilaku desktop."], ["isOpen", "boolean", "Status aksi geser."],
  ["onOpenChange", "(id: string, open: boolean) => void", "Mengubah status aksi geser."],
  ["onOpen", "(id: string) => void", "Membuka percakapan."], ["onAction", "(action: ConversationAction, item: Conversation) => void", "Menangani aksi."],
] as const;
const messageListProps = [
  ["items", "Conversation[]", "Daftar percakapan."], ["onOpen", "(id: string) => void", "Membuka percakapan."],
  ["isPreview", "boolean", "Membatasi tinggi preview, default false."], ["isGroupedPreview", "boolean", "Mengelompokkan preview berdasarkan waktu, default false."],
] as const;
const messageMenuProps = [["onPress", "() => void", "Callback opsional saat menu dibuka."]] as const;

function ComponentCategory({ name, children, level = 2 }: { name: string; children: ReactNode; level?: 2 | 3 }) {
  return (
    <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
      <DisclosureTitle level={level}>{name}</DisclosureTitle>
      <DisclosurePanel>{children}</DisclosurePanel>
    </Disclosure>
  );
}

const welcomeProps = [["name", "string", "Nama untuk sapaan."]] as const;
const summaryProps = [["account", "PrototypeAccount", "Data akun."], ["className", "string", "Class tambahan, opsional."]] as const;
const overviewProps = [["account", "PrototypeAccount", "Data akun."]] as const;
const detailsProps = [["items", "readonly [string, string | null][]", "Daftar label dan nilai."], ["columns", '"one" | "responsive"', "Susunan kolom, default responsive."], ["emptyLabel", "string", "Teks untuk nilai kosong, default Belum tersedia."]] as const;

const informationListProps = [
  ["label", "string", "Label aksesibilitas daftar."], ["items", "InformationListItem[]", "Data baris, opsional."], ["children", "ReactNode", "Baris tambahan, opsional."],
] as const;
const informationTableProps = [
  ["label", "string", "Label aksesibilitas tabel."], ["rows", "InformationTableRow[]", "Data baris."],
  ["columns", "InformationTableColumn[]", "Kolom tabel, digunakan jika groups tidak diberikan."], ["groups", "InformationTableGroup[]", "Kelompok kolom, digunakan jika columns tidak diberikan."],
  ["showGroupLabels", "boolean", "Menampilkan judul kelompok, default true."], ["hideHeader", "boolean", "Menyembunyikan header secara visual, default false."], ["showMobileLabels", "boolean", "Menampilkan label kolom di mobile, default false."],
] as const;
const editDialogProps = [
  ["title", "string", "Judul dialog."], ["trigger", "ReactElement", "Tombol pembuka dialog."], ["children", "ReactNode", "Isi dialog."],
  ["isOpen", "boolean", "Status dialog."], ["onOpenChange", "(open: boolean) => void", "Menangani perubahan status."], ["onSave", "() => void", "Callback penyimpanan, opsional."],
  ["formId", "string", "ID form terkait, opsional."], ["isSaveDisabled", "boolean", "Menonaktifkan simpan, default false."], ["hideRequiredIndicator", "boolean", "Menyembunyikan indikator wajib, default false."],
] as const;


const sectionHeaderProps = [
  ["title", "string", "Judul bagian."], ["headingId", "string", "ID judul opsional."],
  ["description", "ReactNode", "Deskripsi opsional."], ["action", "ReactNode", "Action opsional."],
] as const;

const sectionProps = [
  ["title", "string", "Judul bagian."], ["description", "ReactNode", "Deskripsi opsional."],
  ["action", "ReactNode", "Action opsional."], ["children", "ReactNode", "Isi bagian."],
] as const;

const bubblePreviewActions = {
  onReply: () => ToastQueue.info("Reply selected in the preview.", { timeout: 3000 }),
};

export default function ComponentsPage() {
  return (
    <Container variant="full" className="flex-1">
      <ComponentCategory name="PageHeader">
        <ComponentPreview name="PageHeader" components={["Breadcrumbs"]} spectrumComponents={["Breadcrumbs"]} path="src/components/PageHeader/PageHeader.tsx" api={props}>
        <PageHeader
          title="Notifications"
          subtitle="Lihat aktivitas dan pemberitahuan terbaru."
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <Breadcrumbs>
                <Breadcrumb href="/">Home</Breadcrumb>
                <Breadcrumb>Notifications</Breadcrumb>
              </Breadcrumbs>
            </nav>
          }
        />
      </ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="Notifications">
        <ComponentPreview
        name="NotificationList"
        components={["NotificationGroup", "NotificationEmptyState"]}
        path="src/components/Notifications/NotificationList.tsx"
        api={notificationListProps}
        apiNote="Komponen internal modul Notifications."
      >
        <NotificationListPreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationGroup" components={["NotificationItem", "ListSection"]} path="src/components/Notifications/NotificationGroup.tsx" api={notificationGroupProps} apiNote="Komponen internal modul Notifications.">
        <NotificationGroupPreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationEmptyState" components={["IllustratedMessage"]} spectrumComponents={["IllustratedMessage"]} path="src/components/Notifications/NotificationEmptyState.tsx" api={[]} apiNote="Komponen ini tidak menerima props.">
        <NotificationEmptyStatePreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationItem" components={["ListItemContainer", "NotificationActions", "NotificationPreview"]} path="src/components/Notifications/NotificationItem.tsx" api={notificationItemProps} apiNote="Komponen internal modul Notifications.">
        <NotificationItemPreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationActions" components={["MenuTrigger", "ActionMenu"]} spectrumComponents={["MenuTrigger", "ActionMenu"]} path="src/components/Notifications/NotificationActions.tsx" api={notificationActionsProps} apiNote="Komponen internal modul Notifications.">
        <NotificationActionsPreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationPreview" components={["Image", "LinkButton"]} spectrumComponents={["Image", "LinkButton"]} path="src/components/Notifications/NotificationPreview.tsx" api={notificationPreviewProps} apiNote="Komponen internal modul Notifications.">
        <NotificationProjectPreview />
      </ComponentPreview>
        <ComponentPreview name="NotificationMenu" components={["DialogTrigger"]} spectrumComponents={["DialogTrigger"]} path="src/components/Notifications/NotificationMenu.tsx" api={notificationMenuProps}>
        <NotificationMenuPreview />
      </ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="Messages">
        <ComponentCategory name="ConversationList" level={3}>
          <ComponentPreview headingLevel={4} name="ConversationFilters" spectrumComponents={["SearchField", "Tabs"]} components={["SearchField", "Tabs"]} path="src/components/Messages/ConversationList/ConversationFilters.tsx" api={conversationFiltersProps} apiNote="Komponen internal modul Messages.">
        <ConversationFiltersPreview />
      </ComponentPreview>
          <ComponentPreview headingLevel={4} name="ConversationList" components={["SwipeableMessageItem"]} path="src/components/Messages/ConversationList/ConversationList.tsx" api={conversationListProps} apiNote="Komponen internal modul Messages.">
        <ConversationListPreview />
      </ComponentPreview>
          <ComponentPreview headingLevel={4} name="ComposeDialog" spectrumComponents={["Dialog", "FullscreenDialog"]} components={["Dialog", "FullscreenDialog"]} path="src/components/Messages/ConversationList/ComposeDialog.tsx" api={composeDialogProps} apiNote="Komponen internal modul Messages.">
        <ComposeDialogPreview />
      </ComponentPreview>
          <ComponentPreview headingLevel={4} name="SwipeableMessageItem" path="src/components/Messages/ConversationList/SwipeableMessageItem.tsx" components={["MessageItem", "MessageActions", "MessageActionMenu"]} api={swipeableMessageItemProps} apiNote="Komponen internal modul Messages."><SwipeableMessageItemPreview /></ComponentPreview>
        </ComponentCategory>
        <ComponentPreview name="MessageItem" reactAriaComponents={["React Aria Button"]} components={["ListItemContainer", "React Aria Button"]} path="src/components/Messages/MessageItem.tsx" api={messageItemProps} apiNote="Komponen internal modul Messages.">
        <MessageItemPreview />
      </ComponentPreview>
        <ComponentPreview name="MessageActions" reactAriaComponents={["React Aria Button"]} components={["React Aria Button"]} path="src/components/Messages/MessageActions.tsx" api={messageActionsProps} apiNote="Komponen internal modul Messages.">
        <MessageActionsPreview />
      </ComponentPreview>
        <ComponentPreview name="MessageActionMenu" spectrumComponents={["ActionMenu"]} components={["ActionMenu"]} path="src/components/Messages/MessageActions.tsx" api={messageActionsProps} apiNote="Komponen internal modul Messages.">
        <MessageActionMenuPreview />
      </ComponentPreview>
        <ComponentPreview name="MessageList" path="src/components/Messages/MessageList.tsx" components={["MessageEmptyState", "ListSection", "MessageItem"]} api={messageListProps} apiNote="Komponen internal modul Messages."><MessageListPreview /></ComponentPreview>
        <ComponentPreview name="MessageEmptyState" path="src/components/Messages/MessageEmptyState.tsx" components={["IllustratedMessage"]} spectrumComponents={["IllustratedMessage"]} api={[]} apiNote="Komponen ini tidak menerima props."><MessageEmptyStatePreview /></ComponentPreview>
        <ComponentPreview name="MessageMenu" path="src/components/Messages/MessageMenu.tsx" components={["DialogTrigger"]} spectrumComponents={["DialogTrigger"]} api={messageMenuProps}><MessageMenuPreview /></ComponentPreview>
        <ComponentCategory name="Thread" level={3}>
          <ComponentPreview headingLevel={4} name="MessageBubble" path="src/components/Messages/Thread/MessageBubble.tsx" spectrumComponents={["ActionMenu"]}>
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
              <MessageBubble {...bubblePreviewActions} id="preview" sender="Jordan Lee" sentDateLabel="Dec 10, 2026" timestamp="9:00 AM">
                Lorem ipsum
              </MessageBubble>
              <MessageBubble {...bubblePreviewActions} id="preview-outgoing" sender="You" sentDateLabel="Dec 10, 2026" timestamp="9:29 PM" variant="outgoing" addon={<span className={style({ font: "detail-sm" })}>👍</span>}>
                I’ll review it tomorrow.
              </MessageBubble>
              <MessageBubble {...bubblePreviewActions} id="preview-wrapped" sender="Jordan Lee" sentDateLabel="Dec 10, 2026" timestamp="10:02 AM" isForwarded>
                I’ve added the latest design files to the project folder. Please review the updated layout and send feedback when you have a chance.
              </MessageBubble>
              <MessageBubble {...bubblePreviewActions} id="preview-image-only" sender="Jordan Lee" sentDateLabel="Dec 10, 2026" timestamp="11:15 AM" media={<MessageImage source="/images/sub-apps/studio-poster.png" alt="Creative Studio poster" />} hasCaption={false} />
              <MessageBubble {...bubblePreviewActions} id="preview-image-caption" sender="You" sentDateLabel="Dec 10, 2026" timestamp="11:20 AM" variant="outgoing" media={<MessageImage source="/images/sub-apps/brand-poster.png" alt="Brand Hub poster" />}>
                Here is the latest visual for review.
              </MessageBubble>
              <MessageBubble {...bubblePreviewActions} id="preview-file-only" sender="Jordan Lee" sentDateLabel="Dec 10, 2026" timestamp="11:25 AM" media={<MessageAttachmentCard inBubble attachment={{ id: "preview-pdf", file: new File(["Creative brief preview"], "creative-brief.pdf", { type: "application/pdf" }) }} />} hasCaption={false} mediaMetadata="below" />
              <MessageBubble {...bubblePreviewActions} id="preview-file-caption" sender="You" sentDateLabel="Dec 10, 2026" timestamp="11:30 AM" variant="outgoing" media={<MessageAttachmentCard inBubble attachment={{ id: "preview-csv", file: new File(["Task,Status\nReview,Ready"], "production-plan.csv", { type: "text/csv" }) }} />} mediaMetadata="below">
                Here is the production plan for review.
              </MessageBubble>
              <MessageBubble {...bubblePreviewActions} id="preview-long-word" sender="You" sentDateLabel="Dec 10, 2026" timestamp="10:42 AM" variant="outgoing">
                creative-universe-project-review-design-assets-final-version-2026-december
              </MessageBubble>
            </div>
          </ComponentPreview>
          <ComponentPreview headingLevel={4} name="MessageThread" path="src/components/Messages/Thread/MessageThread.tsx" components={["ConversationHeader", "MessageComposer", "Avatar", "ActionMenu", "UserMessage", "MessageQuote", "MentionText", "MessageAttachmentCard"]} spectrumComponents={["Avatar", "ActionMenu", "UserMessage"]} api={messageThreadProps} apiNote="Komponen internal modul Messages."><MessageThreadPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="ConversationHeader" path="src/components/Messages/Thread/ConversationHeader.tsx" components={["ActionButton", "Avatar", "MessageActionMenu", "DialogContainer"]} spectrumComponents={["ActionButton", "Avatar", "DialogContainer"]} api={conversationHeaderProps} apiNote="Komponen internal modul Messages."><ConversationHeaderPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="MessageComposer" path="src/components/Messages/Thread/MessageComposer.tsx" components={["TextField", "ActionButton", "Button", "MessageAttachmentCard", "MessageQuote"]} spectrumComponents={["ActionButton", "Button"]} reactAriaComponents={["TextField"]} api={composerProps} apiNote="Komponen internal modul Messages."><MessageComposerPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="MessageAttachmentCard" path="src/components/Messages/Thread/MessageAttachmentCard.tsx" components={["CloseButton", "ActionButton"]} spectrumComponents={["CloseButton", "ActionButton"]} api={attachmentProps} apiNote="Komponen internal modul Messages."><MessageAttachmentCardPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="MessageQuote" path="src/components/Messages/Thread/MessageComposition.tsx" components={[]} api={quoteProps} apiNote="Komponen internal modul Messages."><MessageQuotePreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="MentionText" path="src/components/Messages/Thread/MessageComposition.tsx" components={[]} api={mentionProps} apiNote="Komponen internal modul Messages."><MentionTextPreview /></ComponentPreview>
        </ComponentCategory>
      </ComponentCategory>
      <ComponentCategory name="Auth">
        <ComponentPreview name="Artwork" path="src/components/Auth/Artwork.tsx" components={["Next.js Image"]}>
        <Artwork />
      </ComponentPreview>
        <ComponentCategory name="Footer" level={3}>
          <ComponentPreview headingLevel={4} name="Footer" path="src/components/Auth/Footer/Footer.tsx" components={["InformationDialog"]}>
        <Footer />
      </ComponentPreview>
        </ComponentCategory>
      </ComponentCategory>
      <ComponentCategory name="Login">
        <ComponentCategory name="Form" level={3}>
          <ComponentPreview headingLevel={4} name="Form" path="src/components/Login/Form/Form.tsx" components={["Panel"]}>
        <LoginFormPreview />
      </ComponentPreview>
        </ComponentCategory>
      </ComponentCategory>
      <ComponentCategory name="Onboarding">
        <ComponentPreview name="Form" path="src/components/Onboarding/Form.tsx" components={["Panel"]}>
        <OnboardingFormPreview />
      </ComponentPreview>
        <ComponentPreview name="Status" path="src/components/Onboarding/Status.tsx" components={["Panel"]}>
        <OnboardingStatusPreview />
      </ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="Account">
        <ComponentCategory name="Profile" level={3}>
          <ComponentPreview headingLevel={4} name="Welcome" path="src/components/Account/Profile/Welcome.tsx" components={["LinkButton"]} spectrumComponents={["LinkButton"]} api={welcomeProps}><WelcomePreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="Summary" path="src/components/Account/Profile/Summary.tsx" components={["Avatar", "LinkButton", "Link"]} spectrumComponents={["Avatar", "LinkButton", "Link"]} api={summaryProps}><SummaryPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="Overview" path="src/components/Account/Profile/Overview.tsx" components={["Details", "Link", "LinkButton"]} spectrumComponents={["Link", "LinkButton"]} api={overviewProps}><OverviewPreview /></ComponentPreview>
          <ComponentPreview headingLevel={4} name="Details" path="src/components/Account/Profile/Details.tsx" components={[]} api={detailsProps}><DetailsPreview /></ComponentPreview>
        </ComponentCategory>
        <ComponentCategory name="Settings" level={3}>
          <ComponentPreview headingLevel={4} name="SettingsSection" path="src/components/Account/Settings/SettingsSection.tsx" components={["SectionHeader"]} api={sectionProps}>
            <SettingsSection title="Portal appearance" description="Manage your theme and language preferences."><p>Theme and language settings.</p></SettingsSection>
          </ComponentPreview>
        </ComponentCategory>
      </ComponentCategory>
      <ComponentCategory name="Support">
        <ComponentPreview name="SupportSection" path="src/components/Support/SupportSection.tsx" components={["SectionHeader"]} api={sectionProps}>
          <SupportSection title="Panduan" description="Cari bantuan berdasarkan fitur atau topik."><p>Daftar panduan bantuan.</p></SupportSection>
        </ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="Dashboard">
        <ComponentPreview name="DashboardSection" path="src/components/Dashboard/DashboardSection.tsx" components={["SectionHeader"]} api={sectionProps}>
          <DashboardSection title="Aktivitas" description="Pantau riwayat aktivitas."><p>Ringkasan aktivitas.</p></DashboardSection>
        </ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="InformationList">
        <ComponentPreview name="InformationList" path="src/components/InformationList/InformationList.tsx" components={["InformationListRow"]} api={informationListProps}><InformationListPreview /></ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="InformationTable">
        <ComponentPreview name="InformationTable" path="src/components/InformationTable/InformationTable.tsx" components={[]} api={informationTableProps}><InformationTablePreview /></ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="EditDialog">
        <ComponentPreview name="EditDialog" path="src/components/EditDialog/EditDialog.tsx" components={["DialogTrigger"]} spectrumComponents={["DialogTrigger"]} api={editDialogProps}><EditDialogPreview /></ComponentPreview>
      </ComponentCategory>
      <ComponentCategory name="SectionHeader">
        <ComponentPreview name="SectionHeader" path="src/components/SectionHeader/SectionHeader.tsx" components={[]} api={sectionHeaderProps}>
          <SectionHeader title="Portal appearance" description="Manage your theme and language preferences." />
        </ComponentPreview>
      </ComponentCategory>
    </Container>
  );
}
