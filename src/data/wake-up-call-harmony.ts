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

export interface Syllable {
  text: string;
  /** Beat within the section, and how many beats it lasts. */
  at: number;
  len: number;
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

const s = (text: string, at: number, len: number): Syllable => ({ text, at, len });

export const sections: Section[] = [
  {
    id: 'oohs',
    label: 'Oohs',
    title: 'Oohs, twice',
    beats: 2 * ROUND,
    syllables: [
      s('Ooh', 0, 4), s('ooh', 4, 4), s('ooh', 8, 7),
      s('ooh', 16, 4), s('ooh', 20, 4), s('ooh', 24, 7)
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
      s('Time', 1, 1), s('makes', 2, 1), s('a', 3, 1), s('pass', 4, 1),
      s('at', 5, 1), s('all', 6, 1), s('of', 7, 1), s('this', 8, 6)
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
      s('We', 1, 1), s('nev-', 2, 1), s('er', 3, 1), s('had', 4, 1), s('a', 5, 1),
      s('fight-', 6, 1), s('ing', 7, 1), s('chance', 8, 2.5), s('to', 11, 0.5), s('win', 11.5, 3.5)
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
      s('We', 1, 1), s('shed', 2, 1), s('our', 3, 1), s('out-', 4, 1), s('side', 5, 1),
      s('clothes', 6, 1.75), s('I', 9, 1), s('broke', 10, 1), s('your', 11, 0.5),
      s('broth-', 11.5, 1), s('er’s', 12.5, 1), s('nose', 13.5, 2)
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
      s('This', 1, 1), s('clock', 2, 1), s('is', 3, 1), s('tak-', 4, 1),
      s('ing', 5, 1), s('tolls', 6, 1), s('on', 7, 1), s('kids', 8, 7)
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
