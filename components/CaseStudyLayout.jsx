export default function CaseStudyLayout({
  title,
  subtitle,
  role,
  timeframe,
  tools,
  highlights = [],
  children,
}) {
  const highlightCards =
    highlights.length > 0
      ? highlights
      : [
          { label: 'Primary Role', value: role },
          { label: 'Timeframe', value: timeframe },
          { label: 'Toolset', value: tools },
        ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="section-container">
        {/* Header Section */}
        <header className="case-hero mb-16">
          <div className="flex flex-col gap-10 md:flex-row md:items-center">
            <div className="flex-1">
              <p className="eyebrow mb-4 text-ink-500/60">Case Study</p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {title}
              </h1>
              <p className="mt-6 text-xl text-neutral-700 dark:text-neutral-200 leading-relaxed">
                {subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <span className="info-pill">Role: {role}</span>
                <span className="info-pill">Timeframe: {timeframe}</span>
                <span className="info-pill">Tools: {tools}</span>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              <div className="hero-highlight-grid">
                {highlightCards.map(({ label, value }) => (
                  <div key={label} className="hero-highlight-card">
                    <span className="hero-highlight-label">
                      {label}
                    </span>
                    <p className="hero-highlight-value">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <article className="prose prose-neutral dark:prose-invert prose-lg max-w-none">
          {children}
        </article>

        {/* Back Link */}
        <div className="mt-20 pt-12 flex flex-col gap-4 border-t border-neutral-200 dark:border-neutral-800 md:flex-row md:items-center md:justify-between">
          <a
            href="/#projects"
            className="btn-secondary"
          >
            View more projects
          </a>
        </div>
      </div>
    </div>
  );
}
