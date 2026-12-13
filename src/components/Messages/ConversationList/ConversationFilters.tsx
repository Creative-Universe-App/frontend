import type { ReactNode } from "react";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export const filters = [
  { id: "all", label: "All" }, { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" }, { id: "archived", label: "Archived" },
] as const;

interface ConversationFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedFilter: string;
  onFilterChange: (value: string) => void;
  header?: (search: ReactNode) => ReactNode;
  children?: ReactNode;
}

const fieldWidth = style({ width: "full" });
const stickyHeader = `sticky top-14 z-10 shrink-0 pb-2 md:top-0 ${style({ backgroundColor: "layer-2" })}`;

export default function ConversationFilters({ query, onQueryChange, selectedFilter, onFilterChange, header, children }: ConversationFiltersProps) {
  const search = <SearchField aria-label="Search conversations" placeholder="Search messages" value={query} onChange={onQueryChange} styles={fieldWidth} />;
  return (
    <Tabs aria-label="Conversation filters" selectedKey={selectedFilter} onSelectionChange={key => onFilterChange(String(key))} styles={fieldWidth}>
      <div className={stickyHeader}>
        {header ? header(search) : <div className="px-4 pt-3">{search}</div>}
        <div className="px-4"><TabList>{filters.map(filter => <Tab key={filter.id} id={filter.id}>{filter.label}</Tab>)}</TabList></div>
      </div>
      {filters.map(filter => <TabPanel key={filter.id} id={filter.id}>{selectedFilter === filter.id && children}</TabPanel>)}
    </Tabs>
  );
}
