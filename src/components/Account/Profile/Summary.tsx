"use client";

import { Avatar } from "@react-spectrum/s2/Avatar";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";
import { Link } from "@react-spectrum/s2/Link";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { getAccountAvatar, type PrototypeAccount } from "@/providers/prototypeAccount";
import styles from "./Summary.module.css";

export default function Summary({ account, className = "" }: { account?: PrototypeAccount; className?: string }) {
  const valuePlaceholder = <Skeleton isLoading><Text aria-hidden="true">Detail akun</Text></Skeleton>;

  return (
    <aside aria-labelledby={account ? "profile-name" : undefined} aria-label={account ? undefined : "Profil akun"} className={`${styles.profileSummary} ${className}`.trim()}>
      <div className={styles.profileIdentity}>
        <Skeleton isLoading={!account}>
          <Avatar src={account ? getAccountAvatar(account.name, account.avatarSrc) : undefined} size={102} alt="" />
        </Skeleton>
        <h2 id="profile-name" className={`wrap-anywhere ${styles.profileName}`}>{account ? account.name : valuePlaceholder}</h2>
        <LinkButton href="/account/settings" fillStyle="outline">Edit profil</LinkButton>

      </div>

      <div className={styles.profileDetails}>
        <div className={styles.profileRow}>
          <p className="wrap-anywhere">{account ? account.email ?? "Email belum tersedia" : valuePlaceholder}</p>
          <Link href="/account/settings">Lihat pengaturan profil</Link>
        </div>
        <div className={styles.profileRow}>
          <p>{account ? (account.source === "Doran" ? "Kata sandi dikelola oleh Doran" : "Kata sandi akun lokal") : valuePlaceholder}</p>
          <Link href="/account/settings?section=security">Lihat pengaturan keamanan</Link>
        </div>
        <div className={styles.profileRow}>
          <p className="wrap-anywhere">{account ? `@${account.username}` : valuePlaceholder}</p>
          <p>{account ? `${account.roleLabel} · ${account.division}` : valuePlaceholder}</p>
          <p>{account ? (account.source === "Doran" ? "Akun Doran" : "Akun lokal") : valuePlaceholder}</p>
        </div>
      </div>
    </aside>
  );
}
