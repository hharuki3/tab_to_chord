import { Link } from 'react-router-dom';

const features = [
  {
    to: '/detect',
    title: 'コード判定',
    description: '指板をクリックして押弦を選択。リアルタイムでコード名・構成音を解析します。',
    badge: 'MVP',
    available: true,
  },
  {
    to: '#',
    title: 'スケール検索',
    description: 'スケールを選択して指板上の音を可視化します。',
    badge: '準備中',
    available: false,
  },
  {
    to: '#',
    title: '指板音名表示',
    description: '全フレットの音名を一覧表示します。',
    badge: '準備中',
    available: false,
  },
];

export function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-3">
          TAB譜を理論へ翻訳する
        </h1>
        <p className="text-zinc-400 text-lg">
          押さえた瞬間、何のコードか分かる。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f) => {
          const card = (
            <div
              className={`
                group rounded-xl border p-6 transition-all duration-200
                ${f.available
                  ? 'border-zinc-800 bg-zinc-900/50 hover:border-indigo-500/50 hover:bg-zinc-900 cursor-pointer'
                  : 'border-zinc-800/50 bg-zinc-900/20 cursor-not-allowed opacity-50'
                }
              `}
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-white font-semibold text-lg">{f.title}</h2>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    f.available
                      ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                      : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                  }`}
                >
                  {f.badge}
                </span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          );

          return f.available ? (
            <Link key={f.title} to={f.to}>
              {card}
            </Link>
          ) : (
            <div key={f.title}>{card}</div>
          );
        })}
      </div>
    </main>
  );
}
