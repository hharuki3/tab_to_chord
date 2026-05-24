export type FretPosition = {
  string: number; // 1=1弦(highest), 6=6弦(lowest)
  fret: number;   // 0=open, 1-12
};

export type ChordResult = {
  names: string[];
  notes: string[];
  intervals: string[];
  fretNotation: string; // e.g. "x32033"
};
