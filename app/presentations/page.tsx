import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Presentations",
  description: "Talk outlines, speaker notes, and rehearsal guides for Auth0 developer events.",
  path: "/presentations",
});
export default function Page() {
  return <Catalog section="presentations" items={entries().filter((item) => item.kind === "presentation")} />;
}
