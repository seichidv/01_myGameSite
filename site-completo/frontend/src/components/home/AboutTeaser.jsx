import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";

export default function AboutTeaser() {
  return (
    <section className="bg-stone py-20 lg:py-28">
      <div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal as="h2" className="heading text-5xl sm:text-6xl lg:text-7xl">
          Cultivating Extraordinary Play
        </Reveal>

        <Reveal
          delay={2}
          className="space-y-6 text-lg leading-relaxed text-ink/90 lg:pt-2"
        >
          <p>
            Built with a passion for adventure, Newbie combines classic platforming with fresh and innovative ideas.
          </p>
          <p>
            Every challenge, environment, and feature is carefully designed to deliver an engaging 
            adventure filled with discovery, mystery, and memorable experiences.{" "}
            <Link
              to="/about"
              className="underline underline-offset-4 hover:opacity-60 transition-opacity"
            >
              Learn More
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
