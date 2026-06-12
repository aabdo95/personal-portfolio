import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

// Heavy / interactive client pieces are lazy-loaded so they don't block the
// initial paint. They're purely enhancement, so SSR is disabled.
const ParticleField = dynamic(
  () => import("@/components/background/ParticleField").then((m) => m.ParticleField),
  { ssr: false },
);
const ChatWidget = dynamic(
  () => import("@/components/chat/ChatWidget").then((m) => m.ChatWidget),
  { ssr: false },
);

export default function Home() {
  return (
    <>
      {/* Animated constellation background */}
      <ParticleField />

      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {/* Floating AI assistant — accessible from anywhere */}
      <ChatWidget />
    </>
  );
}
