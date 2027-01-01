const mods = import.meta.glob('../data/listings/*.json', { eager: true }) as Record<string, any>;
export type Firm = { name: string; domain: string; url: string; phone: string; area: string; claims: string[]; services: string[]; why: string; logo?: string; logo_bg?: 'light' | 'dark'; rating?: { score: string; count: number; url: string; read?: string } };
export type Category = { key: string; name: string; title: string; slug: string; kicker: string; intro: string; services_hint: string; firms: Firm[] };
import tradesData from '../data/trades.json';
import jobsData from '../data/jobs.json';
// Trades and groups come from one file: src/data/trades.json. A trade with "listing" has a page.
type TradeRow = { name: string; listing?: string };
type GroupRow = { key: string; name: string; slug: string; line: string; intro: string; trades: TradeRow[] };
export type Job = { trade: string; slug: string; name: string; title: string; description: string; h1?: string; intro: string; sections?: { h2: string; p?: string[]; ul?: string[] }[]; faqs?: { q: string; a: string }[] };
const order = (tradesData.groups as GroupRow[]).flatMap((g) => g.trades.filter((t) => t.listing).map((t) => t.listing as string));
for (const k of order) if (!mods[`../data/listings/${k}.json`]) throw new Error(`trades.json names listing "${k}" but src/data/listings/${k}.json is missing`);
export const categories: Category[] = order.map((k) => ({ key: k, ...(mods[`../data/listings/${k}.json`].default) }));
export type Group = GroupRow & { live: Category[]; soon: string[] };
export const groups: Group[] = (tradesData.groups as GroupRow[]).map((g) => ({
  ...g,
  live: g.trades.filter((t) => t.listing).map((t) => categories.find((c) => c.key === t.listing) as Category),
  soon: g.trades.filter((t) => !t.listing).map((t) => t.name),
}));
export const groupOf = (key: string) => groups.find((g) => g.live.some((c) => c.key === key));
export const jobs: Job[] = (jobsData.jobs as Job[]).filter((j) => categories.some((c) => c.key === j.trade));
export const jobsFor = (key: string) => jobs.filter((j) => j.trade === key);
export const jobPath = (j: Job) => `/trades/${(categories.find((c) => c.key === j.trade) as Category).slug}/${j.slug}/`;
export const icons: Record<string, string> = {
  roofers: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
  plumbers: '<path d="M12 3.5s6 6.4 6 10.9a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z"/>',
  electricians: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8z"/>',
  asbestos: '<path d="M12 3l7.5 3v5.5c0 4.8-3.2 8-7.5 9.5-4.3-1.5-7.5-4.7-7.5-9.5V6L12 3z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  locksmiths: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M15.5 12v2"/>',
  'skip-hire': '<path d="M3 8h18l-2 11H5L3 8z"/><path d="M7 8 8.5 5h7L17 8"/>',
  'carpet-cleaning': '<rect x="3" y="14" width="18" height="6" rx="1"/><path d="M12 14V4M9 4h6"/>',
  'asbestos-surveys': '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  removals: '<rect x="2" y="7" width="12" height="10"/><path d="M14 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/>',
  cleaners: '<path d="M7 21h10M9 21V10h6v11M10 10V5h4v5"/>',
  'damp-proofing': '<path d="M12 3.5s6 6.4 6 10.9a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z"/><path d="M9 15h6"/>',
  'pest-control': '<ellipse cx="12" cy="13" rx="4" ry="6"/><path d="M12 7V4M8 10 4 8M16 10l4-2M8 15l-4 1M16 15l4 1"/>',
  'window-cleaners': '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  'garage-removal': '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 16h10"/>',
  handyman: '<path d="M14.5 5.5a4 4 0 0 0-5.3 5.3L3 17l4 4 6.2-6.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5z"/>',
  'rubbish-removal': '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  'painters-and-decorators': '<rect x="4" y="3" width="14" height="6" rx="1"/><path d="M18 6h2v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
  gardeners: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 15c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z"/>',
  plasterers: '<path d="M4 15h11l3-3V9H7l-3 3z"/><path d="M11 15v3a2 2 0 0 0 2 2h1"/>',
  'man-and-van': '<path d="M2 17V7h11v10M13 10h4l4 4v3h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  blinds: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 7h16M4 11h16M4 15h16M17 15v4"/>',
  builders: '<path d="M3 21h18M5 21V11l7-5 7 5v10"/><path d="M9 21v-6h6v6M9 11h6"/>',
  'self-storage': '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M7 13h10M7 16h10"/>',
  'carpet-fitters': '<rect x="3" y="15" width="14" height="5" rx="1"/><circle cx="18" cy="9" r="3"/><path d="M17 12v3M3 15c0-3 2-5 5-5h7"/>',
  'appliance-repair': '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6h2"/>',
  'gas-engineers': '<path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z"/>',
  joiners: '<path d="M3 21 15 9"/><path d="m14 4 6 6-4 4-6-6z"/><path d="M3 21h6"/>',
  landscapers: '<path d="M3 20h18"/><path d="M7 20v-4"/><circle cx="7" cy="12" r="4"/><path d="M15 20l3-9 3 9"/>',
  'spray-foam-removal': '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 14h6M9 17h6"/>',
  'tree-surgeons': '<path d="M12 21v-6"/><path d="M12 15c-4 0-7-2.5-7-6a7 7 0 0 1 14 0c0 3.5-3 6-7 6z"/><path d="M8 21h8"/>',
  'flooring-fitters': '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h9M12 3v12M3 15h18M15 15v6M15 9h6"/>',
  'stove-installers': '<path d="M9 3h2v4M6 7h12v12H6z"/><path d="M9 12h6v4H9zM6 19v2M18 19v2"/>',
  'basement-waterproofing': '<path d="M3 10 12 4l9 6"/><path d="M5 9v12h14V9"/><path d="M12 13c1.5 2 2.5 3 2.5 4a2.5 2.5 0 0 1-5 0c0-1 1-2 2.5-4z"/>',
  architects: '<path d="M4 20 12 4l8 16"/><path d="M7 14h10"/><path d="M12 4v4"/>',
  fencing: '<path d="M4 21V7l2-3 2 3v14M10 21V7l2-3 2 3v14M16 21V7l2-3 2 3v14"/><path d="M3 11h18M3 17h18"/>',
  'driveways-and-patios': '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v6M15 9v6M9 15v6"/>',
  'garden-rooms': '<path d="M3 10h18L12 4z"/><path d="M5 10v10h14V10"/><path d="M9 20v-5h6v5"/>',
  stairlifts: '<path d="M4 20h4v-4h4v-4h4V8h4"/><path d="M9 11h3v3H9z"/>',
  'gutter-cleaning': '<path d="M3 7h18v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/><path d="M17 12v6a2 2 0 0 0 2 2"/><path d="M8 15c.8 1 1.2 1.7 1.2 2.3a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.3 1.2-2.3z"/>',
  'structural-engineers': '<path d="M3 20h18"/><path d="M5 20V9h14v11"/><path d="M5 9l7-5 7 5"/><path d="M9 20v-6l3 3 3-3v6"/>',
  'oven-cleaning': '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 8h16"/><rect x="7" y="11" width="10" height="7" rx="1"/><path d="M8 5.5h.01M11 5.5h.01"/>',
  groundworks: '<path d="M3 20h18"/><path d="M5 20v-4h14v4"/><path d="M14 16l2-8 4 1-1.5 7"/><path d="M4 12l4-3 3 3"/>',
  'chimney-sweeps': '<path d="M3 21h18"/><path d="M6 21V10l6-5 6 5v11"/><path d="M15 7V3h3v6.5"/><path d="M10 21v-5h4v5"/>',
  conservatories: '<path d="M3 20h18"/><path d="M4 20V11l8-6 8 6v9"/><path d="M12 5v15"/><path d="M4 14h16"/><path d="M8 8v12M16 8v12"/>',
  'garage-doors': '<path d="M3 21V9l9-6 9 6v12"/><path d="M6 21V12h12v9"/><path d="M6 15h12M6 18h12"/>',
  'bat-surveys': '<path d="M12 7c-1 0-1.5.8-1.5 1.5L9 8c-1.5 1-4 1-6 0 1 2 1 4 0 6 2-.5 3.5 0 5 1.5 1-1 2.5-1.5 4-1.5s3 .5 4 1.5c1.5-1.5 3-2 5-1.5-1-2-1-4 0-6-2 1-4.5 1-6 0l-1.5.5C13.5 7.8 13 7 12 7z"/>',
};
// Coming soon trades, in group order, from trades.json.
export const comingSoon: string[] = groups.flatMap((g) => g.soon);
export const genericIcon = '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 12h6M12 9v6"/>';
export const iconFor = (k: string) => icons[k] || genericIcon;
export const UPDATED = 'November 2026';
export const CHECKED = '9 November 2026';
export const telHref = (p: string) => 'tel:' + p.replace(/[^0-9+]/g, '').replace(/^0/, '+44');
import profilesData from '../data/profiles.json';
export const profiles = profilesData.profiles as { slug: string; domain: string }[];
export const profileFor = (domain: string) => profiles.find((p) => p.domain === domain);
