"use client";

import { Avatar } from "@react-spectrum/s2/Avatar";
import { Link } from "@react-spectrum/s2/Link";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { getAccountAvatar, type PrototypeAccount } from "@/providers/prototypeAccount";
import styles from "./Summary.module.css";

export default function Summary({ account, className = "" }: { account: PrototypeAccount; className?: string }) {
  return (
    <aside aria-labelledby="profile-name" className={`${styles.profileSummary} ${className}`.trim()}>
      <div className={styles.profileIdentity}>
        <Avatar src={getAccountAvatar(account.name, account.avatarSrc)} size={102} alt="" />
        <h2 id="profile-name" className={`wrap-anywhere ${styles.profileName}`}>{account.name}</h2>
        <LinkButton href="/account/settings" fillStyle="outline">Edit profil</LinkButton>

      </div>

      <div className={styles.profileDetails}>
        <div className={styles.profileRow}>
          <p className="wrap-anywhere">{account.email ?? "Email belum tersedia"}</p>
          <Link href="/account/settings">Lihat pengaturan profil</Link>
        </div>
        <div className={styles.profileRow}>
          <p>{account.source === "Doran" ? "Kata sandi dikelola oleh Doran" : "Kata sandi akun lokal"}</p>
          <Link href="/account/settings?section=security">Lihat pengaturan keamanan</Link>
        </div>
        <div className={styles.profileRow}>
          <p className="wrap-anywhere">@{account.username}</p>
          <p>{account.roleLabel} · {account.division}</p>
          <p>{account.source === "Doran" ? "Akun Doran" : "Akun lokal"}</p>
        </div>
      </div>
    </aside>
  );
}
