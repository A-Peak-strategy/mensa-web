import { MenuSection } from "@/components/sections/menu-section";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "Menu — Mensa Eatery",
  description:
    "Check our yummy menu. Fresh bakes, custom cakes, pastries, and handcrafted treats.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        title="Menu"
        subtitle="Our delicious selection of fresh bakes, cakes, and pastries."
      />
      <MenuSection />
    </>
  );
}
