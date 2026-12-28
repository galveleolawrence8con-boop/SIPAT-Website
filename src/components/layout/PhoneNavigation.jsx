import { links, publicPagePath } from '../../config/site.js'
import Icon from '../ui/Icon.jsx'

const shortcuts = [
  { ...links.home, icon: 'home' },
  { ...links.product, icon: 'bars' },
  { ...links.markets, icon: 'candlesticks' },
  { ...links.workflow, label: 'Workflow', icon: 'chip' },
]

export default function PhoneNavigation() {
  const currentPage = publicPagePath(window.location.pathname)

  return (
    <nav className="phone-dock" aria-label="Quick navigation">
      {shortcuts.map(({ label, href, icon }) => (
        <a key={href} href={href} aria-current={currentPage === href ? 'page' : undefined}>
          <Icon name={icon} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
