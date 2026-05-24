import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="text-white font-semibold tracking-tight hover:text-zinc-300 transition-colors">
          tab<span className="text-indigo-400">→</span>chord
        </Link>
        <nav className="flex gap-1">
          <Link
            to="/detect"
            className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
              pathname === '/detect'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
            }`}
          >
            コード判定
          </Link>
        </nav>
      </div>
    </header>
  );
}
