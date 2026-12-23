import heroSmall from '../assets/images/hero-research-420.webp'
import heroMedium from '../assets/images/hero-research-660.webp'
import heroLarge from '../assets/images/hero-research-1200.webp'
import heroFull from '../assets/images/hero-research-1536.webp'
import ActionLink from '../components/ui/ActionLink.jsx'
import { links, site } from '../config/site.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <span id="home" className="legacy-anchor" aria-hidden="true" />
      <div className="hero-media">
        <img src={heroLarge} srcSet={`${heroSmall} 420w, ${heroMedium} 660w, ${heroLarge} 1200w, ${heroFull} 1536w`}
          sizes="(min-width: 48rem) min(68vw, 1472px), 100vw" width="1536" height="1024"
          alt="A person reviewing information on a phone beside a window" fetchPriority="high" />
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="section-label hero-label">AI-powered market intelligence</p>
          <h1 id="hero-title">{site.tagline}</h1>
          <p className="hero-description">Transform complex financial data into clear, actionable insights through explainable analytics and artificial intelligence.</p>
          <div className="hero-actions">
            <ActionLink href={links.product.href} icon="arrow">Explore SIPAT</ActionLink>
            <ActionLink href={links.workflow.href} variant="play" icon="play">See how it works</ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
