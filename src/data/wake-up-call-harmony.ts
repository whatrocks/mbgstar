/**
 * The a cappella intro to Wake-Up Call, in five parts.
 *
 * The form is the band's own: two rounds of C F G G with no words, then
 * verse 1. The lead was measured from six rehearsal recordings (June to
 * December 2026). The other four parts are written around it.
 *
 * Times are in beats, four to a chord, so each round of C F G G is 16.
 * Pitches are where men actually sing them (C4 is middle C).
 */

export const bpm = 138;
export const ROUND = 16;

/** Vowel sounds for the synth voices. Two letters glide from one to the other. */
export type Vowel = 'a' | 'e' | 'i' | 'ee' | 'o' | 'u' | 'oo' | 'uh' | 'ae' | 'er';

export interface Syllable {
  text: string;
  /** Beat within the section, and how many beats it lasts. */
  at: number;
  len: number;
  vowels: [Vowel] | [Vowel, Vowel];
}

export interface Section {
  id: string;
  label: string;
  title: string;
  beats: number;
  syllables: Syllable[];
  /** One note per syllable, for each part, in the order of `parts`. */
  notes: string[];
}

export interface Part {
  id: string;
  name: string;
  hint: string;
  /** Starting loudness, and place in the stereo field. */
  level: number;
  pan: number;
}

/** Highest to lowest, the way they're listed on the page. */
export const parts: Part[] = [
  { id: 'high', name: 'High', hint: 'C, then up to D', level: 0.62, pan: 0.35 },
  { id: 'upper', name: 'Upper', hint: 'G, up to A, and back', level: 0.66, pan: -0.35 },
  { id: 'lead', name: 'Lead', hint: 'The tune, same as we sing it now', level: 1, pan: 0 },
  { id: 'lower', name: 'Lower', hint: 'C, down to A, then B', level: 0.72, pan: 0.2 },
  { id: 'bass', name: 'Bass', hint: 'G, down to F, and back', level: 0.9, pan: -0.15 }
];

const s = (text: string, at: number, len: number, ...vowels: [Vowel] | [Vowel, Vowel]): Syllable => ({ text, at, len, vowels });

export const sections: Section[] = [
  {
    id: 'oohs',
    label: 'Oohs',
    title: 'Oohs, twice',
    beats: 2 * ROUND,
    syllables: [
      s('Ooh', 0, 4, 'oo'), s('ooh', 4, 4, 'oo'), s('ooh', 8, 7, 'oo'),
      s('ooh', 16, 4, 'oo'), s('ooh', 20, 4, 'oo'), s('ooh', 24, 7, 'oo')
    ],
    notes: [
      'C4 C4 D4  C4 C4 D4',
      'G3 A3 G3  G3 A3 G3',
      'E3 F3 D3  E3 F3 D3',
      'C3 C3 B2  C3 C3 B2',
      'G2 F2 G2  G2 F2 G2'
    ]
  },
  {
    id: 'line-1',
    label: 'Line 1',
    title: 'Time makes a pass at all of this',
    beats: ROUND,
    syllables: [
      s('Time', 1, 1, 'a', 'i'), s('makes', 2, 1, 'e', 'ee'), s('a', 3, 1, 'uh'), s('pass', 4, 1, 'ae'),
      s('at', 5, 1, 'ae'), s('all', 6, 1, 'o'), s('of', 7, 1, 'uh'), s('this', 8, 6, 'i')
    ],
    notes: [
      'C4 C4 C4 C4 C4 C4 C4 D4',
      'G3 G3 G3 A3 A3 A3 A3 G3',
      'E3 E3 E3 E3 D3 C3 A2 D3',
      'C3 C3 C3 C3 A2 A2 C3 B2',
      'G2 G2 G2 F2 F2 F2 F2 G2'
    ]
  },
  {
    id: 'line-2',
    label: 'Line 2',
    title: 'We never had a fighting chance to win',
    beats: ROUND,
    syllables: [
      s('We', 1, 1, 'ee'), s('nev-', 2, 1, 'e'), s('er', 3, 1, 'er'), s('had', 4, 1, 'ae'), s('a', 5, 1, 'uh'),
      s('fight-', 6, 1, 'a', 'i'), s('ing', 7, 1, 'ee'), s('chance', 8, 2.5, 'ae'), s('to', 11, 0.5, 'oo'), s('win', 11.5, 3.5, 'i')
    ],
    notes: [
      'C4 C4 C4 C4 C4 C4 C4 D4 D4 D4',
      'G3 G3 G3 A3 A3 A3 A3 G3 G3 G3',
      'E3 E3 E3 E3 D3 C3 A2 D3 E3 D3',
      'C3 C3 C3 C3 A2 A2 C3 B2 B2 B2',
      'G2 G2 G2 F2 F2 F2 F2 G2 G2 G2'
    ]
  },
  {
    id: 'line-3',
    label: 'Line 3',
    title: 'We shed our outside clothes, I broke your brother’s nose',
    beats: ROUND,
    syllables: [
      s('We', 1, 1, 'ee'), s('shed', 2, 1, 'e'), s('our', 3, 1, 'a', 'er'), s('out-', 4, 1, 'a', 'u'), s('side', 5, 1, 'a', 'i'),
      s('clothes', 6, 1.75, 'o', 'u'), s('I', 9, 1, 'a', 'i'), s('broke', 10, 1, 'o', 'u'), s('your', 11, 0.5, 'o', 'er'),
      s('broth-', 11.5, 1, 'uh'), s('er’s', 12.5, 1, 'er'), s('nose', 13.5, 2, 'o', 'u')
    ],
    notes: [
      'C4 C4 C4 C4 C4 C4 D4 D4 D4 D4 D4 D4',
      'G3 G3 G3 A3 A3 A3 B3 B3 B3 B3 B3 B3',
      'E3 E3 E3 E3 D3 C3 G3 G3 G3 G3 F3 E3',
      'C3 C3 C3 C3 A2 A2 B2 B2 B2 B2 B2 B2',
      'G2 G2 G2 F2 F2 F2 G2 G2 G2 G2 G2 G2'
    ]
  },
  {
    id: 'line-4',
    label: 'Line 4',
    title: 'This clock is taking tolls on kids',
    beats: ROUND,
    syllables: [
      s('This', 1, 1, 'i'), s('clock', 2, 1, 'a'), s('is', 3, 1, 'i'), s('tak-', 4, 1, 'e', 'ee'),
      s('ing', 5, 1, 'ee'), s('tolls', 6, 1, 'o', 'u'), s('on', 7, 1, 'a'), s('kids', 8, 7, 'i')
    ],
    notes: [
      'C4 C4 C4 C4 C4 C4 C4 D4',
      'G3 G3 G3 A3 A3 A3 A3 G3',
      'E3 E3 E3 E3 D3 C3 A2 D3',
      'C3 C3 C3 C3 A2 A2 C3 B2',
      'G2 G2 G2 F2 F2 F2 F2 G2'
    ]
  }
];

const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** "C4" to its MIDI number, 60. */
export const midi = (note: string) => STEPS[note[0]] + 12 * (Number(note[1]) + 1);

/** A part's notes in a section, as names. */
export const notesFor = (section: Section, part: number) => section.notes[part].split(/\s+/);

/** The lowest and highest note a part sings anywhere. */
export function range(part: number): [string, string] {
  const all = sections.flatMap((section) => notesFor(section, part)).sort((a, b) => midi(a) - midi(b));
  return [all[0], all[all.length - 1]];
}
