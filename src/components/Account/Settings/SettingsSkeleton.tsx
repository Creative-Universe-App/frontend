import { Avatar } from "@react-spectrum/s2/Avatar";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import DevicePhone from "@react-spectrum/s2/icons/DevicePhone";
import { InformationList, InformationListRow } from "@/components/InformationList";
import { InformationTable } from "@/components/InformationTable";
import SettingsSection from "./SettingsSection";
import type { SettingsSectionId } from "./settings.config";
import security from "./Security.module.css";
import css from "./SettingsSkeleton.module.css";

const lineFill = style({ backgroundColor: "gray-100" });
const buttonFill = style({ backgroundColor: "gray-200" });

function LoadingAction({ wide = false }: { wide?: boolean }) {
  return (
    <div className={css.action}>
      <span className={`${wide ? css.wideButton : css.button} ${buttonFill}`} />
    </div>
  );
}

function LoadingLine({ size = "value" }: { size?: "value" | "short" | "description" }) {
  return <span className={`${css.line} ${css[size]} ${lineFill}`} />;
}

function LoadingDescription({ twoLines = false }: { twoLines?: boolean }) {
  return <><LoadingLine size="description" />{twoLines && <><br /><LoadingLine /></>}</>;
}

function LoadingRow({ label }: { label: string }) {
  return <InformationListRow label={label} value={<LoadingLine />} action={<LoadingAction />} />;
}

function ProfilePlaceholder() {
  return (
    <>
      <SettingsSection title="Profile information" description={<LoadingDescription twoLines />}>
        <div className={css.list}>
          <InformationList label="Profile information">
            <InformationListRow label="Profile photo" value={<Avatar size={64} />} action={<LoadingAction />} />
            <LoadingRow label="Username" />
            <LoadingRow label="Email" />
            <LoadingRow label="WhatsApp" />
            <LoadingRow label="Full name" />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Division" description={<LoadingDescription />}>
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
      <SettingsSection title="Password" description={<LoadingDescription />}>
        <div className={css.list}>
          <InformationList label="Password">
            <LoadingRow label="Current password" />
          </InformationList>
        </div>
      </SettingsSection>
      <SettingsSection title="Active sessions" description={<LoadingDescription twoLines />} action={<LoadingAction wide />}>
        <InformationTable label="Active sessions" columns={[
          { id: "device", label: "Device" }, { id: "date", label: "Date" },
          { id: "location", label: "Location" }, { id: "action", label: "Action", isAction: true },
        ]} rows={[{ id: "current", cells: {
          device: <span className={security.deviceLabel}><DevicePhone aria-hidden="true" /><LoadingLine /></span>,
          date: <LoadingLine size="short" />,
          location: <LoadingLine size="short" />, action: <LoadingLine />,
        } }]} />
      </SettingsSection>
      <SettingsSection title="Sign-in history" description={<LoadingDescription />}>
        <InformationTable label="Sign-in history" columns={[
          { id: "date", label: "Date" }, { id: "status", label: "Status" },
        ]} rows={[{ id: "recent", cells: { date: <LoadingLine />, status: <LoadingLine size="short" /> } }]} />
      </SettingsSection>
    </>
  );
}

function PreferencesPlaceholder() {
  return (
    <SettingsSection title="Portal appearance" description={<LoadingDescription />}>
      <div className={css.list}>
        <InformationList label="Portal appearance">
          <LoadingRow label="Theme" />
          <LoadingRow label="Language" />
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
