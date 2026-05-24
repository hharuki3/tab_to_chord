import { useMemo } from 'react';
import { detectChord } from '../utils/chord';
import type { ChordResult } from '../types';

export function useChordDetect(
  notes: string[],
  selectedFretsByString: Map<number, number>
): ChordResult | null {
  return useMemo(() => {
    if (notes.length === 0) return null;
    return detectChord(notes, selectedFretsByString);
  }, [notes, selectedFretsByString]);
}
