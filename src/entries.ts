export interface LibraryEntry {
  title: string;
  date: string;
  summary: string;
  href: string;
}

export const LIBRARY_ENTRIES = [
  {
    title: 'Does Orbit Really Give You 8x More Solar Energy Than the Ground?',
    date: '2026-11-08',
    summary:
      "Testing the solar energy multiplier and satellite power budget in Google's Project Suncatcher paper.",
    href: 'https://scimperative.substack.com/p/does-orbit-really-give-you-8x-more',
  },
] as const satisfies readonly LibraryEntry[];
