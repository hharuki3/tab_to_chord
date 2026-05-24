import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="border-b border-white/5 sticky top-0 z-10 backdrop-blur-md"
      style={{ backgroundColor: 'rgba(9, 9, 15, 0.85)' }}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="text-white font-bold tracking-tight text-base group-hover:text-zinc-200 transition-colors">
            tab<span className="text-indigo-400">→</span>chord
          </span>
          <span className="hidden sm:inline-block text-zinc-600 text-xs border-l border-zinc-700 pl-3">
            ギタリストの音楽理論ラボ
          </span>
        </Link>

        <nav className="flex gap-1">
          <Link
            to="/detect"
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              pathname === '/detect'
                ? 'bg-white/10 text-white'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            コード判定
          </Link>
        </nav>
      </div>
    </header>
  );
}
