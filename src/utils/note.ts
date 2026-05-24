import { Note } from 'tonal';

export function deduplicateNotes(notes: string[]): string[] {
  const pitchClasses = notes.map((n) => Note.pitchClass(n)).filter(Boolean) as string[];
  return [...new Set(pitchClasses)];
}
