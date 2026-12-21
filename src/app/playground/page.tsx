"use client";

import { Container } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const pages = [
  { label: "ODCS Design", href: "/playground/odcs-design" },
  { label: "Components", href: "/playground/components" },
  { label: "Typography", href: "/playground/typography" },
  { label: "Navbar", href: "/playground/navbar" },
  { label: "SideNav", href: "/playground/sidenav" },
  { label: "Sidebar Item", href: "/playground/sidebar-item" },
  { label: "Shared UI Patterns", href: "/playground/shared-ui-patterns" },
  { label: "Layout: Header Only", href: "/playground/layout" },
  { label: "Layout: Header + Side Navigation", href: "/playground/layout/header-side" },
  { label: "Action Menu", href: "/playground/action-menu" },
  { label: "Picker", href: "/playground/picker" },
  { label: "Showcase Card", href: "/playground/showcase-card" },
  { label: "Operational Attention", href: "/playground/operational-attention" },
  { label: "Quick Actions", href: "/playground/quick-actions" },
];

export default function PlaygroundPage() {
  return (
    <Container variant="compact" className="flex-1 py-8">
      <h1 className={style({ font: "title-xl" })}>UI Playground</h1>
      <p className={`mt-2 ${style({ font: "body", color: "gray-700" })}`}>
        Creative Universe · Component previews
      </p>
      <div className="mt-4"><Link href="/">Back to Home</Link></div>
      <nav aria-label="Component previews" className="mt-6">
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {pages.map(page => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
