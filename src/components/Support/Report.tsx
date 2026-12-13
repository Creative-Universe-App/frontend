import type { FormEvent } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { SettingsSection } from "@/components/SettingsSection";
import { features } from "./support.config";
import { full, subtle } from "./support.styles";
import type { ReportErrors } from "./support.types";
import css from "./Report.module.css";

interface ReportProps {
  feature: string;
  summary: string;
  description: string;
  steps: string;
  errors: ReportErrors;
  fileId: string;
  onFeatureChange: (value: string) => void;
  onSummaryChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onStepsChange: (value: string) => void;
  onAttachmentChange: (value: File | null) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function Report({
  feature, summary, description, steps, errors, fileId,
  onFeatureChange, onSummaryChange, onDescriptionChange, onStepsChange,
  onAttachmentChange, onSubmit,
}: ReportProps) {
  return (
    <SettingsSection title="Laporkan kendala" description="Berikan informasi yang membantu kami memahami masalah pada portal.">
      <form noValidate onSubmit={onSubmit} className={css.form}>
        <p className={subtle}>Pratinjau: laporan dan lampiran belum dikirim ke tim bantuan.</p>
        <Picker
          label="Fitur terkait" placeholder="Pilih fitur" selectedKey={feature || null}
          onSelectionChange={key => onFeatureChange(String(key ?? ""))}
          isRequired isInvalid={!!errors.feature} errorMessage={errors.feature} styles={full}
        >
          {features.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}
        </Picker>
        <TextField
          label="Ringkasan" value={summary} onChange={onSummaryChange}
          isRequired isInvalid={!!errors.summary} errorMessage={errors.summary} maxLength={160} styles={full}
        />
        <TextArea
          label="Deskripsi" value={description} onChange={onDescriptionChange}
          isRequired isInvalid={!!errors.description} errorMessage={errors.description} styles={full}
        />
        <TextArea label="Langkah kejadian (opsional)" value={steps} onChange={onStepsChange} styles={full} />
        <div className={css.attachment}>
          <label htmlFor={fileId}>Bukti (opsional)</label>
          <input
            id={fileId} type="file"
            onChange={event => onAttachmentChange(event.target.files?.[0] ?? null)}
            aria-describedby={`${fileId}-hint`}
          />
          <p id={`${fileId}-hint`} className={subtle}>Satu lampiran, maksimal 20 MiB.</p>
          {errors.attachment && <p role="alert" className={css.error}>{errors.attachment}</p>}
        </div>
        <div><Button type="submit" variant="accent">Kirim laporan</Button></div>
      </form>
    </SettingsSection>
  );
}
