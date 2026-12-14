import { useEffect, useRef, useState, type FormEvent } from "react";

export function useLoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const missingUsername = !username.trim();
    const missingPassword = !password;
    setUsernameError(missingUsername ? "Enter your username." : "");
    setPasswordError(missingPassword ? "Enter your password." : "");
    if (missingUsername || missingPassword) return;
    setUsername(username.trim());
    // Local-only feedback; no request, storage, or session creation.
    setPending(true);
    setNotice("");
    timer.current = setTimeout(() => {
      setPassword("");
      setVisible(false);
      setPending(false);
      setNotice("Sign-in simulation complete. No credentials were sent.");
    }, 1500);
  }

  function updateUsername(value: string) {
    setUsername(value);
    setUsernameError("");
  }

  function updatePassword(value: string) {
    setPassword(value);
    setPasswordError("");
    setNotice("");
  }

  return { username, password, visible, usernameError, passwordError, notice, pending, containerRef, sectionRef, updateUsername, updatePassword, setVisible, submit };
}
