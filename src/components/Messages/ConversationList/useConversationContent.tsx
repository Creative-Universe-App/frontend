import { Button } from "@react-spectrum/s2/Button";
import { useCallback, useEffect, useMemo, useState, type Ref } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { MenuTrigger, Menu, MenuItem, Text } from "@react-spectrum/s2/Menu";
import Edit from "@react-spectrum/s2/icons/Edit";
import Chat from "@react-spectrum/s2/icons/Chat";
import UserGroup from "@react-spectrum/s2/icons/UserGroup";
import { AlertDialog, DialogContainer } from "@react-spectrum/s2/AlertDialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { PageHeader } from "@/components/PageHeader";
import ConversationFilters from "./ConversationFilters";
import ConversationList from "./ConversationList";
import ComposeDialog from "./ComposeDialog";
import type { ComposeMode, Conversation, ConversationAction, MessagePerson } from "../messages.types";

interface ConversationPanelProps {
  items: Conversation[];
  archivedItems: Conversation[];
  onAction: (action: ConversationAction, item: Conversation) => void | Promise<void>;
  activeId?: string;
  onOpen: (id: string) => void;
  onStartDirect: (person: MessagePerson) => void | Promise<void>;
  onCreateGroup: (name: string, memberIds: string[]) => boolean;
  isDesktop: boolean;
  live?: boolean;
  loading?: boolean;
  loadError?: boolean;
  refreshInbox?: () => void;
  canCompose?: boolean;
  headingRef: Ref<HTMLHeadingElement>;
}

const headerLayout = "px-4 pt-3";
const heading = style({ font: "heading-xl", margin: 0 });

export function useConversationContent({ items, archivedItems, activeId, onOpen, onAction, onStartDirect, onCreateGroup, isDesktop, headingRef, live, loading, loadError, refreshInbox, canCompose }: ConversationPanelProps) {
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [compose, setCompose] = useState<{ mode: ComposeMode; key: string } | null>(null);
  const [openSwipeId, setOpenSwipeId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Conversation | null>(null);
  const [feedback, setFeedback] = useState("");
  const search = query.trim().toLowerCase();

  useEffect(() => {
    if (!openSwipeId) return;
    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest("[data-swipe-id]")?.getAttribute("data-swipe-id") !== openSwipeId) {
        setOpenSwipeId(null);
      }
    }
    const desktop = window.matchMedia("(min-width: 48rem)");
    function dismiss() { setOpenSwipeId(null); }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", dismiss);
    };
  }, [openSwipeId]);

  const runAction = useCallback(async (action: ConversationAction, item: Conversation) => {
    setOpenSwipeId(null);
    if (action === "delete") {
      setDeleteTarget(item);
      return;
    }
    try { await onAction(action, item); } catch { return; }
    setFeedback(action === "pin"
      ? `${item.name} ${item.isPinned ? "unpinned" : "pinned"}.`
      : `${item.name} ${item.isArchived ? "unarchived" : "archived"}.`);
  }, [onAction]);

  const changeSwipe = useCallback((id: string, open: boolean) => {
    setOpenSwipeId(current => open ? id : current === id ? null : current);
  }, []);

  const openItem = useCallback((id: string) => {
    setOpenSwipeId(null);
    onOpen(id);
  }, [onOpen]);

  const ordered = useMemo(() => {
    const matches = (selectedFilter === "archived" ? archivedItems : items).filter(item =>
      (selectedFilter !== "unread" || !item.isRead) &&
      (selectedFilter !== "groups" || item.isGroup) &&
      (!search || [item.name, item.preview].some(value => value.toLowerCase().includes(search)))
    );
    return [...matches.filter(item => item.isPinned), ...matches.filter(item => !item.isPinned)];
  }, [items, archivedItems, selectedFilter, search]);

  return (
    <>
      <ConversationFilters live={live} query={query} onQueryChange={value => { setQuery(value); setOpenSwipeId(null); }} selectedFilter={selectedFilter} onFilterChange={value => { setSelectedFilter(value); setOpenSwipeId(null); }} searchSize={isDesktop ? "L" : "M"} header={(
        <PageHeader title="Messages" headingRef={headingRef} headingTabIndex={-1} className={headerLayout} headingClassName={heading} />
      )} tabAction={(!live || canCompose) &&
          <MenuTrigger direction="bottom" align="end">
            <ActionButton isQuiet size="M" aria-label="Compose"><Edit /></ActionButton>
            <Menu onAction={key => {
              if (key !== "message" && key !== "group") return;
              setOpenSwipeId(null);
              setCompose({ mode: key, key: crypto.randomUUID() });
            }}>
              <MenuItem id="message" textValue="New message"><Chat /><Text slot="label">New message</Text></MenuItem>
              {!live && <MenuItem id="group" textValue="New group"><UserGroup /><Text slot="label">New group</Text></MenuItem>}
            </Menu>
          </MenuTrigger>
      }>
        {loading ? <p className="px-4 py-3" role="status">Loading conversations…</p> : loadError ? (
          <div className="flex items-center gap-3 px-4 py-3" role="alert">
            <span>Could not load conversations.</span>
            <Button variant="secondary" onPress={refreshInbox}>Try again</Button>
          </div>
        ) : <ConversationList items={ordered} activeId={activeId} isDesktop={isDesktop} openSwipeId={openSwipeId} onOpenChange={changeSwipe} onOpen={openItem} onAction={runAction} emptyMessage={selectedFilter === "archived" && !search ? "No archived conversations." : "No conversations found."} />}
      </ConversationFilters>
      <span className="sr-only" role="status">{feedback}</span>
      <DialogContainer onDismiss={() => setCompose(null)}>
        {compose && (
          <ComposeDialog
            key={compose.key}
            mode={compose.mode}
            live={live}
            isDesktop={isDesktop}
            onDismiss={() => setCompose(null)}
            onChoosePerson={person => {
              setSelectedFilter(archivedItems.some(item => item.id === person.id) ? "archived" : "all");
              setQuery("");
              setCompose(null);
              void onStartDirect(person);
            }}
            onCreateGroup={(name, memberIds) => {
              if (!onCreateGroup(name, memberIds)) return;
              setSelectedFilter("groups");
              setQuery("");
              setCompose(null);
            }}
          />
        )}
      </DialogContainer>
      <DialogContainer onDismiss={() => setDeleteTarget(null)}>
        {deleteTarget && (
          <AlertDialog
            variant="destructive"
            title="Delete conversation?"
            cancelLabel="Cancel"
            primaryActionLabel="Delete"
            autoFocusButton="cancel"
            onPrimaryAction={() => {
              onAction("delete", deleteTarget);
              setFeedback(`${deleteTarget.name} deleted.`);
              setDeleteTarget(null);
            }}
          >
            This will remove the conversation with {deleteTarget.name} from this prototype, including its messages.
          </AlertDialog>
        )}
      </DialogContainer>
    </>
  );
}
