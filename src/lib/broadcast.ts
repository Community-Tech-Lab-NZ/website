import { getWindowState, type WindowState } from "./application-window";
import type { Message } from "./email";
import type { EmailLogoWall } from "./email-template";
import { FUNDER_URL, PARTNER_URLS } from "./navigation";
import { PRODUCTION_URL } from "./site";

/* Always the production domain, never SITE_URL. An email is read in someone
 * else's inbox, where a localhost or preview URL resolves to nothing. */
const LOGOS = `${PRODUCTION_URL}/logos/email`;

/* Broadcast mail: the same template, a different job.
 *
 * The confirmations in email.ts answer someone who has just filled in a form.
 * This goes the other way, to roughly 500 community organisations reached
 * through the Community Connect groups, none of whom asked for it and most of
 * whom have never heard the programme's name. That changes three things.
 *
 * IT HAS TO SAY WHAT IT IS BEFORE IT ASKS FOR ANYTHING. A confirmation can open
 * mid-conversation. This cannot: the first paragraph names the programme and
 * the district, because a reader who does not place it in one line deletes it.
 *
 * IT IS WRITTEN FOR THE COMMUNITY PATH, WHICH IS NOT THE DEVELOPER PATH. Two
 * things stay out on purpose.
 *
 * First, no delivery vocabulary. "The build", "five-week build", "scoped",
 * "specification" are shop-talk, and the reader is a volunteer coordinator with
 * a roster problem, not a client. `build` survives only as a verb. The thing
 * being made is "something to fix it" or "what gets made", never a countable
 * noun, which also sidesteps the tool-versus-solution disagreement between
 * brand-guide.md and the copy currently live on /organisations.
 *
 * What IS counted is problems: three problems get chosen, not three
 * organisations. The distinction is load-bearing and easy to get wrong. How
 * many organisations each one covers is not known yet and is the point of
 * weighting reuse at 20%, so the copy says several sometimes, one other times,
 * and promises no number it cannot keep.
 *
 * Second, nothing about how the developers are paid. Six paid seats and
 * community rates are true, and they are the developer path's opening move
 * because that audience is deciding whether to take work. This audience is
 * deciding whether there is a catch, and an unprompted mention of who is being
 * paid what invents one. They need one number about money, which is nil, and
 * one about time, which is one to two hours a week.
 *
 * IT IS THE DISTRICT, NOT A PROVIDER. An earlier draft read as one organisation
 * offering a service to another: you tell us, we choose, we make it, you are
 * never tied to us. Wrong relationship. Three things carry the correction.
 * Choosing is written in the passive, because "we choose" casts the sender as a
 * gatekeeper and the reader as a supplicant. The panel is named for what it is,
 * local tech and community people. And open source is put as a gift onward,
 * what gets built for one organisation can be picked up by the next, rather
 * than as protection against lock-in, which only makes sense if you assume a
 * vendor worth escaping.
 *
 * THE PARTNERS CLOSE, THEY DO NOT OPEN. Six organisation names and a council
 * fund are a credential, and a credential answers a question the reader has not
 * asked yet. Opening on it spends the first paragraph, the one that decides
 * whether any of the rest is read, on who is behind this rather than on what it
 * is and what it would mean for them. So the first paragraph is the whole offer
 * in three sentences, and the partner line sits at the end, where a reader who
 * is now interested wants to know who is actually running it.
 *
 * IT PROMISES ONE ROUND, NOT A SEASON. Nothing says "each year", "this year",
 * "the first round" or anything else implying it comes back. Whether there is a
 * second one is genuinely unknown, and a reader who decides to sit this one out
 * and catch the next has been misled by a word nobody meant to load. The
 * scarcity is real and the copy leaves it real: three problems, these dates.
 *
 * IT IS SENT BEFORE THE WINDOW OPENS, NOT DURING. Applications open on
 * 15 August, so "Apply now" would be a button that cannot do what it says. The
 * honest call to action this side of the 15th is "See what's involved", which
 * is on the approved list, and the copy's real ask is to read the questions
 * early. That is not a softer ask than applying: the form takes about an hour,
 * and the difference between a good application and an abandoned one is whether
 * the reader saw it coming.
 *
 * IT IS BULK MAIL, SO IT CARRIES WHAT BULK MAIL HAS TO. Postal address, a plain
 * statement of where the address came from, and a working unsubscribe. See
 * `EmailBulk` in email-template.ts.
 */

