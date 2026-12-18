

import { Link } from "@react-spectrum/s2/Link";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { Image } from "@react-spectrum/s2/Image";
import { useIsSkeleton } from "@react-spectrum/s2/Skeleton";
import Bell from "@react-spectrum/s2/icons/Bell";
import Chat from "@react-spectrum/s2/icons/Chat";
import MagicWand from "@react-spectrum/s2/icons/MagicWand";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { PrototypeAccount } from "@/providers/prototypeAccount";
import Details from "./Details";
import styles from "./Overview.module.css";

const panel = style({ backgroundColor: "layer-2", borderRadius: "lg", padding: 24 });
const placeholderGrid = style({ position: "absolute", inset: 24, pointerEvents: "none" });

const sectionHeading = style({ font: "heading-sm", color: "neutral" });
const columns = style({ gap: 32 });
const sectionLayout = style({ display: "grid", alignContent: "start", gap: 12 });
const appList = style({ display: "grid", gap: 12 });
const appRow = style({ display: "flex", alignItems: "center", gap: 8 });
const appIcon = iconStyle({ size: "L", color: "neutral" });

const appLinks = [
  { label: "Crea AI", href: "/crea-ai", Icon: MagicWand },
  { label: "Pesan", href: "/messages", Icon: Chat },
  { label: "Notifikasi", href: "/notifications", Icon: Bell },
];

export default function Overview({ account }: { account?: PrototypeAccount }) {
  const isLoading = useIsSkeleton();
  const accountStatus = "Aktif";

  return (
    <section id="account-details" tabIndex={-1} aria-labelledby="account-overview-title" className={`${styles.overview} ${panel}`}>
      <h2 id="account-overview-title" className="sr-only">Ringkasan akun</h2>

      {isLoading && (
        <div aria-hidden="true" className={`${styles.columns} ${columns} ${placeholderGrid} ${styles.placeholderGrid}`}>
          {["Kontak", "Akses aplikasi", "Status dan keanggotaan"].map(category => (
            <div key={category} className={sectionLayout}>
              <Image alt="" UNSAFE_className={styles.placeholderHeading} />
              <Image alt="" UNSAFE_className={styles.placeholderLine} />
              <Image alt="" UNSAFE_className={styles.placeholderLine} />
              <Image alt="" UNSAFE_className={styles.placeholderLine} />
            </div>
          ))}
        </div>
      )}
      <div
        className={`${styles.columns} ${columns}${isLoading ? " opacity-0" : ""}`}
        aria-hidden={isLoading || undefined}
        inert={isLoading || undefined}
      >

        <section className={sectionLayout} aria-labelledby="account-contact-title">
          <h3 id="account-contact-title" className={sectionHeading}>Kontak</h3>
          <Details columns="one" items={[["Email", account?.email ?? null], ["WhatsApp", account?.whatsapp ?? null]]} />
        </section>
        <section aria-labelledby="account-apps-title" className={sectionLayout}>
          <h3 id="account-apps-title" className={sectionHeading}>Akses aplikasi</h3>
          <ul role="list" className={`${styles.appList} ${appList}`}>
            {appLinks.map(({ label, href, Icon }) => (
              <li key={href} className={appRow}>
                <Icon aria-hidden="true" styles={appIcon} />
                <Link href={href} variant="secondary" isQuiet isStandalone>{label}</Link>
              </li>
            ))}
          </ul>
          <div><LinkButton href="/" variant="secondary" fillStyle="outline" size="M">Buka Beranda</LinkButton></div>
        </section>
        <section className={sectionLayout} aria-labelledby="account-access-title">
          <h3 id="account-access-title" className={sectionHeading}>Status dan keanggotaan</h3>
          <Details columns="one" items={[
            ["Divisi", account?.division ?? "Divisi"],
            ["Peran", account?.roleLabel ?? "Anggota"],
            ["Status akun", accountStatus],

          ]} />
        </section>
      </div>
    </section>
  );
}
