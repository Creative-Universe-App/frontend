import { useEffect, useState, type ReactNode } from "react";
import { Dialog, Heading, Content } from "@react-spectrum/s2/Dialog";
import { FullscreenDialog } from "@react-spectrum/s2/FullscreenDialog";
import { CloseButton } from "@react-spectrum/s2/CloseButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Button } from "@react-spectrum/s2/Button";
import { Checkbox } from "@react-spectrum/s2/Checkbox";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { TextField } from "@react-spectrum/s2/TextField";
import { TagGroup, Tag } from "@react-spectrum/s2/TagGroup";
import { Button as AriaButton } from "react-aria-components";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import UserGroup from "@react-spectrum/s2/icons/UserGroup";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { loadContacts } from "../messages.api";
import { messagePeople } from "../messages.data";
import type { ComposeMode, MessagePerson } from "../messages.types";
import styles from "./ComposeDialog.module.css";

interface ComposeDialogProps {
  mode: ComposeMode;
  live?: boolean;
  isDesktop: boolean;
  onDismiss: () => void;
  onChoosePerson: (person: MessagePerson) => void;
  onCreateGroup: (name: string, memberIds: string[]) => void;
}

const personRow = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: -2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});
const identityName = style({ font: "ui", fontWeight: "medium" });
const identityRole = style({ font: "detail", color: "neutral-subdued" });
const groupAvatar = style({ backgroundColor: "gray-200", borderRadius: "full" });

function PersonIdentity({ person }: { person: MessagePerson }) {
  return (
    <>
      <Avatar src={person.avatarSrc} size={40} alt="" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={`truncate ${identityName}`}>{person.name}</span>
        <span className={`truncate ${identityRole}`}>{person.role}</span>
      </div>
    </>
  );
}

const groupIcon = iconStyle({ size: "XL", color: "neutral" });
const fieldWidth = style({ width: "full" });
const sectionTitle = style({ font: "title-sm" });
const chevronIcon = iconStyle({ size: "S", color: "neutral" });

export default function ComposeDialog({ mode, live, isDesktop, onDismiss, onChoosePerson, onCreateGroup }: ComposeDialogProps) {
  const [query, setQuery] = useState("");
  const [groupName, setGroupName] = useState("");
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const isGroup = mode === "group";
  const title = isGroup ? "New group" : "New message";
  const search = query.trim().toLowerCase();
  const matches = messagePeople.filter(person => `${person.name} ${person.role}`.toLowerCase().includes(search));
  const [lookup, setLookup] = useState<{ query: string; matches?: MessagePerson[] }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!live) return;
    const controller = new AbortController();
    const delay = window.setTimeout(() => {
      void loadContacts(query, controller.signal).then(people => {
        if (!controller.signal.aborted) setLookup({ query, matches: people });
      }).catch(() => {
        if (!controller.signal.aborted) setLookup({ query });
      });
    }, 200);
    return () => { window.clearTimeout(delay); controller.abort(); };
  }, [live, query, attempt]);
  let contactState: ReactNode;
  if (live && lookup?.query !== query) contactState = <p role="status">Loading people…</p>;
  else if (live && !lookup?.matches) contactState = (
    <div role="alert">Could not load people. <Button variant="secondary" onPress={() => { setLookup(undefined); setAttempt(value => value + 1); }}>Try again</Button></div>
  );
  const visiblePeople = live ? (lookup?.query === query ? lookup.matches ?? [] : []) : matches;
  const selectedPeople = messagePeople.filter(person => memberIds.includes(person.id));

  const content = (
    <Content>
      <div className="flex min-w-0 flex-col gap-4">
        {isGroup && (
          <>
            <div className="flex justify-center">
              <div className={`flex size-16 items-center justify-center ${groupAvatar}`}>
                <UserGroup styles={groupIcon} />
              </div>
            </div>
            <TextField label="Group name" isRequired value={groupName} onChange={setGroupName} styles={fieldWidth} />
            <div className="flex items-center justify-between">
              <span className={sectionTitle}>Members</span>
              <span className={identityRole}>{memberIds.length} selected</span>
            </div>
          </>
        )}
        <SearchField aria-label="Search people" placeholder="Search people" value={query} onChange={setQuery} styles={fieldWidth} />
        {isGroup && selectedPeople.length > 0 && (
          <TagGroup aria-label="Selected members" size="S" onRemove={keys => setMemberIds(current => current.filter(id => !keys.has(id)))}>
            {selectedPeople.map(person => <Tag key={person.id} id={person.id}>{person.name}</Tag>)}
          </TagGroup>
        )}
        {!isGroup && <span className={sectionTitle}>People</span>}
        <ul aria-label={isGroup ? "Choose group members" : "People"} className="m-0 list-none p-0">
          {visiblePeople.map(person => (
            <li key={person.id}>
              {isGroup ? (
                <div className="flex min-h-14 items-center gap-2 py-2">
                  <PersonIdentity person={person} />
                  <Checkbox aria-label={`Select ${person.name}`} isSelected={memberIds.includes(person.id)} onChange={checked => setMemberIds(current => checked ? [...new Set([...current, person.id])] : current.filter(id => id !== person.id))} />
                </div>
              ) : (
                <AriaButton onPress={() => onChoosePerson(person)} aria-label={`Message ${person.name}`} className={state => `flex min-h-14 w-full items-center gap-2 px-2 py-2 text-left ${personRow(state)}`}>
                  <PersonIdentity person={person} />
                  <ChevronRight styles={chevronIcon} />
                </AriaButton>
              )}
            </li>
          ))}
        </ul>
        {contactState}
        {!contactState && visiblePeople.length === 0 && <p className={`m-0 py-4 text-center ${identityRole}`}>No people found.</p>}
        {isGroup && (
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
            <span className={identityRole}>{memberIds.length + 1} total members including you</span>
            <Button variant="accent" isDisabled={!groupName.trim() || memberIds.length < 2} onPress={() => onCreateGroup(groupName, memberIds)}>Create group</Button>
          </div>
        )}
      </div>
    </Content>
  );

  return isDesktop ? (
    <Dialog size="M" isDismissible>
      <Heading>{title}</Heading>
      {content}
    </Dialog>
  ) : (
    <FullscreenDialog variant="fullscreenTakeover" aria-label={title} UNSAFE_className={styles.fullscreen}>
      <Heading>
        <span className="flex w-full items-center justify-between gap-3">
          <span>{title}</span>
          <CloseButton onPress={onDismiss} />
        </span>
      </Heading>
      {content}
    </FullscreenDialog>
  );
}
