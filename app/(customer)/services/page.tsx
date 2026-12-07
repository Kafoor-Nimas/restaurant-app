"use client";

import { useState } from "react";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceChapters from "@/components/services/ServiceChapters";
import PrivateDiningHighlight from "@/components/services/PrivateDiningHighlight";
import ServicesCta from "@/components/services/ServicesCta";
import ContactModal from "@/components/services/ContactModal";

export default function ServicesPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <ServicesHero />
      <ServiceChapters />
      <PrivateDiningHighlight onOpenContact={() => setIsContactOpen(true)} />
      <ServicesCta onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}