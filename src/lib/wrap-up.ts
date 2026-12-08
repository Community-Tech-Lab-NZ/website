import type { Message } from "./email";
import type { EmailImage } from "./email-template";
import { CREDIT_WALL, LIST_REASON, partnerLink } from "./broadcast";
import { FUNDER_URL } from "./navigation";
import { PRODUCTION_URL } from "./site";

/* The 2026 wrap-up: a thank-you to everyone who followed along, sent to every
 * list. Never "round one": that promises another. No individual names in the
 * thanks, since the site credits everyone. No figures, budget or survey results. */

export const VIDEO_URL = `${PRODUCTION_URL}/#video`;

const PHOTOS = `${PRODUCTION_URL}/images/email`;

// Same alt text as scripts/build-email-photos.mjs.
const HUI_TEAM: EmailImage = {
  src: `${PHOTOS}/hui-dark-sky-team.jpg`,
  alt: "The Dark Sky team at the front of the room at QRC, with their sky quality readings app on the big screen",
  w: 536,
  h: 357,
  credit: "Jade Lillian Creative",
};

const HERO: EmailImage = {
  src: `${PHOTOS}/hui-group-terrace.jpg`,
  alt: "Everyone from the Showcase Hui together on the QRC terrace, with the mountain behind and a sapling held up in the middle",
  w: 600,
  h: 400,
  credit: "Jade Lillian Creative",
};

const POSTER: EmailImage = {
  src: `${PHOTOS}/promo-poster-play.jpg`,
  alt: "Play the Community Tech Lab video: Lake Whakatipu seen through the trees",
  w: 536,
  h: 302,
  href: VIDEO_URL,
};

// Funder first, then SQL as lead partner, then the other five as equals.
const CREDIT = [
  "Community Tech Lab is funded by Queenstown Lakes District Council through its",
  `[Economic Diversification Fund](${FUNDER_URL}), and delivered by a group of local partners, with`,
  `${partnerLink("Startup Queenstown Lakes")} as lead partner, alongside`,
  [
    partnerLink("Queenstown Coders Connect"),
    partnerLink("FLINT Queenstown"),
    partnerLink("Queenstown Resort College"),
    partnerLink("huddl"),
  ].join(", "),
  `and ${partnerLink("Technology Queenstown")}. Thank you all for backing something new.`,
].join(" ");

export function wrapUpBroadcast(listReason: string = LIST_REASON.showcaseReminder): Message {
  return {
    subject: "Community Tech Lab 2026 is Wrapped Up",
    replyTo: "stephens.giovanni@gmail.com",
    content: {
      preheader:
        "Three new tools for local community organisations, the Showcase Hui, and our short video, out for the first time.",
      hero: HERO,
      eyebrow: "2026 wrap-up",
      heading: "Community Tech Lab 2026 is Wrapped Up",
      lede: "Over five weeks in October and November, three teams of local software engineers built free tools for three Queenstown Lakes community organisations. Here's how it went, and a short video of it.",
      intro: [
        "Kia ora koutou,",
        "The tools are made and in each organisation's hands, with training and handover under way, and the teams showed their work at the Showcase Hui on 26 November.",
        "Before the year ends, we wanted to say thank you to everyone who followed along, and share what came out of it.",
      ],
      sections: [
        // Sets up the three before naming them, so the sections read as answers.
        {
          label: "What the teams made",
          paragraphs: [
            "Each team was paired with one organisation and started from a real problem that organisation brought to us. Together they worked out what to make, built it with something to try each week, and are now handing it over, with training for the people who'll use it.",
            "Here's what each organisation now has.",
          ],
        },
        {
          label: "Tāhuna Glenorchy Dark Sky Sanctuary",
          paragraphs: [
            "Volunteers can now record night-sky readings in the field, offline and in the dark, on an app made for exactly that. Good records are what keep the sanctuary's dark sky status, and this makes them easier to collect.",
          ],
        },
        {
          label: "Whakatipu Reforestation Trust",
          paragraphs: [
            "The Trust's planting records now live in one place, with a public map showing where the planting is. Data goes in once, and reports for funders like Trees That Count come straight out of it.",
          ],
        },
        {
          label: "Queenstown Mountain Bike Club",
          paragraphs: [
            "Members can audit trail features against the grading guidelines on their phones, out on the trail. The club also has a register of its assets, so it knows what it looks after and where.",
          ],
        },
        {
          label: "The Showcase Hui",
          image: HUI_TEAM,
          paragraphs: [
            "On 26 November we got together at Queenstown Resort College to see the work. Each team presented its tool alongside the organisation it was made for, and the night carried on over food and drinks. Thank you to QRC for hosting us, and to everyone who came along.",
          ],
        },
        {
          label: "Watch the video",
          image: POSTER,
          paragraphs: [
            "We made a short video about the programme, and this is the first time we've shared it. It runs for 40 seconds, and it's the quickest way to see what the programme looked like.",
          ],
          cta: { label: "Watch the video", href: VIDEO_URL, gold: false },
        },
        {
          label: "In their words",
          quotes: [
            {
              text: "It made me trust myself. That was a life changing experience.",
              by: "Andre Cavalcanti, volunteer, Whakatipu Reforestation Trust team",
            },
            {
              text: "Working in a team was good for learning and networking across the projects and with the clients.",
              by: "Jordan Elley, volunteer, Mountain Bike Club team",
            },
          ],
        },
        {
          label: "Thank you",
          paragraphs: [
            "To the Dark Sky Sanctuary, the Reforestation Trust and the Mountain Bike Club, thank you for bringing us real problems and giving your time to make the tools fit.",
            "All up, 35+ people helped make this happen. That's the software engineers and volunteers who made the tools, the advisors who backed them, the assessment panel, the people who ran things behind the scenes, and the partners who lent their names and their rooms. Thank you for the work and the care you put in. We'll be crediting everyone by name on our website.",
            CREDIT,
          ],
        },
        {
          label: "What's next",
          paragraphs: [
            "We'd love to do this again. We'll be talking it over in the new year, and we'll be in touch when there's something to share.",
          ],
        },
      ],
      outro: ["Have a restful break over summer, and we'll see you in the new year."],
      signoff: "Ngā mihi nui\nGiovanni Stephens\nChair, Community Tech Lab",
      logos: CREDIT_WALL,
      bulk: {
        reason: listReason,
        unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}",
      },
      // Not FOOTER_NOTE's "A Startup Queenstown Lakes programme": funder, then partners.
      footerNote:
        "Funded by the QLDC Economic Diversification Fund and delivered by local partners, led by Startup Queenstown Lakes",
      unmonitored: false,
    },
  };
}
