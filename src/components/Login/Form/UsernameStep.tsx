import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface UsernameStepProps {
  username: string;
  error: string;
  size: "M" | "L";
  onUsernameChange: (value: string) => void;
}

export default function UsernameStep({ username, error, size, onUsernameChange }: UsernameStepProps) {
  return (
    <TextField key="username" label="Username" aria-label="Username (required)" name="username" autoComplete="username" spellCheck="false" size={size} isInvalid={!!error} errorMessage={error} value={username} onChange={onUsernameChange} styles={style({ width: "full" })} />
  );
}
