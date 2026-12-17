"use client";

import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { Layout } from "@/components/Layout";
import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role, sessionStatus, retrySession } = usePrototypeRole();
  if (sessionStatus === "checking") {
    return (
      <main className="grid min-h-dvh place-items-center">
        <ProgressCircle size="L" isIndeterminate aria-label="Checking your session" />
      </main>
    );
  }
  if (sessionStatus === "unavailable") return <main role="alert"><p>Unable to verify your session. Please try again.</p><button onClick={retrySession}>Try again</button></main>;
  if (sessionStatus !== "authenticated" || !role) return null;

  return (
    <Layout variant="header-only">
      <Home key={role} role={role} />
    </Layout>
  );
}
