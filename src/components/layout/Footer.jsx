import { memberLinks, links, primaryLinks, site } from '../../config/site.js'
import BrandLogo from '../ui/BrandLogo.jsx'

const footerGroups = [
  { title: 'Explore', items: [links.product, links.markets, links.workflow] },
  { title: 'Markets', items: primaryLinks.find(({ href }) => href === links.markets.href).submenu },
  { title: 'Access & company', items: [links.subscriptions, links.partnerships, links.customers, ...memberLinks,
    { label: 'Contact', href: site.destinations.contact },
    { label: 'Support', href: site.destinations.support }, ...site.destinations.socials] },
]

export default function Footer() {
  return (
    <footer className="site-footer" id="footer" tabIndex={-1}>
      <div className="container footer-main">
        <div className="footer-brand">
          <BrandLogo />
          <p className="footer-tagline">{site.tagline}</p>
          <p>Explainable financial market intelligence.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {footerGroups.map(({ title, items }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul role="list">
                {items.filter(({ href }) => href).map(({ label, href }) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>{site.name} is a product of {site.owner}.</p>
        <p>For research and informational purposes only.</p>
      </div>
    </footer>
  )
}
