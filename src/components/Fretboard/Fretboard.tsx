import { FRET_COUNT, DOUBLE_DOT_FRETS, FRET_MARKERS, STANDARD_TUNING } from '../../constants/fretboard';
import { fretToNoteName } from '../../utils/fretboard';
import { FretCell } from './FretCell';

type Props = {
  isFretSelected: (stringIndex: number, fret: number) => boolean;
  onToggleFret: (stringIndex: number, fret: number) => void;
  showNoteNames: boolean;
};

const STRING_LABELS = ['1', '2', '3', '4', '5', '6'];
// STANDARD_TUNING: index 0=6弦, 5=1弦 → 表示は6弦(上)→1弦(下) = index 5→0
const DISPLAY_ORDER = [5, 4, 3, 2, 1, 0]; // 1弦→6弦の表示順（高い音から上に）

export function Fretboard({ isFretSelected, onToggleFret, showNoteNames }: Props) {
  const fretNumbers = Array.from({ length: FRET_COUNT + 1 }, (_, i) => i);

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-max">
        {/* フレット番号ヘッダー */}
        <div className="flex mb-2">
          <div className="w-8" /> {/* 弦ラベルのスペース */}
          {fretNumbers.map((fret) => (
            <div key={fret} className="w-10 flex flex-col items-center">
              <span className="text-xs text-zinc-600 font-mono">
                {fret === 0 ? 'O' : fret}
              </span>
              {FRET_MARKERS.includes(fret) && (
                <div className="flex gap-0.5 mt-0.5">
                  <div className="w-1 h-1 rounded-full bg-zinc-700" />
                  {DOUBLE_DOT_FRETS.includes(fret) && (
                    <div className="w-1 h-1 rounded-full bg-zinc-700" />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 弦×フレットグリッド */}
        {DISPLAY_ORDER.map((stringIndex) => (
          <div key={stringIndex} className="flex items-center mb-1 gap-0">
            {/* 弦ラベル */}
            <div className="w-8 flex flex-col items-center mr-0">
              <span className="text-xs text-zinc-500 font-mono">
                {STRING_LABELS[5 - stringIndex]}弦
              </span>
              <span className="text-xs text-zinc-600 font-mono text-center leading-tight">
                {STANDARD_TUNING[stringIndex].replace(/\d/, '')}
              </span>
            </div>

            {/* フレット列 */}
            {fretNumbers.map((fret) => (
              <div key={fret} className="relative flex items-center justify-center w-10 h-10">
                {/* 弦の線 */}
                <div
                  className={`absolute left-0 right-0 h-px ${
                    stringIndex <= 2 ? 'bg-zinc-500' : 'bg-zinc-600'
                  }`}
                />
                {/* フレット線（開放弦列を除く） */}
                {fret > 0 && (
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-700" />
                )}
                <FretCell
                  noteName={fretToNoteName(stringIndex, fret)}
                  isSelected={isFretSelected(stringIndex, fret)}
                  showNoteName={showNoteNames}
                  onClick={() => onToggleFret(stringIndex, fret)}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
