import type { ReactNode } from "react";
import { Card, Text } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface Metric {
  label: string;
  value: number;
  icon?: ReactNode;
}

export default function MetricCards({ items }: { items: readonly Metric[] }) {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-2 lg:grid-cols-4">
      {items.map(({ label, value, icon }) => (
        <Card key={label} size="M" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
          <div className="flex min-w-0 flex-col gap-2 p-3">
            {icon && <span aria-hidden="true">{icon}</span>}
            <span className={style({ font: "heading-xl", color: "heading" })}>{value}</span>
            <Text slot="title">{label}</Text>
          </div>
        </Card>
      ))}
    </div>
  );
}
