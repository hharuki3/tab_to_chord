export const NOTE_COLORS: Record<string, string> = {
  'C':  '#F87171',
  'C#': '#FB923C', 'Db': '#FB923C',
  'D':  '#FBBF24',
  'D#': '#A3E635', 'Eb': '#A3E635',
  'E':  '#34D399',
  'F':  '#22D3EE',
  'F#': '#60A5FA', 'Gb': '#60A5FA',
  'G':  '#818CF8',
  'G#': '#A78BFA', 'Ab': '#A78BFA',
  'A':  '#C084FC',
  'A#': '#F472B6', 'Bb': '#F472B6',
  'B':  '#FB7185',
};

export function getNoteColor(noteName: string): string {
  return NOTE_COLORS[noteName] ?? '#6B7280';
}
