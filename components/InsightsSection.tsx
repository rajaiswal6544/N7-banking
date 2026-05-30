function BlueMotif() {
  return (
    <div className="insight-motif" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

function InsightMeta() {
  return (
    <p className="insight-meta">
      <span>David Grohl</span>
      <span>17/08/24</span>
    </p>
  );
}

function ReadMoreButton() {
  return (
    <a className="insight-read" href="#">
      Read More
    </a>
  );
}

function SmallInsightCard() {
  return (
    <article className="insight-card insight-card-small">
      <div className="insight-card-copy">
        <p className="insight-kicker">Getting Started</p>
        <h3>How to transition from a traditional to a digital bank</h3>
        <InsightMeta />
      </div>
      <ReadMoreButton />
    </article>
  );
}

export function InsightsSection() {
  return (
    <section className="insights-section" aria-labelledby="insights-title">
      <div className="insights-frame">
        <div className="insights-glow" aria-hidden="true" />

        <div className="insights-intro">
          <h2 id="insights-title">
            Get yourself up-to-speed on all the things happening in fintech
          </h2>
          <a className="insights-cta" href="#">
            Insights
          </a>
        </div>

        <article className="insight-card insight-card-featured">
          <div className="insight-visual">
            <BlueMotif />
          </div>
          <div className="insight-featured-copy">
            <p className="insight-kicker">Getting Started</p>
            <h3>How to transition from a traditional to a digital bank</h3>
            <InsightMeta />
          </div>
          <ReadMoreButton />
        </article>

        <div className="insights-grid">
          <SmallInsightCard />
          <SmallInsightCard />
        </div>

        <a className="insights-all" href="#">
          <span>Read All Insights</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
