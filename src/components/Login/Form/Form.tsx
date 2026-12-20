"use client";

import { useSyncExternalStore } from "react";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel, FormHeader, SubmitButton, useAuthViewport } from "@/components/Auth";
import UsernameStep from "./UsernameStep";
import PasswordStep from "./PasswordStep";
import LoginSupport from "./LoginSupport";
import { useLoginForm } from "./useLoginForm";

const subscribeToHydration = () => () => {};

export default function Form({ preview = false }: { preview?: boolean }) {
  const isHydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const { fieldSize } = useAuthViewport();
  const {
    username,
    password,
    visible,
    usernameError,
    passwordError,
    notice,
    pending,
    updateUsername,
    updatePassword,
    setVisible,
    submit
  } = useLoginForm(preview);

  return (
    <Panel labelledBy="login-heading" wrapped>
      <FormHeader headingId="login-heading" title="Sign in" description="Use your PastiSukses account." spacing="compact" />

      <form method="post" noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
        <UsernameStep username={username} error={usernameError} size={fieldSize} onUsernameChange={updateUsername} />
        <PasswordStep password={password} visible={visible} pending={pending} error={passwordError} size={fieldSize} onPasswordChange={updatePassword} onVisibilityChange={setVisible} />

        <div className="mt-2 lg:hidden">
          <SubmitButton size="L" pending={pending} isDisabled={!isHydrated} styles={style({ width: "full" })}>
            Sign in
          </SubmitButton>
        </div>
        <div className="mt-2 hidden justify-end lg:flex">
          <SubmitButton size="M" pending={pending} isDisabled={!isHydrated}>
            Sign in
          </SubmitButton>
        </div>

        {notice &&
          <p
            role="status"
            className={style({ font: "detail-sm", color: "gray-700" })}
          >
            {notice}
          </p>
        }
      </form>

      <div className="mt-6 flex flex-col gap-6">
        <Divider size="S" />
        <p className={`text-center ${style({ font: "ui-sm", color: "gray-700" })}`}>
          Having trouble?{" "}<LoginSupport />
        </p>
      </div>
    </Panel>
  );
}
