export interface Capability {
  id: string;
  index: string;
  title: string;
  blurb: string;
  services: string[];
  image: string;
  imageAlt: string;
}

export const capabilities: Capability[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Strategy & systems',
    blurb:
      'Before anything gets built, we map how the business actually runs — then design the system it deserves.',
    services: ['Systems audits', 'Process mapping', 'Technical roadmaps', 'Build vs. buy calls'],
    image: '/images/cap-strategy.jpg',
    imageAlt: 'Top-down view of a team planning around a wooden table full of devices',
  },
  {
    id: 'web',
    index: '02',
    title: 'Web design & development',
    blurb:
      'Editorial, fast, art-directed websites — designed and engineered by the same people, so nothing is lost in translation.',
    services: ['Art direction', 'Design systems', 'Astro & modern frameworks', 'Performance budgets'],
    image: '/images/cap-web.jpg',
    imageAlt: 'Colorful source code in an editor on a dark screen',
  },
  {
    id: 'software',
    index: '03',
    title: 'Custom software',
    blurb:
      'Internal tools, portals and platforms built around your workflows — not the other way around.',
    services: ['Web applications', 'Client portals', 'Dashboards', 'Integrations & APIs'],
    image: '/images/cap-software.jpg',
    imageAlt: 'Engineers in clean-room suits inspecting hexagonal mirror segments',
  },
  {
    id: 'automation',
    index: '04',
    title: 'Automation & AI',
    blurb:
      'The repetitive work your team does every week, done by software — with humans kept in the loop where judgment matters.',
    services: ['Workflow automation', 'AI-assisted drafting', 'Lead follow-up', 'Back-office pipelines'],
    image: '/images/cap-automation.jpg',
    imageAlt: 'Close-up of a computer motherboard with a CPU socket',
  },
  {
    id: 'infrastructure',
    index: '05',
    title: 'Digital infrastructure',
    blurb:
      'Hosting, domains, email, analytics, backups — the unglamorous layer everything else depends on, handled properly.',
    services: ['Hosting & deployment', 'Email & DNS', 'Monitoring & backups', 'Security basics'],
    image: '/images/cap-infrastructure.jpg',
    imageAlt: 'Blue network cables plugged into a switch',
  },
];
