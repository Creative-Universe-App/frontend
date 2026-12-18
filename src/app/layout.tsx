import type { Metadata } from "next";
import Script from "next/script";
import { accountBootstrapScript } from "@/lib/accountBootstrap";
import "./globals.css";
import { ClientProvider } from "./provider";

export const metadata: Metadata = {
  title: "Creative Universe",
  description: "Frontend application for Creative Universe, currently a functional UI/UX prototype.",
  icons: {
    icon: { url: "/brand/logo.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Script id="account-bootstrap" strategy="beforeInteractive">{accountBootstrapScript}</Script>
        <ClientProvider>{children}</ClientProvider>
      </body>
    </html>
  );
}