/* Where the addresses came from, in the reader's own terms.
 *
 * Not "you subscribed", because they did not, and a footer that opens with a
 * lie is what turns a deletion into a spam complaint. Naming the actual route
 * lets a reader place the email in about four words.
 *
 * THERE IS ONE PER LIST, AND THE RIGHT ONE IS NOT OPTIONAL. The same message
 * now goes to two audiences reached by completely different routes, and the
 * sentence that is true of one is a lie about the other. Community Connect
 * addresses came off a public listing. The personal contacts came out of an
 * inherited mailbox, so nothing about a listing applies to them and the line
 * has to say correspondence instead. Passing the wrong one is not a wording
 * slip, it is the footer misstating how the sender got the address, which is
 * the specific thing this footer exists to get right. */
export const LIST_REASON = {
  /** Listed with a Community Connect group. The original launch audience. */
  communityConnect:
    "You are receiving this because your organisation is listed with a Community Connect group in the Queenstown Lakes district.",
  /* Deliberately does not name whose mailbox or which organisation. The route
   * is real and the reader can place it, and a more specific line would put
   * the provenance of an inherited mailbox in four hundred inboxes to buy
   * precision the reader does not need. */
  /** Prior correspondence, from the inherited contact records. */
  personalContacts:
    "You are receiving this because you have previously corresponded with someone involved in community work in the Queenstown Lakes district, and your address is in the contact records Community Tech Lab now holds.",
  /** The Showcase Hui list, which mixes applicants, Community Connect, council and funders. */
  showcase:
    "You are receiving this because you applied to Community Tech Lab, your organisation is listed with a Community Connect group, or you fund or work alongside community organisations in the Queenstown Lakes district.",
  /** The Showcase Hui reminder: every list, so the personal contacts' route is named too. */
  showcaseReminder:
    "You are receiving this because you applied to Community Tech Lab, your organisation is listed with a Community Connect group, you fund or work alongside community organisations in the Queenstown Lakes district, or you have corresponded with someone involved in community work here.",
} as const;

/* The partner and funder marks, closing the message.
 *
 * The names are already in the outro, and this says the same thing again in
 * the district's own visual shorthand. Both are needed. A reader who has never
 * heard of the programme is deciding whether it is real, and recognising QRC
 * and Technology Queenstown does that in a glance; a reader whose client blocks
 * images, which is most of Outlook, gets the alt text and the sentence.
 *
 * ORDER MATCHES src/components/PartnerRow.tsx, which is the site's own order.
 * Startup Queenstown Lakes leads the programme and holds the fund and so comes
 * first, but the handoff is explicit that this may be said in words and must
 * never be shown as a bigger logo. Every mark here is sized on the same rules.
 *
 * LINKED, as the site's wall is. This was the other way for the launch send, on
 * the argument that a message with one thing it wants a reader to do should not
 * put six outbound links under the signature to compete with it. That worry was
 * real and it lost to a plainer one: these six organisations are lending their
 * names to a cold email, the marks are the credit they get for it, and a
 * credit that cannot be followed is a weaker thank-you than one that can. By
 * the time a reader reaches the wall they are past the call to action anyway.
 *
 * Queenstown Coders Connect has no href because it has no website, which
 * PARTNER_URLS explains. One unlinked mark among six is the intended state.
 *
 * The files are built by scripts/build-email-logos.mjs, which is also where the
 * widths and heights below come from. Do not hand-edit them: they are the
 * generated files' real dimensions at 1x, and a wrong pair here is a mark that
 * arrives stretched. */
