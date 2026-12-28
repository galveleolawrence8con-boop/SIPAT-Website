import ContentPage from './ContentPage.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links, site } from '../config/site.js'
import { collaborationAreas } from '../content/pages.js'

export default function Partnerships() {
  const inquiry = site.destinations.partnership

  return (
    <ContentPage className="partnerships-page" label={links.partnerships.label} title="Build financial understanding together."
      description="SIPAT is exploring ways to support financial education and disciplined market research through institutional access and collaboration."
      introAction={<ActionLink href="#collaboration" icon="arrow">Explore collaboration areas</ActionLink>}>
      <section className="detail-band section-pad" id="collaboration" aria-labelledby="collaboration-title" tabIndex={-1}>
        <div className="container editorial-split">
          <div>
            <SectionHeading id="collaboration-title" title="Who SIPAT could work with">
              Potential collaborations focus on helping people learn how to evaluate market evidence.
            </SectionHeading>
            <a className="section-link detail-next" href={links.product.href}>Explore the product <Icon name="arrow" /></a>
          </div>
          <ul className="editorial-list" role="list">
            {collaborationAreas.map(({ icon, title, text }) => (
              <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-pad partnership-contact" aria-labelledby="inquiry-title">
        <div className="container">
          <Icon name="people" className="inquiry-icon" />
          <h2 id="inquiry-title">Partnership inquiries</h2>
          <p className="detail-note" id="inquiry-status">
            {inquiry ? 'Connect with SIPAT to discuss potential collaboration.' : 'SIPAT will share an official inquiry channel once it is available.'}
          </p>
          <div className="inquiry-actions">
            <ActionLink href={links.subscriptions.href} icon="arrow">View access options</ActionLink>
            <ActionLink href={inquiry} icon="arrow" variant="secondary" describedBy="inquiry-status">Inquire about partnerships</ActionLink>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
