import type { ReactNode } from "react";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ConversationFilters.module.css";

export const filters = [
  { id: "all", label: "All" }, { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" }, { id: "archived", label: "Archived" },
] as const;

interface ConversationFiltersProps {
  live?: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  selectedFilter: string;
  onFilterChange: (value: string) => void;
  header?: ReactNode;
  searchSize?: "M" | "L";
  tabAction?: ReactNode;
  children?: ReactNode;
}

const fieldWidth = style({ width: "full" });
const filtersHeader = `shrink-0 pb-0.5 ${style({ backgroundColor: "layer-2" })}`;

export default function ConversationFilters({ live, query, onQueryChange, selectedFilter, onFilterChange, header, searchSize = "M", tabAction, children }: ConversationFiltersProps) {
  const visibleFilters = live ? filters.filter(filter => filter.id === "all" || filter.id === "archived") : filters;
  const search = <SearchField aria-label="Search conversations" placeholder={live ? "Search by contact name" : "Search messages"} size={searchSize} value={query} onChange={onQueryChange} styles={fieldWidth} />;
  return (
    <div className={styles.root}>
      <Tabs aria-label="Conversation filters" selectedKey={selectedFilter} onSelectionChange={key => onFilterChange(String(key))} styles={fieldWidth}>
        <div className={filtersHeader} data-conversation-list-header>
          {header}
          <div data-conversation-filters>
            <div className="px-4 pt-3">{search}</div>
            <div className="flex items-center gap-2 px-4">
              {tabAction && <div className="shrink-0">{tabAction}</div>}
              <div className="min-w-0 flex-1 overflow-x-auto">
                <TabList>{visibleFilters.map(filter => <Tab key={filter.id} id={filter.id}>{filter.label}</Tab>)}</TabList>
              </div>
            </div>
          </div>
        </div>
        {visibleFilters.map(filter => <TabPanel key={filter.id} id={filter.id}>{selectedFilter === filter.id && children}</TabPanel>)}
      </Tabs>
    </div>
  );
}
