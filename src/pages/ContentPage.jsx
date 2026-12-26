import { useEffect } from 'react'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import ProductVisual from '../components/ui/ProductVisual.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { routeContent } from '../content/pages.js'
import { site } from '../config/site.js'

export default function ContentPage({ pageKey }) {
  const page = routeContent[pageKey]
  const isWorkflow = pageKey === 'workflow'
  const ItemList = isWorkflow ? 'ol' : 'ul'
  const destination = page.destination && site.destinations[page.destination.key]

  useEffect(() => {
    document.title = `${page.title} | SIPAT`
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)

    const hash = window.location.hash.slice(1)
    const target = hash ? document.getElementById(hash) : null
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
      target.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [page])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className={`detail-page detail-page--${pageKey}`} tabIndex={-1}>
        <section className="detail-hero section-pad" id="top" aria-labelledby="detail-title">
          <div className="container detail-hero-grid">
            <div className="detail-hero-copy">
              <p className="section-label">{page.eyebrow}</p>
              <h1 id="detail-title">{page.title}</h1>
              <p className="detail-lead">{page.description}</p>
              <div className="detail-actions">
                {page.actions.map((action, index) => (
                  <ActionLink key={action.href} href={action.href} variant={index === 0 ? 'primary' : 'text'}
                    icon={index === 0 ? 'arrow' : undefined}>{action.label}</ActionLink>
                ))}
              </div>
            </div>
            {pageKey === 'product' && (
              <ProductVisual sizes="(min-width: 58rem) min(53vw, 50rem), min(90vw, 50rem)" />
            )}
            {page.summary && (
              <aside className="detail-summary" aria-labelledby="detail-summary-title">
                <Icon name={page.summary.icon} />
                <h2 id="detail-summary-title">{page.summary.title}</h2>
                <p>{page.summary.text}</p>
              </aside>
            )}
          </div>
        </section>

        <section className="detail-content section-pad" aria-labelledby="detail-content-title">
          <div className="container">
            <SectionHeading id="detail-content-title" label={page.sectionLabel} title={page.sectionTitle}>
              {page.sectionDescription}
            </SectionHeading>
            <ItemList className="detail-card-grid" role="list">
              {page.items.map(({ id, icon, title, text, status }, index) => (
                <li className="detail-card" id={id} key={title} tabIndex={id ? -1 : undefined}>
                  <div className="detail-card-mark">
                    {isWorkflow && <span className="detail-index">{String(index + 1).padStart(2, '0')}</span>}
                    <Icon name={icon} />
                  </div>
                  <div className="detail-card-copy">
                    {status && <p className="detail-status">{status}</p>}
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ItemList>
            {page.note && (
              <aside className="detail-note">
                <p className="section-label">{page.noteLabel}</p>
                <p>{page.note}</p>
              </aside>
            )}
          </div>
        </section>

        <section className="detail-cta section-pad" aria-labelledby="detail-cta-title">
          <div className="container detail-cta-inner">
            <div>
              <h2 id="detail-cta-title">{page.closingTitle}</h2>
              <p>{page.closingText}</p>
            </div>
            <ActionLink href={destination || page.closingAction.href} icon="arrow">
              {destination ? page.destination.label : page.closingAction.label}
            </ActionLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
