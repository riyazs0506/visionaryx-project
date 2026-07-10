import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MissionDossier from "@/components/MissionDossier";
import CommandPalette from "@/components/CommandPalette";
import AssistantHUD from "@/components/AssistantHUD";
import Hero from "@/components/sections/Hero";
import Featured from "@/components/sections/Featured";
import MissionGrid from "@/components/sections/MissionGrid";
import Workflow from "@/components/sections/Workflow";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <MissionDossier />
      <CommandPalette />
      <AssistantHUD />
      <Hero />
      <Featured />
      <MissionGrid />
      <Workflow />
      <CTA />
      <Footer />
    </main>
  );
}
