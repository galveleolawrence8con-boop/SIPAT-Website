import { useEffect } from 'react'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { routeContent } from '../content/pages.js'

export default function ContentPage({ pageKey }) {
  const page = routeContent[pageKey]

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
      <main id="main-content" tabIndex={-1}>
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
            <aside className="detail-hero-panel" aria-label={page.panelLabel}>
              <p className="section-label">{page.panelLabel}</p>
              <h2>{page.panelTitle}</h2>
              <p>{page.panelText}</p>
              <ul className="detail-pill-row" role="list">
                {page.pills.map((pill) => <li key={pill}>{pill}</li>)}
              </ul>
            </aside>
          </div>
        </section>

        <section className="detail-content section-pad" aria-labelledby="detail-content-title">
          <div className="container">
            <SectionHeading id="detail-content-title" label={page.sectionLabel} title={page.sectionTitle}>
              {page.sectionDescription}
            </SectionHeading>
            <div className="detail-card-grid">
              {page.items.map(({ id, icon, title, text, status }, index) => (
                <article className="detail-card" id={id} key={title} tabIndex={id ? -1 : undefined}>
                  <div className="detail-card-top">
                    <Icon name={icon} />
                    <span className="detail-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  {status && <p className="detail-status">{status}</p>}
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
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
              <p className="section-label">Continue exploring</p>
              <h2 id="detail-cta-title">{page.closingTitle}</h2>
              <p>{page.closingText}</p>
            </div>
            <ActionLink href={page.closingAction.href} icon="arrow">{page.closingAction.label}</ActionLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
