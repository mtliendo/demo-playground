import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "People & partners",
  description: "Find local hosts, speakers, and community partners for Auth0 developer events.",
  path: "/people",
});
export default function Page() {
  return <Catalog section="people" items={entries().filter((item) => item.kind === "city")} />;
}
