import './App.css'

const figures = [
  {
    src: '/china_alignment_by_aid_group.png',
    caption:
      'UN voting alignment with China by US aid-dependency group (2000–2025). Both high- and low-aid recipients moved similarly before 2025, then both surged — the DiD interaction term was insignificant (–0.005), meaning the jump cannot be attributed to aid cuts alone.',
  },
  {
    src: '/global_approval_trend.png',
    caption:
      "Global average leadership approval for the US (blue) and China (red), 2006–2025. US approval fell ~6.5 percentage points in 2025; Chinese approval rose ~4.9 points — a near-mirror divergence coinciding with Trump’s inauguration.",
  },
  {
    src: '/parallel_trends_china_approval.png',
    caption:
      'Parallel trends test for China approval ratings. High-aid and low-aid countries tracked broadly similarly before 2025, supporting comparability of the two groups despite a mild pre-trend.',
  },
  {
    src: '/parallel_trends.png',
    caption:
      'Parallel trends test for UN voting alignment with China. Both groups move in similar fashion prior to 2025, with both seeing a sharp jump after the aid cuts — consistent with a global shift rather than an aid-specific effect.',
  },
  {
    src: '/sentiment_combined.png',
    caption:
      "Net positive media sentiment toward China (red) and the US (blue) before and after Trump's inauguration in Jordan, Mozambique, and Zambia. US sentiment worsened in all three countries; China results were more mixed.",
  },
  {
    src: '/sentiment_dev_combined.png',
    caption:
      'Sentiment in development-related headlines only. US sentiment swung heavily negative in Mozambique (∓71 pts) and Zambia (∓33 pts). Chinese development coverage improved slightly in Mozambique but declined in Jordan and Zambia.',
  },
]

