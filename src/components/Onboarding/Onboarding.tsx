import { AuthContent } from "@/components/Auth";
import Form from "./Form";

export default function Onboarding() {
  return (
    <AuthContent fitViewport>
      <div className="flex h-full w-full items-center justify-center"><Form /></div>
    </AuthContent>
  );
}
