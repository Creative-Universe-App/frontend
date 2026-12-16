"use client";

import { Layout } from "@/components/Layout";
import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role, sessionStatus, retrySession } = usePrototypeRole();
  if (sessionStatus === "unavailable") return <main role="alert"><p>Unable to verify your session. Please try again.</p><button onClick={retrySession}>Try again</button></main>;
  if (sessionStatus !== "authenticated" || !role) return null;

  return (
    <Layout variant="header-only">
      <Home key={role} role={role} />
    </Layout>
  );
}
