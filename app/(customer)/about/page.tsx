import type { Metadata } from "next";
import AboutHeroBento from "@/components/about/AboutHeroBento";
import StoryMissionBento from "@/components/about/StoryMissionBento";
import PhilosophyBento from "@/components/about/PhilosophyBento";
import AboutCtaBanner from "@/components/about/AboutCtaBanner";

export const metadata: Metadata = {
  title: "SAVORÉ — Our Story, Our Passion",
  description:
    "SAVORÉ is a neighborhood dining room and kitchen dedicated to seasonal ingredients, unhurried hospitality, and dishes crafted from scratch every morning.",
};

export default function AboutPage() {
  return (
    <div className="bg-surface py-10 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col gap-8">
        <AboutHeroBento />
        <StoryMissionBento />
        <PhilosophyBento />
        <AboutCtaBanner />
      </div>
    </div>
  );
}
