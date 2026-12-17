import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Resources",
  description: "Browse Auth0 demos, event playbooks, agent skills, presentations, and local partner guides.",
  path: "/resources",
});
export default function Page() {
  return <Catalog section="resources" items={entries()} />;
}
