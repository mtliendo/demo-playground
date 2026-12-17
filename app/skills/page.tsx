import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Skills",
  description: "Agent skills for building and integrating Auth0 faster across coding assistants.",
  path: "/skills",
});
export default function Page() {
  return <Catalog section="skills" items={entries().filter((item) => item.kind === "skill")} />;
}
