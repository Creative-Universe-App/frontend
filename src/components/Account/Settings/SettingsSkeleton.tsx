import { Avatar } from "@react-spectrum/s2/Avatar";
import { Button } from "@react-spectrum/s2/Button";
import { Text } from "@react-spectrum/s2/Text";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { InformationList, InformationListRow } from "@/components/InformationList";
import { InformationTable } from "@/components/InformationTable";
import SettingsSection from "./SettingsSection";
import type { SettingsSectionId } from "./settings.config";
import css from "./SettingsSkeleton.module.css";

function DisabledAction({ children = "Change" }: { children?: string }) {
  return (
    <div className={css.action}>
      <Button variant="secondary" fillStyle="outline" isDisabled>{children}</Button>
    </div>
  );
}

function LoadingValue({ children = "Loading value" }: { children?: string }) {
  return <Skeleton isLoading><Text aria-hidden="true">{children}</Text></Skeleton>;
}

function LoadingRow({ label }: { label: string }) {
  return <InformationListRow label={label} value={<LoadingValue />} action={<DisabledAction />} />;
}

function ProfilePlaceholder() {
  return (
    <>
      <SettingsSection title="Profile information" description="Manage your profile photo and personal details.">
        <div className={css.list}>
          <InformationList label="Profile information">
            <InformationListRow label="Profile photo" value={<Skeleton isLoading><Avatar size={64} alt="" /></Skeleton>} action={<DisabledAction>Manage photo</DisabledAction>} />
            <LoadingRow label="Username" />
            <LoadingRow label="Email" />
            <LoadingRow label="WhatsApp" />
            <LoadingRow label="Full name" />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Division" description="Manage the division associated with your account.">
        <div className={css.list}>
          <InformationList label="Division">
            <LoadingRow label="Your division" />
          </InformationList>
        </div>
      </SettingsSection>
    </>
  );
}

function SecurityPlaceholder() {
  return (
    <>
      <SettingsSection title="Password" description="Manage your account password.">
        <div className={css.list}>
          <InformationList label="Password">
            <InformationListRow label="Current password" value={<span aria-label="Password hidden">••••••••••••</span>} action={<DisabledAction />} />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Active sessions" description="The devices and browsers signed in to your account are listed below. End any session you do not recognize." action={<DisabledAction>End all sessions</DisabledAction>}>
        <InformationTable label="Active sessions" columns={[
          { id: "device", label: "Device" }, { id: "date", label: "Date" },
          { id: "location", label: "Location" }, { id: "action", label: "Action", isAction: true },
        ]} rows={[{ id: "current", cells: {
          device: <LoadingValue />,
          date: <LoadingValue>Loading</LoadingValue>,
          location: <LoadingValue>Loading</LoadingValue>, action: <DisabledAction>End session</DisabledAction>,
        } }]} />
      </SettingsSection>
      <SettingsSection title="Sign-in history" description="Your most recent recorded sign-ins.">
        <InformationTable label="Sign-in history" columns={[
          { id: "date", label: "Date" }, { id: "status", label: "Status" },
        ]} rows={[{ id: "recent", cells: { date: <LoadingValue />, status: <LoadingValue>Loading</LoadingValue> } }]} />
      </SettingsSection>
    </>
  );
}

function PreferencesPlaceholder() {
  return (
    <SettingsSection title="Portal appearance" description="Manage your theme and language preferences for account settings.">
      <div className={css.list}>
        <InformationList label="Portal appearance">
          <LoadingRow label="Theme" />
          <InformationListRow label="Language" value="Indonesian" action={<DisabledAction />} />
        </InformationList>
      </div>
    </SettingsSection>
  );
}

const placeholders = {
  profile: ProfilePlaceholder,
  security: SecurityPlaceholder,
  preferences: PreferencesPlaceholder,
};

export default function SettingsSkeleton({ section }: { section: SettingsSectionId }) {
  const Placeholder = placeholders[section];

  return (
    <div className="flex min-w-0 flex-col gap-10">
      <span role="status" className="sr-only">Loading account settings</span>
      <Placeholder />
    </div>
  );
}
