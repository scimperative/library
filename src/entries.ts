export interface LibraryEntry {
  title: string;
  date: string;
  subtitle?: string;
  summary?: string;
  href: string;
}

export const LIBRARY_ENTRIES: readonly LibraryEntry[] = [
  {
    title: 'Does Orbit Really Give You 8x More Solar Energy Than the Ground?',
    date: '2026-11-08',
    subtitle: 'SC Imperative Sandbox | LIB-STD-002 | SBX-MOD-002',
    summary:
      "Testing the solar energy multiplier and satellite power budget in Google's Project Suncatcher paper.",
    href: 'https://scimperative.substack.com/p/does-orbit-really-give-you-8x-more',
  },
  {
    title: 'What An Eclipse Costs a Solar Array',
    date: '2026-10-28',
    subtitle: 'SC Imperative Sandbox | LIB-NTE-003 | SBX-MOD-002',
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
    subtitle: 'SC Imperative Sandbox | LIB-STD-001 | SBX-MOD-001',
    href: 'https://scimperative.substack.com/p/the-keystone-parameter-of-deployed',
  },
  {
    title: 'Physics-Based Sandbox Architecture and Orbital Compute Thermal Rejection Limits',
    date: '2026-10-23',
    subtitle: 'SC Imperative Sandbox | LIB-NTE-002 | SBX-MOD-001',
    href: 'https://scimperative.substack.com/p/physics-based-sandbox-architecture',
  },
  {
    title: 'One Reason Cooling AI in Orbit is Harder Than You Thought',
    date: '2026-10-23',
    subtitle: 'SC Imperative Sandbox | LIB-NTE-001 | SBX-MOD-001',
    href: 'https://scimperative.substack.com/p/one-reason-cooling-ai-in-orbit-is',
  },
  {
    title: 'Sandbox',
    date: '2026-10-20',
    summary: 'An attempt at developing Universe Sandbox for the artificial intelligence industry.',
    href: 'https://scimperative.substack.com/p/sandbox',
  },
];
