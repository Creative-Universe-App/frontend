"use client";

import { Button, type ButtonProps } from "@react-spectrum/s2/Button";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";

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
      <span className="relative inline-flex items-center justify-center">
        <span className={pending ? "opacity-0" : undefined}>{children}</span>
        {pending && (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <ProgressCircle size="S" isIndeterminate aria-label="Submitting" />
          </span>
        )}
      </span>
    </Button>
  );
}
