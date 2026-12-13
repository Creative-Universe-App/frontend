"use client";

import { useState } from "react";
import { InformationList } from "@/components/InformationList";
import { InformationTable } from "@/components/InformationTable";
import { EditDialog } from "@/components/EditDialog";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";

export function InformationListPreview() {
  return <InformationList label="Informasi akun" items={[
    { id: "name", label: "Nama", value: "Anjas Kurniawan" },
    { id: "division", label: "Divisi", value: "Creative" },
  ]} />;
}

export function InformationTablePreview() {
  return <InformationTable label="Perangkat" columns={[{ id: "device", label: "Perangkat" }, { id: "status", label: "Status" }]} rows={[
    { id: "laptop", cells: { device: "Laptop", status: "Aktif" } },
    { id: "phone", cells: { device: "Ponsel", status: "Aktif" } },
  ]} />;
}

export function EditDialogPreview() {
  const [isOpen, setOpen] = useState(false);
  const [value, setValue] = useState("Anjas Kurniawan");
  const [draft, setDraft] = useState(value);
  return <EditDialog title="Edit nama" trigger={<Button variant="secondary">Edit nama</Button>} isOpen={isOpen} onOpenChange={open => { setOpen(open); if (open) setDraft(value); }} onSave={() => { setValue(draft); setOpen(false); }}>
    <TextField label="Nama" value={draft} onChange={setDraft} />
  </EditDialog>;
}
