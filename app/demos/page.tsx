import { Catalog } from "@/components/roadshow/catalog";
import { entries } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Demos",
  description: "Runnable Auth0 demos and workshops built by Developer Relations for meetups, booths, and talks.",
  path: "/demos",
});
export default function Page() {
  return <Catalog section="demos" items={entries().filter((item) => item.kind === "demo")} />;
}
