import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { AttentionDetail, allAttentionItems } from "@/components/Home";

export function generateStaticParams() {
  return allAttentionItems.map(item => ({ id: item.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = allAttentionItems.find(entry => entry.id === id);
  if (!item) notFound();
  return (
    <Layout variant="header-only">
      <AttentionDetail item={item} />
    </Layout>
  );
}
