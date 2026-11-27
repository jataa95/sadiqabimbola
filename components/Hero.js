import { artist } from "@/data/site";
import { works } from "@/data/works";
import SplitText from "./SplitText";
import HeroPainting from "./HeroPainting";

// Paintings we have large photographs of rotate through the hero frame.
const slides = works
  .filter((w) => !w.lowRes)
  .map((w) => ({ slug: w.slug, title: w.title, medium: w.medium, year: w.year, image: w.hero ?? w.image }));

export default function Hero() {
  return (
    <section className="grid min-h-[100svh] gap-x-5 gap-y-10 bg-paper px-5 pb-8 pt-24 md:grid-cols-12 md:pb-8">
      <div className="flex flex-col md:col-span-7">
        <div className="fade-up flex justify-between gap-6 text-sm font-semibold md:justify-start md:gap-16">
          <p className="text-mute">({artist.role})</p>
          <p>{artist.origin}</p>
          <p className="hidden text-mute md:block">Impasto · Acrylic · Palette knife</p>
        </div>

        <p className="caps fade-up mt-12 hidden max-w-md text-2xl md:block" style={{ animationDelay: "0.5s" }}>
          {artist.tagline} — identity, womanhood, strength and transformation, built up in thick paint.
        </p>

        <h1 className="display mt-10 text-[17vw] md:mt-auto md:text-[10.4vw]">
          <SplitText text={artist.name.replace(" ", "\n")} immediate delay={150} stagger={45} />
          <span className="knife-stroke mt-4 block h-3 w-[38%] bg-accent md:h-4" aria-hidden />
        </h1>
      </div>

      <div className="fade-up md:col-span-5 md:self-end" style={{ animationDelay: "0.3s" }}>
        <HeroPainting slides={slides} />
      </div>

      <p className="caps text-lg md:hidden">{artist.tagline} — in thick, knife-worked paint.</p>
    </section>
  );
}
