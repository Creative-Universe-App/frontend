import { useRouter } from "next/navigation";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Button } from "@react-spectrum/s2/Button";
import { DialogTrigger } from "@react-spectrum/s2/Dialog";
import DeviceAll from "@react-spectrum/s2/icons/DeviceAll";
import DeviceDesktop from "@react-spectrum/s2/icons/DeviceDesktop";
import DeviceLaptop from "@react-spectrum/s2/icons/DeviceLaptop";
import DevicePhone from "@react-spectrum/s2/icons/DevicePhone";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { InformationTable } from "@/components/InformationTable";
import { InformationList } from "@/components/InformationList";
import { SettingsSection } from "@/components/SettingsSection";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import type { DeviceSession } from "@/providers/prototypeAccount";
import PasswordEditor from "./PasswordEditor";
import { mutedText } from "../account.styles";
import css from "./Security.module.css";

const layout = "flex flex-col gap-10";
const emptyState = `mt-4 ${mutedText}`;

const dateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});
const sessionDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "Asia/Jakarta" });

const loginHistory = [
  { at: "2026-12-10T02:10:00Z", device: "MacBook Pro", success: true },
  { at: "2026-12-09T12:15:00Z", device: "iPhone", success: true },
  { at: "2026-12-08T04:05:00Z", device: null, success: false },
];

function DateStamp({ value }: { value: string }) {
  return <time dateTime={value}>{dateTime.format(new Date(value))} WIB</time>;
}

function DeviceLabel({ name, detail, kind }: { name: string | null; detail?: string; kind?: DeviceSession["kind"] }) {
  const Icon = !name ? DeviceAll : kind === "mobile" || /iphone|android|phone/i.test(name) ? DevicePhone : /macbook|laptop|notebook/i.test(name) ? DeviceLaptop : DeviceDesktop;
  return <span className={css.deviceLabel}><Icon aria-hidden="true" /><span>{detail ? `${detail}, ${name}` : name ?? "Unknown device"}</span></span>;
}

function DeviceAction({ device, onEnd }: { device: DeviceSession; onEnd: () => void }) {
  return device.current ? <span className={css.currentSession}>Current session</span> : (
        <div className={css.actionButton}>
        <DialogTrigger>
          <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} aria-label={`End session ${device.device}`}>End session</Button>
          <AlertDialog title="End device session?" variant="destructive" cancelLabel="Cancel" primaryActionLabel="End session" autoFocusButton="cancel" onPrimaryAction={onEnd}>
            You will need to sign in again to access the portal on {device.device}.
          </AlertDialog>
        </DialogTrigger>
        </div>
  );
}

export default function Security() {
  const { account, updateAccount, changePassword } = usePrototypeAccount();
  const router = useRouter();

  return (
    <div className={layout}>
      <SettingsSection title="Password" description={account.source === "Doran" ? "Change your password through Doran." : "Manage the password for your local Admin account."}>
        <div className={css.tableContainer}>
          <InformationList label="Password" items={[{
            id: "password",
            label: "Current password",
            value: <span aria-label="Password hidden">••••••••••••</span>,
            action: <div className={css.actionButton}>{account.source === "Lokal" ? <PasswordEditor onChange={changePassword} /> : <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} isDisabled>Change</Button>}</div>,
          }]} />
        </div>
      </SettingsSection>

      <SettingsSection title="Active sessions" description="The devices and browsers signed in to your account are listed below. End any session you do not recognize." action={account.devices.length > 0 ? (
            <DialogTrigger>
              <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton}>End all sessions</Button>
              <AlertDialog title="Sign out of all devices?" variant="destructive" cancelLabel="Cancel" primaryActionLabel="Sign out" autoFocusButton="cancel"
                onPrimaryAction={() => {
                  updateAccount({ devices: [] });
                  router.replace("/login");
                }}>
                All Creative Universe sessions will end, including this device.
              </AlertDialog>
            </DialogTrigger>
          ) : undefined}>
        {account.devices.length ? (
            <div>
              <InformationTable label="Active sessions" showGroupLabels={false} groups={[
                { label: "Item", columns: [{ id: "device", label: "Device" }] },
                { label: "Details", columns: [{ id: "date", label: "Date" }, { id: "location", label: "Location" }] },
                { label: "Action", columns: [{ id: "action", label: "Action", isAction: true }] },
              ]} rows={account.devices.map(device => ({ id: device.id, cells: {
                device: <DeviceLabel name={device.device} detail={device.browser} kind={device.kind} />,
                date: <time dateTime={device.activeAt}>{sessionDate.format(new Date(device.activeAt))}</time>,
                location: "Not available",
                action: <DeviceAction device={device} onEnd={() => {
                  updateAccount({ devices: account.devices.filter(item => item.id !== device.id) });
                  ToastQueue.positive("Device session ended.");
                }} />,
              } }))} />
            </div>
        ) : <p className={emptyState}>No active device sessions.</p>}
      </SettingsSection>

      <SettingsSection title="Sign-in history" description="Your account activity over the last 90 days.">
        <InformationTable label="Sign-in history" columns={[
          { id: "device", label: "Device" }, { id: "date", label: "Date" }, { id: "status", label: "Status" },
        ]} rows={loginHistory.map(event => ({ id: event.at, cells: {
          device: <DeviceLabel name={event.device} />, date: <DateStamp value={event.at} />,
          status: <span className={css.currentSession}>{event.success ? "Successful" : "Failed"}</span>,
        } }))} />
      </SettingsSection>
    </div>
  );
}
