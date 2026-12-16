import { IllustratedMessage, Content } from "@react-spectrum/s2/IllustratedMessage";
import EmptyImage from "@react-spectrum/s2/illustrations/gradient/generic1/Image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const emptyStateStyle = style({minHeight: 240, padding: 16, display: "flex", alignItems: "center", justifyContent: "center"});

export default function NotificationEmptyState({ message = "Activity and notifications will appear here." }: { message?: string }) {
  return (
    <div className={emptyStateStyle}>
      <IllustratedMessage>
        <EmptyImage />
        <Content>{message}</Content>
      </IllustratedMessage>
    </div>
  );
}
