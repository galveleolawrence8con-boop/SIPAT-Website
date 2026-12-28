import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import PhoneNavigation from '../components/layout/PhoneNavigation.jsx'
import useFragmentFocus from '../components/layout/useFragmentFocus.js'

export default function ContentPage({ title, label, description, children, introAction, phoneAction, introSide, className }) {
  useFragmentFocus()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className={className} tabIndex={-1}>
        <section className="detail-hero section-pad" id="top" aria-labelledby="detail-title" tabIndex={-1}>
          <div className={introSide ? 'container detail-hero-grid' : 'container'}>
            <div className="detail-hero-copy">
              <p className="section-label">{label}</p>
              <h1 id="detail-title">{title}</h1>
              <p className="detail-lead">{description}</p>
              {phoneAction && <div className="detail-phone-action">{phoneAction}</div>}
              {introAction && <div className="detail-actions">{introAction}</div>}
            </div>
            {introSide}
          </div>
        </section>
        {children}
      </main>
      <Footer />
      <PhoneNavigation />
    </>
  )
}
