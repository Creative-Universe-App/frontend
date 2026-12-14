"use client";

import InformationDialog from "./InformationDialog";
import { information, englishInformation } from "./information.data";
import { Button } from "react-aria-components";
import { style, focusRing } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";

const themeStyle = style<{ isFocusVisible: boolean }>({ ...focusRing(), font: "ui-xs", color: "gray-700", textDecoration: { default: "none", ":hover": "underline" } });

export default function Footer({ locale = "id" }: { locale?: "id" | "en" }) {
  const { isDarkMode, setDarkMode } = useTheme();
  return (
    <footer className="w-full shrink-0 px-4 pt-2 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-0">
        {(locale === "en" ? englishInformation : information).map(item => <InformationDialog key={item.title} {...item} closeLabel={locale === "en" ? "Close" : "Tutup"} />)}
        <Button type="button" onPress={() => setDarkMode(!isDarkMode)} className={state => `min-h-6 cursor-pointer bg-transparent px-1.5 ${themeStyle(state)}`}>
          {isDarkMode ? (locale === "en" ? "Light theme" : "Tema terang") : (locale === "en" ? "Dark theme" : "Tema gelap")}
        </Button>
      </div>
    </footer>
  );
}
