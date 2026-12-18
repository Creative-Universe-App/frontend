import { bodyText, mutedText } from "../account.styles";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useIsSkeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";

const singleColumn = style({ rowGap: 12, marginY: 0 });
const fieldValue = style({ marginTop: 4 });

export default function Details({ items, columns = "responsive", emptyLabel = "Belum tersedia" }: {
  items: readonly (readonly [string, string | null])[];
  columns?: "one" | "responsive";
  emptyLabel?: string;
}) {
  const isLoading = useIsSkeleton();
  return (
    <dl className={`grid grid-cols-1 ${columns === "responsive" ? "gap-x-8 gap-y-5 sm:grid-cols-2" : singleColumn}`}>
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className={mutedText}>{isLoading ? <Text>{label}</Text> : label}</dt>
          <dd className={`ms-0 wrap-anywhere ${fieldValue} ${bodyText}`}>
            {isLoading ? <Text>{value ?? emptyLabel}</Text> : value ?? emptyLabel}
          </dd>
        </div>
      ))}
    </dl>
  );
}
