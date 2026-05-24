type Props = {
  noteName: string;
  noteColor: string;
  isSelected: boolean;
  showNoteName: boolean;
  onClick: () => void;
};

export function FretCell({ noteName, noteColor, isSelected, showNoteName, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      title={noteName}
      className="relative z-10 flex items-center justify-center rounded-full cursor-pointer select-none transition-all duration-100"
      style={{
        width: 34,
        height: 34,
        backgroundColor: noteColor,
        transform: isSelected ? 'scale(1.15)' : 'scale(1)',
        boxShadow: isSelected
          ? `0 0 0 3px white, 0 0 14px ${noteColor}cc`
          : `0 1px 3px rgba(0,0,0,0.5)`,
        opacity: isSelected ? 1 : 0.88,
      }}
    >
      {showNoteName && (
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'white',
            textShadow: '0 1px 2px rgba(0,0,0,0.7)',
            lineHeight: 1,
          }}
        >
          {noteName}
        </span>
      )}
    </button>
  );
}
