import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { site } from '../config/site.js'
import { subscriptions } from '../content/homepage.js'

export default function SubscriptionOverview() {
  const { subscriptionPlans, partnership } = site.destinations

  return (
    <section className="section-pad subscriptions" id="subscriptions" aria-labelledby="subscriptions-title" tabIndex={-1}>
      <span id="pricing" className="legacy-anchor" aria-hidden="true" />
      <div className="container subscription-layout">
        <SectionHeading id="subscriptions-title" label="Accessible Financial Intelligence" title="Flexible Subscription Access">
          Explore individual and institutional access to SIPAT’s financial research tools.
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
                    {institutional && partnership && (
                      <ActionLink href={partnership} variant="text">Inquire about partnerships</ActionLink>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
          <div className="plans-cta">
            <ActionLink href={subscriptionPlans} icon="arrow" describedBy="plans-status">View Subscription Plans</ActionLink>
            {!subscriptionPlans && <p id="plans-status" className="pending-note">Subscription plan details are pending.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
