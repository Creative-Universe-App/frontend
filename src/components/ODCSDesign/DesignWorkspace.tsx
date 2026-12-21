"use client";

import { useState } from "react";
import { Badge } from "@react-spectrum/s2/Badge";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import File from "@react-spectrum/s2/icons/File";
import { categoryLabel, dateLabel, statusLabels, targetLabel, type DesignRequest, type DesignRole } from "./design.data";
import css from "./ODCSDesign.module.css";

const tabs = {
  orderer: [{ id: "requests", label: "Request saya" }, { id: "draft", label: "Draft" }],
  designer: [{ id: "pending", label: "Perlu diperiksa" }, { id: "queued", label: "Antrean saya" }],
};

export default function DesignWorkspace({ requests, role, selectedTab, onTabChange, onOpen }: {
  requests: DesignRequest[];
  role: DesignRole;
  selectedTab: string;
  onTabChange: (tab: string) => void;
  onOpen: (request: DesignRequest) => void;
}) {
  const [filter, setFilter] = useState("all");
  const activeTabs = tabs[role];

  return (
    <Tabs aria-label="Daftar ODCS Design" selectedKey={selectedTab} onSelectionChange={key => onTabChange(String(key))}>
      <TabList>{activeTabs.map(tab => <Tab key={tab.id} id={tab.id}>{tab.label}</Tab>)}</TabList>
      {activeTabs.map(tab => {
        const items = requests.filter(request => tab.id === "requests"
          ? request.status !== "draft" && (filter === "all" || request.status === filter)
          : request.status === tab.id);
        return (
          <TabPanel key={tab.id} id={tab.id}>
            <section className={css.listPanel} aria-label={tab.label}>
              <div className={css.listToolbar}>
                <h2>{tab.label} <span className={css.count}>{items.length}</span></h2>
                {tab.id === "requests" && (
                  <Picker aria-label="Filter status" selectedKey={filter} onSelectionChange={key => setFilter(String(key))}>
                    <PickerItem id="all">Semua status</PickerItem>
                    {(["pending", "returned", "queued"] as const).map(status => <PickerItem key={status} id={status}>{statusLabels[status].label}</PickerItem>)}
                  </Picker>
                )}
              </div>
              {items.length === 0 ? <p className={css.empty}>Belum ada brief pada daftar ini.</p> : (
                <>
                  <div className={css.listHeading} aria-hidden="true">
                    <span>Brief</span><span>Status</span><span>Target</span><span>Diperbarui</span><span />
                  </div>
                  <ul className={css.list}>
                    {items.map(request => {
                      const title = request.brief.title || "Draft tanpa judul";
                      return (
                        <li className={css.listRow} key={request.id}>
                          <div className={css.rowIdentity}>
                            <div className={css.fileIcon}><File /></div>
                            <div>
                              <h3>{title}</h3>
                              <p>{request.id}{request.brief.category && ` · ${categoryLabel(request.brief.category)}`}</p>
                            </div>
                          </div>
                          <div className={css.rowStatus}><Badge fillStyle="subtle" variant={statusLabels[request.status].color}>{statusLabels[request.status].label}</Badge></div>
                          <div className={css.rowTarget}>{request.status === "draft" ? "—" : targetLabel(request.brief)}</div>
                          <div className={css.rowUpdated}>{dateLabel(request.updated)}</div>
                          <div className={css.rowAction}>
                            <Button variant="secondary" fillStyle="outline" size="S" aria-label={`Buka ${title}`} onPress={() => onOpen(request)}>
                              {request.status === "draft" ? "Lanjutkan" : "Buka"}
                            </Button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </section>
          </TabPanel>
        );
      })}
    </Tabs>
  );
}
