function SubscriptionOverview() {
  return (
    <section className="subscription-section section-pad" id="pricing">
      <div className="container subscription-layout">
        <div className="subscription-copy">
          <p className="eyebrow">ACCESSIBLE FINANCIAL INTELLIGENCE</p>
          <h2>Flexible and Affordable</h2>
          <p>Get full access to SIPAT through individual subscriptions or shared access via your partner institutions.</p>
        </div>

        <div className="subscription-types">
          <article className="subscription-type">
            <span className="subscription-icon">♙</span>
            <div>
              <h3>Individual Subscription</h3>
              <p>Full platform access for personal trading and investment research.</p>
            </div>
          </article>

          <article className="subscription-type" id="partnerships">
            <span className="subscription-icon">♧</span>
            <div>
              <h3>Institutional Subscription</h3>
              <p>Bulk and shared access for financial literacy programs, trading academies and communities.</p>
            </div>
          </article>

          <a href="#footer" className="button button-lime subscription-button">
            View Subscription Plans <span>→</span>
          </a>
          <small className="pricing-note">Pricing and subscription details are subject to management approval.</small>
        </div>
      </div>
    </section>
  )
}

export default SubscriptionOverview
