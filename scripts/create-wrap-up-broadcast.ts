#!/usr/bin/env npx tsx
/**
 * Drafts the 2026 wrap-up to the existing "Showcase Hui reminder" segment. Never sends.
 *
 * Run: pnpm broadcast:wrapup
 *
 * The segment is read as it stands, not rebuilt. It is everyone in any list
 * minus unsubscribes and never-send.json, as of the reminder. The count it
 * prints is the check that this is the audience you meant.
 */

import { LIST_REASON } from "../src/lib/broadcast";
import { renderHtmlEmail, renderTextEmail } from "../src/lib/email-template";
import { VIDEO_URL, wrapUpBroadcast } from "../src/lib/wrap-up";
import { PRODUCTION_URL } from "../src/lib/site";
import { draftToLists, reportAndExit } from "./lib/draft-to-lists";

const SEGMENT = "Showcase Hui reminder";
const BROADCAST = "2026 wrap-up";

// The voice rules for this send, checked on both parts.
const BANNED: [RegExp, string][] = [
  [/!/, "an exclamation mark"],
  [/[–—]/, "an en or em dash"],
  [/·/, "a middle dot"],
  [/\bround one\b|\bnext round\b/i, "\"round one\", which promises another"],
  [/\bopen source\b/i, "\"open source\", left out for now"],
  [/\bcharit(y|ies)\b/i, "\"charity\""],
  [/\b(genuinely|reach out|circle back|just flagging|much appreciated|delighted to announce|exciting opportunity)\b/i, "a banned phrase"],
  [/\b(builds|the build|code)\b/i, "build as a noun or \"code\""],
  [/\[[A-Z_]+_URL\]/, "an unfilled placeholder"],
];

async function main() {
  const message = wrapUpBroadcast();
  const html = renderHtmlEmail(message.content);
  const text = renderTextEmail(message.content);
  const flat = (s: string) => s.replace(/\s+/g, " ");

  for (const [label, part] of [["HTML", html], ["text", text]] as const) {
    if (!part.includes(VIDEO_URL)) throw new Error(`The video link is missing from the ${label} part.`);
    // Only the words a reader sees: no <head> (its CSS has !important), comments, tags or URLs.
    const words = flat(
      part
        .replace(/<head>[\s\S]*?<\/head>/, " ")
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/https?:\/\/\S+/g, " ")
        .replace(/\{\{\{[A-Z_]+\}\}\}/g, ""),
    );
    for (const [pattern, what] of BANNED) {
      if (pattern.test(words)) throw new Error(`The ${label} part has ${what}: "${words.match(pattern)?.[0]}".`);
    }
  }

  for (const file of ["promo-1440p-av1.mp4", "promo-1080p.mp4"]) {
    const url = `${PRODUCTION_URL}/video/${file}`;
    const res = await fetch(url, { method: "HEAD" });
    if (res.status !== 200) throw new Error(`${url} returned ${res.status}. Deploy the site before drafting.`);
  }

  await draftToLists((reason) => wrapUpBroadcast(reason), [
    {
      segment: SEGMENT,
      broadcast: BROADCAST,
      reason: LIST_REASON.showcaseReminder,
      mustSay: "corresponded with someone",
      mustNotSay: "contact records Community Tech Lab now holds",
    },
  ]);
}

main().catch(reportAndExit);
