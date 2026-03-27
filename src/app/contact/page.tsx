import { Contact } from "@/components/sections/contact";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "Contact — Mensa Eatery",
  description:
    "Get in touch. WhatsApp, phone, email, and opening hours for Mensa Eatery.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Need help? Reach us anytime — we’re here for you."
      />
      <Contact />
    </>
  );
}
