import { useState, type FormEvent } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { EditDialog } from "@/components/EditDialog";
import { InformationList, InformationListRow } from "@/components/InformationList";
import { SettingsSection } from "@/components/SettingsSection";
import { Form } from "@react-spectrum/s2/Form";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { departments, getPrototypeAccount } from "@/providers/prototypeAccount";
import PhotoEditor from "./PhotoEditor";
import { isNameCorrection, normalizeWhatsApp } from "../profileValidation";
import { fieldWidth } from "../account.styles";
import css from "./Profile.module.css";

const layout = "flex flex-col gap-10";

export default function Profile() {
  const { role, account, updateAccount } = usePrototypeAccount();
  const canEditName = role === "user";
  const canEditWhatsApp = role === "creative" || role === "leader";
  const initialValue = canEditName ? account.name : account.whatsapp ?? "";
  const [value, setValue] = useState(initialValue);
  const [division, setDivision] = useState(account.division);
  const [error, setError] = useState("");
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingDivision, setEditingDivision] = useState(false);

  const readOnly = [
    ...(!canEditName ? [["Full name", account.name] as const] : []),
    ["Username", account.username] as const,
    ["Email", account.email] as const,
    ...(!canEditWhatsApp ? [["WhatsApp", account.whatsapp] as const] : []),
  ];

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canEditName) {
      const correction = value.trim().replace(/ +/g, " ");
      if (!isNameCorrection(correction, getPrototypeAccount(role).name)) {
        setError("Use a name consistent with your profile. For official changes, contact your account administrator.");
        return;
      }
      updateAccount({ name: correction });
      setValue(correction);
    } else if (canEditWhatsApp) {
      const normalized = normalizeWhatsApp(value);
      if (!normalized) {
        setError("Enter a valid WhatsApp number, for example +6281212345678.");
        return;
      }
      updateAccount({ whatsapp: normalized });
      setValue(normalized);
    }
    setError("");
    setEditingProfile(false);
    ToastQueue.positive("Profile information saved.");
  }

  function saveDivision() {
    if (!canEditName || !departments.includes(division)) return;
    updateAccount({ division });
    setEditingDivision(false);
    ToastQueue.positive("Division saved.");
  }

  return (
    <div className={layout}>
      <SettingsSection title="Profile information" description={<>Manage your profile photo and personal details. {account.source === "Doran" ? "Your username and email come from Doran." : "Contact your account administrator to correct local account information."}</>}>
        <div className={css.listContainer}>
        <InformationList label="Profile information">
          <PhotoEditor name={account.name} source={account.avatarSrc} onSave={avatarSrc => updateAccount({ avatarSrc })} />
          {readOnly.map(([label, value]) => (
            <InformationListRow key={label} label={label} value={value ?? "Not available"} action={<div className={css.rowAction}>
              <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} aria-label={`Change ${label}`} isDisabled>Change</Button>
            </div>} />
          ))}
          {(canEditName || canEditWhatsApp) && (
          <InformationListRow label={canEditName ? "Full name" : "Whatsapp number"} value={initialValue || "Not available"} action={<div className={css.rowAction}>
              <EditDialog
                title={`Change ${canEditName ? "full name" : "Whatsapp number"}`}
                trigger={<Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} aria-label={`Change ${canEditName ? "full name" : "Whatsapp number"}`}>Change</Button>}
                isOpen={editingProfile}
                onOpenChange={open => { setEditingProfile(open); if (!open) { setValue(initialValue); setError(""); } }}
                formId="edit-profile-field"
                isSaveDisabled={value.trim() === initialValue}
                hideRequiredIndicator
              >
                    <Form id="edit-profile-field" validationBehavior="aria" onSubmit={saveProfile}>
                      <TextField
                        label={canEditName ? "Full name" : "Whatsapp number"}
                        autoComplete={canEditName ? "name" : "tel"}
                        type={canEditWhatsApp ? "tel" : "text"}
                        value={value}
                        onChange={next => { setValue(next); setError(""); }}
                        isRequired autoFocus isInvalid={Boolean(error)} errorMessage={error}
                        maxLength={canEditName ? 120 : 40} styles={fieldWidth}
                      />
                    </Form>
              </EditDialog>
            </div>} />
          )}
        </InformationList>
        </div>
      </SettingsSection>

      <SettingsSection title="Division" description={canEditName ? "You can switch to another active division outside Creative." : "Contact an authorized account administrator to change your division."}>
        <div className={css.listContainer}>
          <InformationList label="Division">
          <InformationListRow label="Your division" value={account.division} action={<div className={css.rowAction}>
            <EditDialog
              title="Change division"
              trigger={<Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} aria-label="Change division" isDisabled={!canEditName}>Change</Button>}
              isOpen={editingDivision}
              onOpenChange={open => { setEditingDivision(open); if (!open) setDivision(account.division); }}
              onSave={saveDivision}
              isSaveDisabled={division === account.division}
            >
                  <Picker label="Your division" selectedKey={division} onSelectionChange={key => { if (key !== null) setDivision(String(key)); }} styles={fieldWidth}>
                    {departments.map(option => <PickerItem id={option} key={option}>{option}</PickerItem>)}
                  </Picker>
            </EditDialog>
          </div>} />
          </InformationList>
        </div>
      </SettingsSection>
    </div>
  );
}
