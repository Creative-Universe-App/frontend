import type { ReactNode } from "react";
import { Tabs, Tab, TabList, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { services } from "./requests.data";

export default function ServiceTabs({ selected, onChange, children }: {
  selected: string;
  onChange: (service: string) => void;
  children: ReactNode;
}) {
  return <Tabs aria-label="Request service" selectedKey={selected} onSelectionChange={key => onChange(String(key))} styles={style({ width: "full" })}>
    <TabList>{services.map(item => <Tab id={item} key={item}>{item}</Tab>)}</TabList>
    {services.map(item => <TabPanel id={item} key={item}>{children}</TabPanel>)}
  </Tabs>;
}
