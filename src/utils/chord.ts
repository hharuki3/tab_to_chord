import { Chord } from 'tonal';
import { STRING_COUNT } from '../constants/fretboard';
import type { ChordResult } from '../types';

export function detectChord(
  notes: string[],
  selectedFretsByString: Map<number, number>
): ChordResult {
  const names = Chord.detect(notes);
  const firstName = names[0] ?? '';
  const chordData = firstName ? Chord.get(firstName) : null;

  const fretNotation = buildFretNotation(selectedFretsByString);

  return {
    names,
    notes: chordData?.notes ?? notes,
    intervals: chordData?.intervals ?? [],
    fretNotation,
  };
}

function buildFretNotation(selectedFretsByString: Map<number, number>): string {
  // stringIndex 0=6弦 → 5=1弦 の順でx/フレット番号を並べる
  return Array.from({ length: STRING_COUNT }, (_, i) => {
    const fret = selectedFretsByString.get(i);
    if (fret === undefined) return 'x';
    return fret.toString();
  }).join('');
}
