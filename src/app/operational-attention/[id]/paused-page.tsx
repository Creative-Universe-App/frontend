import { notFound } from "next/navigation";
import { operationalQueues } from "@/components/OperationalAttention";
import { OperationalQueuePreview } from "@/components/OperationalAttention";

export function generateStaticParams() {
  return operationalQueues.map(item => ({ id: item.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = operationalQueues.find(entry => entry.id === id);
  if (!item) notFound();
  return <OperationalQueuePreview item={item} />;
}
