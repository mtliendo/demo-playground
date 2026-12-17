import Link from "next/link";
import { EventGrid } from "@/components/roadshow/catalog";
import { Icon } from "@/components/roadshow/icon";
import { events } from "@/lib/roadshow";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Event formats",
  description: "Event formats and playbooks for running Auth0 meetups, workshops, hackathons, dinners, and webinars.",
  path: "/playbooks",
});
export default function Playbooks() {
  return (
    <>
      <Link href="/" className="back">
        <Icon name="back" size={17} /> Home
      </Link>
      <EventGrid items={events()} />
    </>
  );
}
