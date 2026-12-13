import { Suspense } from "react";
import { MessagesFrame } from "@/components/Messages";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <MessagesFrame />
    </Suspense>
  );
}