export const CREDIT_WALL = {
  label: "Delivered with",
  logos: [
    { src: `${LOGOS}/partner-startup-queenstown-lakes.png`, alt: "Startup Queenstown Lakes", w: 134, h: 56, href: PARTNER_URLS["Startup Queenstown Lakes"] },
    { src: `${LOGOS}/partner-queenstown-coders-connect.png`, alt: "Queenstown Coders Connect", w: 232, h: 56 },
    { src: `${LOGOS}/partner-flint-queenstown.png`, alt: "FLINT Queenstown", w: 56, h: 56, href: PARTNER_URLS["FLINT Queenstown"] },
    { src: `${LOGOS}/partner-queenstown-resort-college.png`, alt: "Queenstown Resort College", w: 56, h: 56, href: PARTNER_URLS["Queenstown Resort College"] },
    { src: `${LOGOS}/partner-huddl.png`, alt: "huddl", w: 128, h: 56, href: PARTNER_URLS.huddl },
    { src: `${LOGOS}/partner-technology-queenstown.png`, alt: "Technology Queenstown", w: 200, h: 39, href: PARTNER_URLS["Technology Queenstown"] },
  ],
  funder: {
    label: "Funded by",
    logo: {
      src: `${LOGOS}/funder-economic-futures.png`,
      // The mark is the combined Economic Futures and QLDC lockup, so the alt
      // names both organisations and adds the fund, which the mark does not
      // carry and the credit requirement is actually about.
      alt: "Economic Futures, Queenstown Lakes District Council: the QLDC Economic Diversification Fund",
      w: 299,
      h: 64,
      href: FUNDER_URL,
    },
    /* The funder's own words, at the funder's request.
     *
     * QLDC asked for a line in our comms pointing at the fund, and suggested
     * wording. This is that wording with its first sentence removed: it opened
     * "This project is supported by QLDC's Economic Diversification Fund",
     * which the outro two paragraphs above already says and which the mark
     * directly overhead says a third time. The two substantive parts, what the
     * fund is for and that its round is open, are kept as written. Jen's email
     * said "something like", so this is an edit rather than a liberty, but if
     * the exact wording is ever a condition of the grant, put the sentence
     * back and let it repeat.
     *
     * The "applications are open" sentence came out when the 2026/27 round
     * closed. Put a dated one back only while a round is actually open. */
    note: `The Economic Diversification Fund backs groups working together to diversify the local economy. [See how the fund works](${FUNDER_URL}).`,
  },
} satisfies EmailLogoWall;

/* The programme timeline, as the emails print it.
 *
 * DELIBERATELY NOT `TIMELINE` FROM navigation.ts, which is the same six dates in
 * the site's own words. That version says "The three builds are announced" and
 * "Five-week build", and this file spends thirty lines above explaining why the
 * thing being made is never a countable noun in mail to this audience. Importing
 * the site's wording to avoid retyping the dates would quietly undo that, which
 * is a worse outcome than the duplication it saves. It also abbreviates months,
 * which reads fine in a card on a page and clipped in a sentence.
 *
 * What the shared constant IS for is the two broadcasts agreeing with each
 * other. They go to the same people a fortnight apart, and a reader who notices
 * one date moved between them has been given a reason to doubt the rest. If a
 * date really does move, it moves here once. */
/* A partner's name as a link, or as plain text when there is nothing to link to.
 *
 * Reads PARTNER_URLS rather than carrying its own copy of six addresses, so the
 * email and the site's footer cannot end up pointing at different places. The
 * fallback is not defensive: Queenstown Coders Connect has no website and is
 * deliberately absent from that map, so the unlinked branch is a real partner's
 * normal rendering and not an error path. */
export const partnerLink = (name: string) => {
  const href = PARTNER_URLS[name];
  return href ? `[${name}](${href})` : name;
};

/* Who runs it and who pays for it, closing both broadcasts.
 *
 * Shared because it was two identical string literals in this file, which is
 * two places for a partner to be added, dropped or renamed and one of them to
 * be missed. Built from the URL map rather than written out, for the same
 * reason: a hand-written list of six names and five links is a list that goes
 * stale silently.
 *
 * The names carry the links even though the marks below them now do too. The
 * wall is images, and images are off by default in Outlook and stripped by some
 * corporate gateways entirely, so for a real share of readers the sentence is
 * the only place the credit exists at all. */
export const CREDIT_SENTENCE = [
  "**Community Tech Lab** is run by six local organisations working together:",
  [
    partnerLink("Startup Queenstown Lakes"),
    partnerLink("Queenstown Coders Connect"),
    partnerLink("FLINT Queenstown"),
    partnerLink("Queenstown Resort College"),
    partnerLink("huddl"),
  ].join(", "),
  `and ${partnerLink("Technology Queenstown")}. It is paid for by a grant from the`,
  `[Queenstown Lakes District Council Economic Diversification Fund](${FUNDER_URL}).`,
].join(" ");

const KEY_DATES = [
  { label: "Applications open", value: "15 to 31 August" },
  { label: "A local panel reads every application", value: "1 to 18 September" },
  { label: "The three chosen problems are announced", value: "24 September" },
  { label: "Working out exactly what gets made", value: "28 September to 9 October" },
  { label: "Building it, with something to try each week", value: "12 October to 13 November" },
  { label: "Showcase Hui", value: "26 November" },
];

