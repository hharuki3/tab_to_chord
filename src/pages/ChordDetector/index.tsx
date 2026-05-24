import { useState } from 'react';
import { useFretboard } from '../../hooks/useFretboard';
import { useChordDetect } from '../../hooks/useChordDetect';
import { Fretboard } from '../../components/Fretboard/Fretboard';
import { ChordResult } from '../../components/ChordResult/ChordResult';
import { fretToNote } from '../../utils/fretboard';
import { playGuitarNote, type GuitarType } from '../../utils/audio';

export function ChordDetector() {
  const [showNoteNames, setShowNoteNames] = useState(true);
  const [guitarType, setGuitarType] = useState<GuitarType>('acoustic');
  const { selectedNotes, selectedFretsByString, toggleFret, clearAll, isFretSelected } =
    useFretboard();
  const result = useChordDetect(selectedNotes, selectedFretsByString);

  const handleToggleFret = (stringIndex: number, fret: number) => {
    const willTurnOn = !isFretSelected(stringIndex, fret);
    toggleFret(stringIndex, fret);
    if (willTurnOn) {
      playGuitarNote(fretToNote(stringIndex, fret), guitarType);
    }
  };

  return (
    <main className="flex flex-col items-center px-6 py-10">
      <div className="w-full max-w-4xl space-y-6">
        {/* ヘッダー行 */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">コード判定</h1>
            <p className="text-zinc-500 text-sm mt-1">指板をクリックして押弦を選択</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {/* Acoustic / Electric トグル */}
            <div className="flex rounded-xl border border-zinc-700 overflow-hidden">
              {(['acoustic', 'electric'] as GuitarType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setGuitarType(t)}
                  className={`px-4 py-2 text-sm font-medium transition-all ${
                    guitarType === t
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t === 'acoustic' ? '🪕 Acoustic' : '🎸 Electric'}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowNoteNames((v) => !v)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                showNoteNames
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-transparent border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500'
              }`}
            >
              音名 {showNoteNames ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={clearAll}
              className="px-4 py-2 rounded-xl text-sm font-medium border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all"
            >
              クリア
            </button>
          </div>
        </div>

        {/* 指板 */}
        <div className="rounded-2xl border border-white/5 overflow-hidden">
          <Fretboard
            isFretSelected={isFretSelected}
            onToggleFret={handleToggleFret}
            showNoteNames={showNoteNames}
          />
        </div>

        {/* コード解析結果 */}
        <ChordResult result={result} />
      </div>
    </main>
  );
}
