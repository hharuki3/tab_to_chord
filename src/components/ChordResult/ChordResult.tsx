import type { ChordResult as ChordResultType } from '../../types';

type Props = {
  result: ChordResultType | null;
};

export function ChordResult({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-center">
        <p className="text-zinc-500 text-sm">指板をクリックして押弦を選択してください</p>
      </div>
    );
  }

  const { names, notes, intervals, fretNotation } = result;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
      {/* コード名 */}
      <div>
        <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Chord</label>
        {names.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-2">
            {names.map((name) => (
              <span
                key={name}
                className="px-3 py-1 rounded-md bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-semibold text-lg font-mono"
              >
                {name}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-zinc-400 mt-1 text-sm">判定できませんでした</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 構成音 */}
        <div>
          <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Notes</label>
          <p className="text-white font-mono text-base mt-1">{notes.join('  ')}</p>
        </div>

        {/* 度数 */}
        <div>
          <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Intervals</label>
          <p className="text-white font-mono text-base mt-1">{intervals.join('  ') || '—'}</p>
        </div>

        {/* 押弦表記 */}
        <div>
          <label className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Voicing</label>
          <p className="text-white font-mono text-base mt-1 tracking-widest">{fretNotation}</p>
        </div>
      </div>
    </div>
  );
}
