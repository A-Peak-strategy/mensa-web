import { Gallery } from "@/components/sections/gallery";
import { PageHero } from "@/components/layout/page-hero";

export const metadata = {
  title: "Gallery — Mensa Eatery",
  description: "Check our gallery of treats, events, and moments at Mensa Eatery.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A glimpse of our treats, events, and sweet moments."
      />
      <Gallery />
    </>
  );
}
