import type { Metadata } from "next";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = { title: "Explorer | Creative Universe" };

export default function Page() {
  return (
    <Layout
      variant="header-side"
      contentLayout="single"
      sideNav={{ label: "Explorer navigation" }}
    >
      {null}
    </Layout>
  );
}
