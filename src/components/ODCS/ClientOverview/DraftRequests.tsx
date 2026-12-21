import { Link } from "@react-spectrum/s2/Link";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { clientDraftExamples, draftCompleteness, draftDate } from "../clientDrafts.data";
import css from "./Overview.module.css";

const label = style({ font: "ui-xs", color: "neutral-subdued" });
const value = style({ font: "ui-sm" });
const recentDrafts = [...clientDraftExamples].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 3);

export default function DraftRequests() {
  return <section aria-labelledby="odcs-draft-summary-heading" className="flex min-w-0 flex-col gap-2">
    <div className={css.activeHeader}>
      <h2 id="odcs-draft-summary-heading" className={style({ font: "title", fontWeight: "medium", color: "heading" })}>Draft Requests</h2>
      <Link href="#odcs-drafts" isStandalone>View All</Link>
    </div>
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
      <ul className={css.activeList} aria-labelledby="odcs-draft-summary-heading">
        {recentDrafts.map(draft => <li className={css.draftRow} key={draft.id}>
          <div className={css.activeCell}><span className={style({ font: "ui" })}>{draft.name}</span><span className={label}>{draft.type} · {draft.id}</span></div>
          <div className={css.activeCell}><span className={label}>Completeness</span><span className={value}>{draftCompleteness(draft)}%</span></div>
          <div className={css.activeCell}><span className={label}>Last Updated</span><span className={value}>{draftDate(draft.updated)}</span></div>
          <LinkButton href={`#odcs-drafts?draft=${encodeURIComponent(draft.id)}`} variant="secondary" size="S" aria-label={`Continue editing ${draft.name}`}>Continue Editing</LinkButton>
        </li>)}
      </ul>
    </div>
  </section>;
}
