function LaptopPreview() {
  return (
    <div className="laptop">
      <div className="laptop-screen">
        <div className="preview-topbar">
          <span className="preview-logo">◉ sipat</span>
          <span className="preview-search">⌕ Search market...</span>
          <span className="preview-user">◉</span>
        </div>

        <div className="preview-layout">
          <aside className="preview-sidebar">
            <span className="preview-active">▦ Dashboard</span>
            <span>⌕ Market Scanner</span>
            <span>▤ Scorecards</span>
            <span>◷ Economic Calendar</span>
            <span>✧ AI Insights</span>
            <span>♡ Watchlist</span>
          </aside>

          <div className="preview-content">
            <div className="preview-title-row">
              <div>
                <small>MARKET OVERVIEW / FOREX</small>
                <h3>EURUSD <span>EUR / USD Detail</span></h3>
              </div>
              <span className="preview-status">ILLUSTRATIVE</span>
            </div>

            <div className="preview-score-panel">
              <div>
                <small>SIPAT TOTAL SCORE</small>
                <strong>78</strong>
                <span className="preview-positive">Illustrative score</span>
              </div>
              <div className="preview-mini-chart">
                <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>

            <div className="preview-metrics">
              <div><small>FUNDAMENTAL</small><strong>76</strong></div>
              <div><small>TECHNICAL</small><strong>82</strong></div>
              <div><small>SENTIMENT</small><strong>73</strong></div>
              <div><small>POSITIONING</small><strong>71</strong></div>
            </div>

            <div className="preview-insight">
              <small>✧ SIPAT AI INSIGHT</small>
              <p>Illustrative interface preview. Actual analysis and scores are not connected.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-base" />
    </div>
  )
}

function PhonePreview() {
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-content">
        <div className="phone-brand">◉ sipat <span>•••</span></div>
        <small>MARKET SCANNER</small>
        <h4>Forex Markets</h4>
        <div className="phone-filter">All Markets　⌄</div>
        {['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD'].map((pair, index) => (
          <div className="phone-pair" key={pair}>
            <span>{pair}<small>Forex pair</small></span>
            <strong>{['78', '72', '65', '61'][index]} <i>↗</i></strong>
          </div>
        ))}
        <div className="phone-bottom">⌂　　 ◫　　 ♡　　 ◉</div>
      </div>
    </div>
  )
}

function ProductShowcase() {
  return (
    <section className="product-section section-pad" id="product">
      <div className="container product-layout">
        <div className="product-copy">
          <p className="eyebrow">THE SIPAT INTELLIGENCE</p>
          <h2>A Complete<br />Market View<br />in One Platform.</h2>
          <p className="section-description">
            Integrate fundamental, technical, institutional, sentiment and economic analysis with AI-powered interpretation.
          </p>

          <ul className="check-list">
            <li>Multi-asset market coverage</li>
            <li>Explainable analytical scores</li>
            <li>AI-powered market insights</li>
            <li>Real-time and actionable intelligence</li>
          </ul>
        </div>

        <div className="device-showcase">
          <LaptopPreview />
          <PhonePreview />
          <p className="device-disclaimer">Illustrative interface preview · Not connected to live SIPAT data</p>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
