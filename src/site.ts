// This site's address and name: canonical URLs, the sitemap and share tags all read them.
// `pnpm deploy:test` sets SITE_URL so previews there fetch their own share image; `pnpm deploy` clears it.
export const SITE = process.env.SITE_URL ?? "https://kevin-davis.com";
export const NAME = "Kevin Davis";
export const JOB_TITLE = "Senior Product Engineer";
// Header, share card, meta description, llms.txt and JSON-LD. The page title carries NAME, so the description is this alone.
// The CV over SSH: the header button and llms.txt both read this.
const SSH_HOST = "whois.kevin-davis.com";
export const SSH_COMMAND = `ssh ${SSH_HOST}`;
// The non-interactive form, for agents that would otherwise block on the TUI.
export const SSH_MARKDOWN = `${SSH_COMMAND} cv --md`;
export const TAGLINE = "fullstack dev with analogue interests";

/** Profiles elsewhere: the footer icons, llms.txt and the JSON-LD `sameAs` all read this. */
export const PROFILES = [
  { label: "GitHub", href: "https://github.com/thekidnamedkd" },
  { label: "X", href: "https://x.com/thekidnamedkd" },
  { label: "Spotify", href: "https://open.spotify.com/user/kidnamedkd" },
  { label: "Are.na", href: "https://www.are.na/kevin-davis" },
] as const;
