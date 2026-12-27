import ContentPage from './ContentPage.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links, site } from '../config/site.js'

export default function Pricing() {
  const plans = site.destinations.subscriptionPlans

  return (
    <ContentPage className="pricing-page" label={links.subscriptions.label} title="Access options are being finalized."
      description="SIPAT is preparing access for individuals and for qualifying organizations. Compare who each option is intended to serve."
      introAction={<ActionLink href={links.product.href} icon="arrow" variant="secondary">Explore the product</ActionLink>}>
      <section className="detail-band section-pad" aria-labelledby="access-title">
        <div className="container">
          <SectionHeading id="access-title" title="Compare access options" />
          <div className="access-options">
            <article>
              <Icon name="person" className="feature-icon" />
              <h3>Individual access</h3>
              <dl>
                <div><dt>Designed for</dt><dd>Individuals doing their own market research.</dd></div>
                <div><dt>Intended use</dt><dd>Explore market evidence, scorecards and explanations for personal research.</dd></div>
              </dl>
            </article>
            <article>
              <Icon name="graduation" className="feature-icon" />
              <h3>Institutional access</h3>
              <dl>
                <div><dt>Designed for</dt><dd>Qualifying institutions, educational organizations and communities.</dd></div>
                <div><dt>Intended use</dt><dd>Explore licensed access for participants, subject to approved commercial arrangements.</dd></div>
              </dl>
              <a className="section-link" href={links.partnerships.href}>Institutional access <Icon name="arrow" /></a>
            </article>
          </div>
          <div className="access-status">
            {!plans && <p className="detail-note" id="plans-status">Pricing, billing terms and plan inclusions will be published after approval.</p>}
            <ActionLink href={plans} icon="arrow" describedBy="plans-status">View subscription plans</ActionLink>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
