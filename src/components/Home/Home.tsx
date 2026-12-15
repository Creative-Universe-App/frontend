"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AIButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import { Container, Grid } from "@/components/Layout";
import Greeting from "./Greeting";
import { getHomeConfig } from "./home.config";
import type { HomeRole } from "./home.types";
import styles from "./Home.module.css";

const AppShowcase = dynamic(() => import("./AppShowcase"), { ssr: false });
const HomeWorkspace = dynamic(() => import("./HomeWorkspace"), { ssr: false });
const showcaseQuery = "(min-width: 1024px)";
const workspacePreviews = [
  { role: "creative", title: "Creative Agent" },
  { role: "user", title: "User" },
  { role: "leader", title: "SPV / Manager" },
  { role: "admin", title: "Admin" },
] as const;
const previewStyle = style({ borderTopWidth: 1, borderStyle: "solid", borderColor: "gray-300" });
const previewTitle = style({ font: "heading-lg" });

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

  return (
    <Container variant="full" className="flex flex-1 flex-col px-4 py-8 md:px-6 lg:pl-32 lg:pr-0 lg:py-10">
      <Grid className={`flex-1 ${styles.grid}`}>
        <div className={`${styles.workspace} col-span-4 min-w-0 md:col-span-8 lg:col-span-5 lg:flex lg:items-center`}>
          <div className="flex min-w-0 flex-col gap-4">
            <Greeting {...config.greeting} />
            <div className="self-start">
              <AIButton size="M" onPress={() => router.push("/crea-ai")}>Crea AI</AIButton>
            </div>
            {role === "admin" ? (
              <div className="grid min-w-0 gap-10">
                {workspacePreviews.map(({ role: previewRole, title }) => (
                  <section key={previewRole} aria-labelledby={`home-workspace-${previewRole}`} className={`grid min-w-0 gap-4 pt-4 ${previewStyle}`}>
                    <h2 id={`home-workspace-${previewRole}`} className={previewTitle}>{title}</h2>
                    <HomeWorkspace role={previewRole} />
                  </section>
                ))}
              </div>
            ) : !isDesktop && <HomeWorkspace role={role} />}
          </div>
        </div>
        <div className="hidden min-w-0 lg:col-span-7 lg:block">
          {isDesktop && (
            <div className={styles.showcase}>
              <AppShowcase role={role} defaultCard={config.defaultCard} />
            </div>
          )}
        </div>
      </Grid>
    </Container>
  );
}
