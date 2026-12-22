"use client";

import { Button } from "@react-spectrum/s2/Button";
import { DialogContainer } from "@react-spectrum/s2/Dialog";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import CollectionPagination from "../CollectionPagination";
import layout from "../ClientCollection.module.css";
import css from "./MyRequests.module.css";
import CollectionToolbar from "./CollectionToolbar";
import QuickPreview from "./QuickPreview";
import RequestCollection from "./RequestCollection";
import RequestDetail from "./RequestDetail";
import ServiceTabs from "./ServiceTabs";
import { useMyRequests } from "./useMyRequests";

export default function MyRequests({ initialRequestId, onCreateRequest }: { initialRequestId?: string; onCreateRequest?: () => void }) {
  const state = useMyRequests(initialRequestId);
  const { selected, preview, cancelCandidate, setCancelCandidate, confirmCancellation } = state;
  const paginated = state.view === "table" || state.view === "list";

  if (selected) return <RequestDetail request={selected} onBack={state.closeDetail} />;

  return <>
    <ServiceTabs selected={state.service} onChange={state.changeService}>
      <div className={layout.content}>
        <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh untuk pratinjau.</p>
        <CollectionToolbar filters={state.filters} view={state.view} onViewChange={state.setView} onFilterChange={state.changeFilter} onReset={state.resetFilters} />
        {state.filtered.length ? <RequestCollection rows={paginated ? state.rows : state.filtered} view={state.view} onPreview={state.setPreview} onDetail={state.setSelected} onCancel={setCancelCandidate} /> :
          <section role="status" className={css.emptyState}>
            <h3 className={style({ font: "heading-sm" })}>{state.hasRequests ? "No matching requests" : "No requests yet"}</h3>
            <p className={style({ font: "body-sm", color: "neutral-subdued" })}>{state.hasRequests ? "Try adjusting your search or filters." : "Create a request to get started."}</p>
            {state.hasRequests ? <Button variant="secondary" onPress={state.resetFilters}>Clear Filters</Button> : <Button variant="accent" isDisabled={!onCreateRequest} onPress={onCreateRequest}>Create Request</Button>}
          </section>}
        {paginated && <CollectionPagination itemLabel="request" {...state.pagination} />}
      </div>
    </ServiceTabs>
    <DialogContainer onDismiss={() => state.setPreview(undefined)}>
      {preview && <QuickPreview request={preview} onDetail={() => { state.setPreview(undefined); state.setSelected(preview); }} onClose={() => state.setPreview(undefined)} />}
    </DialogContainer>
    <DialogContainer onDismiss={() => setCancelCandidate(undefined)}>
      {cancelCandidate && <AlertDialog title="Batalkan request contoh?" variant="destructive" cancelLabel="Kembali" primaryActionLabel="Batalkan request" autoFocusButton="cancel" onPrimaryAction={confirmCancellation}>
        Batalkan {cancelCandidate.name}? Perubahan hanya berlaku pada pratinjau ini.
      </AlertDialog>}
    </DialogContainer>
  </>;
}
