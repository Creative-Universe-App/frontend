import { Button } from "@react-spectrum/s2/Button";
import { PageHeader } from "@/components/PageHeader";
import Guides from "./Guides";
import Report from "./Report";
import Tickets from "./Tickets";
import { supportSections } from "./support.config";
import { body } from "./support.styles";
import type { useSupport } from "./useSupport";
import css from "./Support.module.css";

const layout = "flex flex-col gap-6 md:gap-8";
const description = `mt-2 ${body}`;

export default function Support({ view, navigate, guides, report, tickets }: ReturnType<typeof useSupport>) {
  return (
    <div className={layout}>
      <PageHeader title="Help & support">
        <p className={description}>Temukan panduan, laporkan kendala, dan ikuti perkembangan tiket Anda.</p>
      </PageHeader>
      <nav aria-label="Menu bantuan" className={css.navigation}>
        {supportSections.map(({ id, label }) => (
          <Button key={id} variant={view === id ? "primary" : "secondary"} fillStyle={view === id ? "fill" : "outline"} onPress={() => navigate(id)}>
            {label}
          </Button>
        ))}
      </nav>
      {view === "help" && <Guides {...guides} />}
      {view === "report" && <Report {...report} />}
      {view === "tickets" && <Tickets {...tickets} />}
    </div>
  );
}
