"use client";

import AppGrid from "./AppGrid";

import { ResponsiveDrawer } from "@/components/MobileDrawer";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import styles from "./AppLauncher.module.css";
import LauncherFooter from "./LauncherFooter";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";

interface AppLauncherProps {
  onPress?: () => void;
}

export default function AppLauncher({ onPress }: AppLauncherProps) {
  return (
    <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label="Apps launcher">
          <AppsAll />
        </ActionButton>
        <Tooltip>Apps</Tooltip>
      </TooltipTrigger>
      <ResponsiveDrawer
        label="Apps launcher"
        title="Web Apps"
        headerBehavior="scroll"
        footer={<LauncherFooter />}
        footerBehavior="scroll"
        hideDesktopFooter
        overlayClassName="app-overlay"
        modalClassName="app-drawer"
        dialogClassName={`app-content ${styles.content}`}
        variant="content"
      >
        <AppGrid />
      </ResponsiveDrawer>
    </DialogTrigger>
  );
}
