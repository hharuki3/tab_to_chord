import { Note, Interval } from 'tonal';
import { STANDARD_TUNING } from '../constants/fretboard';

/**
 * stringIndex: 0=6弦(low E), 5=1弦(high E)
 * fret: 0=open string
 */
export function fretToNote(stringIndex: number, fret: number): string {
  const openNote = STANDARD_TUNING[stringIndex];
  if (fret === 0) return openNote;
  return Note.transpose(openNote, Interval.fromSemitones(fret));
}

export function fretToNoteName(stringIndex: number, fret: number): string {
  const note = fretToNote(stringIndex, fret);
  return Note.pitchClass(note) ?? '';
}
