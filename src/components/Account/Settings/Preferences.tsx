import { useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { EditDialog } from "@/components/EditDialog";
import { InformationList } from "@/components/InformationList";
import { SettingsSection } from "@/components/SettingsSection";
import { useTheme } from "@/providers/ThemeProvider";
import { fieldWidth } from "../account.styles";
import css from "./Preferences.module.css";

export default function Preferences() {
  const { preference, setPreference } = useTheme();
  const [draft, setDraft] = useState(preference);
  const [isOpen, setOpen] = useState(false);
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
              onOpenChange={open => { setOpen(open); setDraft(preference); }}
              isSaveDisabled={draft === preference}
              onSave={() => { setPreference(draft); setOpen(false); ToastQueue.positive("Theme saved."); }}
            >
              <Picker label="Theme" description="Auto follows your device settings." selectedKey={draft} styles={fieldWidth}
                onSelectionChange={key => { if (key === "auto" || key === "light" || key === "dark") setDraft(key); }}>
                <PickerItem id="auto">Auto</PickerItem>
                <PickerItem id="light">Light</PickerItem>
                <PickerItem id="dark">Dark</PickerItem>
              </Picker>
            </EditDialog></div>,
          },
          {
            id: "language", label: "Language", value: "English",
            action: <div className={css.action}><Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} aria-label="Change language" isDisabled>Change</Button></div>,
          },
        ]} />
      </div>
    </SettingsSection>
  );
}
