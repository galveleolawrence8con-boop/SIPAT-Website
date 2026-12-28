import ContentPage from './ContentPage.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links, memberLinks, site } from '../config/site.js'

export default function Pricing() {
  const plans = site.destinations.subscriptionPlans
  const memberAccessPending = memberLinks.some(({ href }) => !href)

  return (
    <ContentPage className="pricing-page" label={links.subscriptions.label} title="Access options are being finalized."
      description="SIPAT is preparing access for individuals and for qualifying organizations. Compare who each option is intended to serve."
      phoneAction={<ActionLink href="#access-options" icon="arrow">Compare access options</ActionLink>}
      introAction={<ActionLink href={links.product.href} icon="arrow" variant="secondary">Explore the product</ActionLink>}>
      <section className="detail-band section-pad" id="access-options" aria-labelledby="access-title" tabIndex={-1}>
        <div className="container">
          <SectionHeading id="access-title" title="Compare access options" />
          <div className="access-options">
            <article>
              <h3><Icon name="person" />Individual access</h3>
              <dl>
                <div><dt>Designed for</dt><dd>Individuals doing their own market research.</dd></div>
                <div><dt>Intended use</dt><dd>Explore market evidence, scorecards and explanations for personal research.</dd></div>
              </dl>
            </article>
            <article>
              <h3><Icon name="graduation" />Institutional access</h3>
              <dl>
                <div><dt>Designed for</dt><dd>Qualifying institutions, educational organizations and communities.</dd></div>
                <div><dt>Intended use</dt><dd>Explore licensed access for participants, subject to approved commercial arrangements.</dd></div>
              </dl>
              <a className="section-link" href={links.partnerships.href}>Institutional access <Icon name="arrow" /></a>
            </article>
          </div>
          <div className="access-status">
            {(!plans || memberAccessPending) && (
              <div>
                {memberAccessPending && <p className="section-label">Member access pending</p>}
                {!plans && <p className="detail-note" id="plans-status">Pricing, billing terms and plan inclusions will be published after approval.</p>}
              </div>
            )}
            <ActionLink href={plans} icon="arrow" describedBy="plans-status">View subscription plans</ActionLink>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
