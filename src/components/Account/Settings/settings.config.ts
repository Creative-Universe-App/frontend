import User from "@react-spectrum/s2/icons/User";
import Lock from "@react-spectrum/s2/icons/Lock";
import SettingsIcon from "@react-spectrum/s2/icons/Settings";
import Profile from "./Profile";
import Security from "./Security";
import Preferences from "./Preferences";

export const settingsSections = [
  { id: "profile", label: "Profile", Icon: User, Component: Profile, resetOnRoleChange: true },
  { id: "security", label: "Security", Icon: Lock, Component: Security, resetOnRoleChange: true },
  { id: "preferences", label: "Preferences", Icon: SettingsIcon, Component: Preferences, resetOnRoleChange: false },
] as const;

export type SettingsSectionId = (typeof settingsSections)[number]["id"];

export function getSettingsSection(id: string | null) {
  return settingsSections.find(section => section.id === id) ?? settingsSections[0];
}

export function getSettingsSectionHref(id: SettingsSectionId) {
  return `/account/settings?section=${id}`;
}
