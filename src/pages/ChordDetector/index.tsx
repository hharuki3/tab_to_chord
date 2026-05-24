import { useState } from 'react';
import { useFretboard } from '../../hooks/useFretboard';
import { useChordDetect } from '../../hooks/useChordDetect';
import { Fretboard } from '../../components/Fretboard/Fretboard';
import { ChordResult } from '../../components/ChordResult/ChordResult';

export function ChordDetector() {
  const [showNoteNames, setShowNoteNames] = useState(false);
  const { selectedNotes, selectedFretsByString, toggleFret, clearAll, isFretSelected } =
    useFretboard();
  const result = useChordDetect(selectedNotes, selectedFretsByString);

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">コード判定</h1>
          <p className="text-zinc-500 text-sm mt-1">指板をクリックして押弦を選択</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowNoteNames((v) => !v)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors border ${
              showNoteNames
                ? 'bg-zinc-700 border-zinc-600 text-white'
                : 'bg-transparent border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500'
            }`}
          >
            音名 {showNoteNames ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={clearAll}
            className="px-3 py-1.5 rounded-md text-sm font-medium border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
          >
            クリア
          </button>
        </div>
      </div>

      {/* 指板 */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <Fretboard
          isFretSelected={isFretSelected}
          onToggleFret={toggleFret}
          showNoteNames={showNoteNames}
        />
      </div>

      {/* コード解析結果 */}
      <ChordResult result={result} />
    </main>
  );
}
