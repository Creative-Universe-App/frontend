import type { ReactNode } from "react";
import Artwork from "./Artwork";
import Footer from "./Footer";
import styles from "./AuthContent.module.css";

export default function AuthContent({ children, fitViewport = false }: { children: ReactNode; fitViewport?: boolean }) {
  return (
    <div lang={fitViewport ? "en" : "id"} className={`flex flex-1 flex-col ${fitViewport ? styles.fitViewport : ""}`}>
      <main className="flex flex-1 items-center justify-center px-6 py-8 xl:px-8">
        <div className="mx-auto grid w-full max-w-[1440px] items-center justify-items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
          <div className="hidden w-full min-w-0 lg:block" data-artwork-area>
            <Artwork />
          </div>
          {children}
        </div>
      </main>
      <Footer locale={fitViewport ? "en" : "id"} />
    </div>
  );
}
