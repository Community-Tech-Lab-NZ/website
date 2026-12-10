import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionRule } from "@/components/SectionRule";
import { Timeline } from "@/components/Timeline";
import { Body, Eyebrow, Heading, Lede } from "@/components/Typography";
import { CHOSEN } from "@/lib/announcement";
import { HUI_ADDRESS, HUI_VENUE, HUI_WHEN, isShowcaseAhead, RSVP_URL } from "@/lib/showcase";
import { breadcrumbSchema, JsonLd, showcaseEventSchema } from "@/lib/structured-data";

const LINK =
  "ctl-link-grow text-ink underline decoration-kowhai underline-offset-[var(--link-underline-offset)] hover:decoration-fern";

/* The three chosen problems, as a permanent record.
 *
 * WHY THE PAGE EXISTS AT ALL. The announcement went out by email on
 * 24 September, and an email is a thing that happens once to whoever was on the
 * list that day. Anyone who hears about this in November, or who is sent it by
 * a friend, or who wants to check a name before writing about it, needs
 * somewhere it still is. This is that place, and it is what the announcement's
 * one button points at.
 *
 * IT IS THE SAME THREE, FROM THE SAME SOURCE. `CHOSEN` in src/lib/announcement.ts
 * feeds both this page and the email. Not copied: a community organisation's
 * name spelled one way in the email and another on the page is the specific
 * error this arrangement exists to make impossible.
 *
 * WHAT IT DOES NOT DO.
 *
 * It does not say what is being built, for the reason set out at length in
 * announcement.ts: there is a shape for each one, but the detail is settled
 * with the organisation over the fortnight from 28 September, and naming a
 * feature now is how a delivery team gets held to a sentence written before
 * anyone sat down with the people who have to use it.
 *
 * Unlike the email, this page CAN be corrected afterwards, and the intention is
 * that it is. Once each team knows what it is making, this is where that goes,
 * and later still the link to the thing itself. The page is built to be added
 * to. It is not built to be right about the future.
 *
 * It does not carry the ClosingCta band that the other five content pages end
 * on. That band invites the reader to apply, and applications for this cohort
 * closed on 31 August. A page announcing who was chosen, closing on a button
 * asking the reader to apply, is the one arrangement that would actively
 * mislead. It closes on what happens next, and how to follow along, instead.
 *
 * THE PHOTOGRAPHS ARE THE ORGANISATIONS' OWN, and two of the three carry a
 * photographer's credit that is not optional. See `credit` on EmailImage. They
 * are also the first photographs anywhere on this site: brand-guide.md records
 * that none were supplied and that the layouts were type-led as a result, which
 * was a constraint rather than a preference. Real places and real people are
 * what it asks for, and these are that.
 */

export const metadata: Metadata = {
  // Names all three in the description, because the searches that should land
  // here are for the organisations rather than for the programme.
  title: "The three chosen problems",
  description:
    "Tāhuna Glenorchy Dark Sky Sanctuary, Whakatipu Reforestation Trust and Queenstown Mountain Bike Club. The three problems chosen for Community Tech Lab 2026.",
  alternates: { canonical: "/builds" },
};

// From the announcement on: the applications rows are already told above.
const HOW_IT_RAN = [
  { date: "28 Sep to 9 Oct", label: "Designing each solution, with the organisation", done: true },
  { date: "12 Oct to 13 Nov", label: "Building it, with something to try each week", done: true },
  { date: "From 13 Nov", label: "Handover, with training and written instructions", done: true },
  { date: "26 Nov", label: "Showcase Hui, where all three were demonstrated", done: true },
];

