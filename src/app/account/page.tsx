import type { Metadata } from "next";
import AccountData from "@/components/Account/AccountData";
import { Profile } from "@/components/Account";

export const metadata: Metadata = { title: "My Profile | Creative Universe" };

export default function Page() {
  return <AccountData><Profile /></AccountData>;
}
