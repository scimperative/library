export interface LibraryEntry {
  title: string;
  date: string;
  subtitle?: string;
  summary?: string;
  href: string;
}

export const LIBRARY_ENTRIES: readonly LibraryEntry[] = [
  {
    title: 'Can SpaceX Buy Its Way Past the Turbine Queue?',
    date: '2026-12-13',
    summary:
      'Single-crystal blades depend on process knowledge that takes years to build, and money can only take you so far to speed this up.',
    href: 'https://scimperative.substack.com/p/can-spacex-buy-its-way-past-the-turbine',
  },
  {
    title: 'Does Orbit Really Give You 8x More Solar Energy Than the Ground?',
    date: '2026-11-08',
    summary:
      'Stress-testing Google’s orbital solar claims against desert baselines, heat, and five-year degradation.',
    href: 'https://scimperative.substack.com/p/does-orbit-really-give-you-8x-more',
  },
  {
    title: 'What An Eclipse Costs a Solar Array',
    date: '2026-10-28',
    summary:
      'Why “nearly doubles” is a stretch for Low Earth Orbit solar arrays when comparing continuously illuminated orbits to those with a day/night cycle.',
    href: 'https://scimperative.substack.com/p/what-an-eclipse-costs-a-solar-array',
  },
  {
    title: 'What Happened to Elon’s Brain Bandwidth Bottleneck Hypothesis?',
    date: '2026-10-25',
    summary:
      'Ten years ago, Sam Altman and Elon Musk discussed the future of intelligence. Musk’s answer to the AI bandwidth and control problem was a neural link. What’s happened since?',
    href: 'https://scimperative.substack.com/p/what-happened-to-elons-brain-bandwidth',
  },
  {
    title: 'The Keystone Parameter of Deployed Orbital AI Compute',
    date: '2026-10-23',
    summary:
      'A first-principles thermal audit of orbital data centre claims and why radiator temperature is a crucial scalability factor.',
    href: 'https://scimperative.substack.com/p/the-keystone-parameter-of-deployed',
  },
  {
    title: 'Physics-Based Sandbox Architecture and Orbital Compute Thermal Rejection Limits',
    date: '2026-10-23',
    summary:
      'A zero-backend physics engine and first-principles thermal reality check for space-based AI.',
    href: 'https://scimperative.substack.com/p/physics-based-sandbox-architecture',
  },
  {
    title: 'One Reason Cooling AI in Orbit is Harder Than You Thought',
    date: '2026-10-23',
    summary:
      'Radiators get the headlines, but pushing coolant through a spacecraft scales painful power costs.',
    href: 'https://scimperative.substack.com/p/one-reason-cooling-ai-in-orbit-is',
  },
  {
    title: 'Sandbox',
    date: '2026-10-23',
    summary:
      'An attempt at developing Universe Sandbox for the artificial intelligence industry.',
    href: 'https://scimperative.substack.com/p/sandbox',
  },
];