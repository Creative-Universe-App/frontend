import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { portalBootstrapLifetimeMs, prepareSessionAfterLogin } from "@/lib/portalBootstrap";
import { notifyPortalSessionChanged, portalCsrfToken, preparePortalCsrf } from "@/lib/portalSession";

const destinations = {
  completed: "/",
  onboarding_required: "/onboarding",
  pending: "/onboarding/status",
} as const;

export function useLoginForm(preview: boolean) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [navigating, startNavigation] = useTransition();
  const pending = submitting || navigating;
  const preparedCsrf = useRef<{ startedAt: number; response: Promise<Response | null> } | null>(null);

  useEffect(() => {
    if (preview || preparedCsrf.current) return;
    preparedCsrf.current = { startedAt: Date.now(), response: preparePortalCsrf().catch(() => null) };
  }, [preview]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const normalizedUsername = username.trim();
    const missingUsername = !normalizedUsername;
    const missingPassword = !password;
    setNotice("");
    setUsernameError(missingUsername ? "Enter your username." : "");
    setPasswordError(missingPassword ? "Enter your password." : "");
    if (missingUsername || missingPassword) return;
    setUsername(normalizedUsername);
    if (preview) {
      setPassword("");
      setVisible(false);
      setNotice("This preview does not sign in.");
      return;
    }

    setSubmitting(true);
    try {
      const preflight = preparedCsrf.current;
      preparedCsrf.current = null;
      const recent = preflight && Date.now() - preflight.startedAt <= portalBootstrapLifetimeMs;
      const prepared = await preflight?.response;
      const token = await portalCsrfToken(recent ? prepared : null);

      const response = await fetch("/api/portal/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-XSRF-TOKEN": token,
        },
        body: JSON.stringify({ username: normalizedUsername, password }),
      });
      const result: { state?: unknown; code?: unknown; errors?: Record<string, unknown> } | null =
        response.headers.get("Content-Type")?.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        switch (response.status) {
          case 401: setPasswordError("Check your username and password."); break;
          case 403: setNotice("This account cannot access Creative Universe."); break;
          case 409:
            setNotice(result?.code === "device_limit"
              ? "Your account has reached its device limit."
              : "There is already an active sign-in in this browser.");
            break;
          case 419: setNotice("Your sign-in session expired. Try again."); break;
          case 422:
            if (result?.errors?.username) setUsernameError("Enter a valid username.");
            if (result?.errors?.password) setPasswordError("Enter a valid password.");
            if (!result?.errors?.username && !result?.errors?.password) {
              setNotice("Check your sign-in details and try again.");
            }
            break;
          case 429: setNotice("Too many sign-in attempts. Try again in a minute."); break;
          default: setNotice("Sign-in is unavailable right now. Try again shortly.");
        }
        return;
      }

      const state = result?.state;
      if (state !== "completed" && state !== "onboarding_required" && state !== "pending") {
        throw new Error("Unexpected login state");
      }
      notifyPortalSessionChanged();
      if (state === "completed") prepareSessionAfterLogin();
      startNavigation(() => router.replace(destinations[state]));
    } catch {
      setNotice("Sign-in is unavailable right now. Try again shortly.");
    } finally {
      setPassword("");
      setVisible(false);
      setSubmitting(false);
    }
  }

  function updateUsername(value: string) {
    setUsername(value);
    setUsernameError("");
    setNotice("");
  }

  function updatePassword(value: string) {
    setPassword(value);
    setPasswordError("");
    setNotice("");
  }

  return { username, password, visible, usernameError, passwordError, notice, pending, updateUsername, updatePassword, setVisible, submit };
}
