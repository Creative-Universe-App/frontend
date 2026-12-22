"use client";

import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { Button } from "@react-spectrum/s2/Button";
import { Layout } from "@/components/Layout";
import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role, sessionStatus } = usePrototypeRole();
  if (!role) {
    return (
      <main className="grid min-h-dvh place-items-center p-4">
        {sessionStatus === "error" ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <p role="alert">Unable to verify your session. Check your connection and try again.</p>
            <Button onPress={() => window.location.reload()}>Try again</Button>
          </div>
        ) : (
          <ProgressCircle size="L" isIndeterminate aria-label="Connecting to Creative Universe" />
        )}
      </main>
    );
  }

  return (
    <Layout variant="header-only">
      <Home key={role} role={role} />
    </Layout>
  );
}
