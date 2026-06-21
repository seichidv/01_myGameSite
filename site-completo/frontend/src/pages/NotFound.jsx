import { Link } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import Reveal from "../components/common/Reveal";

export default function NotFound() {
  return (
    <PageShell>
      <Reveal
        as="section"
        className="site-container flex flex-col items-start justify-center gap-6 py-32"
      >
        <h1 className="heading text-6xl sm:text-7xl">404</h1>
        <p className="max-w-md text-lg text-ink/80">
          This page wandered off the board. Let's get you back to safer
          ground.
        </p>
        <Link to="/" className="eyebrow-link">
          Back to Home
        </Link>
      </Reveal>
    </PageShell>
  );
}
