"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel } from "@/components/Auth";
import { getOnboardingStatus } from "@/lib/portalSession";
import { useTheme } from "@/providers/ThemeProvider";

export default function Status({ preview = false }: { preview?: boolean }) {
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "pending" | "rejected" | "error">(preview ? "pending" : "loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function check() {
      try {
        const result = await getOnboardingStatus(controller.signal);
        if (controller.signal.aborted) return;
        switch (result.state) {
          case "pending":
            setStatus("pending");
            timer = setTimeout(() => void check(), 15000);
            break;
          case "rejected": setStatus("rejected"); break;
          case "completed": router.replace("/"); break;
          case "onboarding_required": router.replace("/onboarding"); break;
          case "sign_in": router.replace("/login"); break;
        }
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    void check();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [attempt, preview, router]);

  const content = {
    loading: { title: "Checking status", description: "Loading your onboarding status…" },
    pending: { title: "Awaiting approval", description: "Your Creative access request is awaiting approval. Please notify your leader so it can be reviewed." },
    rejected: { title: "Request declined", description: "Your Creative access request was declined." },
    error: { title: "Status unavailable", description: "We couldn't load your onboarding status." },
  }[status];

  return (
    <Panel labelledBy="status-title" className="flex flex-col items-center gap-4 text-center">
      <Image src="/login/crea.svg" alt="Creative Universe" width={40} height={43} className={isDarkMode ? "invert" : undefined} unoptimized />
      <h1 id="status-title" className={`mt-3 ${style({ font: "heading-xl", color: "gray-900" })}`}>{content.title}</h1>
      <p role="status" className={style({ font: "body", color: "gray-700" })}>{content.description}</p>
      {status === "error" && <Button onPress={() => { setStatus("loading"); setAttempt(value => value + 1); }}>Try again</Button>}
      <LinkButton href="/login" variant="secondary" fillStyle="outline" size="L" styles={style({ width: "full", marginTop: 8 })}>Back to sign in</LinkButton>
    </Panel>
  );
}
