import { useEffect, useRef, type PointerEvent, type MouseEvent } from "react";

const holdDuration = 500;
const moveTolerance = 10;
const interactive = "button, a, input, textarea, select, [role='button'], [contenteditable=true]";

export function useBubbleLongPress(onLongPress: () => void) {
  const pending = useRef<{ timer: number; pointerId: number; x: number; y: number } | null>(null);

  useEffect(() => () => window.clearTimeout(pending.current?.timer), []);

  function cancel() {
    window.clearTimeout(pending.current?.timer);
    pending.current = null;
  }

  return {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.pointerType !== "touch" || !event.isPrimary) {
        if (event.pointerType === "touch") cancel();
        return;
      }
      if (event.target instanceof Element && event.target.closest(interactive)) return;
      cancel();
      pending.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        timer: window.setTimeout(onLongPress, holdDuration),
      };
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      const press = pending.current;
      if (press?.pointerId !== event.pointerId) return;
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > moveTolerance) cancel();
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onContextMenu(event: MouseEvent<HTMLDivElement>) {
      if (pending.current) event.preventDefault();
    },
  };
}