/* The launch broadcast.
 *
 * Takes the window state rather than assuming one. The send date is not fixed
 * yet and the list is still being assembled, so this can plausibly go out
 * either side of 15 August, and the difference is not cosmetic: before the
 * 15th the only honest instruction is to read the questions, and on the 15th it
 * becomes apply. Hard-coding either one means the day it slips is the day 500
 * organisations get a button that cannot do what it says.
 *
 * Takes the list reason for the same kind of reason: the body is identical for
 * both audiences and only the provenance line differs, so one function with a
 * parameter keeps them from drifting. Two copies of this message would mean
 * every later fix landing in one of them. It defaults to Community Connect
 * because that is the audience it was written for; a caller mailing anyone else
 * has to say so. */
export function communityLaunchBroadcast(
  state: WindowState = getWindowState(),
  listReason: string = LIST_REASON.communityConnect,
): Message {
  const open = state === "open";

  if (state === "closed") {
    // Not a state this message has. A launch broadcast after applications shut
    // sends people to a form that will not take them, so the caller has picked
    // the wrong email rather than the wrong wording.
    console.warn(
      "[broadcast] Applications have closed. The launch broadcast must not be sent now.",
    );
  }

  return {
    // Deliberately does not name a KIND of problem. "What slows your
    // organisation down" framed the whole programme as time-saving, which
    // quietly rules out the organisation that cannot do a thing at all, or can
    // only do it badly, or cannot show a funder what it achieved. Same failure
    // the brand guide warns about for category lists: it narrows what people
    // think they are allowed to ask for. An open question narrows nothing.
    subject: "What would your organisation fix, if it could?",
    replyTo: "stephens.giovanni@gmail.com",
    content: {
      preheader: open
        ? "Local developers will build it, at no cost. Applications close 31 August."
        : "Local developers will build it, at no cost. Applications open 15 to 31 August.",
      eyebrow: open ? "Applications close 31 August" : "Applications open 15 to 31 August",
      // The offer and the promise in one line, which is what a reader who gets
      // no further than the headline should still walk away with.
      heading: "Tell us a problem, we'll fix it.",
      // Carries what the headline cannot: whose promise it is, who does the
      // work, and the price. The brand name leads and is set in Archivo so it
      // reads as the masthead rather than as another noun in a sentence.
      //
      // "Software developers", not "developers": in this sector development
      // means fundraising, and to everyone else it means houses.
      lede: "**Community Tech Lab** pairs local software developers with community organisations across the Queenstown Lakes district. No cost to you.",
      // A greeting on its own butts straight up against the first section rule
      // and reads as though a paragraph went missing. This is the line it needs
      // to be a greeting to, and it does a different job from the lede: that
      // one says what the programme is, this one says there is a door open.
      intro: [
        "Kia ora koutou,",
        "Something new is starting in the district, and your organisation can be part of it.",
      ],
      sections: [
        {
          label: "Why it exists",
          paragraphs: [
            "Hundreds of community organisations across this district run on spreadsheets, shared inboxes and someone ringing round. Software is what gets skipped, because the budget goes to the mahi and paying someone to build software is out of the question.",
            "At the same time, there are more software developers living here than most people realise. Many work remotely for companies elsewhere, and have room in their week they would rather give to something local.",
            "Two problems that happen to be each other's answer. Nothing was connecting them. That is what this is.",
          ],
        },
        {
          label: "What counts as a problem",
          paragraphs: [
            "Anything that gets in the way of the work you do. It might be something that eats hours every week, something you cannot do at all, or something you can only do badly.",
            "You do not need to know what the answer looks like. Describing the problem is the whole job.",
          ],
        },
        {
          label: "How it works",
          paragraphs: [
            "A panel of local tech and community people reads every application. Problems that more than one group shares rise to the top, so that what gets made can help several organisations at once. Sometimes that will be a few, sometimes just one.",
            "Three get chosen. A small team of local developers spends five weeks building something to fix each one, and you see it taking shape every week.",
          ],
        },
        {
          label: "What it asks of you",
          paragraphs: [
            "One person to talk to, for about one to two hours a week over those five weeks. That is the whole ask.",
            "No technical knowledge needed. Nothing formal to write. No cost, now or later.",
          ],
        },
        {
          label: "What you keep",
          paragraphs: [
            "Everything made in the programme is open source. The code belongs to everyone, so what gets built for one organisation here can be picked up and reused by the next.",
          ],
        },
        {
          label: "Key dates",
          paragraphs: [
            open
              ? "Applications are open now and close on 31 August. The form is long, so give yourself a decent run at it rather than starting on the last night."
              : "Applications open on 15 August and close on 31 August. The form is long, and you can read every question today. Looking through it before the 15th makes a real difference.",
          ],
          meta: KEY_DATES,
        },
        {
          label: "Who can apply",
          paragraphs: [
            "Not-for-profits, registered charities, marae, sports clubs, community groups and incorporated societies based in the Queenstown Lakes district. Businesses can apply where what gets made serves the community rather than commercial gain.",
          ],
        },
      ],
      outro: [
        "Applying commits you to nothing. If you are not sure whether your organisation fits, reply to this email and ask.",
        // Two sentences, not one. As a single sentence this ran to 45 words and
        // was the hardest thing in the email to read, six proper nouns deep
        // before the funder even arrives.
        CREDIT_SENTENCE,
      ],
      // Title per the About page, which lists Giovanni as Chair and Dr Pradeesh
      // Parameswaran as delivery lead.
      signoff: "Ngā mihi\nGiovanni Stephens\nChair, Community Tech Lab",
      logos: CREDIT_WALL,
      cta: open
        ? { label: "Apply now", href: `${PRODUCTION_URL}/apply` }
        : { label: "See what's involved", href: `${PRODUCTION_URL}/organisations` },
      bulk: {
        reason: listReason,
        // No postal address, by decision. Startup Queenstown Lakes does not
        // publish one, and it is on neither the Charities Register nor the
        // Companies Register under that name, so nothing here could be verified
        // rather than copied off a data broker. The Act asks for accurate
        // sender information and a way to make contact: the footer names the
        // programme and the lead organisation, the signature names a person,
        // and replies reach a real inbox. Do not reinstate a guess.
        // TWO WAYS OUT, because the good one only exists in one context.
        //
        // Resend swaps this placeholder for a hosted unsubscribe page at send
        // time and adds the address to the audience's suppression list, so it
        // never receives anything again. That is one click for the reader and
        // no admin at all. But the substitution only happens in a BROADCAST:
        // send this same content through the transactional API, which is what
        // every test send does, and the placeholder goes out as literal text.
        //
        // Hence the second sentence. Replies reach a real person, so "reply
        // and say so" is a functional unsubscribe facility under the
        // Unsolicited Electronic Messages Act 2007 regardless of how the
        // message was sent, and it costs a reader nothing to find. It is the
        // one that cannot break.
        unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}",
      },
      // There is a reply-to now, so the "do not reply" line must not appear:
      // this email asks a question and invites an answer.
      unmonitored: false,
    },
  };
}

