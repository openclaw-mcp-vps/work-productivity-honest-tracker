export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Local-first · Anonymous · Brutally Honest
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Lying to Yourself About{' '}
          <span className="text-[#58a6ff]">How Productive You Are</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          HonestTrack privately measures your actual focused work time vs what you report — stored locally, never shared, always eye-opening.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Tracking Honestly — $12/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. Your data never leaves your device.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔒', title: 'Local-First', desc: 'All data stored in your browser. Zero server uploads.' },
          { icon: '📊', title: 'Reality Check', desc: 'See the gap between reported and actual focus time.' },
          { icon: '🎯', title: 'Smart Insights', desc: 'Weekly patterns to help you optimize real output.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white text-sm mb-1">{f.title}</div>
            <div className="text-xs text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Honest Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Everything included, no tiers</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Automatic focus time detection',
              'Reported vs actual time dashboard',
              'Weekly & monthly trend reports',
              'Browser activity heatmaps',
              'Local-only data storage',
              'Export your data anytime',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get HonestTrack
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Is my data really private?',
              a: 'Yes. All tracking data is stored exclusively in your browser\'s local storage. Nothing is transmitted to our servers. We only receive anonymized aggregate statistics you explicitly choose to share.',
            },
            {
              q: 'How does activity detection work?',
              a: 'HonestTrack uses browser APIs to detect active tab focus, keyboard/mouse activity, and idle periods. It builds a picture of genuine focus time without reading your screen or keystrokes.',
            },
            {
              q: 'What happens if I cancel?',
              a: 'You can export all your data before cancelling. After cancellation, the dashboard becomes read-only for 30 days so you can retrieve everything at your own pace.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} HonestTrack · Privacy-first productivity for real humans
      </footer>
    </main>
  )
}
