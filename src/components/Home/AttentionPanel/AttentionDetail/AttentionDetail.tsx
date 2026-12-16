"use client";

import { Container } from "@/components/Layout";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Button } from "@react-spectrum/s2/Button";
import { useRouter } from "next/navigation";
import type { AttentionItemData } from "../attention.types";

export default function AttentionDetail({ item }: { item: AttentionItemData }) {
  const router = useRouter();

  return (
    <Container variant="compact" className="flex flex-col gap-4 py-8">
      <p className={style({ font: "detail", color: "gray-700" })}>Attention preview</p>
      <h1 className={style({ font: "heading-xl" })}>{item.title}</h1>
      <p className={style({ font: "ui", color: "gray-700" })}>{item.description}</p>
      <p className={style({ font: "body" })}>{item.detail}</p>
      <p className={style({ font: "detail-sm" })}>Mock item for previewing Home interactions.</p>
      <Button variant="secondary" onPress={() => router.push("/")}>Back to Home</Button>
    </Container>
  );
}