/* The second broadcast: applications are open, to the same two lists.
 *
 * IT IS A NUDGE, NOT A RE-SEND. Everyone who gets this had fifteen hundred words
 * from us in the first week of August explaining what the programme is. Sending
 * that again with the button swapped is how a list learns to delete on sight.
 * They already know what this is; the only new fact is that the window is open
 * and there are fifteen days of it left, so the email is about four hundred
 * words and says that. Every explanatory section from the launch is gone, and
 * the two pages that carry the detail are linked instead.
 *
 * IT CARRIES BOTH PATHS, WHICH THE LAUNCH DID NOT. The launch went out before
 * the developer roles were the live ask; this goes out with both forms open, and
 * a reader who runs a netball club is also someone who might know a developer.
 * The two doors get a section each, in that order, because this list is a
 * community list and the developer section is the one being carried by it rather
 * than aimed at it.
 *
 * THE MONEY RULE STILL HOLDS, BY CONTAINMENT RATHER THAN OMISSION. The comment
 * at the top of this file explains why the community message never mentions what
 * developers are paid: the reader is deciding whether there is a catch, and an
 * unprompted mention of who is being paid what invents one. That reason does not
 * expire because the developer roles are now in the same email. But the site's
 * own rule for the other audience is that the work must never read as
 * volunteering, so the rate cannot be dropped either.
 *
 * Both hold if it stays inside one section. What anyone is paid FOR THE WORK is
 * named in "If you write software" and nowhere else: not in the lede, not in the
 * intro, not in the community section, not in the outro. A reader who stops
 * after the section addressed to them has been told the cost is nil and has seen
 * no figure for anybody. A reader who keeps going has self-selected into the
 * section where the rate is the opening move. Do not move it out of that section
 * to tighten a sentence somewhere else.
 *
 * The outro's "paid for by a grant" is not an exception to this and must not be
 * edited into one. It is the funder credit, which is a condition of the money
 * and appears on the launch broadcast too; it says an institution funds the
 * programme, not that a person is being paid a rate. The distinction is the
 * whole rule.
 *
 * IT IS ONLY TRUE WHILE THE WINDOW IS OPEN, so unlike the launch it throws
 * rather than warns. The launch had an honest form on both sides of 15 August
 * and only needed a different button. This one has no honest form on the far
 * side of the 31st: every line of it, subject included, says come and apply, and
 * the ones that do would land on a closed form. A refusal to render is the right
 * failure, because the alternative is a draft that looks fine in the dashboard. */
