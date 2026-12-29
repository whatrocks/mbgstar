/**
 * Five synth voices singing off one audio clock, so the parts can't drift.
 * Each voice is a buzzy tone through three vowel filters. The parts always
 * all run; switching one off only turns its volume down.
 */
import { midi, notesFor, parts, type Section, type Vowel } from '../data/wake-up-call-harmony';

/** The three resonances that make each vowel, in Hz. */
const FORMANTS: Record<Vowel, [number, number, number]> = {
  a: [730, 1090, 2440],
  e: [530, 1840, 2480],
  i: [390, 1990, 2550],
  ee: [290, 2200, 2900],
  o: [540, 860, 2410],
  u: [440, 1020, 2240],
  oo: [330, 800, 2240],
  uh: [620, 1190, 2390],
  ae: [660, 1650, 2410],
  er: [480, 1350, 1700]
};
const FORMANT_LEVELS = [1, 0.5, 0.22];

const hz = (note: string) => 440 * 2 ** ((midi(note) - 69) / 12);

interface Voice {
  tones: OscillatorNode[];
  formants: BiquadFilterNode[];
  envelope: GainNode;
  /** The on/off switch. */
  fader: GainNode;
}

export interface Choir {
  voices: Voice[];
  output: GainNode;
}

/** Build the five voices, silent until they're given something to sing. */
export function buildChoir(ctx: BaseAudioContext, destination: AudioNode, on: boolean[], startAt: number): Choir {
  const output = ctx.createGain();
  output.gain.value = 0.8;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.ratio.value = 8;
  // Headroom, so all five together don't crackle on a phone.
  const trim = ctx.createGain();
  trim.gain.value = 0.72;
  output.connect(limiter).connect(trim).connect(destination);

  const voices = parts.map((part, p) => {
    const envelope = ctx.createGain();
    envelope.gain.value = 0;

    // A little vibrato, slightly different for each singer.
    const vibrato = ctx.createOscillator();
    vibrato.frequency.value = 4.7 + p * 0.17;
    const depth = ctx.createGain();
    depth.gain.value = 7;
    vibrato.connect(depth);
    vibrato.start(startAt);

    const buzz = ctx.createGain();
    buzz.gain.value = 0.5;
    const tones = [-4, 4].map((detune) => {
      const tone = ctx.createOscillator();
      tone.type = 'sawtooth';
      tone.detune.value = detune;
      depth.connect(tone.detune);
      tone.connect(buzz);
      tone.start(startAt);
      return tone;
    });

    const formants = FORMANT_LEVELS.map((level) => {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 4;
      const gain = ctx.createGain();
      gain.gain.value = level * 1.6;
      buzz.connect(filter).connect(gain).connect(envelope);
      return filter;
    });

    // Some of the plain tone underneath, so the pitch is easy to find.
    const body = ctx.createBiquadFilter();
    body.type = 'lowpass';
    body.frequency.value = 700;
    const bodyGain = ctx.createGain();
    bodyGain.gain.value = 0.55;
    buzz.connect(body).connect(bodyGain).connect(envelope);

    const fader = ctx.createGain();
    fader.gain.value = on[p] ? part.level : 0;
    envelope.connect(fader);
    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = part.pan;
      fader.connect(pan).connect(output);
    } else {
      fader.connect(output);
    }
    return { tones, formants, envelope, fader };
  });

  return { voices, output };
}

/** Write one pass of a section into the choir's future. `spb` is seconds per beat. */
export function sing(choir: Choir, section: Section, startAt: number, spb: number) {
  choir.voices.forEach((voice, p) => {
    const notes = notesFor(section, p);
    section.syllables.forEach((syllable, i) => {
      const t = startAt + syllable.at * spb;
      const end = t + syllable.len * spb;
      const freq = hz(notes[i]);
      for (const tone of voice.tones) tone.frequency.setTargetAtTime(freq, t, 0.012);

      const from = FORMANTS[syllable.vowels[0]];
      const to = FORMANTS[syllable.vowels[1] ?? syllable.vowels[0]];
      voice.formants.forEach((filter, f) => {
        filter.frequency.setTargetAtTime(from[f], t, 0.02);
        if (to !== from) filter.frequency.setTargetAtTime(to[f], t + (end - t) * 0.55, 0.06);
      });

      // Let go just before the next syllable, so repeated notes are heard as separate words.
      const gain = voice.envelope.gain;
      gain.setTargetAtTime(1, t, 0.02);
      gain.setTargetAtTime(0.75, t + 0.12, 0.25);
      gain.setTargetAtTime(0, end - 0.07, 0.022);
    });
  });
}

/** A woodblock-ish tick, for the count-in and the click. */
export function tick(ctx: BaseAudioContext, destination: AudioNode, at: number, accent: boolean) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = accent ? 1500 : 1100;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(0.35, at + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0005, at + 0.06);
  osc.connect(gain).connect(destination);
  osc.start(at);
  osc.stop(at + 0.08);
}

/** Hold one note, for finding your pitch before you start. */
export function hum(ctx: BaseAudioContext, destination: AudioNode, part: number, note: string, at: number) {
  const choir = buildChoir(ctx, destination, parts.map((_, p) => p === part), at);
  const voice = choir.voices[part];
  for (const tone of voice.tones) tone.frequency.value = hz(note);
  voice.formants.forEach((filter, f) => { filter.frequency.value = FORMANTS.oo[f]; });
  voice.envelope.gain.setTargetAtTime(1, at, 0.03);
  voice.envelope.gain.setTargetAtTime(0, at + 1.6, 0.12);
  return choir;
}
