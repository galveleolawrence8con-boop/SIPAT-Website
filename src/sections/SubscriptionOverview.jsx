import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links, site } from '../config/site.js'
import { subscriptions } from '../content/homepage.js'

export default function SubscriptionOverview() {
  const { subscriptionPlans, partnership } = site.destinations

  return (
    <section className="section-pad subscriptions" id="subscriptions" aria-labelledby="subscriptions-title" tabIndex={-1}>
      <span id="pricing" className="legacy-anchor" aria-hidden="true" />
      <div className="container subscription-layout">
        <SectionHeading id="subscriptions-title" label="Access update" title="Access options are being finalized">
          Explore access paths for individual research and qualifying organizations. Member access, pricing and commercial terms are pending approval.
        </SectionHeading>
        <div className="subscription-options">
          <div className="subscription-types">
            {subscriptions.map(({ id, icon, title, text }) => {
              const institutional = id === 'institutional'
              return (
                <article className="subscription-type" key={id}
                  id={institutional ? 'partnerships' : undefined}
                  tabIndex={institutional ? -1 : undefined}>
                  <Icon name={icon} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {institutional && (
                      <a className="section-link" href={partnership || links.partnerships.href}>
                        {partnership ? 'Inquire about partnerships' : 'Explore partnerships'} <Icon name="arrow" />
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          <div className="plans-cta">
            <ActionLink href={subscriptionPlans || links.subscriptions.href} icon="arrow">
              {subscriptionPlans ? 'View Subscription Plans' : 'View access options'}
            </ActionLink>
            {!subscriptionPlans && (
              <p className="pending-note">Member access is not open yet. Check access options for updates as details are confirmed.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
