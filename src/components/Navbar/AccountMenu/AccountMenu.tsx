"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { signOutOfPortal } from "@/lib/portalSession";

import { navigateWithinAccount } from "@/components/Account/accountNavigation";
import { usePortalProfile } from "@/components/Account/AccountData";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import MobileDrawer from "@/components/MobileDrawer";
import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import { useTheme } from "@/providers/ThemeProvider";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { MenuTrigger } from "@react-spectrum/s2/Menu";
import { ToastQueue } from "@react-spectrum/s2/Toast";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Skeleton } from "@react-spectrum/s2/Skeleton";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import AccountIdentity from "./AccountIdentity";
import ThemeSwitch from "./ThemeSwitch";
import AccountActions from "./AccountActions";
import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

const AccountContent = dynamic(() => import("./AccountContent"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading account…</div>,
});

interface AccountMenuProps {
  name?: string;
  persistent?: boolean;
  email?: string;
  avatarSrc?: string;
  onPress?: () => void;
  onAccountAction?: (key: AccountAction) => void;
  isDarkMode?: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function AccountMenu({
  name: nameOverride,
  persistent = false,
  email: emailOverride,
  avatarSrc: avatarOverride,
  onPress,
  onAccountAction,
  isDarkMode,
  onDarkModeChange,
}: AccountMenuProps) {
  const isMobile = useMobileViewport();
  const theme = useTheme();
  const router = useRouter();
  const signingOut = useRef(false);
  const { account } = usePrototypeAccount();
  const shared = usePortalProfile();
  const profile = persistent ? shared?.profile : undefined;
  const name = nameOverride ?? profile?.name ?? profile?.username ?? account.name;
  const email = emailOverride ?? profile?.email ?? profile?.username ?? account.email ?? account.username;
  const avatarSrc = avatarOverride ?? getAccountAvatar(name, profile ? shared?.avatarSrc ?? null : account.avatarSrc);
  const showAvatarSkeleton = persistent && avatarOverride === undefined && !profile;
  const { role } = usePrototypeRole();

  async function signOut() {
    if (signingOut.current) return;
    signingOut.current = true;
    try {
      await signOutOfPortal();
      window.location.replace("/login");
    } catch {
      signingOut.current = false;
      ToastQueue.negative("Could not sign out. Try again.", { timeout: 5000 });
    }
  }

  function handleAccountAction(key: AccountAction) {
    if (onAccountAction) {
      onAccountAction(key);
      return;
    }
    if (key === "profile" || key === "settings" || key === "help") {
      const href = key === "profile" ? "/account" : key === "settings" ? "/account/settings" : "/support";
      if (!navigateWithinAccount(href)) router.push(href);
      return;
    }
    void signOut();
  }

  const trigger = (
    <ActionButton size="M" isQuiet aria-label="Account">
      <Skeleton isLoading={showAvatarSkeleton}>
        <Avatar
          src={showAvatarSkeleton ? undefined : avatarSrc}
          alt=""
          size={32}
          UNSAFE_className="navbar-avatar"
        />
      </Skeleton>
    </ActionButton>
  );

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        {trigger}
        <MobileDrawer
          label="Account"
          overlayClassName="account-overlay"
          modalClassName="account-drawer"
          dialogClassName={`account-content ${styles.content}`}
        >
          {({ close }) => (
            <AccountContent
              name={name}
              email={email}
              division={profile ? profile.department_name ?? profile.department_code ?? "—" : role === "user" && account.division !== "Marketing"
                ? `${account.division} Division · User`
                : getPrototypeIdentity(role ?? "creative").division}
              avatarSrc={avatarSrc}
              isDarkMode={isDarkMode ?? theme.isDarkMode}
              onDarkModeChange={onDarkModeChange ?? theme.setDarkMode}
              onAction={key => { close(); handleAccountAction(key); }}
            />
          )}
        </MobileDrawer>
      </DialogTrigger>
    );
  }

  return (
    <MenuTrigger
      align="end"
      direction="bottom"
      onOpenChange={(isOpen) => {
        if (isOpen) onPress?.();
      }}
    >
      {trigger}

      {/* Account Popover */}

      <Popover>
        <div
          className={style({
            paddingTop: 4,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          })}
        >
          <AccountIdentity name={name} email={email} avatarSrc={avatarSrc}>
            <ThemeSwitch
              isDarkMode={isDarkMode ?? theme.isDarkMode}
              onDarkModeChange={onDarkModeChange ?? theme.setDarkMode}
            />
          </AccountIdentity>

          <AccountActions onAction={handleAccountAction} />
        </div>
      </Popover>
    </MenuTrigger>
  );
}