export function applicationsOpenBroadcast(
  state: WindowState = getWindowState(),
  listReason: string = LIST_REASON.communityConnect,
): Message {
  if (state !== "open") {
    throw new Error(
      `[broadcast] The applications-open broadcast is only true while applications are open, and the window state is "${state}". Send communityLaunchBroadcast before the 15th; after the close there is no version of this message to send.`,
    );
  }

  return {
    // States the one new fact and the deadline, and nothing else. The launch
    // subject was an open question because it was introducing a stranger; this
    // is a reminder to people who already know, and a reminder that makes them
    // work out what it is about has wasted the only line it gets.
    subject: "Applications are open until 31 August",
    replyTo: "stephens.giovanni@gmail.com",
    content: {
      // Says "two ways in" before the reader opens anything, because half of
      // them are on this list for a reason that has nothing to do with running
      // an organisation, and the subject alone reads as though it is only for
      // the other half.
      preheader: "Two ways in: tell us a problem to fix, or take one of the six developer seats.",
      eyebrow: "Applications close 31 August",
      heading: "Applications are open.",
      lede: "**Community Tech Lab** pairs local software developers with community organisations across the Queenstown Lakes district. Both sides can apply now.",
      intro: [
        "Kia ora koutou,",
        // The whole programme in two sentences, for the reader who deleted the
        // launch email or never opened it. An earlier draft pointed back at
        // that email instead — "you will have had a longer note from us" — which
        // asked the one reader who most needs telling to go and find something
        // they have already thrown away.
        //
        // PROBLEMS ARE COUNTED, NOT ORGANISATIONS, for the reason set out at the
        // top of this file: how many organisations each chosen problem covers is
        // not known yet and is the point of weighting reuse. "Three
        // organisations get a tool" is the easy sentence to write here and it is
        // a promise this cannot keep.
        "Three problems get chosen, and a small team of local developers spends five weeks building something to fix each one, at no cost to the organisation. Everything made is open source.",
        "Applications are open, they close on 31 August, and there are two ways in.",
      ],
      sections: [
        {
          label: "If you run a community organisation",
          paragraphs: [
            "Tell us a problem. Anything that gets in the way of the work you do, whether it eats hours every week or is something you cannot do at all. You do not need to know what the answer looks like.",
            // Does NOT repeat how the programme works. The intro now carries
            // that, four paragraphs up, and saying it twice in four hundred
            // words is what makes a short email feel padded. This paragraph is
            // only what it costs the reader, which is the thing the intro does
            // not answer.
            "It costs your organisation nothing, and asks one person for one to two hours a week while it is being made. You see it taking shape every week.",
            "The form runs to six sections and takes most people three quarters of an hour. It is worth a decent run at it rather than the last night.",
          ],
          // A section link has to ride in `meta`, because paragraphs render
          // through htmlParagraph, which understands the brand mark and nothing
          // else. The full host is in `value` rather than a bare path: the text
          // part has nowhere but this to put a URL, and half a URL is not one.
          meta: [
            {
              label: "What taking part involves",
              value: "www.communitytechlab.co.nz/organisations",
              href: `${PRODUCTION_URL}/organisations`,
            },
          ],
        },
        {
          label: "If you write software",
          paragraphs: [
            "There are six paid seats across three teams, three senior and three junior, alongside unpaid intern places for people starting out.",
            // NO FIGURE, DELIBERATELY, AND NOT BECAUSE THE NUMBER IS SECRET.
            // The programme budget is not final, and an email cannot be edited
            // after it has gone to seven hundred and eighty people. A rate
            // published here and revised down in October is a broken promise to
            // an audience whose good opinion is the whole recruiting channel;
            // the same rate published on /developers can be corrected in a
            // commit. So the volatile fact lives on the page, which this section
            // links to, and the email carries only what will still be true when
            // the budget lands.
            //
            // What it carries is the part that actually does the work. Money
            // reads as volunteering when it is vague about whether there is any
            // and whether it is settled, not when a figure is missing: "a fixed
            // fee, agreed in writing before you start" answers both. It is also
            // the honest description of the deal, which is a fixed price for a
            // defined piece of work rather than an hourly rate that happens to
            // be multiplied out — those are different contracts, and describing
            // it as the second one is what produces an argument in November.
            "Each paid seat is a fixed fee, agreed in writing before you start, for around 12 hours a week across the five-week build, which runs once the ski season closes. It is a community rate, well under commercial, and the contract is with Startup Queenstown Lakes.",
            "That application takes a few minutes. Say which seat fits and point us at something you have shipped.",
          ],
          meta: [
            {
              label: "The three roles",
              value: "www.communitytechlab.co.nz/developers",
              href: `${PRODUCTION_URL}/developers`,
            },
          ],
        },
        {
          // No paragraph. The intro has already given the only date that needs
          // a sentence, and the six rows are here for the reader working out
          // whether October is survivable, not to be read in order.
          label: "Key dates",
          meta: KEY_DATES,
        },
        {
          label: "Pass it on",
          paragraphs: [
            "If you know a developer in the district, or another organisation sitting on a problem worth fixing, send this on to them. Most of the people who should see it are not on this list.",
          ],
        },
      ],
      outro: [
        // Covers both doors, because the reader who is unsure is as likely to
        // be a junior developer wondering whether they are good enough as an
        // organisation wondering whether it counts.
        "Applying commits you to nothing. If you are not sure whether your organisation fits, or which seat would be yours, reply to this email and ask.",
        CREDIT_SENTENCE,
      ],
      signoff: "Ngā mihi\nGiovanni Stephens\nChair, Community Tech Lab",
      logos: CREDIT_WALL,
      // One button, to the form that carries both tabs. The two audience-
      // specific links are up in their own sections, where the reader has just
      // decided which of them they are.
      cta: { label: "Apply now", href: `${PRODUCTION_URL}/apply` },
      bulk: {
        reason: listReason,
        unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}",
      },
      unmonitored: false,
    },
  };
}

