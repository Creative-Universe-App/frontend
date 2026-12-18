import type { Metadata } from "next";
import AccountData from "@/components/Account/AccountData";
import { Profile } from "@/components/Account";
import ProfileSkeleton from "@/components/Account/Profile/ProfileSkeleton";

export const metadata: Metadata = { title: "My Profile | Creative Universe" };

export default function Page() {
  return <AccountData loadingFallback={<ProfileSkeleton />}><Profile /></AccountData>;
}
