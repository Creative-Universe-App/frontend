"use client";

import { getPrototypeAccount } from "@/providers/prototypeAccount";
import Welcome from "./Profile/Welcome";
import Summary from "./Profile/Summary";
import Overview from "./Profile/Overview";
import Details from "./Profile/Details";

const account = getPrototypeAccount("creative");

export function WelcomePreview() { return <Welcome name={account.name} />; }
export function SummaryPreview() { return <Summary account={account} />; }
export function OverviewPreview() { return <Overview account={account} />; }
export function DetailsPreview() { return <Details items={[["Email", account.email], ["WhatsApp", account.whatsapp]]} />; }
