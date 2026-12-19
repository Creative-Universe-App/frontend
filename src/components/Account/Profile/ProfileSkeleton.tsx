"use client";

import Overview from "./Overview";
import Summary from "./Summary";
import Welcome from "./Welcome";
import styles from "./Profile.module.css";

export default function ProfileSkeleton() {
  return (
    <div lang="id" className={`w-full flex-1 ${styles.overview}`}>
      <span role="status" className="sr-only">Memuat profil</span>
      <Welcome />
      <div className={styles.overviewGrid}>
        <Summary className={styles.profileSummary} />
        <div className={`min-w-0 ${styles.workspace}`}>
          <Overview />
        </div>
      </div>
    </div>
  );
}
