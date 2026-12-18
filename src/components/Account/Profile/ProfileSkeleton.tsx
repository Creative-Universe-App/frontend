"use client";

import { Avatar } from "@react-spectrum/s2/Avatar";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";
import Overview from "./Overview";
import Welcome from "./Welcome";
import styles from "./Profile.module.css";
import summary from "./Summary.module.css";

export default function ProfileSkeleton() {
  return (
    <div lang="id" role="status" aria-label="Memuat profil" className={`w-full flex-1 ${styles.overview}`}>
      <Skeleton isLoading>
        <div aria-hidden="true" inert>
          <Welcome />
          <div className={styles.overviewGrid}>
            <div className={`${summary.profileSummary} ${styles.profileSummary}`}>
              <div className={summary.profileIdentity}>
                <Avatar size={102} />
                <div className={summary.profileName}>&nbsp;</div>
                <div className={styles.loadingEditAction}><Text>Edit profil</Text></div>
              </div>
              <div className={summary.profileDetails}>
                {["Pengaturan profil", "Pengaturan keamanan", "Informasi akun"].map(label => (
                  <div key={label} className={`${summary.profileRow} flex flex-col items-start`}>
                    <Text>Detail akun</Text>
                    <Text>{label}</Text>
                    {label === "Informasi akun" && <Text>Sumber akun</Text>}
                  </div>
                ))}
              </div>
            </div>
            <div className={`min-w-0 ${styles.workspace}`}>
              <Overview />
            </div>
          </div>
        </div>
      </Skeleton>
    </div>
  );
}
