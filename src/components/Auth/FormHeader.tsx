"use client";

import Image from "next/image";
import { useTheme } from "@/providers/ThemeProvider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

type FormHeaderProps = { headingId: string; title: string; description?: string; spacing?: "compact" | "default" };

export default function FormHeader({ headingId, title, description, spacing = "default" }: FormHeaderProps) {
  const { isDarkMode } = useTheme();
  return (
    <header className="flex flex-col items-center gap-1 text-center">
      <Image src="/login/crea.svg" alt="Creative Universe" width={40} height={43} className={isDarkMode ? "invert" : undefined} unoptimized />
      <h1 id={headingId} className={`${spacing === "compact" ? "mt-1" : "mt-2"} ${style({ font: "heading-xl", color: "gray-900" })}`}>{title}</h1>
      {description && <p className={style({ font: "body", color: "gray-700" })}>{description}</p>}
    </header>
  );
}
