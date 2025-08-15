"use client";

import AboutSection from "@/components/home/about-section";
import Banner from "@/components/home/banner";
import EventHome from "@/components/home/event";
import Faq from "@/components/home/faq";
import Formation from "@/components/home/formation";
import JoinUs from "@/components/home/join-us";
import Pricing from "@/components/home/pricing";
import Programm from "@/components/home/program";
import Separate from "@/components/home/separate";
import Stick from "@/components/home/stick";
import Testimonial from "@/components/home/testimonial";
import Newsletter from "@/components/newsletter";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true, // mettre false si tu veux que ça joue même au reload
      offset: 50, // déclenche juste avant visibilité
    });
  }, []);

  return (
    <div className="overflow-hidden min-h-screen bg-gradient-to-br transition-colors duration-300 ">
      <Banner />
      <Stick />
      <AboutSection />
      <Programm />
      <JoinUs />
      <Formation />
      <Separate />
      <EventHome />
      <Pricing />
      <Faq />
      <Testimonial />
      <Newsletter />
    </div>
  );
}
