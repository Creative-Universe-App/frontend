"use client";

import { Button } from "@react-spectrum/s2/Button";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel, FormHeader, useAuthViewport } from "@/components/Auth";
import UsernameStep from "./UsernameStep";
import PasswordStep from "./PasswordStep";
import LoginSupport from "./LoginSupport";
import { useLoginForm } from "./useLoginForm";

export default function Form() {
  const { isDesktop, fieldSize, buttonSize } = useAuthViewport();
  const {
    username,
    password,
    visible,
    usernameError,
    passwordError,
    notice,
    pending,
    containerRef,
    sectionRef,
    updateUsername,
    updatePassword,
    setVisible,
    submit
  } = useLoginForm();

  return (
    <Panel labelledBy="login-heading" transition={{ containerRef, sectionRef }}>
      <FormHeader headingId="login-heading" title="Sign in" description="Use your PastiSukses account." spacing="compact" />

      <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
        <UsernameStep username={username} error={usernameError} size={fieldSize} onUsernameChange={updateUsername} />
        <PasswordStep password={password} visible={visible} pending={pending} error={passwordError} size={fieldSize} onPasswordChange={updatePassword} onVisibilityChange={setVisible} />

        <Button
          type="submit"
          variant="primary"
          fillStyle="fill"
          size={buttonSize}
          isPending={pending}
          styles={isDesktop ? style({ alignSelf: "end", marginTop: 8 }) : style({ width: "full", marginTop: 8 })}
        >
          Sign in
        </Button>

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
