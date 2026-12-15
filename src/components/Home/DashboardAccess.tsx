import { LinkButton } from "@react-spectrum/s2/LinkButton";

export default function DashboardAccess({ href }: { href: string }) {
  return (
    <LinkButton href={href} size="M" variant="primary">
      Dashboard
    </LinkButton>
  );
}
