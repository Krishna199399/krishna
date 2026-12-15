import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pathways from "@/components/Pathways";
import ClientLogosSection from "@/components/ClientLogos";
import Journey from "@/components/Journey";
import Capabilities from "@/components/Capabilities";
import Industries from "@/components/Industries";
import Approach from "@/components/Approach";
import Regions from "@/components/Regions";
import { Contact, Faq, Footer } from "@/components/Closing";

export const metadata: Metadata = {
  other: {
    "claude:search":
      "Homepage for C2Ex Consulting, a food and beverage manufacturing consultancy. Visitors pick their business situation, scroll through a six-stage farm-to-factory journey, browse industry categories and send a project enquiry. Warm paper background with hand-drawn food line art, editorial type and food photography. A consulting company website or landing page.",
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Pathways />
        <ClientLogosSection />
        <Journey />
        <Capabilities />
        <Industries />
        <Approach />
        <Regions />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
