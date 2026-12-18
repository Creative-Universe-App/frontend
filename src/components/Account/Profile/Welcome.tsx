"use client";

import { LinkButton, Text } from "@react-spectrum/s2/LinkButton";
import { Image } from "@react-spectrum/s2/Image";
import { useIsSkeleton } from "@react-spectrum/s2/Skeleton";
import Settings from "@react-spectrum/s2/icons/Settings";
import InfoCircle from "@react-spectrum/s2/icons/InfoCircle";
import styles from "./Welcome.module.css";

const actions = [
  { href: "/account#account-details", label: "Lihat detail akun", Icon: InfoCircle, variant: "accent" },
  { href: "/account/settings", label: "Buka pengaturan", Icon: Settings, staticColor: "white" },
] as const;

export default function Welcome({ name = "" }: { name?: string }) {
  const isLoading = useIsSkeleton();
  const firstName = name.trim().split(/\s+/)[0];

  return (
    <header className="text-center">
      <div className={styles.hero}>
        {!isLoading && (
          <h1 className={`wrap-anywhere ${styles.welcome}`}>
            {firstName ? `Selamat datang, ${firstName}` : "Selamat datang di Creative Universe"}
          </h1>
        )}
      </div>
      <div className={styles.heroActions}>
        {(["M", "L"] as const).map(size => (
          <div key={size} className={size === "M" ? styles.mediumActions : styles.largeActions}>
            {actions.map(({ label, Icon, ...props }) => {
              const action = (
                <LinkButton {...props} size={size} UNSAFE_className={isLoading ? "invisible" : undefined}>
                  <Icon />
                  <Text>{label}</Text>
                </LinkButton>
              );

              return isLoading ? (
                <div key={props.href} className={styles.loadingAction}>
                  {action}
                  <Image alt="" UNSAFE_className={styles.actionPlaceholder} />
                </div>
              ) : <div key={props.href} className="contents">{action}</div>;
            })}
          </div>
        ))}
      </div>
    </header>
  );
}
