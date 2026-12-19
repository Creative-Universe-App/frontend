"use client";

import { LinkButton, Text } from "@react-spectrum/s2/LinkButton";
import Settings from "@react-spectrum/s2/icons/Settings";
import InfoCircle from "@react-spectrum/s2/icons/InfoCircle";
import styles from "./Welcome.module.css";

const actions = [
  { href: "/account#account-details", label: "Lihat detail akun", Icon: InfoCircle, variant: "accent" },
  { href: "/account/settings", label: "Buka pengaturan", Icon: Settings, staticColor: "white" },
] as const;

export default function Welcome({ name = "" }: { name?: string }) {
  const firstName = name.trim().split(/\s+/)[0];

  return (
    <header className="text-center">
      <div className={styles.hero}>
        <h1 className={`wrap-anywhere ${styles.welcome}`}>
          {firstName ? `Selamat datang, ${firstName}` : "Selamat datang di Creative Universe"}
        </h1>
      </div>
      <div className={styles.heroActions}>
        {(["M", "L"] as const).map(size => (
          <div key={size} className={size === "M" ? styles.mediumActions : styles.largeActions}>
            {actions.map(({ label, Icon, ...props }) => (
              <LinkButton key={props.href} {...props} size={size}>
                <Icon />
                <Text>{label}</Text>
              </LinkButton>
            ))}
          </div>
        ))}
      </div>
    </header>
  );
}
