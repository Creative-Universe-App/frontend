import type { Metadata } from "next";
import { OnboardingStatus } from "@/components/Onboarding";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = { title: "Awaiting approval | Creative Universe" };

export default function Page() {
  return (
    <Layout variant="content-only">
      <OnboardingStatus />
    </Layout>
  );
}
