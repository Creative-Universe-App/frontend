import { Button as AriaButton } from "react-aria-components";
import { Dialog, DialogTrigger, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style, focusRing } from "@react-spectrum/s2/style" with { type: "macro" };
import type { InformationItem } from "./information.data";

const triggerStyle = style<{ isFocusVisible: boolean }>({ ...focusRing(), font: "ui-xs", color: "gray-700", textDecoration: { default: "none", ":hover": "underline" } });

export default function InformationDialog({ title, description, closeLabel }: InformationItem & { closeLabel: string }) {
  return (
    <DialogTrigger>
      <AriaButton type="button" className={(state) => `min-h-6 cursor-pointer bg-transparent px-1.5 ${triggerStyle(state)}`}>{title}</AriaButton>
      <Dialog size="S">
        {({ close }) => (
          <>
            <Heading slot="title">{title}</Heading>
            <Content><p>{description}</p></Content>
            <ButtonGroup><Button variant="primary" onPress={close}>{closeLabel}</Button></ButtonGroup>
          </>
        )}
      </Dialog>
    </DialogTrigger>
  );
}

