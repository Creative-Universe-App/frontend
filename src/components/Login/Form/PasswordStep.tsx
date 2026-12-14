import { Checkbox } from "@react-spectrum/s2/Checkbox";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface PasswordStepProps {
  password: string;
  visible: boolean;
  pending: boolean;
  error: string;
  size: "M" | "L";
  onPasswordChange: (value: string) => void;
  onVisibilityChange: (value: boolean) => void;
}

export default function PasswordStep({ password, visible, pending, error, size, onPasswordChange, onVisibilityChange }: PasswordStepProps) {
  return (
    <>
      <TextField key="password" label="Password" aria-label="Password (required)" name="password" type={visible ? "text" : "password"} autoComplete="current-password" size={size} isDisabled={pending} isInvalid={!!error} errorMessage={error} value={password} onChange={onPasswordChange} styles={style({ width: "full" })} />
      <Checkbox size="M" isSelected={visible} onChange={onVisibilityChange} isDisabled={pending}>Show password</Checkbox>
    </>
  );
}
