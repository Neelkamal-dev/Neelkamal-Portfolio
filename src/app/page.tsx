import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { OtherProjects } from "@/components/sections/OtherProjects";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { AboutEducation } from "@/components/sections/AboutEducation";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col selection:bg-slate-200">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedWork />
        <OtherProjects />
        <Experience />
        <TechStack />
        <AboutEducation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
