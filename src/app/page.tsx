import { Hero } from "@/components/sections/hero";
import { Venture } from "@/components/sections/venture";
import { Founder } from "@/components/sections/founder";
import { Approach } from "@/components/sections/approach";
import { Work } from "@/components/sections/work";
import { Contact } from "@/components/sections/contact";

// Single landing page. Every section is static: no request-time data.
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Hero />
      <Venture />
      <Founder />
      <Approach />
      <Work />
      <Contact />
    </main>
  );
}
