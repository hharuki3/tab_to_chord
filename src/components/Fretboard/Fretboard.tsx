import { FRET_COUNT, STANDARD_TUNING } from '../../constants/fretboard';
import { fretToNoteName } from '../../utils/fretboard';
import { getNoteColor } from '../../constants/noteColors';
import { FretCell } from './FretCell';

type Props = {
  isFretSelected: (stringIndex: number, fret: number) => boolean;
  onToggleFret: (stringIndex: number, fret: number) => void;
  showNoteNames: boolean;
};

// 1弦(高音)を上、6弦(低音)を下に表示
const DISPLAY_ORDER = [5, 4, 3, 2, 1, 0];

// 弦の太さ (px)
const STRING_HEIGHT: Record<number, number> = { 5: 1, 4: 1.5, 3: 2, 2: 2.5, 1: 3, 0: 4 };

// 弦の色（ゴールド系）
const STRING_COLOR: Record<number, string> = {
  5: '#D4A840', 4: '#C89830', 3: '#BC8C28',
  2: '#B08020', 1: '#A47418', 0: '#986818',
};

const SINGLE_MARKERS = [3, 5, 7, 9];
const DOUBLE_MARKERS = [12];

const CELL_W = 52;
const CELL_H = 44;
const LABEL_W = 36;

export function Fretboard({ isFretSelected, onToggleFret, showNoteNames }: Props) {
  const frets = Array.from({ length: FRET_COUNT + 1 }, (_, i) => i);

  return (
    <div className="overflow-x-auto">
      <div
        className="inline-block rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #2E1508 0%, #1A0A02 40%, #1A0A02 60%, #2E1508 100%)',
          padding: '12px 20px 16px 12px',
          boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6)',
        }}
      >
        {/* フレット番号 */}
        <div className="flex" style={{ paddingLeft: LABEL_W, marginBottom: 4 }}>
          {frets.map(fret => (
            <div
              key={fret}
              style={{ width: CELL_W, display: 'flex', justifyContent: 'center' }}
            >
              <span style={{ fontSize: 10, color: '#6B7280', fontFamily: 'monospace' }}>
                {fret}
              </span>
            </div>
          ))}
        </div>

        {/* 弦 × フレット */}
        {DISPLAY_ORDER.map((stringIndex, displayIdx) => (
          <div
            key={stringIndex}
            style={{ display: 'flex', alignItems: 'center', height: CELL_H }}
          >
            {/* 弦名ラベル */}
            <div
              style={{
                width: LABEL_W,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 13, color: '#9CA3AF', fontFamily: 'monospace', fontWeight: 600 }}>
                {STANDARD_TUNING[stringIndex].replace(/\d/, '')}
              </span>
            </div>

            {/* フレットセル列 */}
            {frets.map(fret => {
              const noteName = fretToNoteName(stringIndex, fret);
              const noteColor = getNoteColor(noteName);
              const isMarkerFret = SINGLE_MARKERS.includes(fret) || DOUBLE_MARKERS.includes(fret);

              return (
                <div
                  key={fret}
                  style={{
                    width: CELL_W,
                    height: CELL_H,
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {/* 弦の線 */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      height: STRING_HEIGHT[stringIndex],
                      backgroundColor: STRING_COLOR[stringIndex],
                      top: '50%',
                      transform: 'translateY(-50%)',
                    }}
                  />

                  {/* ナット（フレット0の右端） */}
                  {fret === 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: 5,
                        backgroundColor: '#EAD9B0',
                        borderRadius: 1,
                      }}
                    />
                  )}

                  {/* フレットワイヤー（フレット1以降の右端） */}
                  {fret > 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: 1.5,
                        backgroundColor: '#7A6E5E',
                      }}
                    />
                  )}

                  {/* ポジションマーカー（3・5・7・9弦間、12はダブル） */}
                  {displayIdx === 2 && isMarkerFret && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 1,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: '#3D2E1A',
                        zIndex: 0,
                      }}
                    />
                  )}
                  {displayIdx === 3 && DOUBLE_MARKERS.includes(fret) && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 1,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: '#3D2E1A',
                        zIndex: 0,
                      }}
                    />
                  )}

                  {/* 音名ドット */}
                  <FretCell
                    noteName={noteName}
                    noteColor={noteColor}
                    isSelected={isFretSelected(stringIndex, fret)}
                    showNoteName={showNoteNames}
                    onClick={() => onToggleFret(stringIndex, fret)}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
