import { IllustratedMessage, Content } from "@react-spectrum/s2/IllustratedMessage";
import EmptyImage from "@react-spectrum/s2/illustrations/gradient/generic1/Image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function MessageEmptyState({ message = "Your conversations will appear here." }: { message?: string }) {
  return (
    <div className={style({ minHeight: 240, padding: 16, display: "flex", alignItems: "center", justifyContent: "center" })}>
      <IllustratedMessage>
        <EmptyImage />
        <Content>{message}</Content>
      </IllustratedMessage>
    </div>
  );
}
