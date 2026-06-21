import PageShell from "../components/layout/PageShell";
import ImagePlaceholder from "../components/common/ImagePlaceholder";
import ContactForm from "../components/contact/ContactForm";
import Reveal from "../components/common/Reveal";

export default function Contact() {
  return (
    <PageShell>
      <section className="bg-mist">
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] lg:items-stretch">
          <div className="order-2 flex flex-col gap-14 py-14 pl-[var(--site-margin)] pr-6 lg:order-1 lg:py-16 lg:pr-10">
            <div>
              <Reveal as="h1" className="heading text-5xl sm:text-6xl lg:text-7xl">
                Begin Your Next Gaming Collaboration
              </Reveal>
              <Reveal
                as="p"
                delay={2}
                className="mt-6 max-w-md text-base leading-relaxed text-ink/90 sm:text-lg"
              >
                Kindly share your vision through the form below; our team
                will respond with a tailored proposal crafted for those who
                appreciate curated gameplay experiences.
              </Reveal>
            </div>

            <Reveal delay={3}>
              <ContactForm />
            </Reveal>
          </div>

          <Reveal className="order-1 h-[55vh] min-h-[360px] lg:order-2">
            <ImagePlaceholder
              icon="UsersRound"
              tone="sand"
              label="collaborative-playtest.jpg"
              alt="Three people gathered around a round table playing a tabletop game"
            />
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
