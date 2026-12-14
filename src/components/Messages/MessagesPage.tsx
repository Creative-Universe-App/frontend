import type { ReactNode, Ref } from "react";
import { Container } from "@/components/Layout";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface MessagesPageProps {
  hasSelection: boolean;
  listRef: Ref<HTMLDivElement>;
  threadRef: Ref<HTMLElement>;
  list: ReactNode;
  showThread: boolean;
  thread: ReactNode;
}

const workspace = "flex min-h-0 min-w-0 flex-1 flex-col md:flex-row md:overflow-hidden md:pr-4";
const workspaceSurface = style({ backgroundColor: "layer-2" });
const listLayout = "min-h-0 min-w-0 flex-1 flex-col md:flex md:w-[clamp(320px,32vw,380px)] md:flex-none md:overflow-hidden";
const listSurface = style({ backgroundColor: "layer-2", borderColor: "gray-200" });
const threadLayout = "min-h-0 min-w-0 flex-1 flex-col overflow-hidden md:flex md:rounded-t-xl md:border md:border-solid";
const threadSurface = style({ backgroundColor: "layer-2", borderColor: "gray-200" });
const emptyState = `flex flex-1 items-center justify-center p-6 ${style({ font: "body", color: "gray-700" })}`;

export default function MessagesPage({ hasSelection, listRef, threadRef, list, showThread, thread }: MessagesPageProps) {
  return (
    <Container variant="full" className={`${workspace} ${hasSelection ? "overflow-hidden" : ""} ${workspaceSurface}`}>
      <div ref={listRef} className={`${listLayout} ${hasSelection ? "hidden" : "flex"} ${listSurface}`}>
        <aside aria-label="Conversation list" className="flex min-h-0 flex-1 flex-col">{list}</aside>
      </div>
      <section ref={threadRef} aria-label="Conversation workspace" className={`${threadLayout} ${hasSelection ? "flex" : "hidden"} ${threadSurface}`}>
        {showThread && (thread ?? <div className={emptyState}>Select a conversation to get started.</div>)}
      </section>
    </Container>
  );
}
