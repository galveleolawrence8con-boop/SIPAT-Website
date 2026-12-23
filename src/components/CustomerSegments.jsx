const segments = [
  {
    icon: '♙',
    title: 'Beginner Traders',
    text: 'Build market understanding with clear, guided insights and information overview.',
  },
  {
    icon: '▥',
    title: 'Seasoned Traders',
    text: 'Validate your analysis, spot high-probability setups and stay informed on key drivers.',
  },
  {
    icon: '♕',
    title: 'Professional Traders',
    text: 'Gain a multi-dimensional market view with institutional depth, confidence scores and AI-powered insights.',
  },
]

function CustomerSegments() {
  return (
    <section className="audience-section section-pad" id="audience">
      <div className="container audience-layout">
        <div className="audience-intro">
          <p className="eyebrow">DESIGNED FOR EVERY LEVEL</p>
          <h2>A Trading Intelligence<br />Partner for Every Trader</h2>
          <p>Whether you're just starting, building experience or managing a professional strategy, SIPAT gives you the clarity you need.</p>
        </div>

        <div className="audience-grid">
          {segments.map((segment) => (
            <article className="audience-card" key={segment.title}>
              <span className="audience-icon">{segment.icon}</span>
              <h3>{segment.title}</h3>
              <p>{segment.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomerSegments
