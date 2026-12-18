"use client";

import { usePathname } from "next/navigation";
import { Profile, SettingsFrame } from "@/components/Account";
import AccountData from "@/components/Account/AccountData";
import ProfileSkeleton from "@/components/Account/Profile/ProfileSkeleton";

// Both entry pages render the same views so history navigation needs no new page payload.
export default function AccountView() {
  const pathname = usePathname();
  if (pathname === "/account/settings") return <SettingsFrame />;
  return <AccountData loadingFallback={<ProfileSkeleton />}><Profile /></AccountData>;
}
