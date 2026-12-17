import { useState, type FormEvent } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { EditDialog } from "@/components/EditDialog";
import { InformationList, InformationListRow } from "@/components/InformationList";
import SettingsSection from "./SettingsSection";
import { Form } from "@react-spectrum/s2/Form";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { accountPhotoChanged, useAccountData } from "../AccountData";
import PhotoEditor from "./PhotoEditor";
import { normalizeWhatsApp } from "../profileValidation";
import { fieldWidth } from "../account.styles";
import css from "./Profile.module.css";

const layout = "flex flex-col gap-10";

export default function Profile() {
  const { profile, account, departments, request, refresh } = useAccountData();
  const canEditName = profile.role === "member" || profile.role === "admin";
  const canEditWhatsApp = !canEditName;
  const canEditDivision = profile.role === "member" && profile.provider === "doran";
  const initialValue = canEditName ? account.name : account.whatsapp ?? "";
  const [value, setValue] = useState(initialValue);
  const [division, setDivision] = useState(profile.department_code ?? "");
  const [pending, setPending] = useState(false);
  const [divisionError, setDivisionError] = useState("");
  const [error, setError] = useState("");
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingDivision, setEditingDivision] = useState(false);

  const readOnly = [
    ...(!canEditName ? [["Full name", account.name] as const] : []),
    ["Username", account.username] as const,
    ["Email", account.email] as const,
    ...(!canEditWhatsApp ? [["WhatsApp", account.whatsapp] as const] : []),
  ];

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const name = value.trim().replace(/ +/g, " ");
    const whatsapp = normalizeWhatsApp(value);
    if (canEditWhatsApp && !whatsapp) {
      setError("Enter a valid WhatsApp number, for example +6281212345678.");
      return;
    }
    setPending(true);
    try {
      await request("", { method: "PATCH", body: JSON.stringify(canEditName ? { name } : { whatsapp_number: whatsapp }) });
      await refresh();
      setEditingProfile(false);
      setError("");
      ToastQueue.positive("Profile information saved.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Profile information could not be saved.");
    } finally {
      setPending(false);
    }
  }

  async function saveDivision() {
    if (pending || !departments.some(item => item.code === division)) return;
    setPending(true);
    try {
      await request("/department", { method: "PATCH", body: JSON.stringify({ department_code: division }) });
      await refresh();
      setEditingDivision(false);
      ToastQueue.positive("Division saved.");
    } catch (error) {
      setDivisionError(error instanceof Error ? error.message : "Division could not be saved.");
    } finally {
      setPending(false);
    }
  }

  async function savePhoto(file: File | null) {
    const body = new FormData();
    if (file) body.set("photo", file);
    await request("/photo", file ? { method: "POST", body } : { method: "DELETE" });
    window.dispatchEvent(new Event(accountPhotoChanged));
    await refresh();
  }

  return (
    <div className={layout}>
      <SettingsSection title="Profile information" description={<>Manage your profile photo and personal details. {account.source === "Doran" ? "Your username and email come from Doran." : "Contact your account administrator to correct local account information."}</>}>
        <div className={css.listContainer}>
        <InformationList label="Profile information">
          <PhotoEditor name={account.name} source={account.avatarSrc} onSave={savePhoto} />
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
                onOpenChange={open => { setEditingProfile(open); setValue(initialValue); setError(""); }}
                formId="edit-profile-field"
                isSaveDisabled={pending || !value.trim() || value.trim() === initialValue}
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
                        maxLength={canEditName ? 150 : 40} styles={fieldWidth}
                      />
                    </Form>
              </EditDialog>
            </div>} />
          )}
        </InformationList>
        </div>
      </SettingsSection>

      <SettingsSection title="Division" description={canEditDivision ? "You can switch to another active division outside Creative." : "Contact an authorized account administrator to change your division."}>
        <div className={css.listContainer}>
          <InformationList label="Division">
          <InformationListRow label="Your division" value={account.division} action={<div className={css.rowAction}>
            <EditDialog
              title="Change division"
              trigger={<Button variant="secondary" fillStyle="outline" UNSAFE_className={css.photoButton} aria-label="Change division" isDisabled={!canEditDivision || departments.length === 0}>Change</Button>}
              isOpen={editingDivision}
              onOpenChange={open => { setEditingDivision(open); setDivision(profile.department_code ?? ""); setDivisionError(""); }}
              onSave={saveDivision}
              isSaveDisabled={pending || !division || division === profile.department_code}
            >
                  <Picker label="Your division" selectedKey={division} onSelectionChange={key => { if (key !== null) setDivision(String(key)); }} styles={fieldWidth}>
                    {departments.map(option => <PickerItem id={option.code} key={option.code}>{option.name}</PickerItem>)}
                  </Picker>
                  {divisionError && <p role="alert">{divisionError}</p>}
            </EditDialog>
          </div>} />
          </InformationList>
        </div>
      </SettingsSection>
    </div>
  );
}
