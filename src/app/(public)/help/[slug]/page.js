import { notFound } from "next/navigation";
import HelpPage from "@/features/support/components/HelpPage";
import { getHelpPage, getHelpSlugs } from "@/features/support/data/helpContent";

export function generateStaticParams() {
  return getHelpSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getHelpPage(slug);
  if (!page) notFound();
  return { title: page.title, description: page.description, alternates: { canonical: `/help/${slug}` } };
}

export default async function HelpRoute({ params }) {
  const { slug } = await params;
  const page = getHelpPage(slug);
  if (!page) notFound();
  return <HelpPage page={page} />;
}
