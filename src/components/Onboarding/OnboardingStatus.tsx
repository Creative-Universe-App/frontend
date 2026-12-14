import { AuthContent } from "@/components/Auth";
import Status from "./Status";

export default function OnboardingStatus() {
  return (
    <AuthContent fitViewport>
      <div className="flex h-full w-full items-center justify-center"><Status /></div>
    </AuthContent>
  );
}
