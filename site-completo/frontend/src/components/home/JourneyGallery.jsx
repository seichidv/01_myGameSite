import { Link } from "react-router-dom";
import ImagePlaceholder from "../common/ImagePlaceholder";
import Reveal from "../common/Reveal";

const PHOTOS = [
  {
    icon: "Boxes",
    tone: "sand",
    label: "studio-playtest.jpg",
    alt: "Hands arranging pieces on a strategy board game",
  },
  {
    icon: "Swords",
    tone: "stone",
    label: "tabletop-miniatures.jpg",
    alt: "A hand placing painted miniatures on a wooden game board",
  },
  {
    icon: "Headphones",
    tone: "ink",
    label: "studio-desk-setup.jpg",
    alt: "A designer at a multi-monitor desk setup",
  },
];

export default function JourneyGallery() {
  return (
    <section className="bg-mist py-20 lg:py-24">
      <div className="site-container">
        <Reveal
          as="h2"
          className="heading text-center text-4xl sm:text-5xl lg:text-6xl"
        >
          Follow Our Journey
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-1 sm:grid-cols-3 lg:mt-16">
          {PHOTOS.map((photo, index) => (
            <Reveal
              key={photo.label}
              delay={Math.min(index + 1, 4)}
              className="aspect-[4/5] sm:aspect-[3/4]"
            >
              <ImagePlaceholder {...photo} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={4} className="mt-12 text-center lg:mt-16">
          <Link to="/about" className="eyebrow-link">
            Discover
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
