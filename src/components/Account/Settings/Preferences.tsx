import { useEffect, useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { EditDialog } from "@/components/EditDialog";
import { InformationList } from "@/components/InformationList";
import SettingsSection from "./SettingsSection";
import { useTheme } from "@/providers/ThemeProvider";
import { useAccountData } from "../AccountData";
import { fieldWidth } from "../account.styles";
import css from "./Preferences.module.css";

export default function Preferences() {
  const { setPreference } = useTheme();
  const { preferences, request, refresh } = useAccountData();
  const preference = preferences?.theme ?? "auto";
  const [draft, setDraft] = useState(preference);
  const [isOpen, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setPreference(preference), [preference, setPreference]);

  async function saveTheme() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await request("/preferences", { method: "PUT", body: JSON.stringify({ theme: draft }) });
      await refresh();
      setPreference(draft);
      setOpen(false);
      ToastQueue.positive("Theme saved.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Theme could not be saved.");
    } finally {
      setPending(false);
    }
  }

  const themeLabel = { auto: "Auto", light: "Light", dark: "Dark" };

  return (
    <SettingsSection title="Portal appearance" description="Manage your theme and language preferences for account settings.">
      <div className={css.listContainer}>
        <InformationList label="Portal appearance" items={[
          {
            id: "theme", label: "Theme", value: themeLabel[preference],
            action: <div className={css.action}><EditDialog
              title="Change theme"
              trigger={<Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} aria-label="Change theme">Change</Button>}
              isOpen={isOpen}
              onOpenChange={open => { setOpen(open); setDraft(preference); setError(""); }}
              isSaveDisabled={pending || draft === preference}
              onSave={saveTheme}
            >
              <Picker label="Theme" description="Auto follows your device settings." selectedKey={draft} styles={fieldWidth}
                onSelectionChange={key => { if (key === "auto" || key === "light" || key === "dark") setDraft(key); }}>
                <PickerItem id="auto">Auto</PickerItem>
                <PickerItem id="light">Light</PickerItem>
                <PickerItem id="dark">Dark</PickerItem>
              </Picker>
              {error && <p role="alert">{error}</p>}
            </EditDialog></div>,
          },
          {
            id: "language", label: "Language", value: "Indonesian",
            action: <div className={css.action}><Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} aria-label="Change language" isDisabled>Change</Button></div>,
          },
        ]} />
      </div>
    </SettingsSection>
  );
}
