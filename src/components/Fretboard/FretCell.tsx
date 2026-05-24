type Props = {
  noteName: string;
  isSelected: boolean;
  showNoteName: boolean;
  onClick: () => void;
};

export function FretCell({ noteName, isSelected, showNoteName, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-10 h-10 rounded-full flex items-center justify-center
        text-xs font-mono font-semibold transition-all duration-100
        border-2 cursor-pointer select-none
        ${isSelected
          ? 'bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-500/30 scale-110'
          : 'bg-zinc-800/60 border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300 hover:bg-zinc-700/60'
        }
      `}
    >
      {isSelected || showNoteName ? noteName : ''}
    </button>
  );
}
