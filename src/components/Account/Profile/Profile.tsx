"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import Welcome from "./Welcome";
import Summary from "./Summary";
import Overview from "./Overview";
import styles from "./Profile.module.css";

export default function Profile() {
  const { account } = usePrototypeAccount();

  return (
    <div lang="id" className={`w-full flex-1 ${styles.overview}`}>
      <Welcome name={account.name} />

      <div className={styles.overviewGrid}>
        <Summary account={account} className={styles.profileSummary} />

        <div className={`min-w-0 ${styles.workspace}`}>
          <Overview account={account} />
        </div>
      </div>
    </div>
  );
}
