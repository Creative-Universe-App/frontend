"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel, FormHeader, SubmitButton, useAuthViewport } from "@/components/Auth";
import { departments } from "@/providers/prototypeAccount";
import { normalizeWhatsApp } from "@/components/Account/profileValidation";
import { getOnboardingStatus, portalCsrfToken, type OnboardingDepartment } from "@/lib/portalSession";

const fullWidth = style({ width: "full" });
const previewDepartments = ["Creative", ...departments].map(name => ({ code: name, name }));

export default function Form({ preview = false }: { preview?: boolean }) {
  const { isDesktop, fieldSize, buttonSize } = useAuthViewport();
  const router = useRouter();
  const [step, setStep] = useState<"welcome" | "name" | "division" | "whatsapp">("welcome");
  const [name, setName] = useState("");
  const [division, setDivision] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({ name: "", division: "", whatsapp: "" });
  const [options, setOptions] = useState<OnboardingDepartment[] | null>(preview ? previewDepartments : null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);
  const [navigating, startNavigation] = useTransition();
  const pending = saving || navigating;
  const submitting = useRef(false);

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();

    async function load() {
      try {
        const status = await getOnboardingStatus(controller.signal);
        if (controller.signal.aborted) return;
        if (status.state === "onboarding_required") {
          setName(status.name ?? "");
          setOptions(status.departments);
        } else {
          router.replace(status.state === "completed" ? "/" : status.state === "sign_in" ? "/login" : "/onboarding/status");
        }
      } catch {
        if (!controller.signal.aborted) setLoadError(true);
      }
    }

    void load();
    return () => controller.abort();
  }, [attempt, preview, router]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!options || submitting.current || navigating) return;
    setSubmitError("");
    if (step === "welcome") {
      setStep("name");
      return;
    }
    if (step === "name") {
      if (!/^[\p{L}\p{M}][\p{L}\p{M} .’'\-]*$/u.test(name.trim()) || name.trim().length > 120) {
        setErrors({ name: "Enter a valid full name.", division: "", whatsapp: "" });
        return;
      }
      setName(name.trim().replace(/ +/g, " "));
      setErrors({ name: "", division: "", whatsapp: "" });
      setStep("division");
      return;
    }
    if (step === "division") {
      if (!options.some(item => item.code === division)) {
        setErrors({ name: "", division: "Select your division.", whatsapp: "" });
        return;
      }
      setErrors({ name: "", division: "", whatsapp: "" });
      setStep("whatsapp");
      return;
    }
    const nationalNumber = whatsapp.trim().replace(/[\s().-]/g, "").replace(/^(?:\+62|62|0)/, "");
    const next = { name: "", division: options.some(item => item.code === division) ? "" : "Select your division.", whatsapp: /^8\d{7,12}$/.test(nationalNumber) && normalizeWhatsApp(`+62${nationalNumber}`) ? "" : "Enter a valid WhatsApp number, for example 81212345678." };
    setErrors(next);
    if (next.division || next.whatsapp) return;
    if (preview) {
      startNavigation(() => router.push(division === "Creative" ? "/onboarding/status" : "/"));
      return;
    }

    submitting.current = true;
    setSaving(true);
    try {
      const csrf = await portalCsrfToken();
      const response = await fetch("/api/portal/onboarding", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", "X-XSRF-TOKEN": csrf },
        body: JSON.stringify({ name, department_code: division, whatsapp_number: `+62${nationalNumber}` }),
      });
      if (response.status === 401 || response.status === 403) {
        startNavigation(() => router.replace("/login"));
        return;
      }
      if (response.status === 422) {
        const { errors: validation } = await response.json();
        setErrors({ name: validation?.name?.[0] ?? "", division: validation?.department_code?.[0] ?? "", whatsapp: validation?.whatsapp_number?.[0] ?? "" });
        setStep(validation?.name ? "name" : validation?.department_code ? "division" : "whatsapp");
        return;
      }
      if (!response.ok) throw new Error("Could not save onboarding.");
      const { state } = await response.json();
      if (state !== "pending" && state !== "completed") throw new Error("Unexpected onboarding state.");
      startNavigation(() => router.replace(state === "pending" ? "/onboarding/status" : "/"));
    } catch {
      setSubmitError("We couldn't save your details. Please try again.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  if (!options) {
    return (
      <Panel labelledBy="onboarding-title">
        <FormHeader headingId="onboarding-title" title="Onboarding" />
        {loadError ? <div className="mt-8 flex flex-col gap-4">
          <p role="alert">Onboarding details could not be loaded.</p>
          <Button onPress={() => { setLoadError(false); setAttempt(value => value + 1); }}>Try again</Button>
        </div> : (
          <div className="mt-8 flex justify-center">
            <ProgressCircle size="L" isIndeterminate aria-label="Loading onboarding" />
          </div>
        )}
      </Panel>
    );
  }

  return (
    <Panel labelledBy="onboarding-title">
      <FormHeader
        headingId="onboarding-title"
        title={step === "welcome" ? "Welcome to Creative Universe" : "Introduction"}
        description={step === "welcome" ? undefined : step === "name" ? "What is your full name?" : step === "division" ? "Which division are you part of?" : "What is your WhatsApp number?"}
      />
      <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
        {step === "welcome" ? null : step === "name" ? <TextField label="Full name" name="name" autoComplete="name" value={name} onChange={value => { setName(value); setErrors({ ...errors, name: "" }); }} size={fieldSize} isInvalid={!!errors.name} errorMessage={errors.name} styles={fullWidth} /> : step === "division" ? <Picker label="Division" placeholder="Select a division" selectedKey={division || null} onSelectionChange={key => { setDivision(String(key ?? "")); setErrors({ ...errors, division: "" }); }} size={fieldSize} isInvalid={!!errors.division} errorMessage={errors.division} styles={fullWidth}>
            {options.map(item => <PickerItem key={item.code} id={item.code}>{item.name}</PickerItem>)}
          </Picker> : <TextField label="WhatsApp number" prefix="+62" name="whatsapp" type="tel" inputMode="numeric" autoComplete="tel" value={whatsapp} onChange={value => { setWhatsapp(value.replace(/\D/g, "").replace(/^0+/, "")); setErrors({ ...errors, whatsapp: "" }); }} size={fieldSize} isInvalid={!!errors.whatsapp} errorMessage={errors.whatsapp} styles={fullWidth} />}
        {submitError && <p role="alert">{submitError}</p>}
        <div className="mt-2 flex flex-col gap-4 lg:items-end">
          <div className="flex flex-col gap-4 lg:flex-row-reverse lg:gap-2">
            <SubmitButton
              size={buttonSize}
              pending={pending}
              isDisabled={step === "welcome" ? false : step === "name" ? !name.trim() : step === "division" ? !division : !whatsapp.trim()}
              styles={isDesktop ? undefined : fullWidth}
            >
              {step === "whatsapp" ? "Continue" : "Next"}
            </SubmitButton>
            {step !== "welcome" && <Button variant="secondary" fillStyle="outline" size={buttonSize} isDisabled={pending} onPress={() => setStep(step === "whatsapp" ? "division" : step === "division" ? "name" : "welcome")} styles={isDesktop ? undefined : fullWidth}>Back</Button>}
          </div>
        </div>
      </form>
    </Panel>
  );
}
