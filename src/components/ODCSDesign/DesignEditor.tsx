"use client";

import { useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { RadioGroup, Radio } from "@react-spectrum/s2/RadioGroup";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { PageHeader } from "@/components/PageHeader";
import {
  categories, categoryLabel, dateLabel, designers, earliestDate, referenceLinks, targetLabel,
  type DesignBrief, type DesignRequest, type DraftStep,
} from "./design.data";
import css from "./ODCSDesign.module.css";

const full = style({ width: "full" });
const steps = ["Kategori dan Designer", "Brief", "Target dan review"];
type Errors = Partial<Record<keyof DesignBrief, string>>;

function validLink(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function DesignEditor({ request, onSave, onSubmit }: {
  request: DesignRequest;
  onSave: (request: DesignRequest) => void;
  onSubmit: (request: DesignRequest) => void;
}) {
  const correction = request.status === "returned";
  const [brief, setBrief] = useState(request.brief);
  const [step, setStep] = useState<DraftStep>(correction ? 1 : request.step);
  const [errors, setErrors] = useState<Errors>({});
  const current = { ...request, brief, step };

  function change<K extends keyof DesignBrief>(key: K, value: DesignBrief[K]) {
    setBrief(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
  }

  function advance() {
    const nextErrors: Errors = {};
    if (step === 0) {
      if (!brief.category) nextErrors.category = "Pilih kategori pekerjaan.";
      if (!brief.designer) nextErrors.designer = "Pilih Designer.";
    }
    if (step === 1) {
      if (!brief.title.trim()) nextErrors.title = "Masukkan judul brief.";
      if (!brief.brief.trim()) nextErrors.brief = "Masukkan uraian pekerjaan.";
      if (!referenceLinks(brief.references).every(validLink)) nextErrors.references = "Gunakan tautan HTTP atau HTTPS, satu per baris.";
    }
    if (step === 2 && brief.mode === "manual" && brief.target < earliestDate) {
      nextErrors.target = brief.target ? "Pilih tanggal pada atau setelah estimasi paling awal." : "Pilih tanggal target.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (step === 2) onSubmit(current);
    else setStep(step === 0 ? 1 : 2);
  }

  return (
    <>
      <PageHeader title={correction ? "Perbaiki brief" : "Buat request Design"} subtitle={correction ? request.id : undefined} />
      {correction && <p className={css.notice}>Alasan pengembalian · {request.returnReason}</p>}
      <div className={css.editor}>
        <ol className={css.steps} aria-label="Langkah request">
          {steps.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}><span>{index + 1}</span>{label}</li>)}
        </ol>
        <section className={css.editorBody} aria-labelledby="design-step">
          <h2 id="design-step">{steps[step]}</h2>
          {step === 0 && (
            <>
              <Picker label="Kategori pekerjaan" selectedKey={brief.category || null} placeholder="Pilih kategori"
                isRequired isInvalid={!!errors.category} errorMessage={errors.category} styles={full}
                onSelectionChange={key => {
                  setBrief(previous => ({ ...previous, category: String(key), designer: "" }));
                  setErrors(previous => ({ ...previous, category: undefined, designer: undefined }));
                }}>
                {categories.map(category => <PickerItem key={category.id} id={category.id}>{category.label}</PickerItem>)}
              </Picker>
              <Picker label="Designer" selectedKey={brief.designer || null} placeholder="Pilih Designer"
                isRequired isDisabled={!brief.category} isInvalid={!!errors.designer} errorMessage={errors.designer}
                styles={full} onSelectionChange={key => change("designer", String(key))}>
                {designers.map(designer => <PickerItem key={designer} id={designer}>{designer}</PickerItem>)}
              </Picker>
            </>
          )}
          {step === 1 && (
            <>
              <TextField label="Judul" value={brief.title} onChange={value => change("title", value)} isRequired maxLength={255}
                isInvalid={!!errors.title} errorMessage={errors.title} styles={full} />
              <TextArea label="Uraian brief" value={brief.brief} onChange={value => change("brief", value)} isRequired
                description="Sebutkan tujuan, keluaran yang diperlukan, dan konteks."
                isInvalid={!!errors.brief} errorMessage={errors.brief} styles={full} />
              <TextArea label="Tautan referensi (opsional)" description="Satu tautan HTTP atau HTTPS per baris."
                value={brief.references} onChange={value => change("references", value)}
                isInvalid={!!errors.references} errorMessage={errors.references} styles={full} />
            </>
          )}
          {step === 2 && (
            <>
              <RadioGroup label="Target" value={brief.mode} isDisabled={correction}
                onChange={key => change("mode", key === "manual" ? "manual" : "auto")}>
                <Radio value="auto">Otomatis</Radio><Radio value="manual">Tanggal manual</Radio>
              </RadioGroup>
              {brief.mode === "manual" && (
                <div className={css.dateField}>
                  <label htmlFor="design-target-date">Tanggal target</label>
                  <input id="design-target-date" type="date" min={earliestDate} value={brief.target}
                    aria-invalid={!!errors.target} aria-describedby={errors.target ? "design-target-error" : undefined}
                    onChange={event => change("target", event.target.value)} />
                  {errors.target && <p id="design-target-error" role="alert">{errors.target}</p>}
                </div>
              )}
              <dl className={css.summary}>
                <div><dt>Estimasi paling awal</dt><dd>{dateLabel(earliestDate)}</dd></div>
                <div><dt>Target</dt><dd>{targetLabel(brief)}</dd></div>
                <div><dt>Kategori</dt><dd>{categoryLabel(brief.category)}</dd></div>
                <div><dt>Designer</dt><dd>{brief.designer}</dd></div>
              </dl>
              <div className={css.briefPreview}><h3>{brief.title}</h3><p>{brief.brief}</p>
                {referenceLinks(brief.references).length > 0 && (
                  <ul className={css.references}>{referenceLinks(brief.references).map((link, index) => <li key={index}>{link}</li>)}</ul>
                )}
              </div>
            </>
          )}
          <div className={css.editorActions}>
            {!correction && <Button variant="secondary" fillStyle="outline" onPress={() => onSave(current)}>Simpan draft</Button>}
            <div className={css.actionGroup}>
              {step > (correction ? 1 : 0) && <Button variant="secondary" fillStyle="outline" onPress={() => setStep(step === 2 ? 1 : 0)}>Kembali</Button>}
              <Button variant="accent" onPress={advance}>{step < 2 ? "Lanjut" : correction ? "Kirim ulang brief" : "Kirim brief"}</Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
