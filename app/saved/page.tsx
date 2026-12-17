import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Saved",
  description: "Your bookmarked Auth0 demos, playbooks, talks, and event resources.",
  path: "/saved",
});
export default function Page() {
  return <Catalog section="saved" items={entries()} />;
}
