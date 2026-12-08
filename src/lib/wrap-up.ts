import type { Message } from "./email";
import type { EmailImage, EmailMontage } from "./email-template";
import { CREDIT_WALL, LIST_REASON, partnerLink } from "./broadcast";
import { FUNDER_URL } from "./navigation";
import { PRODUCTION_URL } from "./site";

/* The 2026 wrap-up: a thank-you to everyone who followed along, sent to every
 * list. Never "round one": that promises another. No individual names in the
 * thanks, since the site credits everyone. No figures, budget or survey results. */

export const VIDEO_URL = `${PRODUCTION_URL}/#video`;
export const GALLERY_URL = `${PRODUCTION_URL}/showcase-hui`;

// Files are 2x (scripts/build-email-photos.mjs); w and h are the display size.
const PHOTOS = `${PRODUCTION_URL}/images/email`;
const CREDIT_PHOTOS = "Jade Lillian Creative";

const HUI_TEAM: EmailImage = {
  src: `${PHOTOS}/wrap-dark-sky-team.jpg`,
  alt: "The Dark Sky team at the front of the room at QRC, with their sky quality readings app on the big screen",
  w: 536,
  h: 357,
  credit: CREDIT_PHOTOS,
};

const HERO: EmailImage = {
  src: `${PHOTOS}/wrap-hero.jpg`,
  alt: "Everyone from the Showcase Hui together on the QRC terrace, with the mountain behind and a sapling held up in the middle",
  w: 600,
  h: 400,
  credit: CREDIT_PHOTOS,
};

const square = (file: string, alt: string): EmailImage => ({ src: `${PHOTOS}/${file}.jpg`, alt, w: 172, h: 172 });

const MONTAGE: EmailMontage = {
  images: [
    square("wrap-montage-presenters", "Two presenters smiling at the audience, one waving"),
    square("wrap-montage-applause", "People in the audience smiling and applauding"),
    square("wrap-montage-terrace", "Guests talking on the terrace behind a sapling, with the mountain beyond"),
  ],
  href: GALLERY_URL,
  credit: CREDIT_PHOTOS,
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
        "New tools for local community organisations, the Showcase Hui, and our short video, out for the first time.",
      hero: HERO,
      eyebrow: "2026 wrap-up",
      heading: "Community Tech Lab 2026 is Wrapped Up",
      lede: "To the 35+ people who made it happen, and everyone who followed along, thank you.",
      intro: [
        "Kia ora koutou,",
        "Over five weeks in October and November, local software engineers worked in small teams, each alongside a community organisation on a real problem it brought to us. The tools are made, training and handover are under way, and the teams showed their work at the Showcase Hui on 26 November.",
        "It took software engineers and volunteers, advisors, an assessment panel, a steering group, people working behind the scenes, our partners, and the organisations themselves, who gave their time to make the tools fit. We'll be crediting everyone by name on our website.",
      ],
      sections: [
        // First, and not after the Hui: the video is the whole programme, not the night.
        {
          label: "The programme in 40 seconds",
          image: POSTER,
          paragraphs: [
            "We made a short video about the programme, and this is the first time we've shared it. It's the quickest way to see what the five weeks looked like.",
          ],
          cta: { label: "Watch the video", href: VIDEO_URL, gold: false },
        },
        // One section, no rules between the tools: they are one piece of work.
        {
          label: "What the teams made",
          items: [
            {
              title: "Tāhuna Glenorchy Dark Sky Sanctuary",
              text: "Volunteers can now record night-sky readings in the field, offline and in the dark, on an app made for exactly that. Good records are what keep the sanctuary's dark sky status, and this makes them easier to collect.",
            },
            {
              title: "Whakatipu Reforestation Trust",
              text: "The Trust's planting records now live in one place, with a public map showing where the planting is. Data goes in once, and reports for funders like Trees That Count come straight out of it.",
            },
            {
              title: "Queenstown Mountain Bike Club",
              text: "Members can audit trail features against the grading guidelines on their phones, out on the trail. The club also has a register of its assets, so it knows what it looks after and where.",
            },
          ],
        },
        {
          label: "The Showcase Hui",
          image: HUI_TEAM,
          paragraphs: [
            "On 26 November we got together at Queenstown Resort College to see the work. Each team presented its tool alongside the organisation it was made for, and the night carried on over food and drinks. Thank you to QRC for hosting us, and to everyone who came along.",
            `There are more photos from the night at [communitytechlab.co.nz/showcase-hui](${GALLERY_URL}).`,
          ],
          montage: MONTAGE,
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
          label: "What's next",
          paragraphs: [
            "We'd love to do this again. We'll be talking it over in the new year, and we'll be in touch when there's something to share.",
          ],
        },
      ],
      outro: [CREDIT, "Have a restful break over summer, and we'll see you in the new year."],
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
