"use client";

import { useCallback, useState, useSyncExternalStore, type ReactNode } from "react";
import { Disclosure, DisclosureTitle, DisclosurePanel } from "@react-spectrum/s2/Disclosure";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import styles from "./AttentionDisclosure.module.css";

interface AttentionDisclosureProps {
  headingId: string;
  title: string;
  count: number;
  countLabel: string;
  preferenceKey: string;
  isCollapsible?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (next: boolean) => void;
  children: ReactNode;
}

const preferenceEvent = "creative-universe:attention-disclosure";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(preferenceEvent, listener);
  };
}

function getServerSnapshot() {
  return true;
}

export default function AttentionDisclosure({ headingId, title, count, countLabel, preferenceKey, isCollapsible = true, isExpanded, onExpandedChange: onControlledExpandedChange, children }: AttentionDisclosureProps) {
  const key = `creative-universe:home:attention:${preferenceKey}`;
  const [fallback, setFallback] = useState(true);
  const getSnapshot = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? fallback : stored === "expanded";
    } catch {
      return fallback;
    }
  }, [key, fallback]);
  const storedExpanded = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const expanded = isExpanded ?? storedExpanded;

  function onExpandedChange(next: boolean) {
    if (isExpanded !== undefined) {
      onControlledExpandedChange?.(next);
      return;
    }
    setFallback(next);
    try {
      window.localStorage.setItem(key, next ? "expanded" : "collapsed");
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      // The disclosure remains usable when browser storage is unavailable.
    }
  }

  if (!isCollapsible) {
    return (
      <CompactSection headingId={headingId} title={title}>
        {children}
      </CompactSection>
    );
  }

  return (
    <section aria-labelledby={headingId} className={`min-w-0${headingId === "attention-heading" ? ` ${styles.personal}` : ""}`}>
      <Disclosure
        isQuiet
        size="M"
        density="compact"
        isExpanded={expanded}
        onExpandedChange={onExpandedChange}
        styles={style({ width: "full" })}
      >
        <DisclosureTitle id={headingId} level={2} styles={style({ font: "title", fontWeight: "medium" })}>
          <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
            <span>{title}</span>
            {!expanded && (
              <span className={style({ font: "ui-sm", fontWeight: "normal", color: "gray-700" })}>
                {count} {countLabel}
              </span>
            )}
          </span>
        </DisclosureTitle>
        <DisclosurePanel>{children}</DisclosurePanel>
      </Disclosure>
    </section>
  );
}