/* The third and last broadcast: the deadline, two days out.
 *
 * IT IS TWO HUNDRED AND FORTY WORDS, AND THE SHORTNESS IS THE POINT. This is
 * the third thing these two lists have had from us in a month. The 15 August
 * send was already a nudge, and the way to make a list delete on sight is to
 * send the nudge again with the date sharpened. Everything a reader needs to
 * decide is on two pages this links to; what they do not have is the day.
 *
 * NO KEY DATES TABLE. Both earlier sends carried the same six rows, so this
 * would be the third printing of a table nobody reads in order. It also works
 * against the message: a reader weighing up whether to spend Sunday evening on
 * a form does not need October, and six future dates make one imminent one
 * look like just another row. The email is about a single date and prints only
 * that. KEY_DATES is deliberately unused here.
 *
 * IT OFFERS A REPLY ROUTE, WHICH THE EARLIER SENDS DID NOT. The community form
 * takes about three quarters of an hour, and at two days out that is the thing
 * standing between a real problem and no application at all. So an
 * organisation that cannot find the time can reply with the problem in a few
 * sentences and get help finishing the form.
 *
 * What that promise is, exactly, matters in both directions. It is help
 * COMPLETING an application, not a way around one: the panel reads
 * applications, and a few sentences in an inbox is not one, so the copy says
 * we work through the rest of the form with you. And it is a real commitment
 * by a real person to be at the reply address over a weekend. Do not carry
 * this paragraph into a future round without someone having agreed to answer
 * it.
 *
 * BOTH GUARDS THROW, AND BOTH ARE LOAD-BEARING. The window guard is the same
 * one applicationsOpenBroadcast has and is there for the same reason: every
 * line points at a form, and after the 31st there is no honest version of any
 * of them. The date guard is new and specific to this message. The subject and
 * the heading name Monday, and the copy says this weekend. Sent on the 20th
 * that is not a deadline notice, it is a wrong one, and it is the kind of
 * wrong that looks completely fine in the dashboard. */

/* The first moment this message is true. Before it, "Monday" and "this
 * weekend" are not describing the days the reader is in. New Zealand offset
 * for the same reason application-window.ts uses one. */
export const FINAL_CALL_FROM = "2026-08-29T00:00:00+12:00";

