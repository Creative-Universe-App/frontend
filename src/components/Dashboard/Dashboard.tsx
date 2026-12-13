"use client";

import { useState } from "react";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Home from "@react-spectrum/s2/icons/Home";
import User from "@react-spectrum/s2/icons/User";
import TaskList from "@react-spectrum/s2/icons/ListBulleted";
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import Settings from "@react-spectrum/s2/icons/Settings";
import { Layout } from "@/components/Layout";
import { NavigationItem } from "@/components/AppSideNav";
import DashboardSection from "./DashboardSection";
import css from "./Dashboard.module.css";

type Kind = "management" | "admin";
const text = style({ font: "body", color: "neutral" });
const muted = style({ font: "body-sm", color: "neutral-subdued" });
const title = style({ font: "heading-xl", color: "neutral" });
const panel = style({ backgroundColor: "base", borderColor: "gray-200" });
const badge = style({ backgroundColor: "gray-100", color: "neutral" });
const eyebrow = style({ color: "neutral-subdued" });
const members = [
  { name: "Nadia Putri", role: "Creative Designer", scope: "design" },
  { name: "Raka Pratama", role: "Creative Designer", scope: "design" },
  { name: "Dimas Saputra", role: "Creative Video", scope: "video" },
  { name: "Sinta Ayu", role: "Content Creator", scope: "video" },
];
const accounts = [
  { name: "Nadia Putri", description: "Creative · Creative Designer", status: "Aktif" },
  { name: "Raka Pratama", description: "Creative · Creative Designer", status: "Aktif" },
  { name: "Sinta Ayu", description: "Creative · Content Creator", status: "Aktif" },
];

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className={`${css.metric} ${panel}`}><p className={muted}>{label}</p><p className={`${css.number} ${text}`}>{value}</p><p className={`mt-2 ${muted}`}>{detail}</p></div>;
}

function Rows({ rows }: { rows: { title: string; description: string; status: string }[] }) {
  return <div className={`${css.panel} ${panel}`}>{rows.map(row => <div key={row.title} className={css.row}>
    <div><p className={text}>{row.title}</p><p className={`mt-1 ${muted}`}>{row.description}</p></div>
    <span className={`${css.status} ${badge}`}>{row.status}</span>
  </div>)}</div>;
}

function Unavailable({ text: message }: { text: string }) {
  return <div className={`${css.panel} ${panel}`}><div className={css.empty}><p className={text}>Data belum tersedia</p><p className={`mt-1 ${muted}`}>{message}</p></div></div>;
}

