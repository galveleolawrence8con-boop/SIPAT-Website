import { useEffect, useRef, useState } from 'react'
import { legacySections, memberLinks, primaryLinks } from '../../config/site.js'
import ActionLink from '../ui/ActionLink.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Icon from '../ui/Icon.jsx'

const readHash = () => legacySections[window.location.hash] ?? window.location.hash
const desktopQuery = '(min-width: 62rem)'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches)
  const [active, setActive] = useState(readHash)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const updateHash = () => setActive(readHash())
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia(desktopQuery)
    const updateLayout = ({ matches }) => {
      setDesktop(matches)
      if (matches) setOpen(false)
    }
    breakpoint.addEventListener('change', updateLayout)
    return () => breakpoint.removeEventListener('change', updateLayout)
  }, [])

  useEffect(() => {
    if (!open) return

    function dismissOnOutsideClick(event) {
      if (header.current.contains(event.target)) return
      if (header.current.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true })
      setOpen(false)
    }

    document.addEventListener('click', dismissOnOutsideClick)
    return () => document.removeEventListener('click', dismissOnOutsideClick)
  }, [open])

  function closeAfterNavigation(event) {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const link = event.currentTarget
    if (link.getAttribute('href').startsWith('#')) {
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true })
    } else {
      toggle.current?.focus()
    }
    setOpen(false)
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return
    event.preventDefault()
    toggle.current?.focus()
    setOpen(false)
  }

  function handleBlur(event) {
    if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false)
    }
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <nav className="container navbar" aria-label="Main navigation">
        <BrandLogo onClick={closeAfterNavigation} />
        <button ref={toggle} type="button" className="menu-toggle"
          aria-expanded={open} aria-controls="primary-menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
        <div className="nav-menu" id="primary-menu" data-open={open} inert={!desktop && !open}>
          <ul className="nav-links" role="list">
            {primaryLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} aria-current={active === href ? 'location' : undefined}
                  onClick={closeAfterNavigation}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            {memberLinks.map(({ label, href, variant }) => (
              <ActionLink key={label} href={href} variant={variant}
                onClick={closeAfterNavigation} describedBy="nav-account-status">{label}</ActionLink>
            ))}
            {memberLinks.some(({ href }) => !href) && (
              <small id="nav-account-status" className="nav-account-status">Member access pending</small>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
