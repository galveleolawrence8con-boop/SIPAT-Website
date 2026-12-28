import heroMobile from '../assets/images/hero-research-mobile-420.webp'
import heroMobileRetina from '../assets/images/hero-research-mobile-840.webp'
import heroMedium from '../assets/images/hero-research-660.webp'
import heroLarge from '../assets/images/hero-research-1200.webp'
import heroFull from '../assets/images/hero-research-1672.webp'
import ActionLink from '../components/ui/ActionLink.jsx'
import { links, site } from '../config/site.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <span id="home" className="legacy-anchor" aria-hidden="true" />
      <picture className="hero-media">
        <source media="(width < 48rem)" sizes="100vw" width="840" height="749"
          srcSet={`${heroMobile} 420w, ${heroMobileRetina} 840w`} />
        <img src={heroLarge} srcSet={`${heroMedium} 660w, ${heroLarge} 1200w, ${heroFull} 1672w`}
          sizes="min(79vw, 1472px)" width="1672" height="941"
          alt="A person reviewing information on a phone beside a window" fetchPriority="high" />
      </picture>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="section-label hero-label">Explainable market research</p>
          <h1 id="hero-title">{site.tagline}</h1>
          <p className="hero-description">SIPAT organizes market data and research factors into a clear, explainable view—so you can assess the evidence and make your own decisions.</p>
          <div className="hero-actions">
            <ActionLink href={links.product.href} icon="arrow">Explore SIPAT</ActionLink>
            <ActionLink href={links.workflow.href} variant="secondary" icon="arrow">See how it works</ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
