import Reveal from "../common/Reveal";

export default function Footer() {
  return (
    <footer className="bg-mist py-16">
      <div className="site-container">
        <Reveal className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <h2 className="heading text-3xl sm:text-4xl lg:text-5xl">Portfolio</h2>
          <a
            href="mailto:gabriels.baptista05@gmail.com"
            className="heading text-3xl hover:opacity-60 transition-opacity sm:text-4xl lg:text-5xl"
          >
            gabriels.baptista05@gmail.com
          </a>
        </Reveal>

        <p className="mt-10 text-sm text-ink/70">
          Built with{" "}
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:opacity-60"
          >
            React
          </a>
        </p>
      </div>
    </footer>
  );
}
