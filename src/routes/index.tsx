import { createFileRoute } from "@tanstack/react-router";
import {
  Nav,
  Hero,
  Logos,
  Services,
  FeaturedWork,
  WhyUs,
  Process,
  Testimonials,
  FAQSection,
  FinalCTA,
  Footer,
} from "@/components/site";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Logos />
      <Services />
      <FeaturedWork />
      <WhyUs />
      <Process />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}