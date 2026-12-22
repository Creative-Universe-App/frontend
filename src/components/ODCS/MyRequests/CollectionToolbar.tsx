import { ActionButton, Text } from "@react-spectrum/s2/ActionButtonGroup";
import { Button } from "@react-spectrum/s2/Button";
import { DatePicker } from "@react-spectrum/s2/DatePicker";
import { parseDate } from "@internationalized/date";
import { Menu, MenuItem, MenuTrigger } from "@react-spectrum/s2/Menu";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { ToggleButtonGroup } from "@react-spectrum/s2/ToggleButtonGroup";
import Filter from "@react-spectrum/s2/icons/Filter";
import Sort from "@react-spectrum/s2/icons/Sort";
import ListBulleted from "@react-spectrum/s2/icons/ListBulleted";
import Calendar from "@react-spectrum/s2/icons/Calendar";
import ViewGrid from "@react-spectrum/s2/icons/ViewGrid";
import Table from "@react-spectrum/s2/icons/Table";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./MyRequests.module.css";
import { categories, requests, statuses } from "./requests.data";
import type { RequestFilters, RequestView } from "./requests.types";

const assignees = ["All", ...new Set(requests.map(row => row.assignee))];
const categoryOptions = ["All", ...new Set(Object.values(categories))];
const fullWidth = style({ width: "full", minWidth: 0 });

interface CollectionToolbarProps {
  filters: RequestFilters;
  view: RequestView;
  onViewChange: (view: RequestView) => void;
  onFilterChange: (field: keyof RequestFilters, value: string) => void;
  onReset: () => void;
}

export default function CollectionToolbar({ filters, view, onViewChange, onFilterChange, onReset }: CollectionToolbarProps) {
  const { status, assignee, category, from, until, query, sort } = filters;
  const ViewIcon = { table: Table, list: ListBulleted, board: ViewGrid, calendar: Calendar }[view];
  const activeFilters = Number(assignee !== "All") + Number(category !== "All") + Number(Boolean(from || until));

  return <div className={css.collectionToolbar} role="group" aria-label="Request filters and views">
    <div className={css.search}>
      <SearchField aria-label="Search by title or ID" placeholder="Search title or ID" size="M" styles={fullWidth}
        value={query} onChange={value => onFilterChange("query", value)} />
    </div>
    <div className={css.statusFilter}>
      <Picker aria-label="Status / tindakan" size="M" styles={fullWidth} selectedKey={status}
        onSelectionChange={key => onFilterChange("status", String(key))}>
        {statuses.map(item => <PickerItem id={item} key={item}>{item === "All" ? "All statuses" : item === "Need Attention" ? "Need Attention · tindakan" : item}</PickerItem>)}
      </Picker>
    </div>
    <DialogTrigger>
      <ActionButton size="M" UNSAFE_className={css.filterButton} aria-label={activeFilters ? `Filter, ${activeFilters} active` : "Filter"}>
        <Filter /><Text>{activeFilters ? `Filter (${activeFilters})` : "Filter"}</Text>
      </ActionButton>
      <Popover aria-label="Advanced Filter" placement="bottom start" styles={style({ width: 320, maxWidth: "[calc(100vw - 32px)]" })}>
        <div className={css.filterFields}>
          <Picker label="Assignee" size="M" styles={fullWidth} selectedKey={assignee}
            onSelectionChange={key => onFilterChange("assignee", String(key))}>
            {assignees.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}
          </Picker>
          <Picker label="Category" size="M" styles={fullWidth} selectedKey={category}
            onSelectionChange={key => onFilterChange("category", String(key))}>
            {categoryOptions.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}
          </Picker>
          <fieldset className={css.dateRange}>
            <legend className={style({ font: "ui-sm", fontWeight: "medium" })}>Submitted date range</legend>
            <DatePicker label="From" size="M" styles={fullWidth} value={from ? parseDate(from) : null}
              maxValue={until ? parseDate(until) : undefined} onChange={date => onFilterChange("from", date?.toString() ?? "")} />
            <DatePicker label="Until" size="M" styles={fullWidth} value={until ? parseDate(until) : null}
              minValue={from ? parseDate(from) : undefined} onChange={date => onFilterChange("until", date?.toString() ?? "")} />
          </fieldset>
          <div className={css.filterActions}>
            <Button size="M" variant="secondary" fillStyle="outline" onPress={onReset}>Reset Filters</Button>
          </div>
        </div>
      </Popover>
    </DialogTrigger>
    <div className={css.mobileSort}>
      <MenuTrigger align="end">
        <ActionButton size="M" aria-label="Sort requests"><Sort /></ActionButton>
        <Menu aria-label="Sort requests" selectionMode="single" disallowEmptySelection selectedKeys={[sort]} onSelectionChange={keys => {
          const selected = Array.from(keys)[0];
          if (selected) onFilterChange("sort", String(selected));
        }}>
          <MenuItem id="newest">Newest</MenuItem>
          <MenuItem id="oldest">Oldest</MenuItem>
          <MenuItem id="target">Target Date</MenuItem>
          <MenuItem id="updated">Last Updated</MenuItem>
        </Menu>
      </MenuTrigger>
    </div>
    <div className={css.mobileView}>
      <MenuTrigger align="end">
        <ActionButton size="M" aria-label={`View: ${view}`}><ViewIcon /></ActionButton>
        <Menu aria-label="View switcher" onAction={selected => { if (selected === "table" || selected === "list" || selected === "board" || selected === "calendar") onViewChange(selected); }}>
          <MenuItem id="table" textValue="Table"><Table /><Text>Table</Text></MenuItem>
          <MenuItem id="list" textValue="List"><ListBulleted /><Text>List</Text></MenuItem>
          <MenuItem id="board" textValue="Board"><ViewGrid /><Text>Board</Text></MenuItem>
          <MenuItem id="calendar" textValue="Calendar"><Calendar /><Text>Calendar</Text></MenuItem>
        </Menu>
      </MenuTrigger>
    </div>
    <div className={css.sortControl}>
      <Picker aria-label="Sort requests" size="M" styles={fullWidth} selectedKey={sort}
        onSelectionChange={key => onFilterChange("sort", String(key))}>
        <PickerItem id="newest">Newest</PickerItem>
        <PickerItem id="oldest">Oldest</PickerItem>
        <PickerItem id="target">Target Date</PickerItem>
        <PickerItem id="updated">Last Updated</PickerItem>
      </Picker>
    </div>
    <div className={css.viewSwitcher}>
      <ToggleButtonGroup aria-label="View switcher" size="M" density="compact" selectionMode="single"
        disallowEmptySelection selectedKeys={[view]} onSelectionChange={keys => {
          if (keys.has("table")) onViewChange("table");
          if (keys.has("list")) onViewChange("list");
          if (keys.has("board")) onViewChange("board");
          if (keys.has("calendar")) onViewChange("calendar");
        }}>
        <ToggleButton id="table" aria-label="Table view"><Table /></ToggleButton>
        <ToggleButton id="list" aria-label="List view"><ListBulleted /></ToggleButton>
        <ToggleButton id="board" aria-label="Board view"><ViewGrid /></ToggleButton>
        <ToggleButton id="calendar" aria-label="Calendar view"><Calendar /></ToggleButton>
      </ToggleButtonGroup>
    </div>
  </div>;
}
