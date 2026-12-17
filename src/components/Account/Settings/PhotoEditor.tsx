import { useState } from "react";
import { FileTrigger } from "react-aria-components/FileTrigger";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Button } from "@react-spectrum/s2/Button";
import { DialogTrigger } from "@react-spectrum/s2/Dialog";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import { InformationListRow } from "@/components/InformationList";
import { mutedText } from "../account.styles";
import css from "./PhotoEditor.module.css";

const photoTypes = ["image/jpeg", "image/png", "image/webp"];

function readPhoto(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

interface PhotoEditorProps {
  name: string;
  source: string | null;
  onSave: (file: File | null) => Promise<void>;
}

export default function PhotoEditor({ name, source, onSave }: PhotoEditorProps) {
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);
  const [isReading, setReading] = useState(false);

  async function selectPhoto(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;

    if (!photoTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      ToastQueue.negative("Choose a JPEG, PNG, or WebP photo up to 5 MiB.");
      return;
    }

    setReading(true);
    try {
      const data = await readPhoto(file);
      const image = new Image();
      image.src = data;
      await image.decode();
      setPreview({ file, url: data });
    } catch {
      ToastQueue.negative("This photo could not be opened. Try another file.");
    } finally {
      setReading(false);
    }
  }

  async function savePhoto(file: File | null) {
    if (isReading) return;
    setReading(true);
    try {
      await onSave(file);
      setPreview(null);
      ToastQueue.positive(file ? "Profile photo saved." : "Profile photo removed.");
    } catch (error) {
      const message = error instanceof TypeError
        ? "Could not reach the server. Check your connection and try again."
        : error instanceof Error ? error.message : "The profile photo could not be updated.";
      ToastQueue.negative(message);
    } finally {
      setReading(false);
    }
  }

  return (
    <InformationListRow label="Profile photo" value={<>
        <Avatar src={getAccountAvatar(name, preview?.url ?? source)} size={64} alt={preview ? "Profile photo preview" : ""} />
          {preview && <p className={mutedText}>New photo preview</p>}
    </>} action={<div className={css.photoActions}>
            {source && !preview && (
              <DialogTrigger>
                <Button variant="secondary" fillStyle="outline" UNSAFE_className={`${css.photoButton} ${css.removeButton}`} isDisabled={isReading}>Remove</Button>
                <AlertDialog title="Remove profile photo?" variant="destructive" cancelLabel="Cancel" primaryActionLabel="Remove photo" autoFocusButton="cancel" onPrimaryAction={() => savePhoto(null)}>
                  Your avatar will show your initials again.
                </AlertDialog>
              </DialogTrigger>
            )}
            <FileTrigger acceptedFileTypes={photoTypes} onSelect={selectPhoto}>
              <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} isPending={isReading}>{preview || source ? "Change" : "Add photo"}</Button>
            </FileTrigger>
            {preview && (
              <Button variant="accent" isDisabled={isReading} onPress={() => savePhoto(preview.file)}>Save</Button>
            )}
          </div>} />
  );
}
