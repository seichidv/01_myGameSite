import { Link } from "react-router-dom";
import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";

export default function Hero() {
  return (
    <section className="relative bg-mist">
      <div className="grid grid-cols-1 lg:grid-cols-[42%_58%]">

        <div className="order-2 flex flex-col justify-end gap-8 py-10 pl-[var(--site-margin)] pr-6 lg:order-1 lg:py-16 lg:pr-10">
          <Reveal as="p" delay={2} className="max-w-sm text-base text-ink/80 sm:text-lg">
            Newbie is a passion project developed by a solo indie developer, drawing inspiration from classic platformers while introducing innovative gameplay elements.
          </Reveal>
          <Reveal delay={3}>
            <Link to="/about" className="eyebrow-link">
              Explore
            </Link>
          </Reveal>
        </div>

        <Reveal className="order-1 h-[60vh] min-h-[380px] lg:order-2 lg:h-[82vh] lg:min-h-[640px]">
          <img
            src="/image.png"
            alt="Polyhedral dice and a leather-bound book on a wooden desk"
          />
        </Reveal>
      </div>

      <Reveal
        as="h1"
        className="heading pointer-events-none absolute left-[var(--site-margin)] top-8 max-w-[92%] text-[13vw] sm:top-12 sm:text-7xl lg:top-16 lg:max-w-[80%] lg:text-[7vw] xl:text-[6.5rem]"
      >
        WELCOME
      </Reveal>
    </section>
  );
}
