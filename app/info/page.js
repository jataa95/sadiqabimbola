import Image from "next/image";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Placeholder from "@/components/Placeholder";
import { artist, education, memberships, press, statement } from "@/data/site";
import { exhibitions } from "@/data/exhibitions";

export const metadata = { title: "Info" };

function Item({ label, children }) {
  return (
    <div>
      <dt className="text-mute">{label}</dt>
      <dd className="mt-1 font-semibold">{children}</dd>
    </div>
  );
}

export default function Info() {
  return (
    <>
      <main className="px-5 pb-24 pt-32">
        <SplitText as="h1" text="Info" immediate stagger={60} className="display block text-[18vw] md:text-[12vw]" />

        <section className="mt-16 grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          {/* PLACEHOLDER: swap for a portrait photograph of Abimbola (public/artist/portrait.jpg) */}
          <div className="space-y-5">
            <Placeholder label="Artist portrait" note="A portrait photograph of Abimbola goes here" className="aspect-[4/5] w-full" />
            <Image
              src="/artist/studio.jpg"
              alt="Sadiq Abimbola at the easel, painting three women with sculpted braids"
              width={640}
              height={356}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="caps text-2xl md:text-4xl">
              {artist.fullName} is a visual artist from {artist.origin}.
            </p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed">
              <p>
                Born on {artist.born}, she holds a BA in Fine Arts (Painting) from Ahmadu Bello
                University, Zaria, and is a member of the Female Artists Association of Nigeria (FEAAN).
              </p>
              <p>
                Abimbola specialises in impasto painting using palette knife techniques, working primarily
                with acrylics on canvas. Her work centres on human experiences that reflect her personal
                journey and cultural heritage. She has taken part in numerous exhibitions across Nigeria,
                earning recognition for her distinctive style and narrative depth.
              </p>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 text-sm">
              <Item label="Practice">Impasto painting, acrylic on canvas</Item>
              <Item label="Available for">Commissions, exhibitions</Item>
              {education.map((e) => (
                <Item key={e.title} label="Education">
                  {e.title}, {e.place}
                </Item>
              ))}
              <Item label="Membership">{memberships.join(", ")}</Item>
              <Item label="Instagram">
                <a href={artist.instagram} target="_blank" rel="noreferrer" className="hover:underline">
                  @{artist.handle} ↗
                </a>
              </Item>
              <Item label="Press">
                {press.map((p) =>
                  p.url ? (
                    <a key={p.title} href={p.url} target="_blank" rel="noreferrer" className="block hover:underline">
                      {p.outlet} — {p.title} ↗
                    </a>
                  ) : (
                    <span key={p.title} className="block">
                      {p.outlet} — {p.title}
                    </span>
                  )
                )}
              </Item>
              <Item label="Email">
                {artist.email ? (
                  <a href={`mailto:${artist.email}`} className="hover:underline">
                    {artist.email}
                  </a>
                ) : (
                  <span className="text-mute">Coming soon</span>
                )}
              </Item>
              <Item label="Based in">
                <span className={artist.studio.includes("confirmed") ? "text-mute" : ""}>{artist.studio}</span>
              </Item>
            </dl>
          </div>
        </section>

        {/* Artist statement */}
        <section className="mt-28 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <h2 className="caps text-sm text-mute">Artist statement</h2>
            <SplitText as="p" text="Seen, heard and valued" stagger={25} className="display mt-6 block text-[12vw] md:text-[6vw]" />
            <Reveal className="mt-10 space-y-5 text-lg leading-relaxed">
              {statement.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Image
            src="/works/unwritten-chapters.jpg"
            alt="Unwritten Chapters — a girl in a green dress reading a red book"
            width={1440}
            height={1731}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="order-1 h-auto w-full md:order-2"
          />
        </section>

        {/* Exhibitions list */}
        <section className="mt-28">
          <h2 className="caps text-sm text-mute">Selected exhibitions</h2>
          <ul className="mt-6">
            {exhibitions.map((x, i) => (
              <li
                key={i}
                className={`grid grid-cols-[4rem_1fr] gap-4 border-t border-ink/15 py-5 text-sm font-semibold md:grid-cols-[6rem_2fr_2fr_1fr] ${x.placeholder ? "text-mute" : ""}`}
              >
                <span className="text-mute">{x.year}</span>
                <span className="caps text-lg">{x.title}</span>
                <span className="col-start-2 md:col-start-auto">
                  {x.venue}, {x.city}
                </span>
                <span className="col-start-2 text-mute md:col-start-auto md:text-right">{x.kind}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