export default function App() {
  return (
    <div className="page">
      <nav className="nav">
        <span className="nav-label">QSS 20 · Dartmouth College · 2026</span>
        <div className="nav-links">
          <a href="#question">Question</a>
          <a href="#data">Data</a>
          <a href="#method">Method</a>
          <a href="#results">Results</a>
          <a href="#takeaway">Takeaway</a>
        </div>
      </nav>

      <header className="hero">
        <p className="hero-kicker">Research Paper</p>
        <h1>The Impact of US Foreign Assistance Cuts on Chinese Soft Power</h1>
        <p className="hero-sub">
          Chinese soft power has significantly increased since Trump's inauguration —
          but the evidence suggests this is driven by broader US foreign policy shifts,
          not aid cuts alone.
        </p>
        <p className="hero-author">Charlie Phillips &nbsp;·&nbsp; QSS 20 Final Paper &nbsp;·&nbsp; June 2026</p>
      </header>

      <main>
        {/* ── Section 1: Research Question ── */}
        <section id="question" className="section">
          <div className="section-inner">
            <span className="section-tag">01</span>
            <h2>Research Question</h2>
            <p className="lead">
              On January 20, 2025, Donald Trump signed an executive order suspending
              all US foreign aid. Foreign assistance fell from $72 billion in 2024 to
              $47 billion in 2025 and just $6.4 billion by June 2026. Did this
              withdrawal weaken American soft power while strengthening China's?
            </p>
            <p>
              Foreign aid has long been considered integral to soft power — the ability
              to influence others through attraction rather than coercion. Research by
              Blair et al. found that American aid increases support for the US and
              strengthens liberal democratic values abroad, while Chinese aid does not
              have the same effect. Some therefore view the America First platform as
              "driving people closer to China." Yet no existing research had tested
              this empirically in real time.
            </p>
            <div className="callout">
              <strong>This paper asks:</strong> Have countries that depended heavily
              on US foreign aid shifted toward China — in their UN voting, their
              approval of Chinese leadership, and in local media coverage — since
              Trump's second inauguration?
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Section 2: Data & Countries ── */}
        <section id="data" className="section">
          <div className="section-inner">
            <span className="section-tag">02</span>
            <h2>Data &amp; Countries</h2>
            <p className="lead">
              The analysis draws on four datasets spanning 192 countries, 2000–2026,
              with media sentiment case studies in three high-aid-dependency countries.
            </p>

            <h3 className="subhead">Case Study Countries</h3>
            <div className="country-grid">
              <div className="country-card">
                <div className="country-flag">🇯🇴</div>
                <h3>Jordan</h3>
                <p>
                  One of the largest per-capita US aid recipients. Headlines collected
                  in Arabic from local media networks, Jan 2024–May 2026.
                </p>
              </div>
              <div className="country-card">
                <div className="country-flag">🇲🇿</div>
                <h3>Mozambique</h3>
                <p>
                  Major recipient of USAID health and development programs. Headlines
                  collected in Portuguese from local sources.
                </p>
              </div>
              <div className="country-card">
                <div className="country-flag">🇿🇲</div>
                <h3>Zambia</h3>
                <p>
                  Significant recipient of both US aid and Chinese Belt &amp; Road
                  investment. Headlines collected in English.
                </p>
              </div>
            </div>

            <h3 className="subhead">Data Sources</h3>
            <div className="data-table">
              <div className="data-row">
                <span className="data-label">UN Voting Records</span>
                <span className="data-desc">
                  UN General Assembly roll-call votes, 2000–2025. 192 countries,
                  4,915 country-year observations. Alignment scored 0–1 on votes
                  where the US and China disagreed.
                </span>
              </div>
              <div className="data-row">
                <span className="data-label">Gallup World Poll</span>
                <span className="data-desc">
                  Annual approval ratings for US and Chinese leadership, 2006–2025.
                  154 countries, 2,352 country-year observations.
                </span>
              </div>
              <div className="data-row">
                <span className="data-label">MediaCloud</span>
                <span className="data-desc">
                  500 US-related and 500 China-related headlines per country, pre-
                  and post-inauguration. 6,000 headlines total, classified as
                  positive, neutral, or negative using Llama 3.
                </span>
              </div>
              <div className="data-row">
                <span className="data-label">ForeignAssistance.gov + World Bank</span>
                <span className="data-desc">
                  US disbursement data 1946–2026, combined with World Bank GDP to
                  construct an aid-as-%-of-GDP treatment variable for each country-year.
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Section 3: Method ── */}
        <section id="method" className="section">
          <div className="section-inner">
            <span className="section-tag">03</span>
            <h2>Method</h2>
            <p className="lead">
              To isolate whether aid cuts — rather than any broader global shift —
              drove changes in soft power, this paper uses a difference-in-differences
              (DiD) design.
            </p>

            <h3 className="subhead">The intuition behind DiD</h3>
            <p>
              Suppose you want to know whether a new drug lowers blood pressure. Simply
              comparing people who took the drug to those who didn't is misleading —
              they may have had different blood pressures to begin with. Instead, you
              compare <em>how much each group's blood pressure changed</em> before and
              after treatment. If the drug group improved by more than the control
              group, the difference in those changes is your estimate of the drug's
              effect.
            </p>
            <p>
              DiD works the same way here. Countries are split into two groups based
              on how much US aid they received as a share of their GDP. The top 25%
              of aid-dependent countries are "treated" (48 countries); the rest are
              "control" (144 countries). The key question: did treated countries
              shift toward China <em>more than</em> control countries after 2025?
            </p>

            <div className="method-box">
              <div className="method-step">
                <div className="method-num">1</div>
                <div>
                  <strong>Define treatment</strong> — countries in the top 25% of
                  US aid as a share of GDP in 2024 are "treated" (aid {'>'} 0.5% of
                  GDP). 48 treated countries, 144 control.
                </div>
              </div>
              <div className="method-step">
                <div className="method-num">2</div>
                <div>
                  <strong>Verify parallel trends</strong> — confirm treated and
                  control countries moved together <em>before</em> 2025. A valid
                  DiD requires this: any post-2025 divergence can then be attributed
                  to the treatment.
                </div>
              </div>
              <div className="method-step">
                <div className="method-num">3</div>
                <div>
                  <strong>Estimate the DiD coefficient</strong> — an interaction
                  term (treated × post-2025) tests whether high-aid countries shifted
                  toward China <em>more</em> than low-aid countries after the cuts.
                </div>
              </div>
              <div className="method-step">
                <div className="method-num">4</div>
                <div>
                  <strong>Triangulate across three outcomes</strong> — UN voting
                  alignment, Gallup approval ratings, and media sentiment all tested
                  independently for robustness.
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── Section 4: Results ── */}
        <section id="results" className="section">
          <div className="section-inner">
            <span className="section-tag">04</span>
            <h2>Results</h2>
            <p className="lead">
              Chinese soft power measurably increased in 2025 — but the DiD
              regressions show this shift happened across <em>all</em> countries,
              not disproportionately in high-aid-dependent ones.
            </p>

            <div className="findings-grid">
              <div className="finding-card">
                <div className="finding-icon">🗳️</div>
                <h3>UN Voting Alignment</h3>
                <p>
                  Average alignment with China jumped from ~0.7 in 2024 to ~0.9
                  in 2025 — an increase of <strong>8.9 percentage points</strong>{' '}
                  across all countries. The DiD interaction term was{' '}
                  <strong>–0.005 and insignificant</strong>, meaning high-aid
                  countries did not shift more than low-aid countries.
                </p>
              </div>
              <div className="finding-card">
                <div className="finding-icon">📊</div>
                <h3>Gallup Approval Ratings</h3>
                <p>
                  US global leadership approval fell <strong>~6.5 points</strong>{' '}
                  in 2025; Chinese approval rose <strong>~4.9 points</strong>.
                  Again, the DiD term was insignificant — both high- and low-aid
                  countries shifted similarly.
                </p>
              </div>
              <div className="finding-card">
                <div className="finding-icon">📰</div>
                <h3>Media Sentiment</h3>
                <p>
                  US sentiment worsened in all three case countries. Net positive
                  coverage of the US fell by 15 pts in Jordan, 10 pts in
                  Mozambique, and 16 pts in Zambia. Chinese results were more
                  mixed — improving in Mozambique, declining in Jordan and Zambia.
                </p>
              </div>
            </div>
          </div>

          <div className="figures-grid">
            {figures.map((fig) => (
              <figure key={fig.src} className="fig">
                <img src={fig.src} alt={fig.caption} loading="lazy" />
                <figcaption>{fig.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* ── Section 5: Takeaway ── */}
        <section id="takeaway" className="section">
          <div className="section-inner">
            <span className="section-tag">05</span>
            <h2>Takeaway</h2>
            <p className="lead">
              Chinese soft power has significantly increased since Trump's second
              inauguration — but this paper finds it cannot be attributed to foreign
              aid cuts specifically.
            </p>
            <p>
              In both DiD regressions, China improved across the treatment{' '}
              <em>and</em> control groups equally, pointing to a global shift driven
              by broader US foreign policy — tariffs, diplomatic disengagement,
              international institutions — rather than aid reductions alone. The
              sentiment analysis reinforces this: American media coverage became more
              negative everywhere, not just in the countries that lost the most aid.
            </p>
            <p>
              These findings come with important caveats. Trump's inauguration was
              only 18 months ago, and the full economic effects of aid cuts on
              recipient countries take time to materialize. Future research with
              longer post-treatment windows — and controls for other foreign policy
              changes like tariffs — may find a clearer aid-specific signal.
            </p>
            <div className="callout">
              <strong>Bottom line:</strong> The US is losing soft power globally,
              and China is gaining it. The data suggest the cause is Trump's overall
              foreign policy posture — not any single policy like aid cuts. The
              geopolitical cost of disengagement appears to be real and already
              visible in the data.
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          QSS 20 Final Paper &nbsp;·&nbsp; Dartmouth College &nbsp;·&nbsp; June 2026
          &nbsp;·&nbsp; <em>Charles Phillips</em>
        </p>
        <p className="footer-links">
          <a href="mailto:charlie.a.p@icloud.com">charlie.a.p@icloud.com</a>
          <span className="footer-sep">·</span>
          <a href="https://github.com/charlie77-7/qss20-final-project" target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        </p>
        <p className="footer-note">Reach out with any questions about the research.</p>
      </footer>
    </div>
  )
}
