const steps = [
  { icon: '▤', number: '01', title: 'Data', text: 'Market, economic and institutional data.' },
  { icon: '▥', number: '02', title: 'Analyze', text: 'Multi-dimensional market analysis.' },
  { icon: '✧', number: '03', title: 'Explain', text: 'See the key factors behind the score.' },
  { icon: '◎', number: '04', title: 'Understand', text: 'A clearer market view for better decisions.' },
]

function IntelligenceWorkflow() {
  return (
    <section className="workflow-section section-pad" id="how-it-works">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">EXPLAINABLE INTELLIGENCE</p>
          <h2>From Data to Understanding</h2>
          <p>SIPAT turns complex market information into clear, explainable insights.</p>
        </div>

        <div className="workflow-grid">
          {steps.map((step, index) => (
            <article className="workflow-step" key={step.number}>
              <span className="workflow-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {index < steps.length - 1 && <span className="workflow-arrow">→</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IntelligenceWorkflow
