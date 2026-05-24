import { useState, useMemo } from 'react';
import { fretToNoteName } from '../utils/fretboard';
import { deduplicateNotes } from '../utils/note';

type FretKey = `${number}-${number}`; // `${stringIndex}-${fret}`

export function useFretboard() {
  // stringIndex-fret をキーとして保持
  const [selectedFrets, setSelectedFrets] = useState<Set<FretKey>>(new Set());

  const toggleFret = (stringIndex: number, fret: number) => {
    const key: FretKey = `${stringIndex}-${fret}`;
    setSelectedFrets((prev) => {
      const next = new Set(prev);
      // 同じ弦の既存選択を解除してから新しいフレットをセット（1弦1フレットのみ）
      for (const k of next) {
        if (k.startsWith(`${stringIndex}-`)) next.delete(k);
      }
      if (!prev.has(key)) next.add(key);
      return next;
    });
  };

  const clearAll = () => setSelectedFrets(new Set());

  // stringIndex → fret のマップ
  const selectedFretsByString = useMemo<Map<number, number>>(() => {
    const map = new Map<number, number>();
    for (const key of selectedFrets) {
      const [s, f] = key.split('-').map(Number);
      map.set(s, f);
    }
    return map;
  }, [selectedFrets]);

  // 選択されたフレットから重複除去した音名リスト
  const selectedNotes = useMemo<string[]>(() => {
    const raw = [...selectedFretsByString.entries()].map(([s, f]) =>
      fretToNoteName(s, f)
    );
    return deduplicateNotes(raw);
  }, [selectedFretsByString]);

  const isFretSelected = (stringIndex: number, fret: number): boolean =>
    selectedFrets.has(`${stringIndex}-${fret}`);

  return {
    selectedFrets,
    selectedFretsByString,
    selectedNotes,
    toggleFret,
    clearAll,
    isFretSelected,
  };
}
