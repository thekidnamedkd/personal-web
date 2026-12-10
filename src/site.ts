// This site's address and name: canonical URLs, the sitemap and share tags all read them.
// `pnpm deploy:test` sets SITE_URL so previews there fetch their own share image; `pnpm deploy` clears it.
export const SITE = process.env.SITE_URL ?? "https://kevin-davis.com";
export const NAME = "Kevin Davis";
// Header, share card, meta description, llms.txt and JSON-LD. The page title carries NAME, so the description is this alone.
// The CV over SSH: the header button and llms.txt both read this.
export const SSH_HOST = "whois.kevin-davis.com";
export const SSH_COMMAND = `ssh ${SSH_HOST}`;
// The non-interactive form, for agents that would otherwise block on the TUI.
export const SSH_MARKDOWN = `${SSH_COMMAND} cv --md`;
export const TAGLINE = "fullstack dev with analogue interests";

/** The two PDF CVs. Sent by hand, and kept out of search and llms.txt on purpose. */
export const CV_FILES = [
  { label: "CV (plain)", href: "/cv-plain.pdf" },
  { label: "CV (visual)", href: "/cv-visual.pdf" },
] as const;

/** Profiles elsewhere: the footer icons, llms.txt and the JSON-LD `sameAs` all read this. */
export const PROFILES = [
  { label: "GitHub", href: "https://github.com/thekidnamedkd" },
  { label: "X", href: "https://x.com/thekidnamedkd" },
  { label: "Spotify", href: "https://open.spotify.com/user/kidnamedkd" },
  { label: "Are.na", href: "https://www.are.na/kevin-davis" },
] as const;
