"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel, FormHeader, useAuthViewport } from "@/components/Auth";
import { departments } from "@/providers/prototypeAccount";
import { normalizeWhatsApp } from "@/components/Account/profileValidation";

const fullWidth = style({ width: "full" });
const options = ["Creative", ...departments];

export default function Form() {
  const { isDesktop, fieldSize, buttonSize } = useAuthViewport();
  const router = useRouter();
  const [step, setStep] = useState<"welcome" | "name" | "division" | "whatsapp">("welcome");
  const [name, setName] = useState("");
  const [division, setDivision] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({ name: "", division: "", whatsapp: "" });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      if (!options.includes(division)) {
        setErrors({ name: "", division: "Select your division.", whatsapp: "" });
        return;
      }
      setErrors({ name: "", division: "", whatsapp: "" });
      setStep("whatsapp");
      return;
    }
    const nationalNumber = whatsapp.trim().replace(/[\s().-]/g, "").replace(/^(?:\+62|62|0)/, "");
    const next = { name: "", division: options.includes(division) ? "" : "Select your division.", whatsapp: /^8\d{7,12}$/.test(nationalNumber) && normalizeWhatsApp(`+62${nationalNumber}`) ? "" : "Enter a valid WhatsApp number, for example 81212345678." };
    setErrors(next);
    if (next.division || next.whatsapp) return;
    if (division === "Creative") {
      router.push("/onboarding/status");
    } else {
      router.push("/");
    }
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
            {options.map(item => <PickerItem key={item} id={item}>{item}</PickerItem>)}
          </Picker> : <TextField label="WhatsApp number" prefix="+62" name="whatsapp" type="tel" inputMode="numeric" autoComplete="tel" value={whatsapp} onChange={value => { setWhatsapp(value.replace(/\D/g, "").replace(/^0+/, "")); setErrors({ ...errors, whatsapp: "" }); }} size={fieldSize} isInvalid={!!errors.whatsapp} errorMessage={errors.whatsapp} styles={fullWidth} />}
        <div className="mt-2 flex flex-col gap-4 lg:items-end">
          <div className="flex flex-col gap-4 lg:flex-row-reverse lg:gap-2">
            <Button type="submit" variant="primary" fillStyle="fill" size={buttonSize} isDisabled={step === "welcome" ? false : step === "name" ? !name.trim() : step === "division" ? !division : !whatsapp.trim()} styles={isDesktop ? undefined : fullWidth}>{step === "whatsapp" ? "Continue" : "Next"}</Button>
            {step !== "welcome" && <Button variant="secondary" fillStyle="outline" size={buttonSize} onPress={() => setStep(step === "whatsapp" ? "division" : step === "division" ? "name" : "welcome")} styles={isDesktop ? undefined : fullWidth}>Back</Button>}
          </div>
        </div>
      </form>
    </Panel>
  );
}
