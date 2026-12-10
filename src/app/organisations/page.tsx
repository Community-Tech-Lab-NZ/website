import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CaretList } from "@/components/CaretList";
import { ClosingCta } from "@/components/ClosingCta";
import { KeyDatesCard } from "@/components/KeyDatesCard";
import { Reveal } from "@/components/Reveal";
import { ScoringTable, SCORING_ORGANISATIONS } from "@/components/ScoringTable";
import { Section } from "@/components/Section";
import { SectionRule } from "@/components/SectionRule";
import { Body, Eyebrow, Heading, Lede } from "@/components/Typography";
import { CHOSEN } from "@/lib/announcement";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

/* The organisations: a record of how the three took part in 2026, and how they
 * were chosen. It was the page inviting applications; that copy went once the
 * programme finished.
 *
 * Oat hero rather than Ink: the home page has already spent the Ink moment, and
 * two dark heroes in a row would flatten the contrast the system relies on.
 */

export const metadata: Metadata = {
  title: "How the organisations took part",
  description:
    "In 2026 local developers built tools for three community organisations in the Queenstown Lakes district, at no cost to them. What taking part involved, and how the three were chosen.",
  alternates: { canonical: "/organisations" },
};

const WHAT_IT_INVOLVED = [
  "First: the team and the organisation designed exactly what to build, together",
  "During the build: the organisation saw working versions each week and said what was wrong",
  "At handover: training, written instructions, and help settling in",
  "For six weeks after that: bugs fixed free",
];

export default function OrganisationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "The organisations", path: "/organisations" },
        ])}
      />
      <Section drift="hero" className="pb-7">
        <Eyebrow className="mb-4">The organisations</Eyebrow>
        <Heading level={1} fluid className="max-w-[var(--page-heading-max)]">
          Three problems, three local teams.
        </Heading>
        <Lede className="mt-6">
          Sixteen organisations brought a problem, and three were chosen:
        </Lede>
        <CaretList className="mt-4" items={CHOSEN.map((build) => build.name)} />
        <Lede className="mt-5">
          Each was matched with a small team of local developers working at community
          rates. From 28 September each solution was designed with its organisation, then
          built over five weeks and handed over, at no cost to the organisation.
        </Lede>
        <div className="mt-7">
          <Button variant="secondary" href="/builds">
            Meet the three
          </Button>
        </div>
      </Section>

      <SectionRule variant="gold" />

      <Section>
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-aside">
            <div>
              <Heading level={2}>What taking part involved</Heading>
              <Body className="mt-5">
                From each of the three: one named contact person, roughly one to two hours a
                week during the build to answer questions and test progress, and honest
                feedback as it took shape. That was the whole ask. Nobody needed technical
                knowledge, and nobody had to write a specification.
              </Body>
              <div className="mt-6">
                <CaretList items={WHAT_IT_INVOLVED} />
              </div>
            </div>

            <KeyDatesCard />
          </div>
        </Reveal>
      </Section>

      <Section flush>
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-aside">
            <div>
              <Eyebrow className="mb-4">How the three were chosen</Eyebrow>
              <Heading level={3} as="h2">
                Every application was read by a panel of local tech and community people
              </Heading>
              <Body className="mt-4">
                Reuse carried real weight, because only three tools could be built. If five
                organisations needed the same thing, the aim was to build it once so all five
                could use it, rather than once for one of them.
              </Body>
            </div>

            <ScoringTable rows={SCORING_ORGANISATIONS} title="How applications were scored" />
          </div>
        </Reveal>
      </Section>

      {/* Title and note are unused once announced; ClosingCta shows the builds. */}
      <ClosingCta title="Meet the three" note="" actionHref="/builds" />
    </>
  );
}
