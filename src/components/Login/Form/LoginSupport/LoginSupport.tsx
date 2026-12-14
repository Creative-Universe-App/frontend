"use client";

import { useId, useState } from "react";
import { Dialog, DialogTrigger } from "@react-spectrum/s2/Dialog";
import { Link } from "@react-spectrum/s2/Link";
import SupportForm from "./SupportForm";
import styles from "./LoginSupport.module.css";

export default function LoginSupport() {
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();
  return (
    <DialogTrigger onOpenChange={open => { if (open) setSubmitted(false); }}>
      <span className={styles.trigger}><Link>Report a sign-in issue</Link></span>
      <Dialog size="S">
        {({ close }) => <SupportForm close={close} submitted={submitted} onSubmit={() => setSubmitted(true)} formId={formId} />}
      </Dialog>
    </DialogTrigger>
  );
}
