import { Layout } from "@/components/Layout";
import NotificationsPage from "./NotificationsPage";

export default function NotificationsFrame() {
  return (
    <Layout variant="header-only" contentLayout="single">
      <NotificationsPage />
    </Layout>
  );
}
