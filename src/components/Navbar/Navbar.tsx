"use client";

import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import BrandLink from "./BrandLink";
import NavbarActions from "./NavbarActions";
import type { NavbarAction } from "./navbar.types";
import styles from "./Navbar.module.css";

interface NavbarProps {
  navigationTrigger?: ReactNode;
  avatarSrc?: string;
  className?: string;
  onAction?: (action: NavbarAction) => void;
  persistent?: boolean;
}

export default function Navbar({
  navigationTrigger,
  avatarSrc,
  className = "",
  onAction,
  persistent,
}: NavbarProps) {
  return (
    <header className={`navbar ${styles.root} sticky top-0 z-40 m-0 h-14 w-full shrink-0 ${className} ${style({ backgroundColor: "layer-2", "--navbar-mobile-background": { type: "backgroundColor", value: "layer-1" } })}`}>
      <nav
        aria-label="Global navigation"
        className="flex h-full w-full items-center justify-between gap-2 px-2"
      >
        {navigationTrigger ? (
          <div className={`${styles.leading} flex shrink-0 items-center gap-2`}>
            {navigationTrigger}
            <BrandLink />
          </div>
        ) : (
          <BrandLink />
        )}

        <NavbarActions avatarSrc={avatarSrc} onAction={onAction} persistent={persistent} />
      </nav>
    </header>
  );
}
