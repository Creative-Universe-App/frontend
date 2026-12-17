"use client";

import { Button, type ButtonProps } from "@react-spectrum/s2/Button";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { Text } from "@react-spectrum/s2/Text";

type SubmitButtonProps = Pick<ButtonProps, "size" | "styles" | "isDisabled"> & {
  pending: boolean;
  children: string;
};

export default function SubmitButton({ pending, children, isDisabled, ...props }: SubmitButtonProps) {
  return (
    <Button
      {...props}
      type="submit"
      variant="primary"
      fillStyle="fill"
      isDisabled={pending || isDisabled}
      aria-busy={pending}
    >
      <Text>{pending ? <span className="opacity-0">{children}</span> : children}</Text>
      {pending && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <ProgressCircle size="S" isIndeterminate aria-label="Submitting" />
        </span>
      )}
    </Button>
  );
}
