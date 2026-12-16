"use client";

import { Container } from "@/components/Layout";
import { Button } from "@react-spectrum/s2/Button";
import { useRouter } from "next/navigation";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { OperationalItem } from "./operational.types";

export default function OperationalQueuePreview({ item }: { item: OperationalItem }) {
  const router = useRouter();

  return (
    <Container variant="compact" className="flex flex-col items-start gap-4 py-8">
      <p className={style({ font: "detail", color: "gray-700" })}>{item.role === "leader" ? "Leader" : "Admin"} · Operational queue</p>
      <h1 className={style({ font: "heading-xl" })}>{item.title}</h1>
      <p className={style({ font: "heading-2xl", fontWeight: "bold" })}>{item.count}</p>
      <p className={style({ font: "body" })}>{item.description}</p>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>Queue preview using mock data. No operational records are connected.</p>
      <Button variant="secondary" onPress={() => router.push("/")}>Back to Home</Button>
    </Container>
  );
}