export default function Dashboard({ kind }: { kind: Kind }) {
  const isAdmin = kind === "admin";
  const [scope, setScope] = useState<"manager" | "spv">("manager");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("bulan-ini");
  const visibleMembers = members.filter(m => (scope === "manager" || m.scope === "design") && `${m.name} ${m.role}`.toLowerCase().includes(query.toLowerCase().trim()));
  const visibleAccounts = accounts.filter(a => `${a.name} ${a.description}`.toLowerCase().includes(query.toLowerCase().trim()));
  const sections = isAdmin ? [
    { id: "overview", title: "Ringkasan", Icon: Home }, { id: "accounts", title: "Akun", Icon: User }, { id: "decisions", title: "Persetujuan", Icon: TaskList }, { id: "tickets", title: "Tiket", Icon: HelpCircle }, { id: "activity", title: "Aktivitas", Icon: TaskList }, { id: "operations", title: "Operasional", Icon: Settings },
  ] : [
    { id: "overview", title: "Ringkasan", Icon: Home }, { id: "decisions", title: "Antrean keputusan", Icon: TaskList }, { id: "tickets", title: "Tiket", Icon: HelpCircle }, { id: "members", title: "Anggota Creative", Icon: User }, { id: "work", title: "Rekam kerja", Icon: FileIcon },
  ];
  const dashboardName = isAdmin ? "Admin dashboard" : "Management dashboard";
  return <Layout variant="header-side" contentLayout="single" contentBackground="layer-1" sideNav={{
    label: `Navigasi ${dashboardName}`, stateControl: "hamburger", children: <>{sections.map(({ id, title: label, Icon }) => <NavigationItem key={id} id={id} label={label} icon={<Icon />} href={`#${id}`} />)}</>,
  }}>
    <div lang="id" className={css.page}>
      <div className="flex flex-col gap-8">
        <header id="overview" className={css.hero}>
          <div><p className={`${css.eyebrow} ${eyebrow}`}>Creative Universe / {isAdmin ? "Administration" : "Management"}</p><h1 className={`mt-2 ${title}`}>{dashboardName}</h1><p className={`mt-2 ${muted}`}>{isAdmin ? "Pantau akun, dukungan, dan operasional portal dari satu tempat." : "Pantau keputusan dan aktivitas tim Creative sesuai cakupan kerja."}</p></div>
          {!isAdmin && <Picker label="Cakupan pratinjau" selectedKey={scope} onSelectionChange={key => { if (key === "manager" || key === "spv") setScope(key); }}><PickerItem id="manager">Manajer · Seluruh Creative</PickerItem><PickerItem id="spv">SPV · Design</PickerItem></Picker>}
        </header>
        <p className={muted}>Data contoh untuk pratinjau. Dashboard ini belum terhubung ke sumber data atau izin akses.</p>
        <div className={css.summary}>
          {isAdmin ? <><Metric label="Akun aktif" value="—" detail="Data belum tersedia" /><Metric label="Akun ditangguhkan" value="—" detail="Data belum tersedia" /><Metric label="Persetujuan Creative" value="—" detail="Menunggu sumber data" /><Metric label="Tiket masuk" value="—" detail="Menunggu sumber data" /></> : <><Metric label="Anggota Creative" value={String(scope === "manager" ? members.length : members.filter(m => m.scope === "design").length)} detail="Data contoh sesuai cakupan" /><Metric label="Keputusan menunggu" value="—" detail="Menunggu sumber data" /><Metric label="Tiket bantuan" value="—" detail="Menunggu sumber data" /><Metric label="Aktivitas periode ini" value="—" detail="Data belum tersedia" /></>}
        </div>
        {isAdmin ? <div className={css.columns}>
          <div className={css.stack}>
            <div id="accounts"><DashboardSection title="Pengelolaan akun" description="Cari dan tinjau akun serta status aksesnya.">
              <div className={css.toolbar}><TextField label="Cari akun" placeholder="Nama atau divisi" value={query} onChange={setQuery} /></div>
              {visibleAccounts.length ? <Rows rows={visibleAccounts.map(a => ({ title: a.name, description: a.description, status: a.status }))} /> : <div className={`${css.panel} ${panel} ${css.empty}`}><p className={muted}>Tidak ada akun contoh yang cocok.</p></div>}
              <p className={muted}>Direktori contoh; tindakan perubahan akun belum tersedia.</p>
            </DashboardSection></div>
            <div id="activity"><DashboardSection title="Aktivitas" description="Pantau riwayat tindakan akun, akses, dan operasional."><Unavailable text="Riwayat audit akan ditampilkan setelah sumber data terhubung." /></DashboardSection></div>
          </div>
          <div className={css.stack}>
            <div id="decisions"><DashboardSection title="Persetujuan Creative" description="Tinjau permohonan onboarding yang membutuhkan keputusan."><Unavailable text="Antrean persetujuan belum terhubung." /></DashboardSection></div>
            <div id="tickets"><DashboardSection title="Tiket bantuan" description="Pantau laporan dan tindak lanjut yang memerlukan perhatian."><Unavailable text="Antrean tiket belum terhubung." /><div><LinkButton href="/support" variant="secondary" fillStyle="outline">Buka Help &amp; Support</LinkButton></div></DashboardSection></div>
            <div id="operations"><DashboardSection title="Operasional" description="Status layanan, pemeriksaan, dan maintenance."><Rows rows={[{ title: "Database", description: "Belum ada hasil pemeriksaan", status: "Belum diperiksa" }, { title: "Doran", description: "Sumber layanan belum terhubung", status: "Tidak tersedia" }, { title: "Antrean & worker", description: "Belum ada hasil pemeriksaan", status: "Belum diperiksa" }, { title: "Backup & restore", description: "Laporan belum tersedia", status: "Tidak tersedia" }, { title: "Maintenance", description: "Status dan kontrol belum terhubung", status: "Tidak tersedia" }]} /><p className={muted}>Waktu pemeriksaan terakhir: belum tersedia. Kontrol maintenance belum terhubung.</p></DashboardSection></div>
          </div>
        </div> : <div className={css.columns}>
          <div className={css.stack}>
            <div id="decisions"><DashboardSection title="Antrean keputusan" description="Tinjau hal yang memerlukan keputusan dari modul terkait."><Unavailable text="Persetujuan Creative dan keputusan pekerjaan belum terhubung." /></DashboardSection></div>
            <div id="tickets"><DashboardSection title="Tiket bantuan" description="Laporan dalam antrean bersama sesuai izin Help & Support."><Unavailable text="Antrean dan penugasan tiket belum terhubung." /><div><LinkButton href="/support" variant="secondary" fillStyle="outline">Buka Help &amp; Support</LinkButton></div></DashboardSection></div>
            <div id="work"><DashboardSection title="Rekam kerja" description="Tinjau aktivitas anggota berdasarkan periode dan cakupan."><div className={css.toolbar}><Picker label="Periode" selectedKey={period} onSelectionChange={key => { if (key) setPeriod(String(key)); }}><PickerItem id="bulan-ini">Bulan ini</PickerItem><PickerItem id="bulan-lalu">Bulan lalu</PickerItem></Picker></div><Unavailable text="Aktivitas dari modul sumber belum tersedia untuk periode ini." /></DashboardSection></div>
          </div>
          <div className={css.stack}>
            <div id="members"><DashboardSection title="Anggota Creative" description={scope === "manager" ? "Pratinjau anggota di seluruh tim Creative." : "Pratinjau anggota dalam cakupan Design."}><TextField label="Cari anggota" placeholder="Nama atau peran" value={query} onChange={setQuery} />{visibleMembers.length ? <Rows rows={visibleMembers.map(member => ({ title: member.name, description: member.role, status: "Aktif" }))} /> : <div className={`${css.panel} ${panel} ${css.empty}`}><p className={muted}>Tidak ada anggota contoh yang cocok.</p></div>}<p className={muted}>Nama dan status di atas adalah data contoh.</p></DashboardSection></div>
            <DashboardSection title="Aktivitas Sub App" description="Ringkasan kegiatan dari modul dalam cakupan Anda."><Unavailable text="Indikator dan data sumber belum tersedia." /></DashboardSection>
            <DashboardSection title="Assessment" description="Penilaian dan pelaporan anggota mengikuti aturan Creative Space."><Unavailable text="Data assessment belum terhubung." /></DashboardSection>
          </div>
        </div>}
        <p className={`${css.footerNote} ${muted}`}>Akses, angka, dan tindakan pada tampilan ini merupakan pratinjau frontend. Otorisasi dan data sebenarnya harus diperiksa oleh sistem sumber.</p>
      </div>
    </div>
  </Layout>;
}

function FileIcon() { return <TaskList />; }
