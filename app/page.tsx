export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl">DBMapr</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#79b8ff] transition-colors">
          Get Access
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Database Visualization Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Auto-generate Visual<br />
          <span className="text-[#58a6ff]">Database Relationship Maps</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect your database, and DBMapr instantly renders interactive diagrams of every table, foreign key, and data flow — no manual diagramming needed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors">
            Start for $22/mo
          </a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-xl text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            Learn More
          </a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["PostgreSQL", "MySQL", "SQLite", "MSSQL", "Foreign Key Detection", "Export to PNG/SVG", "Interactive Zoom & Pan", "Secure Connections"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Connect Your DB", desc: "Paste a secure connection string. We support PostgreSQL, MySQL, SQLite, and MSSQL." },
            { step: "02", title: "Analyze Schema", desc: "DBMapr reads your schema metadata, tables, columns, and foreign key constraints automatically." },
            { step: "03", title: "Explore & Export", desc: "Pan, zoom, and click nodes in the interactive graph. Export as PNG or SVG for docs and wikis." }
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <div className="text-[#58a6ff] font-mono text-sm font-bold mb-3">{item.step}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$22<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {["Unlimited database connections", "All supported DB engines", "Interactive visual maps", "PNG & SVG export", "Secure encrypted connections", "Priority support"].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{feat}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-xl hover:bg-[#79b8ff] transition-colors text-center">
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Is my database connection secure?",
              a: "Yes. Connection strings are encrypted in transit and at rest. We never store your data — only schema metadata is read to generate the map."
            },
            {
              q: "Which databases are supported?",
              a: "DBMapr supports PostgreSQL, MySQL, SQLite, and Microsoft SQL Server. More engines are added regularly based on user requests."
            },
            {
              q: "Can I export the diagrams?",
              a: "Absolutely. Every generated map can be exported as a high-resolution PNG or SVG, ready to embed in documentation, wikis, or presentations."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} DBMapr. Built for engineering teams and DBAs.</p>
      </footer>
    </main>
  );
}
