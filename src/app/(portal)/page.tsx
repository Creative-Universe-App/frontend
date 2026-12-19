"use client";

import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { Layout } from "@/components/Layout";
import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role } = usePrototypeRole();
  if (!role) {
    return (
      <main className="grid min-h-dvh place-items-center p-4">
        <ProgressCircle size="L" isIndeterminate aria-label="Connecting to Creative Universe" />
      </main>
    );
  }

  return (
    <Layout variant="header-only">
      <Home key={role} role={role} />
    </Layout>
  );
}
