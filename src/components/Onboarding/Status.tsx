"use client";

import Image from "next/image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel } from "@/components/Auth";
import { useTheme } from "@/providers/ThemeProvider";

export default function Status() {
  const { isDarkMode } = useTheme();
  return (
    <Panel labelledBy="status-title" className="flex flex-col items-center gap-4 text-center">
      <Image src="/login/crea.svg" alt="Creative Universe" width={40} height={43} className={isDarkMode ? "invert" : undefined} unoptimized />
      <h1 id="status-title" className={`mt-3 ${style({ font: "heading-xl", color: "gray-900" })}`}>Awaiting approval</h1>
      <p className={style({ font: "body", color: "gray-700" })}>Your Creative access request is awaiting approval. Please notify your leader so it can be reviewed.</p>
      <LinkButton href="/login" variant="secondary" fillStyle="outline" size="L" styles={style({ width: "full", marginTop: 8 })}>Back to sign in</LinkButton>
    </Panel>
  );
}
