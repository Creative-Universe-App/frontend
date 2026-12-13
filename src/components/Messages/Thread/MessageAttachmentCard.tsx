import { useEffect, useRef } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { CloseButton } from "@react-spectrum/s2/CloseButton";
import Download from "@react-spectrum/s2/icons/Download";
import FileIcon from "@react-spectrum/s2/icons/File";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { MessageAttachment } from "../messages.types";

interface MessageAttachmentCardProps {
  attachment: MessageAttachment;
  onRemove?: () => void;
}

const surface = style({
  backgroundColor: "gray-100",
  borderRadius: "lg",
  borderStyle: "solid",
  borderWidth: 1,
  borderColor: "gray-200",
});
const thumbnail = style({ backgroundColor: "gray-200", borderRadius: "sm" });
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function downloadFile(file: File) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Give the browser time to start the local download before revoking the URL.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

const fileIcon = iconStyle({ size: "L", color: "neutral" });
const fileName = style({ font: "ui-sm", fontWeight: "medium", margin: 0 });
const fileSize = style({ font: "detail", color: "neutral-subdued", margin: 0 });

export default function MessageAttachmentCard({ attachment, onRemove }: MessageAttachmentCardProps) {
  const { file } = attachment;
  const imageRef = useRef<HTMLImageElement>(null);
  const isImage = imageTypes.has(file.type);

  useEffect(() => {
    const image = imageRef.current;
    if (!isImage || !image) return;
    const url = URL.createObjectURL(file);
    image.hidden = false;
    image.src = url;
    return () => {
      image.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file, isImage]);

  return (
    <div className={`flex min-w-0 items-center gap-2 p-2 ${surface}`}>
      <div className={`relative flex size-10 shrink-0 items-center justify-center overflow-hidden ${thumbnail}`}>
        <FileIcon styles={fileIcon} />
        {isImage && (
          // Local File object preview, not a remote image to optimize.
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={imageRef} alt="" className="absolute inset-0 size-full object-cover" onError={event => { event.currentTarget.hidden = true; }} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p title={file.name} className={`truncate ${fileName}`}>
          {file.name}
        </p>
        <p className={fileSize}>
          {formatFileSize(file.size)}
        </p>
      </div>
      {onRemove ? (
        <CloseButton size="M" aria-label={`Remove ${file.name}`} onPress={onRemove} />
      ) : (
        <ActionButton size="M" isQuiet aria-label={`Download ${file.name}`} onPress={() => downloadFile(file)}>
          <Download />
        </ActionButton>
      )}
    </div>
  );
}
