import { EventsPageContent } from "@/components/sections/events-page-content";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "Events & Catering — Mensa Eatery",
  description:
    "From our kitchen to your occasion. Birthday parties, high tea, brunch, anniversaries, and themed events.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events & Catering"
        subtitle="From our kitchen to your occasion — whether it's a cozy brunch or a lavish celebration."
        image="/img/events-5.jpg"
      />
      <EventsPageContent />
    </>
  );
}
