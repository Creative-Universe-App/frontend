import type { Metadata } from "next";
import { accountBootstrapScript } from "@/lib/accountBootstrap";
import AccountView from "./AccountView";

export const metadata: Metadata = { title: "My Profile | Creative Universe" };

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: accountBootstrapScript }} />
      <AccountView />
    </>
  );
}
