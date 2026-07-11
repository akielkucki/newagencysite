export type AccentName = 'coral' | 'sage' | 'blue' | 'pink';

export interface Project {
  slug: string;
  title: string;
  /** Clearly-labelled placeholder client, never a real company. */
  client: string;
  year: string;
  category: string;
  description: string;
  outcome: string;
  accent: AccentName;
  accentHex: string;
  image: string;
  imageAlt: string;
  services: string[];
  /** Honest placeholder note instead of a fabricated metric. */
  note: string;
}

export const ACCENT_HEX: Record<AccentName, string> = {
  coral: '#F8956A',
  sage: '#75877A',
  blue: '#BDCDDA',
  pink: '#D4ACB7',
};

export const projects: Project[] = [
  {
    slug: 'fieldline',
    title: 'Fieldline',
    client: 'Placeholder — field-service operator',
    year: '2026',
    category: 'Operations platform',
    description:
      'A single operations platform for a service business: scheduling, dispatch, job records and invoicing in one system instead of five disconnected tools.',
    outcome:
      'Replaced a patchwork of spreadsheets and chat threads with one source of truth for every job, from first call to paid invoice.',
    accent: 'coral',
    accentHex: ACCENT_HEX.coral,
    image: '/images/project-fieldline.jpg',
    imageAlt: 'Black and white aerial view of a dense city grid',
    services: ['Systems design', 'Web application', 'Data model', 'Rollout'],
    note: 'Placeholder case study — sample data shown until a real project replaces it.',
  },
  {
    slug: 'relay',
    title: 'Relay',
    client: 'Placeholder — B2B sales team',
    year: '2025',
    category: 'Automation system',
    description:
      'An automated lead follow-up system that answers new enquiries in minutes, sequences the touchpoints that used to be forgotten, and hands warm threads to a human.',
    outcome:
      'Every enquiry now gets a first response within minutes, around the clock, without adding headcount.',
    accent: 'sage',
    accentHex: ACCENT_HEX.sage,
    image: '/images/project-relay.jpg',
    imageAlt: 'Long-exposure light trails forming a glowing network over a city at night',
    services: ['Automation design', 'CRM integration', 'AI drafting', 'Monitoring'],
    note: 'Placeholder case study — sample data shown until a real project replaces it.',
  },
  {
    slug: 'northgate',
    title: 'Northgate',
    client: 'Placeholder — professional services firm',
    year: '2025',
    category: 'Client portal',
    description:
      'A custom client portal where documents, approvals and project status live behind one login — instead of scattered across email attachments.',
    outcome:
      'Clients see status without asking, and the team stopped rebuilding the same update email every week.',
    accent: 'blue',
    accentHex: ACCENT_HEX.blue,
    image: '/images/project-northgate.jpg',
    imageAlt: 'Glass office towers disappearing into fog, seen from street level',
    services: ['Product design', 'Web application', 'Auth & permissions', 'Hosting'],
    note: 'Placeholder case study — sample data shown until a real project replaces it.',
  },
  {
    slug: 'harbor-and-pine',
    title: 'Harbor & Pine',
    client: 'Placeholder — property management company',
    year: '2024',
    category: 'Website & brand system',
    description:
      'A premium website for a property management company: editorial photography, fast pages, and a listings system the staff can update themselves.',
    outcome:
      'The site now matches the properties it represents, and listing updates take minutes instead of a support ticket.',
    accent: 'pink',
    accentHex: ACCENT_HEX.pink,
    image: '/images/project-harborpine.jpg',
    imageAlt: 'Modern white residential building with glass balconies against a clear sky',
    services: ['Art direction', 'Website', 'CMS', 'Performance'],
    note: 'Placeholder case study — sample data shown until a real project replaces it.',
  },
];
