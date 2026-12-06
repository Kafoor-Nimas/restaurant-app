import AboutPreview from "@/components/home/AboutPreview";
import CallToAction2 from "@/components/home/CallToAction";
import Categories from "@/components/home/Categories";
import Hero from "@/components/home/Hero";
import PopularMenu from "@/components/home/PopularMenu";

import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <PopularMenu />
      <WhyChooseUs />
      <AboutPreview />
      <CallToAction2 />
    </>
  );
}
