"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import AboutStrip from "@/components/AboutStrip";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full overflow-hidden">
      <Navbar />
      <Hero />
      <AboutStrip />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}