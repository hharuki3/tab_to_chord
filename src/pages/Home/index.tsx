import { Link } from 'react-router-dom';

const features = [
  {
    to: '/detect',
    icon: '🎸',
    title: 'コード判定',
    description:
      '指板をクリックして押弦を選択するだけ。リアルタイムでコード名・構成音・度数・押弦表記を解析します。',
    badge: 'MVP',
    cta: '試してみる →',
    available: true,
    style: {
      background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 100%)',
      border: '1px solid rgba(99,102,241,0.2)',
    },
    hoverClass: 'hover:border-indigo-400/40',
  },
  {
    to: '#',
    icon: '🎵',
    title: 'スケール検索',
    description: 'スケールを選択して指板上の音を可視化。スケール練習や音楽理論の理解に。',
    badge: '準備中',
    cta: null,
    available: false,
    style: {
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
    },
    hoverClass: '',
  },
  {
    to: '#',
    icon: '🎼',
    title: '指板音名表示',
    description: '全フレットの音名を一覧表示。指板上の音を効率よく覚えるための練習ツール。',
    badge: '準備中',
    cta: null,
    available: false,
    style: {
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
    },
    hoverClass: '',
  },
];

export function Home() {
  return (
    <main className="flex flex-col items-center px-6 py-16">
      {/* メインカード（大） */}
      <div className="w-full max-w-2xl mb-5">
        {(() => {
          const f = features[0];
          return (
            <Link to={f.to} className="block group">
              <div
                className={`rounded-3xl p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/15 ${f.hoverClass}`}
                style={f.style}
              >
                <div style={{ fontSize: 52 }} className="mb-6">{f.icon}</div>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-3xl font-bold text-white">{f.title}</h2>
                  <span className="text-sm px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
                    {f.badge}
                  </span>
                </div>
                <p className="text-zinc-400 text-base leading-relaxed max-w-md">{f.description}</p>
                <div className="mt-8 text-indigo-400 font-semibold text-base group-hover:text-indigo-300 transition-colors">
                  {f.cta}
                </div>
              </div>
            </Link>
          );
        })()}
      </div>

      {/* サブカード（2列） */}
      <div className="w-full max-w-2xl grid grid-cols-2 gap-4">
        {features.slice(1).map((f) => (
          <div
            key={f.title}
            className="rounded-2xl p-7 opacity-45"
            style={f.style}
          >
            <div style={{ fontSize: 36 }} className="mb-4">{f.icon}</div>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-lg font-bold text-white">{f.title}</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-500 border border-zinc-700">
                {f.badge}
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
