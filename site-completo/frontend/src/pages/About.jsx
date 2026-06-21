import PageShell from "../components/layout/PageShell";
import ImagePlaceholder from "../components/common/ImagePlaceholder";
import Reveal from "../components/common/Reveal";

export default function About() {
  return (
    <PageShell>
      <section className="bg-mist">
        <div className="grid grid-cols-1 lg:grid-cols-[42%_58%]">
          <div className="flex flex-col justify-center gap-6 py-14 pl-[var(--site-margin)] pr-6 lg:py-0 lg:pr-10">
            <Reveal as="h1" className="heading text-5xl sm:text-6xl lg:text-7xl">
              About Newbie
            </Reveal>

            <Reveal
              delay={2}
              className="max-w-md space-y-5 text-base leading-relaxed text-ink/90 sm:text-lg"
            >
              <p>
                Newbie is a 2.5D platforming adventure where you take control of Spike, an explorer who awakens in a mysterious world full of secrets. 
                Face challenging obstacles, discover hidden paths, and master unique mechanics as you uncover the mysteries of this unknown universe. 
                Combining exploration, progression, 
                and creativity, Newbie delivers a journey filled with surprises for players looking for something beyond the traditional platforming experience.
              </p>
              <p>
                Newbie is a passion project developed by a solo indie developer, drawing inspiration from classic platformers while introducing innovative gameplay elements.
                With a focus on tight controls, engaging level design, and a captivating atmosphere, Newbie aims to provide players with a memorable and rewarding gaming experience. 
                Whether you're a fan of platformers or new to the genre, Newbie invites you to embark on an unforgettable adventure through its enchanting world.
              </p>
            </Reveal>
          </div>

          <Reveal className="h-[55vh] min-h-[360px] lg:h-[88vh] lg:min-h-[700px]">
            <img
              src="/newbie_gameplay.gif"
              alt="Newbie Gameplay"
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
