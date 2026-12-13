"use client";

import { Container } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";

const surface = style({ backgroundColor: "layer-2" });
const container = `flex min-h-0 min-w-0 flex-1 flex-col md:h-[calc(100dvh-3.5rem)] md:flex-none md:overflow-y-auto ${surface}`;
const header = `sticky top-14 z-10 min-w-0 shrink-0 px-4 pt-3 pb-2 md:top-0 ${surface}`;
const title = style({ font: "heading-xl", margin: 0 });
const divider = "mt-3";
const content = "min-w-0 px-4 pb-3";

export default function NotificationsPage() {
  const { items, toggleRead, dismiss } = useNotifications();

  return (
    <Container variant="full" className={container}>
      <PageHeader title="Notifications" headingId="notifications-page-heading" className={header} headingClassName={title}>
        <div className={divider}><Divider size="S" /></div>
      </PageHeader>
      <section aria-labelledby="notifications-page-heading" className={content}>
        <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />
      </section>
    </Container>
  );
}
