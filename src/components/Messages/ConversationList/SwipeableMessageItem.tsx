import { memo, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageItem from "../MessageItem";
import { ACTION_WIDTH, MessageActionMenu, MessageActions } from "../MessageActions";
import type { Conversation, ConversationAction } from "../messages.types";

interface SwipeableMessageItemProps {
  item: Conversation;
  isSelected: boolean;
  isDesktop: boolean;
  isOpen: boolean;
  onOpenChange: (id: string, open: boolean) => void;
  onOpen: (id: string) => void;
  onAction: (action: ConversationAction, item: Conversation) => void;
}

interface Gesture {
  pointerId: number;
  x: number;
  y: number;
  base: number;
  intent: "pending" | "horizontal";
}

const INTENT_THRESHOLD = 8;
const SNAP_THRESHOLD = 0.35;

const rowSurface = style({ backgroundColor: "layer-2" });

function SwipeableMessageItem({ item, isSelected, isDesktop, isOpen, onOpenChange, onOpen, onAction }: SwipeableMessageItemProps) {
  const width = ACTION_WIDTH * (item.live ? 1 : item.isArchived ? 2 : 3);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressPress = useRef(false);
  const offset = dragOffset ?? (isOpen ? -width : 0);
  const rowRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);
  const dragFrame = useRef(0);
  const pendingOffset = useRef(0);

  useEffect(() => () => cancelAnimationFrame(dragFrame.current), []);

  // Pointer geometry is measured at runtime, not a static view style.
  useLayoutEffect(() => {
    swipeRef.current?.style.setProperty("--swipe-offset", `${offset}px`);
  }, [offset]);

  function start(event: PointerEvent<HTMLDivElement>) {
    suppressPress.current = false;
    if (!event.isPrimary || event.pointerType === "mouse" || window.matchMedia("(min-width: 48rem)").matches) return;
    if (event.target instanceof Element && event.target.closest("[data-action-menu]")) return;
    gesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, base: isOpen ? -width : 0, intent: "pending" };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current;
    if (!current || event.pointerId !== current.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (current.intent === "pending") {
      if (Math.abs(dx) < INTENT_THRESHOLD && Math.abs(dy) < INTENT_THRESHOLD) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        gesture.current = null;
        return;
      }
      current.intent = "horizontal";
      suppressPress.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      // Parent owns the single revealed row.
      onOpenChange(item.id, true);
    }
    pendingOffset.current = Math.max(-width, Math.min(0, current.base + dx));
    if (!dragFrame.current) {
      dragFrame.current = requestAnimationFrame(() => {
        dragFrame.current = 0;
        setDragOffset(pendingOffset.current);
      });
    }
  }

  function finish(event: PointerEvent<HTMLDivElement>, canceled = false) {
    const current = gesture.current;
    if (!current || event.pointerId !== current.pointerId) return;
    gesture.current = null;
    cancelAnimationFrame(dragFrame.current);
    dragFrame.current = 0;
    if (current.intent === "horizontal") {
      const finalOffset = Math.max(-width, Math.min(0, current.base + event.clientX - current.x));
      const open = canceled ? current.base < 0
        : current.base < 0 ? finalOffset < -width * (1 - SNAP_THRESHOLD)
        : finalOffset < -width * SNAP_THRESHOLD;
      onOpenChange(item.id, open);
    }
    setDragOffset(null);
  }

  function activate(action: ConversationAction) {
    onOpenChange(item.id, false);
    // Restore focus to the surviving row before the action controls are hidden.
    rowRef.current?.querySelector<HTMLElement>("[data-conversation-id]")?.focus({ preventScroll: true });
    onAction(action, item);
  }

  return (
    <div ref={rowRef} data-swipe-id={item.id} data-desktop-actions={isDesktop || undefined} className="group relative overflow-hidden">
      {!isDesktop && (
        <div className={`absolute inset-y-0 right-0 flex md:hidden ${rowSurface}`} inert={!isOpen} aria-hidden={!isOpen}>
          <MessageActions item={item} onAction={activate} />
        </div>
      )}
      <div
        className={`relative flex min-w-0 items-center max-md:touch-pan-y max-md:select-none max-md:translate-x-[var(--swipe-offset,0px)] ${dragOffset === null ? "motion-safe:transition-transform motion-safe:duration-150" : ""} ${rowSurface}`}
        ref={swipeRef}
        onPointerDownCapture={start}
        onPointerMoveCapture={move}
        onPointerUpCapture={event => finish(event)}
        onPointerCancel={event => finish(event, true)}
        onLostPointerCapture={event => finish(event, true)}
        onKeyDownCapture={() => { suppressPress.current = false; }}
        onClickCapture={event => {
          if (suppressPress.current) {
            suppressPress.current = false;
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <div className="min-w-0 flex-1">
          <MessageItem item={item} isSelected={isSelected} showInteractionFeedback={isDesktop} showPin density="compact" onOpen={() => {
            if (suppressPress.current) return;
            if (isOpen) onOpenChange(item.id, false);
            else onOpen(item.id);
          }} />
        </div>
        {isDesktop && (
          <div data-action-menu className="absolute inset-y-0 end-2 hidden items-center md:flex md:pointer-fine:pointer-events-none md:pointer-fine:opacity-0 md:group-hover:pointer-events-auto md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:opacity-100 md:has-[[aria-expanded=true]]:opacity-100">
            <MessageActionMenu item={item} onAction={activate} />
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(SwipeableMessageItem);
