import ContentPage from './ContentPage.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links } from '../config/site.js'
import { markets } from '../content/homepage.js'
import { marketDescriptions } from '../content/pages.js'

const [forex, ...roadmap] = markets

export default function Markets() {
  return (
    <ContentPage className="markets-page" label={links.markets.label}
      title={<>A roadmap for <span>multi-asset</span> market intelligence.</>}
      description="SIPAT starts with currency research. The expansion roadmap sets out the other asset classes planned for the research workspace."
      introSide={
        <nav className="market-index" aria-label="Jump to a market">
          <p className="section-label">Jump to a market</p>
          <ul role="list">
            {markets.map(({ id, icon, title }) => (
              <li key={id}><a href={`#${id}`}><Icon name={icon} />{title}</a></li>
            ))}
          </ul>
        </nav>
      }>
      <section className="forex-focus section-pad" id={forex.id} aria-labelledby="forex-title" tabIndex={-1}>
        <div className="container editorial-split">
          <div>
            <Icon name={forex.icon} className="forex-icon" />
            <SectionHeading id="forex-title" label="Initial market focus" title={forex.title}>
              SIPAT is designed to help researchers compare currency pairs and interpret the factors driving them.
            </SectionHeading>
          </div>
          <div>
            <dl className="forex-pairs">
              <div>
                <dt><Icon name="bars" />Major pairs</dt>
                <dd>Pairs that include the US dollar and another widely traded currency.</dd>
              </div>
              <div>
                <dt><Icon name="exchange" />Minor pairs</dt>
                <dd>Pairs of widely traded currencies that exclude the US dollar.</dd>
              </div>
              <div>
                <dt><Icon name="eye" />Exotic pairs</dt>
                <dd>Pairs that include a less widely traded currency.</dd>
              </div>
            </dl>
            <p className="detail-note">Exact supported pairs and data availability are subject to release confirmation.</p>
          </div>
        </div>
      </section>
      <section className="detail-band section-pad roadmap-section" aria-labelledby="roadmap-title">
        <div className="container roadmap-layout">
          <div>
            <SectionHeading id="roadmap-title" title="Expansion roadmap">
              Coverage for these asset classes is planned. Timing and supported instruments are pending.
            </SectionHeading>
            <a className="section-link detail-next" href={links.workflow.href}>View how SIPAT analyzes markets <Icon name="arrow" /></a>
          </div>
          <ul className="feature-list roadmap-grid" role="list">
            {roadmap.map(({ id, icon, title }) => (
              <li key={id} id={id} tabIndex={-1}>
                <Icon name={icon} />
                <div><h3>{title}</h3><p>{marketDescriptions[id]}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ContentPage>
  )
}
