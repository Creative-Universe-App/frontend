import { useState, type FormEvent } from "react";
import { Button, ButtonGroup, Content, Dialog, DialogTrigger, Heading } from "@react-spectrum/s2/Dialog";
import { Form } from "@react-spectrum/s2/Form";
import { TextField } from "@react-spectrum/s2/TextField";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { demoPassword } from "@/providers/prototypeAccount";
import { fieldWidth, mutedText } from "../account.styles";
import css from "./PasswordEditor.module.css";

const description = `mb-4 ${mutedText}`;

function PasswordForm({ close, onChange }: { close: () => void; onChange: (current: string, replacement: string) => boolean }) {
  const [current, setCurrent] = useState("");
  const [replacement, setReplacement] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<{ field: "current" | "replacement" | "confirmation"; message: string }>();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (replacement.length < 6 || replacement === current) {
      setError({ field: "replacement", message: "Use a different password with at least 6 characters." });
    } else if (replacement !== confirmation) {
      setError({ field: "confirmation", message: "Confirmation must match the new password." });
    } else if (!onChange(current, replacement)) {
      setError({ field: "current", message: "The current password is incorrect." });
    } else {
      close();
      ToastQueue.positive("Password changed. Other device sessions have been ended.");
    }
  }

  return (
    <>
      <Heading slot="title">Change password</Heading>
      <Content>
        <p className={description}>The demo account initial password is <code>{demoPassword}</code>. Other device sessions will end after the change.</p>
        <Form id="change-account-password" validationBehavior="aria" onSubmit={save}>
          <TextField label="Current password" type="password" autoComplete="current-password" value={current} autoFocus isRequired styles={fieldWidth}
            onChange={value => { setCurrent(value); setError(undefined); }} isInvalid={error?.field === "current"} errorMessage={error?.field === "current" ? error.message : undefined} />
          <TextField label="New password" type="password" autoComplete="new-password" value={replacement} isRequired styles={fieldWidth}
            onChange={value => { setReplacement(value); setError(undefined); }} isInvalid={error?.field === "replacement"} errorMessage={error?.field === "replacement" ? error.message : undefined} />
          <TextField label="Confirm new password" type="password" autoComplete="new-password" value={confirmation} isRequired styles={fieldWidth}
            onChange={value => { setConfirmation(value); setError(undefined); }} isInvalid={error?.field === "confirmation"} errorMessage={error?.field === "confirmation" ? error.message : undefined} />
        </Form>
      </Content>
      <ButtonGroup>
        <Button variant="secondary" onPress={close}>Cancel</Button>
        <Button type="submit" form="change-account-password" variant="accent">Save password</Button>
      </ButtonGroup>
    </>
  );
}

export default function PasswordEditor({ onChange }: { onChange: (current: string, replacement: string) => boolean }) {
  return (
    <DialogTrigger>
      <Button variant="secondary" fillStyle="outline" UNSAFE_className={css.outlineButton} aria-label="Change password">Change</Button>
      <Dialog size="S">{({ close }) => <PasswordForm close={close} onChange={onChange} />}</Dialog>
    </DialogTrigger>
  );
}
