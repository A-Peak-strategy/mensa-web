import { QuoteForm } from "@/components/sections/quote-form";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "Get a Custom Quote — Mensa Eatery",
  description:
    "Request a personalized quote for your event, catering, or custom orders. Tell us your vision and we'll bring it to life.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Get a Quote"
        subtitle="Tell us about your vision and we'll craft a personalized experience just for you."
        image="/img/reservation.jpg"
      />
      <QuoteForm />
    </>
  );
}
