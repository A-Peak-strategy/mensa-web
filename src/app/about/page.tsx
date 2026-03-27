import { About } from "@/components/sections/about";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "About — Mensa Eatery",
  description:
    "The Spirit of Baking. Learn more about Mensa Eatery — warm hospitality, timeless flavors, and handcrafted treats.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        subtitle="The Spirit of Baking — from warm hospitality to bold flavors, every detail tells a story."
      />
      <About />
    </>
  );
}
