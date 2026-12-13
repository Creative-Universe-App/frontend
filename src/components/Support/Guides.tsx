import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import Add from "@react-spectrum/s2/icons/Add";
import { SettingsSection } from "@/components/SettingsSection";
import { InformationList } from "@/components/InformationList";
import { guideItems } from "./support.config";
import { full, subtle } from "./support.styles";
import css from "./Guides.module.css";

interface GuidesProps {
  query: string;
  onQueryChange: (value: string) => void;
  onReport: () => void;
}

export default function Guides({ query, onQueryChange, onReport }: GuidesProps) {
  const matches = guideItems.filter(item => `${item.title} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <SettingsSection title="Panduan" description="Cari bantuan berdasarkan fitur atau topik sebelum membuat laporan.">
      <div className={css.contentWidth}>
        <TextField label="Cari panduan" value={query} onChange={onQueryChange} placeholder="Cari fitur atau topik" styles={full} />
      </div>
      {matches.length ? (
        <InformationList label="Panduan bantuan" items={matches.map(item => ({
          id: item.href,
          label: item.title,
          value: item.description,
          action: <a className={css.link} href={item.href}>Buka</a>,
        }))} />
      ) : (
        <p className={subtle}>Tidak ada panduan yang cocok. Coba kata kunci lain atau laporkan kendala.</p>
      )}
      <div><Button variant="accent" onPress={onReport}><Add />Laporkan kendala</Button></div>
    </SettingsSection>
  );
}
