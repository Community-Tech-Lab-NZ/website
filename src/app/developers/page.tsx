import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { CaretList } from "@/components/CaretList";
import { ClosingCta } from "@/components/ClosingCta";
import { KeyDatesCard } from "@/components/KeyDatesCard";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionRule } from "@/components/SectionRule";
import { StatFigure } from "@/components/StatFigure";
import { Body, Eyebrow, Heading, Lede, Note } from "@/components/Typography";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

/* The developers: a record of how the 2026 build teams were made up and worked.
 * It was the recruitment page; fees, job descriptions and apply links went once
 * the programme finished. The role PDFs are still in public/roles. */

export const metadata: Metadata = {
  title: "The developer teams",
  description:
    "How the three Community Tech Lab 2026 build teams were made up and worked: a senior developer and a junior developer or designer in each, about 12 hours a week for five weeks.",
  alternates: { canonical: "/developers" },
};

const THE_ROLES = [
  {
    title: "Senior developer and mentor",
    meta: "Paid · 3 seats",
    text: "Led one team, mentored the junior, guided the architecture and kept the scope sensible.",
  },
  {
    title: "Junior developer or designer",
    meta: "Paid · 3 seats",
    text: "Did the main build work, with a senior developer alongside and real users at the other end.",
  },
  {
    title: "Programme intern",
    meta: "Unpaid",
    text: "Sat in on stand-ups, demos and retrospectives, shadowed the teams, and helped with user testing and notes.",
  },
];

const HOW_THE_TEAMS_WORKED = [
  "A fortnight designing the tool with the organisation, before anyone wrote code",
  "Five weeks of building, with something for the organisation to try each week",
  "Pairing, code review and regular check-ins between the senior and the junior",
  "Handover with training and written instructions, then six weeks of free bug fixes",
  "Each team showed its tool at the Showcase Hui on 26 November",
];

const WHAT_THEY_GOT = [
  "Paid contract work, at a community rate",
  "A shipped tool with real users, named in their portfolio",
  "Weekly review and mentoring from an experienced local engineer",
  "A way into a tech community that is small and spread out",
];

export default function DevelopersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "The developers", path: "/developers" },
        ])}
      />
      <Section tone="ink" drift="hero" hero>
        <Eyebrow inverse className="mb-4">
          The developers
        </Eyebrow>
        <Heading level={1} fluid inverse className="max-w-[var(--page-heading-max)]">
          Three teams. Three local builds.
        </Heading>
        <Lede inverse className="mt-6">
          Each build had its own small team of local developers: a senior developer leading
          it and a junior developer or designer beside them, with unpaid interns alongside.
          They worked about 12 hours a week for five weeks, contracted to Startup Queenstown
          Lakes at a community rate.
        </Lede>

        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(var(--hero-stat-min),max-content))] gap-8">
          <StatFigure inverse knock labelSize="md" figure="6" label="Paid seats" />
          <StatFigure inverse knock labelSize="md" figure="3" label="Build teams" />
          <StatFigure inverse knock labelSize="md" figure="~12 hrs" label="Per week, approximate" />
        </div>
      </Section>
      <SectionRule variant="gold" />

      <Section>
        <Reveal>
          <Eyebrow as="h2" className="mb-5">The roles</Eyebrow>
          <div className="grid grid-fit items-start gap-6">
            {THE_ROLES.map((role) => (
              <Card key={role.title} tone="light">
                <Heading level={3} as="h3" className="text-body-lg">
                  {role.title}
                </Heading>
                <div className="mt-2 font-meta text-label uppercase text-muted">{role.meta}</div>
                <Note className="mt-4">{role.text}</Note>
              </Card>
            ))}
          </div>
          <Note muted className="mt-5">
            The rate was a community rate, well under commercial, because the work went to
            organisations that could not otherwise afford it. Seats were open to developers
            based in the Queenstown Lakes district.
          </Note>
        </Reveal>
      </Section>

      <Section flush>
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-aside">
            <div>
              <Heading level={2}>How the teams worked</Heading>
              <div className="mt-5">
                <CaretList items={HOW_THE_TEAMS_WORKED} />
              </div>
              <Heading level={2} className="mt-9">
                What the developers got out of it
              </Heading>
              <div className="mt-5">
                <CaretList items={WHAT_THEY_GOT} />
              </div>
            </div>

            <KeyDatesCard />
          </div>
        </Reveal>
      </Section>

      {/* Title and note are unused once announced; ClosingCta shows the builds. */}
      <ClosingCta title="Meet the three" note="" actionHref="/builds" />
    </>
  );
}
