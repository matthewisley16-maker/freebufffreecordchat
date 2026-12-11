/**
 * Optional cuss-word filter.
 *
 * The setting "Filter cuss words" (Settings → General) is OFF by default. When a
 * member turns it on, message text and previews show the first letter of a
 * flagged word and hide the rest behind asterisks, so the word keeps its shape
 * and length without being readable.
 *
 * The matching is deliberately conservative:
 *  - whole words only (`\b` boundaries), so "class" never becomes "cl***";
 *  - common endings count (`s`, `es`, `ed`, `ing`, `er`, `ers`, `y`, `ies`, `in`)
 *    so "fucking" is filtered too;
 *  - links and code blocks are never changed by the caller.
 */

/** Words the filter hides. Longer words first so "asshole" wins over "ass". */
const WORDS = [
  "motherfucker",
  "douchebag",
  "dickhead",
  "bullshit",
  "goddamn",
  "bastard",
  "bollocks",
  "asshole",
  "dumbass",
  "jackass",
  "faggot",
  "nigger",
  "wetback",
  "retard",
  "twat",
  "prick",
  "wanker",
  "douche",
  "bitch",
  "whore",
  "pussy",
  "slut",
  "cock",
  "cunt",
  "fuck",
  "shit",
  "damn",
  "crap",
  "piss",
  "hell",
  "dick",
  "nigga",
  "chink",
  "kike",
  "tranny",
  "spic",
  "ass",
];

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const PATTERN = new RegExp(
  `\\b(?:${[...WORDS].sort((a, b) => b.length - a.length).map(escape).join("|")})(?:s|es|ed|ing|er|ers|y|ies|in)?\\b`,
  "gi",
);

/** Hide the cuss words in plain text. Leaves everything else untouched. */
export function maskProfanity(text: string): string {
  if (!text) return text;
  return text.replace(PATTERN, (match) => match[0] + "*".repeat(Math.max(0, match.length - 1)));
}

/** True when the text contains at least one flagged word. */
export function hasProfanity(text: string): boolean {
  if (!text) return false;
  PATTERN.lastIndex = 0;
  return PATTERN.test(text);
}
