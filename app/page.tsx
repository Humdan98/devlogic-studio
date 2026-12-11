import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { HOME_CHROME } from "@/components/layout/nav-config";
import { JsonLd, pageMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import OurWork from "@/components/home/OurWork";
import Technologies from "@/components/home/Technologies";
import Services from "@/components/home/Services";
import Expertise from "@/components/home/Expertise";
import Process from "@/components/home/Process";
import StatsBand from "@/components/home/StatsBand";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/home/Contact";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd route="/" />
      <PageShell chrome={HOME_CHROME} footer="home">
        <Hero />
        <OurWork />
        <Technologies />
        <Services />
        <Expertise />
        <Process />
        <StatsBand />
        <Testimonials />
        <Contact />
      </PageShell>
    </>
  );
}
