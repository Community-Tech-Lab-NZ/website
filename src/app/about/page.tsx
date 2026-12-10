import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { CaretList } from "@/components/CaretList";
import { ClosingCta } from "@/components/ClosingCta";
import { ExternalLink } from "@/components/ExternalLink";
import { Pairing } from "@/components/Pairing";
import { PartnerRow } from "@/components/PartnerRow";
import { PROFILE_LABEL, ProfileIcon, type ProfileKind } from "@/components/ProfileIcon";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionRule } from "@/components/SectionRule";
import { Body, Eyebrow, Heading, Lede, Note } from "@/components/Typography";
import { breadcrumbSchema, JsonLd, showcaseEventSchema } from "@/lib/structured-data";
import { PARTNER_URLS } from "@/lib/navigation";

/* About. Copy transcribed verbatim from the prototype. */

export const metadata: Metadata = {
  title: "About the programme",
  description:
    "The Queenstown Lakes district has developers with capacity to spare and community organisations running on spreadsheets. Nothing was connecting them.",
  alternates: { canonical: "/about" },
};

type Person = {
  name: string;
  role: string;
  accent: boolean;
  paragraphs: string[];
  links: { kind: ProfileKind; href: string }[];
};

const PEOPLE: Person[] = [
  {
    name: "Dr Pradeesh Parameswaran",
    role: "Delivery lead",
    accent: true,
    paragraphs: [
      "Pradeesh ran the programme day to day. He holds a PhD in computer science from the University of Otago, specialising in natural language processing, and teaches AI and generative AI courses at Queenstown Resort College.",
      "He was responsible for delivery: recruitment, the build schedule, technical standards across the three teams, and getting everything handed over properly.",
      "His research background is in how people actually write and speak, rather than how software wishes they would, which was a useful instinct in a programme where most of the work was understanding a problem before building anything. He also sits closest to the developers coming through Queenstown Resort College, so he sees which of them are ready for real client work.",
    ],
    links: [
      { kind: "website", href: "https://www.prasys.info/" },
      { kind: "github", href: "https://github.com/prasys" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/prasys/" },
    ],
  },
  {
    name: "Giovanni Stephens",
    role: "Chair",
    accent: false,
    paragraphs: [
      "Giovanni founded Queenstown Coders Connect, the district's regular meet-up for local developers, and chairs FLINT Queenstown, the local branch of TUANZ. He works as a software engineer building AI systems.",
      "From 2024 to 2026 he was community investment adviser at Queenstown Lakes District Council, managing the community fund and designing The Funding Series, a capability programme helping community groups become more financially sustainable. That work meant sitting across the table from a lot of local organisations and hearing the same thing repeatedly: the problem was not always money, it was that the tools they needed did not exist at a price they could pay.",
      "He also advised Queenstown Resort College on its data and machine learning programmes, which is part of why QRC students had a guaranteed place in the 2026 cohort.",
    ],
    links: [
      { kind: "website", href: "https://www.giovanni-stephens.com/" },
      { kind: "github", href: "https://github.com/GiovanniStephens" },
      { kind: "linkedin", href: "https://www.linkedin.com/in/giovanni-stephens/" },
    ],
  },
];

/* Bold partner names in the roles list link out where a site exists.
   Underlined so they read as links inside body copy; new tab so the reader
   is not navigated away from the page that is introducing the programme. */
function PartnerName({ name }: { name: string }) {
  const href = PARTNER_URLS[name];
  if (!href) return <strong>{name}</strong>;
  return (
    <ExternalLink href={href} className="ctl-link-grow font-bold text-ink underline">
      {name}
    </ExternalLink>
  );
}

const PARTNER_ROLES = [
  <span key="sql">
    <PartnerName name="Startup Queenstown Lakes" /> led the programme, held the funding and
    contracted the developers.
  </span>,
  <span key="qcc">
    <PartnerName name="Queenstown Coders Connect" /> provided technical leadership, mentoring
    and developer recruitment.
  </span>,
  <span key="flint">
    <PartnerName name="FLINT Queenstown" /> brought mentorship and hosted the closing Showcase
    Hui as its Q4 event.
  </span>,
  <span key="qrc">
    <PartnerName name="Queenstown Resort College" /> supported recruitment and learning
    pathways, and reserved a place in the cohort for a current student or recent graduate.
  </span>,
  <span key="huddl">
    <PartnerName name="huddl" /> connected the programme to the not-for-profit sector.
  </span>,
  <span key="tq">
    <PartnerName name="Technology Queenstown" /> advised on the wider ecosystem and employer
    connections.
  </span>,
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          showcaseEventSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <Section drift="hero" className="pb-7">
        <Eyebrow className="mb-4">About</Eyebrow>
        <Heading level={1} fluid className="max-w-[var(--page-heading-max)]">
          Why this exists
        </Heading>
        <Lede className="mt-6">
          Two things are true about the Queenstown Lakes district at the same time.
        </Lede>
      </Section>

      <SectionRule variant="gold" />

      <Section>
        <Reveal>
          <Pairing
            joinLabel="Nothing was connecting them"
            left={{
              eyebrow: "One side",
              title: "Developers with capacity to spare",
              body: "There are more developers, designers and engineers living here than most people realise. Many work remotely for companies elsewhere, and plenty have room in their week and want that time to go somewhere local.",
            }}
            right={{
              eyebrow: "The other side",
              title: "Organisations running on spreadsheets",
              body: "Hundreds of community organisations across the district run on spreadsheets, shared inboxes and someone ringing round. Booking systems that are a whiteboard. Membership records in three places. The budget goes to the mahi, not to software.",
            }}
          />

          {/* Centred only from md up. The prototype centred this block at every
              width, which works in a wide column but not on a phone: three
              paragraphs of centred body copy give a ragged left edge and the eye
              loses its place on every line. Left-aligned below md, unchanged
              above it. */}
          <div className="mx-auto mt-9 max-w-measure md:text-center">
            <Body className="mx-auto">
              Queenstown Lakes is a district of about fifty-five thousand residents
              carrying several million visitors a year, and the community sector holds a
              lot of that weight. Hundreds of organisations operate here, most of them small,
              most of them run by a handful of people who are already stretched. Where an
              organisation elsewhere might have an operations person, here the same work
              sits on top of someone&rsquo;s actual job.
            </Body>
            <Body className="mx-auto mt-4">
              Software is what gets skipped. Not because nobody has thought about it, but
              because the money goes to the mahi and a quote for custom development is out
              of the question. Meanwhile the district has a real technical population,
              working remotely for companies elsewhere, largely invisible to the
              organisations down the road. Two problems that happen to be each
              other&rsquo;s answer.
            </Body>
            <Body className="mx-auto mt-4">
              This programme was the attempt to solve both at once. Community organisations
              got something they could not otherwise afford. Local developers got paid
              work at a community rate, mentoring, and a reason to be in a room together.
            </Body>
          </div>
        </Reveal>
      </Section>

      <Section flush>
        <Reveal>
          <Eyebrow as="h2" className="mb-5">Who was behind it</Eyebrow>
          {/* min(…,100%) so the 320px track can give on a narrow phone. Without
              it the card kept its minimum, hung past the gutter and put the
              page into horizontal scroll. */}
          <div className="grid grid-fit items-start gap-6">
            {PEOPLE.map((person) => (
              <Card key={person.name} tone="light" accentRule={person.accent}>
                <Heading level={3} as="h3" className="text-body-lg">
                  {person.name}
                </Heading>
                <div className="mt-2 font-meta text-label uppercase text-muted">
                  {person.role}
                </div>
                {person.paragraphs.map((para, i) => (
                  <Note key={i} className="mt-4">
                    {para}
                  </Note>
                ))}
                <div className="mt-5 flex gap-x-5">
                  {person.links.map((link) => (
                    <ExternalLink key={link.href} href={link.href} className="ctl-hit ctl-link-grow text-ink">
                      <ProfileIcon kind={link.kind} />
                      {/* Named for the person: a screen reader's links list
                          otherwise has two identical "GitHub" entries. */}
                      <span className="sr-only">
                        {PROFILE_LABEL[link.kind]}, {person.name}
                      </span>
                    </ExternalLink>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section flush>
        <Reveal>
          <Eyebrow className="mb-4">Who was involved</Eyebrow>
          <Heading level={3} as="h2">
            Six organisations delivered Community Tech Lab{" "}
            <span className="ctl-sweep-gold">together</span>
          </Heading>
          <div className="mt-6">
            <CaretList items={PARTNER_ROLES} />
          </div>
          <div className="mt-7">
            {/* Eyebrow suppressed: the section already says who is involved. */}
            <PartnerRow eyebrow={null} />
          </div>
          {/* No FunderCredit here. It sits in the footer of every page, so on
              this page it appeared twice within one scroll. */}
        </Reveal>
      </Section>

      <ClosingCta
        title="Get involved"
        note="Open to community organisations and to developers based in the district."
      />
    </>
  );
}