export function finalCallBroadcast(
  state: WindowState = getWindowState(),
  listReason: string = LIST_REASON.communityConnect,
  now: Date = new Date(),
): Message {
  if (state !== "open") {
    throw new Error(
      `[broadcast] The final call broadcast is only true while applications are open, and the window state is "${state}". There is no version of this message to send once the form has closed.`,
    );
  }
  if (now.getTime() < new Date(FINAL_CALL_FROM).getTime()) {
    throw new Error(
      `[broadcast] The final call broadcast names Monday and says "this weekend", so it cannot be drafted before ${FINAL_CALL_FROM}. Send applicationsOpenBroadcast if the deadline is still a fortnight away.`,
    );
  }

  return {
    // The one new fact, which is no longer the window but the day. The
    // 15 August subject was "Applications are open until 31 August"; a reader
    // scanning an inbox has to be able to tell these apart in four words.
    subject: "Applications close on Monday",
    replyTo: "stephens.giovanni@gmail.com",
    content: {
      // Names the reply route before the email is opened, because the reader
      // it is written for is the one who has already decided they have not got
      // time for this and is about to prove it.
      preheader: "Two days left. If the form is the thing stopping you, reply and say so.",
      eyebrow: "Applications close 31 August",
      heading: "Applications close on Monday.",
      lede: "**Community Tech Lab** pairs local software developers with community organisations across the Queenstown Lakes district. Both forms close at the end of Monday.",
      intro: [
        "Kia ora koutou,",
        // Still here at the third time of asking, and still one sentence, for
        // the reader who deleted the other two. Problems are counted, not
        // organisations. See the top of this file.
        "Three problems get chosen, and a small team of local developers spends five weeks building something to fix each one, at no cost to the organisation. Everything made is open source.",
        "Applications close at the end of Monday 31 August.",
      ],
      sections: [
        {
          label: "If you run a community organisation",
          paragraphs: [
            "Tell us a problem. Anything that gets in the way of the work you do, whether it eats hours every week or is something you cannot do at all. You do not need to know what the answer looks like.",
            // NO ESTIMATE OF HOW LONG THE FORM TAKES. The 15 August send said
            // three quarters of an hour, and nobody has actually measured it.
            // A number that turns out to be double is worse than no number in
            // the last email before a deadline: the reader who believed it and
            // started at nine on Sunday is the one this paragraph was for.
            //
            // The concession and its limit stay in one paragraph. Split them and
            // the offer sits alone looking like an extension.
            "If the form is more than you can get to this weekend, reply to this email with the problem in a few sentences and we will work through the rest of it with you before Monday closes. What we cannot do is take it afterwards.",
          ],
          meta: [
            {
              label: "What taking part involves",
              value: "www.communitytechlab.co.nz/organisations",
              href: `${PRODUCTION_URL}/organisations`,
            },
          ],
        },
        {
          // The money rule from the top of this file still holds by
          // containment: the seats and the fee are named here and in no other
          // paragraph, and there is still no figure. Do not lift either
          // sentence out to tighten something above.
          label: "If you write software",
          paragraphs: [
            "Six paid seats across three teams, three senior and three junior, alongside unpaid intern places for people starting out. Each paid seat is a fixed fee, agreed in writing before you start, for around 12 hours a week across the five weeks that run once the ski season closes.",
            "That application takes a few minutes. Say which seat fits and point us at something you have shipped. There is still time for it on Monday.",
          ],
          meta: [
            {
              label: "The three roles",
              value: "www.communitytechlab.co.nz/developers",
              href: `${PRODUCTION_URL}/developers`,
            },
          ],
        },
        {
          // Kept from the 15 August send and sharpened, because with two days
          // left a forward reaches people no list of ours can.
          label: "Pass it on",
          paragraphs: [
            "One forward is worth more than anything else you could do with this email. If you know an organisation sitting on a problem, or a developer who would want one of the seats, send it to them today.",
          ],
        },
      ],
      outro: [
        "Applying commits you to nothing. If you are not sure whether your organisation fits, or which seat would be yours, reply to this email and ask.",
        CREDIT_SENTENCE,
      ],
      signoff: "Ngā mihi\nGiovanni Stephens\nChair, Community Tech Lab",
      logos: CREDIT_WALL,
      cta: { label: "Apply now", href: `${PRODUCTION_URL}/apply` },
      bulk: {
        reason: listReason,
        unsubscribeUrl: "{{{RESEND_UNSUBSCRIBE_URL}}}",
      },
      unmonitored: false,
    },
  };
}
