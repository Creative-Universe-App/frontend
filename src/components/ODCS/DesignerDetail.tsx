import { useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Badge } from "@react-spectrum/s2/Badge";
import { Card, Content, Text } from "@react-spectrum/s2/Card";
import { Disclosure, DisclosurePanel, DisclosureTitle } from "@react-spectrum/s2/Disclosure";
import { Divider } from "@react-spectrum/s2/Divider";
import { ProgressBar } from "@react-spectrum/s2/ProgressBar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./DesignerDetail.module.css";

const body = style({ font: "body-sm", color: "neutral-subdued" });
const title = style({ font: "title-sm", color: "neutral" });
const queueTitle = style({ font: "ui-sm", fontWeight: "medium", color: "neutral" });
const specializations = [
  "Akrilik dll", "Instagram JETE Smart", "Office Bandung", "Office Makasar", "Office Jakarta",
  "HRD | Head Office", "Artikel JETE & DG", "Thumbnail YT JETE", "Slider Web JETE", "Sales Tradisional",
];
const work = [
  { title: "Product launch · Social campaign", status: "In Progress", due: "Due today" },
  { title: "Marketplace promotion", status: "Queue", due: "Due tomorrow" },
  { title: "Brand campaign · November", status: "Queue", due: "Due next week" },
  { title: "Event announcement", status: "Queue", due: "Due next week" },
  { title: "Product catalogue", status: "Queue", due: "Due later" },
];

export default function DesignerDetail({ name }: { name: string }) {
  const [showAll, setShowAll] = useState(false);
  return (
    <Card size="L" variant="tertiary" styles={style({ width: "full" })}>
      {!name ? <Content>
        <Text slot="title">No designer selected</Text>
        <Text slot="description">Select a designer to see their details.</Text>
      </Content> : <div className={css.root}>
        <div className={css.identity}>
          <div className={css.avatar}>
            <Avatar size={48} alt="" />
            <div className={`${css.availability} ${style({ backgroundColor: "layer-1", borderRadius: "full" })}`}>
              <span aria-hidden="true" className={`${css.availabilityDot} ${style({ backgroundColor: "positive", borderRadius: "full" })}`} />
              <span className="sr-only">Available</span>
            </div>
          </div>
          <div className={css.identityText}>
            <p className={title}>{name}</p>
            <p className={body}>Creative Designer</p>
          </div>
        </div>
        <div className={css.delivery}>
          <span className={body}>Earliest Estimated Delivery</span>
          <span className={title}>28 December 2026</span>
        </div>
        <Divider size="S" />
        <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
          <DisclosureTitle level={3}>Current Workload</DisclosureTitle>
          <DisclosurePanel>
            <div className={css.panel}>
              <ProgressBar label="Capacity used" value={40} styles={style({ width: "full" })} />
              <Divider size="S" />
              <section className={css.queueSection} aria-labelledby="designer-work-queue">
                <div className={css.queueHeading}><h4 id="designer-work-queue" className={title}>Work Queue</h4><span className={body}>5 requests</span></div>
                <ul className={css.queue}>
                  {(showAll ? work : work.slice(0, 3)).map((item, index) => <li key={item.title} className={css.queueItem}>
                    {index > 0 && <Divider size="S" />}
                    <div className={css.queueContent}>
                      <span className={queueTitle}>{item.title}</span>
                      <div className={css.queueMeta}>
                        <Badge size="S" variant={item.status === "In Progress" ? "informative" : "neutral"} fillStyle="subtle">{item.status}</Badge>
                        <span className={body}>{item.due}</span>
                      </div>
                    </div>
                  </li>)}
                </ul>
                <div className={css.queueAction}><ActionButton size="S" isQuiet onPress={() => setShowAll(!showAll)}>{showAll ? "Show fewer requests" : "View 2 more requests"}</ActionButton></div>
              </section>
            </div>
          </DisclosurePanel>
        </Disclosure>
        <Divider size="S" />
        <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
          <DisclosureTitle level={3}>Specializations</DisclosureTitle>
          <DisclosurePanel>
            <div className={css.specializations}>
              {specializations.map(item => <Badge key={item} variant="neutral" fillStyle="subtle">{item}</Badge>)}
            </div>
          </DisclosurePanel>
        </Disclosure>
        <Divider size="S" />
        <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
          <DisclosureTitle level={3}>Performance Overview</DisclosureTitle>
          <DisclosurePanel>
            <dl className={css.performance}>
              {[["Avg Response", "2 hours"], ["Avg Rating", "4.8 / 5"], ["Avg Score", "92 / 100"]].map(([label, metric]) => (
                <div key={label} className={css.performanceRow}>
                  <dt className={body}>{label}</dt>
                  <dd className={queueTitle}>{metric}</dd>
                </div>
              ))}
            </dl>
          </DisclosurePanel>
        </Disclosure>
      </div>}
    </Card>
  );
}