export default function BuildsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The three chosen problems", path: "/builds" },
          ]),
          showcaseEventSchema(),
        ]}
      />

      <Section drift="hero" className="pb-7">
        <Eyebrow className="mb-4">Community Tech Lab 2026</Eyebrow>
        <Heading level={1} fluid className="max-w-[var(--page-heading-max)]">
          The three chosen problems.
        </Heading>
        <Lede className="mt-6">
          Announced on 24 September. Every application was read by a local panel, and
          these were the three problems that went to a build: chosen on how much
          difference it would make, whether other organisations in the district shared the
          problem, and whether five weeks was honestly enough to do something useful
          about it.
        </Lede>
      </Section>

      <SectionRule variant="gold" />

      {/* One section per organisation, alternating nothing: same treatment,
          same order as the email, and no numbering. A numbered list of three
          organisations invites the reader to work out which came first, which
          is a question the panel's scoring answers and this page must not. */}
      <Section>
        <div className="flex flex-col gap-16">
          {CHOSEN.map((build) => (
            <Reveal key={build.name}>
              <article className="grid grid-cols-1 items-start gap-9 lg:grid-aside">
                <div>
                  <Eyebrow className="mb-4">{build.place}</Eyebrow>
                  <Heading level={2}>
                    {build.url ? (
                      <ExternalLink href={build.url} className={LINK}>
                        {build.name}
                      </ExternalLink>
                    ) : (
                      build.name
                    )}
                  </Heading>
                  <Body className="mt-5">{build.who}</Body>
                  <Body className="mt-4">{build.problem}</Body>
                </div>

                <figure className="m-0">
                  {/* The 1120px files from scripts/build-email-photos.mjs, which
                      are already cropped to 3:2. `sizes` stops next/image
                      serving the full width into a column that is never wider
                      than about half the page on a desktop. */}
                  <Image
                    src={`/images/builds/${build.slug}.jpg`}
                    alt={build.image.alt}
                    width={1120}
                    height={747}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="h-auto w-full rounded-card"
                  />
                  {build.image.credit ? (
                    <figcaption className="mt-3">
                      <Eyebrow>{build.image.credit}</Eyebrow>
                    </figcaption>
                  ) : null}
                </figure>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <SectionRule />

      <Section>
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-aside">
            <div>
              <Heading level={2}>What happened next</Heading>
              <Body className="mt-5">
                Each team went in with an idea of the shape of its solution. Between
                28 September and 9 October each one sat down with its organisation and
                worked out with them what it would do and how it would work, before
                anything was built.
              </Body>
              <Body className="mt-4">
                From 12 October there were five weeks of building, with something for the
                organisation to try at the end of each week. Then came the handover, with
                training and written instructions for the people who use it.
              </Body>
            </div>

            <Card tone="light" accentRule>
              <Eyebrow className="mb-5">How it ran</Eyebrow>
              <Timeline steps={HOW_IT_RAN} />
            </Card>
          </div>
        </Reveal>
      </Section>

      <Section flush>
        <Reveal>
          <SectionRule variant="hairline" draw={false} className="mb-7" />
          <Heading level={2}>See the work</Heading>
          <div className="mt-6 grid grid-fit gap-8">
            <div>
              <Eyebrow className="mb-4">26 November</Eyebrow>
              <Heading level={3}>Showcase Hui</Heading>
              <Body className="mt-4">
                {isShowcaseAhead()
                  ? "All three are demonstrated in public at the Showcase Hui, which FLINT Queenstown is running as its Q4 event. It is free to come along."
                  : "All three were shown in public at the Showcase Hui on 26 November, at Queenstown Resort College, as FLINT Queenstown's Q4 event."}
              </Body>
              {isShowcaseAhead() ? (
                <>
                  <Body className="mt-4">
                    {HUI_WHEN}, at {HUI_VENUE}, {HUI_ADDRESS}.
                  </Body>
                  <Button variant="primary" size="md" href={RSVP_URL} className="mt-6">
                    RSVP on Humanitix
                  </Button>
                </>
              ) : (
                <Body className="mt-4">
                  <Link href="/showcase-hui" className={LINK}>
                    Photos from the night
                  </Link>
                </Body>
              )}
            </div>
            <div>
              <Eyebrow className="mb-4">40 seconds</Eyebrow>
              <Heading level={3}>The video</Heading>
              <Body className="mt-4">
                A short video of Community Tech Lab 2026, from the build to the Hui.
              </Body>
              <Body className="mt-4">
                <Link href="/#video" className={LINK}>
                  Watch the video
                </Link>
              </Body>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
