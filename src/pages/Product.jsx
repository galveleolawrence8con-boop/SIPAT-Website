import ContentPage from './ContentPage.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import ProductVisual from '../components/ui/ProductVisual.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links, site } from '../config/site.js'
import { analyticalFactors, researchCapabilities } from '../content/pages.js'

export default function Product() {
  return (
    <ContentPage className="product-page" label={links.product.label} title="See the factors behind the market."
      description={`SIPAT is a financial market intelligence product from ${site.owner}. Its research workspace is designed to bring together market evidence and make the reasoning behind each assessment easier to follow.`}
      introAction={<ActionLink href="#analysis" icon="arrow">Explore the analytical factors</ActionLink>}
      introSide={<ProductVisual loading="eager" sizes="(min-width: 58rem) min(53vw, 50rem), min(90vw, 50rem)" />}>
      <section className="detail-band section-pad" id="analysis" aria-labelledby="analysis-title" tabIndex={-1}>
        <div className="container editorial-split">
          <SectionHeading id="analysis-title" title="Five perspectives on a market">
            Reviewing several kinds of evidence helps surface where market drivers agree and where they conflict.
          </SectionHeading>
          <ul className="editorial-list" role="list">
            {analyticalFactors.map(({ icon, title, text }) => (
              <li key={title}>
                <Icon name={icon} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="research-section section-pad" aria-labelledby="research-title">
        <div className="container">
          <SectionHeading id="research-title" title="Inside the research workspace">
            These capabilities describe the product direction. Feature and data availability depend on the confirmed release.
          </SectionHeading>
          <dl className="research-tools">
            {researchCapabilities.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          <aside className="research-note">
            <h3>What a scorecard tells you</h3>
            <p>SIPAT’s analytical rules calculate numerical assessments. AI helps explain the contributing factors without changing the score or filling gaps in the evidence.</p>
            <a className="section-link" href={links.workflow.href}>See how assessments are explained <Icon name="arrow" /></a>
          </aside>
          <div className="detail-actions">
            <ActionLink href={links.subscriptions.href} icon="arrow">View access options</ActionLink>
            <a className="section-link" href={links.markets.href}>Explore market coverage <Icon name="arrow" /></a>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
