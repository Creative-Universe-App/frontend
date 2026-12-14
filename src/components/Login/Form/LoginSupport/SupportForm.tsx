import type { FormEvent } from "react";
import { Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function SupportForm({ close, submitted, onSubmit, formId }: { close: () => void; submitted: boolean; onSubmit: () => void; formId: string }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <>
      <Heading slot="title">Report a sign-in issue</Heading>
      <Content>
        {submitted ? (
          <p role="status">Report simulation complete. No ticket or contact information was sent.</p>
        ) : (
          <form id={formId} onSubmit={submit} className="flex flex-col gap-4">
            <p className={style({ font: "ui", color: "gray-700" })}>Describe the issue and provide your contact information. Do not include your password.</p>
            <TextArea label="Issue description" name="description" isRequired necessityIndicator="label" styles={style({ width: "full" })} />
            <TextField label="Email" name="email" type="email" isRequired necessityIndicator="label" styles={style({ width: "full" })} />
            <TextField label="WhatsApp number" name="whatsapp" type="tel" isRequired necessityIndicator="label" styles={style({ width: "full" })} />
          </form>
        )}
      </Content>
      <ButtonGroup>
        {submitted ? <Button variant="primary" onPress={close}>Close</Button> : <>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="accent" type="submit" form={formId}>Submit report</Button>
        </>}
      </ButtonGroup>
    </>
  );
}

