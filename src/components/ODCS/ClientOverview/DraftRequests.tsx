import { Link } from "@react-spectrum/s2/Link";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { Meter } from "@react-spectrum/s2/Meter";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { clientDraftExamples, draftCompleteness, draftDate } from "../clientDrafts.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const label = style({ font: "ui-xs", color: "neutral-subdued" });
const value = style({ font: "ui-sm" });
const recentDrafts = [...clientDraftExamples].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 3);

export default function DraftRequests() {
  return <CompactSection headingId="odcs-draft-summary-heading" title="Draft Requests" action={
      <Link href="#odcs-drafts" isStandalone>View All</Link>
  }>
    <div className={overviewSurface}>
      <ul className={css.draftList} aria-labelledby="odcs-draft-summary-heading">
        {recentDrafts.map(draft => <li className={css.draftRow} key={draft.id}>
          <div className={css.activeCell}>
            <span className={style({ font: "ui", fontWeight: "medium" })}>{draft.name}</span>
            <span className={label}>{draft.type}</span>
          </div>
          <Meter label="Completeness" aria-label={`Completeness: ${draft.name}`} value={draftCompleteness(draft)} size="S" styles={style({ width: "full" })} />
          <div className={css.activeCell}><span className={label}>Last Updated</span><span className={value}>{draftDate(draft.updated)}</span></div>
          <LinkButton href={`#odcs-drafts?draft=${encodeURIComponent(draft.id)}`} variant="secondary" fillStyle="outline" size="S" aria-label={`Continue editing ${draft.name}`}>Continue Editing</LinkButton>
        </li>)}
      </ul>
    </div>
  </CompactSection>;
}
