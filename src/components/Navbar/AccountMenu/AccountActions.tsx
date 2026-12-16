import { Menu, MenuItem, MenuSection, Text } from "@react-spectrum/s2/Menu";
import User from "@react-spectrum/s2/icons/User";
import Settings from "@react-spectrum/s2/icons/Settings";
import type { AccountAction } from "./account.types";
import { Divider } from "@react-spectrum/s2/Divider";
import ThemeSwitch from "./ThemeSwitch";
import AccountActionItem from "./AccountActionItem";
import styles from "./AccountActions.module.css";

type AccountActionsProps =
  | { variant?: "desktop"; onAction?: (key: AccountAction) => void }
  | {
      variant: "mobile";
      onAction: (key: AccountAction) => void;
      isDarkMode: boolean;
      onDarkModeChange: (value: boolean) => void;
    };

const actions = [
  { key: "profile", label: "My profile" },
  { key: "settings", label: "Settings" },
  { key: "help", label: "Help & support" },
] as const satisfies readonly { key: AccountAction; label: string }[];

export default function AccountActions(props: AccountActionsProps) {
  if (props.variant === "mobile") {
    const { isDarkMode, onDarkModeChange, onAction } = props;
    return (
      <>
        <div className={`account-main ${styles.main}`}>
          <ul role="list" aria-label="Account actions" className={`account-actions ${styles.actions}`}>
            <li>
              <ThemeSwitch variant="mobile" isDarkMode={isDarkMode} onDarkModeChange={onDarkModeChange} />
            </li>
            {actions.map(({ key, label }) => (
              <li key={key}>
                <AccountActionItem
                  variant="action"
                  action={key}
                  label={label}
                  onAction={onAction}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={`account-divider ${styles.divider}`}>
          <Divider size="S" />
        </div>

        <div className={`sign-out ${styles.signOut}`}>
          <AccountActionItem variant="action" action="sign-out" label="Sign out" onAction={onAction} />
        </div>
      </>
    );
  }

  const { onAction } = props;
  return (
    // Spectrum exposes a generic Key; this menu owns all of its typed item IDs.
    <Menu aria-label="Account" onAction={(key) => onAction?.(String(key) as AccountAction)}>
      <MenuSection aria-label="Account preferences">
        <MenuItem id={"profile" satisfies AccountAction} textValue="My profile">
          <User />
          <Text slot="label">My profile</Text>
        </MenuItem>

        <MenuItem id={"settings" satisfies AccountAction} textValue="Settings">
          <Settings />
          <Text slot="label">Settings</Text>
        </MenuItem>
      </MenuSection>

      <MenuSection aria-label="Other actions">
        <MenuItem id={"help" satisfies AccountAction}>Help &amp; support</MenuItem>

        <MenuItem id={"sign-out" satisfies AccountAction}>Sign out</MenuItem>
      </MenuSection>
    </Menu>
  );
}
