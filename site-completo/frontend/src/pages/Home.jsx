import PageShell from "../components/layout/PageShell";
import Hero from "../components/home/Hero";
import AboutTeaser from "../components/home/AboutTeaser";
import JourneyGallery from "../components/home/JourneyGallery";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <AboutTeaser />
      <JourneyGallery />
    </PageShell>
  );
}
