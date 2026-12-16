"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AIButton } from "@react-spectrum/ai";

import { Container } from "@/components/Layout";
import DashboardAccess from "./DashboardAccess";
import Greeting from "./Greeting";
import { getHomeConfig } from "./home.config";
import type { HomeRole } from "./home.types";
import { workspaceByRole } from "./workspace.data";
import type { WorkspaceConfig } from "./workspace.types";
import styles from "./Home.module.css";

const AppShowcase = dynamic(() => import("./AppShowcase"), { ssr: false });
const HomeWorkspace = dynamic(() => import("./HomeWorkspace"), { ssr: false });
const showcaseQuery = "(min-width: 1024px)";

function subscribeShowcase(listener: () => void) {
  const media = window.matchMedia(showcaseQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getShowcaseSnapshot() {
  return window.matchMedia(showcaseQuery).matches;
}

function getServerShowcaseSnapshot() {
  return false;
}

export default function Home({ role = "creative" }: { role?: HomeRole } = {}) {
  const router = useRouter();
  const isDesktop = useSyncExternalStore(subscribeShowcase, getShowcaseSnapshot, getServerShowcaseSnapshot);
  const config = getHomeConfig(role);
  const { dashboardHref }: WorkspaceConfig = workspaceByRole[role];

  return (
    <Container variant="full" className="flex flex-1 flex-col px-4 py-8 md:px-6 lg:pl-32 lg:pr-0 lg:py-10">
      <div className={`flex-1 ${styles.layout}`}>
        <div className={`${styles.workspace} min-w-0 lg:flex lg:items-center`}>
          <div className="flex w-full min-w-0 flex-col gap-8">
            <div className="flex min-w-0 flex-col gap-4">
              <Greeting {...config.greeting} />
              <div className="flex flex-wrap items-center gap-2 self-start">
                <AIButton size="M" onPress={() => router.push("/crea-ai")}>Crea AI</AIButton>
                {dashboardHref && <DashboardAccess href={dashboardHref} />}
              </div>
            </div>
            <HomeWorkspace role={role} />
          </div>
        </div>
        {isDesktop && (
          <div className="hidden min-w-0 lg:block">
            <div className={styles.showcase}>
              <AppShowcase role={role} defaultCard={config.defaultCard} />
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
