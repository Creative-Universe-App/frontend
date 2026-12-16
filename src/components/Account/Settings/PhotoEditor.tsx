import { useState } from "react";
import { FileTrigger } from "react-aria-components/FileTrigger";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Button } from "@react-spectrum/s2/Button";
import { DialogTrigger } from "@react-spectrum/s2/Dialog";
import { InlineAlert, Content, Heading } from "@react-spectrum/s2/InlineAlert";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import { InformationListRow } from "@/components/InformationList";
import { mutedText } from "../account.styles";
import css from "./PhotoEditor.module.css";

const errorSpacing = "mt-4";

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
  const [error, setError] = useState("");
  const [isReading, setReading] = useState(false);

  async function selectPhoto(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;

    setError("");
    if (!photoTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError("Choose a JPEG, PNG, or WebP photo up to 5 MiB.");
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
      setError("This photo could not be opened. Try another file.");
    } finally {
      setReading(false);
    }
  }

  async function savePhoto(file: File | null) {
    if (isReading) return;
    setReading(true);
    setError("");
    try {
      await onSave(file);
      setPreview(null);
      ToastQueue.positive(file ? "Profile photo saved." : "Profile photo removed.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Profile photo could not be saved.");
    } finally {
      setReading(false);
    }
  }

  return (
    <InformationListRow label="Profile photo" value={<>
        <Avatar src={getAccountAvatar(name, preview?.url ?? source)} size={64} alt={preview ? "Profile photo preview" : ""} />
          {preview && <p className={mutedText}>New photo preview</p>}
      {error && <div className={errorSpacing}><InlineAlert variant="negative"><Heading>Photo could not be used</Heading><Content>{error}</Content></InlineAlert></div>}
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
              <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} isPending={isReading}>{source ? "Change" : "Add photo"}</Button>
            </FileTrigger>
            {preview && (
              <>
                <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} isDisabled={isReading} onPress={() => { setPreview(null); setError(""); }}>Cancel</Button>
                <Button variant="accent" isDisabled={isReading} onPress={() => savePhoto(preview.file)}>Save photo</Button>
              </>
            )}
          </div>} />
  );
}
