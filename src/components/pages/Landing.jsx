import Contact from "./Contact";
import Features from "./Features";
import Pricing from "./Pricing";

export default function Landing() {
  return (
    <div className="scroll-smooth">
      <section id="hero" className="min-h-screen scroll-mt-24 w-full">
        <div className="w-full object-cover object-center min-h-screen">
          <img src="HEROHEAD.jpg" alt="hero img" className="min-w-14" />
        </div>
      </section>
      <Features />
      <Pricing />
      <Contact />
    </div>
  );
}
