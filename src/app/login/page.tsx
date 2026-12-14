import type { Metadata } from "next";
import Login from "@/components/Login";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = { title: "Sign in | Creative Universe" };

export default function Page() {
  return (
    <Layout variant="content-only">
      <Login />
    </Layout>
  );
}
