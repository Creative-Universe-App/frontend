"use client";

import { LinkButton, Text } from "@react-spectrum/s2/LinkButton";
import Settings from "@react-spectrum/s2/icons/Settings";
import InfoCircle from "@react-spectrum/s2/icons/InfoCircle";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import styles from "./Welcome.module.css";

export default function Welcome({ name }: { name: string }) {
  const actionSize = useMobileViewport() ? "M" : "L";
  const firstName = name.trim().split(/\s+/)[0];

  return (
    <header className="text-center">
      <div className={styles.hero}>
        <h1 className={`wrap-anywhere ${styles.welcome}`}>
          {firstName ? `Selamat datang, ${firstName}` : "Selamat datang di Creative Universe"}
        </h1>
      </div>
      <div className={styles.heroActions}>
        <LinkButton href="/account#account-details" variant="accent" size={actionSize}>
          <InfoCircle />
          <Text>Lihat detail akun</Text>
        </LinkButton>
        <LinkButton href="/account/settings" staticColor="white" size={actionSize}>
          <Settings />
          <Text>Buka pengaturan</Text>
        </LinkButton>
      </div>
    </header>
  );
}
