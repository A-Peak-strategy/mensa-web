import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { WhyUs } from "@/components/sections/why-us";
// import { Stats } from "@/components/sections/stats";
import { MenuSection } from "@/components/sections/menu-section";
import { Events } from "@/components/sections/events";
// import { Chefs } from "@/components/sections/chefs";
// import { Testimonials } from "@/components/sections/testimonials";
import { BookATable } from "@/components/sections/book-a-table";
import { Gallery } from "@/components/sections/gallery";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      {/* <Stats /> */}
      <MenuSection />
      <Events />
      {/* <Chefs /> */}
      {/* <Testimonials /> */}
      <BookATable />
      <Gallery />
      <Contact />
    </>
  );
}
