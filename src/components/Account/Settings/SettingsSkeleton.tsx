import { Avatar } from "@react-spectrum/s2/Avatar";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import DevicePhone from "@react-spectrum/s2/icons/DevicePhone";
import { InformationList, InformationListRow } from "@/components/InformationList";
import { InformationTable } from "@/components/InformationTable";
import SettingsSection from "./SettingsSection";
import type { SettingsSectionId } from "./settings.config";
import security from "./Security.module.css";
import css from "./SettingsSkeleton.module.css";

const buttonFill = style({ backgroundColor: "gray-200" });

function LoadingAction({ wide = false }: { wide?: boolean }) {
  return (
    <div className={css.action}>
      <span className={`${wide ? css.wideButton : css.button} ${buttonFill}`} />
    </div>
  );
}

function LoadingRow({ label, value }: { label: string; value: string }) {
  return <InformationListRow label={label} value={<Text>{value}</Text>} action={<LoadingAction />} />;
}

function ProfilePlaceholder() {
  return (
    <>
      <SettingsSection title="Profile information" description={<Text>Manage your profile photo and personal details. Contact your account administrator to correct local account information.</Text>}>
        <div className={css.list}>
          <InformationList label="Profile information">
            <InformationListRow label="Profile photo" value={<Avatar size={64} />} action={<LoadingAction />} />
            <LoadingRow label="Username" value="Account username" />
            <LoadingRow label="Email" value="Account email address" />
            <LoadingRow label="WhatsApp" value="Phone number" />
            <LoadingRow label="Full name" value="Account name" />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Division" description={<Text>Contact an authorized account administrator to change your division.</Text>}>
        <div className={css.list}>
          <InformationList label="Division">
            <LoadingRow label="Your division" value="Division name" />
          </InformationList>
        </div>
      </SettingsSection>
    </>
  );
}

function SecurityPlaceholder() {
  return (
    <>
      <SettingsSection title="Password" description={<Text>Manage the password for your local Admin account.</Text>}>
        <div className={css.list}>
          <InformationList label="Password">
            <LoadingRow label="Current password" value="••••••••••••" />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Active sessions" description={<Text>The devices and browsers signed in to your account are listed below. End any session you do not recognize.</Text>} action={<LoadingAction wide />}>
        <InformationTable label="Active sessions" columns={[
          { id: "device", label: "Device" }, { id: "date", label: "Date" },
          { id: "location", label: "Location" }, { id: "action", label: "Action", isAction: true },
        ]} rows={[{ id: "current", cells: {
          device: <span className={security.deviceLabel}><DevicePhone aria-hidden="true" /><Text>Current browser</Text></span>,
          date: <Text>18 Dec 2026</Text>,
          location: <Text>Not available</Text>, action: <Text>Current session</Text>,
        } }]} />
      </SettingsSection>
      <SettingsSection title="Sign-in history" description={<Text>Your most recent recorded sign-ins.</Text>}>
        <InformationTable label="Sign-in history" columns={[
          { id: "date", label: "Date" }, { id: "status", label: "Status" },
        ]} rows={[{ id: "recent", cells: { date: <Text>18 Dec 2026, 12:00 WIB</Text>, status: <Text>Successful</Text> } }]} />
      </SettingsSection>
    </>
  );
}

function PreferencesPlaceholder() {
  return (
    <SettingsSection title="Portal appearance" description={<Text>Manage your theme and language preferences for account settings.</Text>}>
      <div className={css.list}>
        <InformationList label="Portal appearance">
          <LoadingRow label="Theme" value="Auto" />
          <LoadingRow label="Language" value="Indonesian" />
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
    <div role="status" aria-label="Loading account settings">
      <Skeleton isLoading>
        <div aria-hidden="true" inert className="flex min-w-0 flex-col gap-10">
          <Placeholder />
        </div>
      </Skeleton>
    </div>
  );
}
