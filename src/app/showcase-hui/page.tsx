import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Body, Eyebrow, Heading, Lede, Note } from "@/components/Typography";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

// Out of the nav; linked from the home page video, /builds and the wrap-up email.

export const metadata: Metadata = {
  title: "Showcase Hui photos",
  description:
    "Photos from the Community Tech Lab 2026 Showcase Hui at Queenstown Resort College, 26 November 2026.",
  alternates: { canonical: "/showcase-hui" },
};

const PHOTOS: { file: string; alt: string }[] = [
  { file: "025A0557", alt: "Everyone from the Showcase Hui together on the QRC terrace, with the mountain behind and a sapling held up in the middle" },
  { file: "025A0088", alt: "The Dark Sky team beside their sky quality readings app on the big screen, the audience watching" },
  { file: "025A0289", alt: "Three presenters at the front of the room, two applauding and one gesturing to the audience" },
  { file: "025A0223", alt: "A presenter beside the QRC lectern, with a slide reading ‘We started with Natalie, not with code’" },
  { file: "025A0134", alt: "Two presenters smiling at the audience, one waving" },
  { file: "025A0022", alt: "People in the audience laughing together during the talks" },
  { file: "025A0540", alt: "People in the audience smiling and applauding at the end of a talk" },
  { file: "025A0662", alt: "Guests talking on the sunny terrace behind a wrapped sapling, with the mountain beyond" },
  { file: "025A0574", alt: "Four people arm in arm, smiling, on the terrace" },
  { file: "025A9634", alt: "Two guests deep in conversation inside, one gesturing while talking" },
  { file: "025A9822", alt: "A guest grinning while being handed a drink at the bar" },
  { file: "025A0598", alt: "Two guests talking on the terrace in the evening sun" },
];

export default function ShowcaseHuiPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Showcase Hui photos", path: "/showcase-hui" },
          ]),
        ]}
      />

      <Section drift="hero" className="pb-7">
        <Eyebrow className="mb-4">26 November 2026</Eyebrow>
        <Heading level={1} fluid className="max-w-[var(--page-heading-max)]">
          The Showcase Hui
        </Heading>
        <Lede className="mt-6">
          Each team showed its tool alongside the organisation it was made for, at Queenstown
          Resort College. Thank you to everyone who came along.
        </Lede>
      </Section>

      <Section flush>
        <Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTOS.map((photo, i) => (
              <Image
                key={photo.file}
                src={`/images/showcase-hui/${photo.file}.jpg`}
                alt={photo.alt}
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                quality={90}
                priority={i < 3}
                className="h-auto w-full rounded-card"
              />
            ))}
          </div>
          <Note muted className="mt-5">
            Photos by Jade Lillian Creative.
          </Note>
          <Body className="mt-6">
            <Link
              href="/#video"
              className="ctl-link-grow text-ink underline decoration-kowhai underline-offset-[var(--link-underline-offset)] hover:decoration-fern"
            >
              Watch the 40 second video
            </Link>
          </Body>
        </Reveal>
      </Section>
    </>
  );
}
