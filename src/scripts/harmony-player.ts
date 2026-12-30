/**
 * Five parts on a real recorded piano, all on one audio clock, so they can't
 * drift. The parts always all play; switching one off only turns it down.
 *
 * The recordings in /public/piano are the Salamander Grand Piano by
 * Alexander Holm (CC BY 3.0), trimmed and made mono. There's one for every
 * three semitones, so no note is shifted by more than one.
 */
import { midi, notesFor, parts, type Section } from '../data/wake-up-call-harmony';

const RECORDED: Record<string, number> = { fs2: 42, a2: 45, c3: 48, ds3: 51, fs3: 54, a3: 57, c4: 60, ds4: 63 };

export type Piano = Map<number, AudioBuffer>;

/** Fetch and decode the recordings. This can happen before anyone taps anything. */
export async function loadPiano(): Promise<Piano> {
  const decoder = new OfflineAudioContext(1, 1, 44100);
  const recordings = await Promise.all(
    Object.entries(RECORDED).map(async ([name, pitch]): Promise<[number, AudioBuffer]> => {
      const response = await fetch(`/piano/${name}.mp3`);
      if (!response.ok) throw new Error(`No recording for ${name}`);
      const data = await response.arrayBuffer();
      return [pitch, await new Promise<AudioBuffer>((done, fail) => { void decoder.decodeAudioData(data, done, fail); })];
    })
  );
  return new Map(recordings);
}

export interface Ensemble {
  /** One per part: the on/off switches. */
  faders: GainNode[];
  output: GainNode;
  piano: Piano;
  playing: Set<AudioBufferSourceNode>;
}

/** Set up the five parts, with nothing to play yet. */
export function buildEnsemble(ctx: BaseAudioContext, destination: AudioNode, piano: Piano, on: boolean[]): Ensemble {
  const output = ctx.createGain();
  // Headroom, so all five together don't crackle on a phone.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.ratio.value = 4;
  limiter.attack.value = 0.004;
  limiter.release.value = 0.2;
  const trim = ctx.createGain();
  trim.gain.value = 1.5;
  output.connect(limiter).connect(trim).connect(destination);

  const faders = parts.map((part, p) => {
    const fader = ctx.createGain();
    fader.gain.value = on[p] ? part.level : 0;
    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = part.pan;
      fader.connect(pan).connect(output);
    } else {
      fader.connect(output);
    }
    return fader;
  });

  return { faders, output, piano, playing: new Set() };
}

/** Press one key, and let it go after `len` seconds. */
export function strike(ctx: BaseAudioContext, ensemble: Ensemble, part: number, note: string, at: number, len: number) {
  const pitch = midi(note);
  const nearest = [...ensemble.piano.keys()].reduce((a, b) => (Math.abs(b - pitch) < Math.abs(a - pitch) ? b : a));
  const source = ctx.createBufferSource();
  source.buffer = ensemble.piano.get(nearest)!;
  source.playbackRate.value = 2 ** ((pitch - nearest) / 12);
  const damper = ctx.createGain();
  damper.gain.setValueAtTime(1, at);
  damper.gain.setTargetAtTime(0, at + len, 0.06);
  source.connect(damper).connect(ensemble.faders[part]);
  source.start(at);
  source.stop(at + len + 0.5);
  ensemble.playing.add(source);
  source.onended = () => {
    ensemble.playing.delete(source);
    damper.disconnect();
  };
}

/** Write one pass of a section into the future. `spb` is seconds per beat. */
export function playSection(ctx: BaseAudioContext, ensemble: Ensemble, section: Section, startAt: number, spb: number) {
  parts.forEach((_, p) => {
    const notes = notesFor(section, p);
    section.syllables.forEach((syllable, i) => {
      // Let go a touch early, so repeated notes are heard as separate words.
      strike(ctx, ensemble, p, notes[i], startAt + syllable.at * spb, syllable.len * spb - 0.04);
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
