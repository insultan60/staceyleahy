import Hero from "@/components/home/Hero";
import AreaMarquee from "@/components/home/AreaMarquee";
import Statement from "@/components/home/Statement";
import DealsRail from "@/components/home/DealsRail";
import NeighborhoodIndex from "@/components/home/NeighborhoodIndex";
import TwoPaths from "@/components/home/TwoPaths";
import JournalPreview from "@/components/home/JournalPreview";
import AboutTeaser from "@/components/home/AboutTeaser";
import Testimonials from "@/components/home/Testimonials";
import HomeGuide from "@/components/home/HomeGuide";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { agentSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={agentSchema} />
      <Hero />
      <AreaMarquee />
      <Statement />
      <DealsRail />
      <NeighborhoodIndex />
      <TwoPaths />
      <HomeGuide />
      <JournalPreview />
      <AboutTeaser />
      <Testimonials />
      <CtaBand />
    </>
  );
}
